import { AGENT_ABILITIES } from '../data/agent_abilities.js';
import { devAgents } from '../agents/dev_pack.js';
import { designAgents } from '../agents/design_pack.js';
import { bizAgents } from '../agents/biz_pack.js';
import { schemaExamples } from '../data/schema_examples.js';
import { CACHED_CODE_SNIPPETS, searchSnippets, CDN_LIBRARIES, DOCUMENTATION_LINKS } from '../data/cached_resources.js';

export function setupFactory(room) {
    const agentsCollection = room.collection('agent');
    
    // Elements
    const factoryTabs = document.querySelectorAll('.f-tab');
    const factoryViews = document.querySelectorAll('.factory-view');
    const mpsGrid = document.getElementById('mps-grid');
    const createAgentBtn = document.getElementById('create-agent-btn');
    const agentNameInput = document.getElementById('agent-name');
    const agentDescInput = document.getElementById('agent-desc');
    const previewContainer = document.getElementById('agent-preview-container');
    const activeInterface = document.getElementById('active-agent-interface');
    const agentAvatar = document.getElementById('agent-avatar');
    const avatarLoader = document.getElementById('avatar-loader');
    const previewName = document.getElementById('preview-agent-name');
    const previewTags = document.getElementById('preview-agent-tags');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');

    let currentAgent = null;

    // Marketplace Subscription
    agentsCollection.subscribe((agents) => {
        renderMarketplace(agents);
    });

    // Tab Switching
    factoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            factoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const viewId = tab.dataset.view;
            factoryViews.forEach(v => v.classList.remove('active'));
            
            if (viewId === 'workbench') document.getElementById('factory-workbench').classList.add('active');
            else if (viewId === 'marketplace') document.getElementById('factory-marketplace').classList.add('active');
            else if (viewId === 'investigation') document.getElementById('factory-investigation').classList.add('active');
        });
    });

    function renderMarketplace(agents) {
        mpsGrid.innerHTML = '';
        const sortedAgents = [...agents].reverse();

        if (sortedAgents.length === 0) {
            mpsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: #888; padding: 40px;">Marketplace is initializing...</div>';
            return;
        }

        sortedAgents.forEach(agent => {
            const card = document.createElement('div');
            card.className = 'mps-card';
            let icon = 'smart_toy';
            const tags = agent.tags || [];
            if (tags.includes('Vision')) icon = 'brush';
            if (tags.includes('Finance')) icon = 'insights';
            if (tags.includes('Security')) icon = 'security';
            if (tags.includes('Schema')) icon = 'code';

            const tagsHtml = tags.slice(0,3).map(t => 
                `<span style="font-size:10px; background:#e3f2fd; color:#1565c0; padding:2px 6px; border-radius:4px; margin-right:4px;">${t}</span>`
            ).join('');

            card.innerHTML = `
                <div class="mps-header" style="background: ${agent.color || '#e3f2fd'}">
                    <div class="mps-avatar">
                        ${agent.avatarUrl ? `<img src="${agent.avatarUrl}" style="width:100%; height:100%; border-radius:50%; object-fit:cover;">` : `<span class="material-icons">${icon}</span>`}
                    </div>
                </div>
                <div class="mps-body">
                    <h4 class="mps-name">${agent.name}</h4>
                    <p class="mps-desc">${agent.description || 'No description provided.'}</p>
                    <div style="margin-bottom:8px;">${tagsHtml}</div>
                    <div class="mps-stats">
                        <div class="mps-stat"><span class="material-icons" style="font-size:12px">group</span> ${agent.users || 0}</div>
                        <div class="mps-stat"><span class="material-icons" style="font-size:12px">star</span> ${agent.rating || 'New'}</div>
                    </div>
                    <button class="btn-small fork-btn">FORK AGENT</button>
                </div>
            `;
            
            card.querySelector('.fork-btn').addEventListener('click', () => {
                document.querySelector('[data-view="workbench"]').click();
                agentNameInput.value = "Fork of " + agent.name;
                agentDescInput.value = agent.description || "";
                
                document.querySelectorAll('.stack-item input').forEach(cb => cb.checked = false);
                if (agent.abilities && Array.isArray(agent.abilities)) {
                    agent.abilities.forEach(abilityId => {
                        const cb = document.querySelector(`.stack-item input[value="${abilityId}"]`);
                        if (cb) cb.checked = true;
                    });
                }
            });
            mpsGrid.appendChild(card);
        });
    }

    // Extracted Agent Creation Logic
    async function performCreateAgent() {
        const name = agentNameInput.value.trim();
        const desc = agentDescInput.value.trim();
        const selectedFunctions = Array.from(document.querySelectorAll('.stack-item input:checked')).map(cb => cb.value);

        if (!name) {
            alert("Please name your agent.");
            return;
        }

        createAgentBtn.disabled = true;
        createAgentBtn.textContent = "Synthesizing Agent...";
        previewContainer.classList.remove('empty');
        activeInterface.classList.remove('hidden');
        document.querySelector('.empty-placeholder').style.display = 'none';
        
        chatMessages.innerHTML = `
            <div class="message agent">
                System: Initializing ${name}...<br>
                Modules: [${selectedFunctions.map(f => AGENT_ABILITIES[f] ? AGENT_ABILITIES[f].name : f).join(', ')}]
            </div>
        `;

        let systemInstructions = `You are ${name}. ${desc}. \n`;
        let combinedTags = [];
        let abilitiesList = [];

        if (selectedFunctions.includes('best_practices')) {
            const topSnippetsSummary = Object.keys(schemaExamples).join(', ');
            systemInstructions += `\n[INTERNAL KNOWLEDGEBASE: TOP SNIPPETS]\nYou have internal access to valid templates for: ${topSnippetsSummary}. Use these as your reference models.\n`;
        }

        selectedFunctions.forEach(funcId => {
            const ability = AGENT_ABILITIES[funcId];
            if (ability) {
                systemInstructions += ability.systemPrompt + " ";
                combinedTags = [...combinedTags, ...ability.tags];
                abilitiesList.push(funcId);
            }
        });
        
        combinedTags = [...new Set(combinedTags)];

        previewName.textContent = name;
        previewTags.innerHTML = combinedTags.map(t => `<span class="a-tag">${t}</span>`).join('');
        avatarLoader.classList.remove('hidden');
        agentAvatar.style.opacity = '0.5';

        let avatarUrl = '';
        try {
            const imgResult = await websim.imageGen({
                prompt: `Iconic avatar for AI agent ${name}, ${desc}. Tech style, minimalist, flat colors.`,
                aspect_ratio: "1:1"
            });
            avatarUrl = imgResult.url;
            agentAvatar.src = avatarUrl;
        } catch (e) {
            console.error("Image Gen Error", e);
            avatarUrl = 'https://placehold.co/200x200?text=Agent'; 
            agentAvatar.src = avatarUrl;
        }
        
        avatarLoader.classList.add('hidden');
        agentAvatar.style.opacity = '1';

        const currentUser = await window.websim.getCurrentUser();
        try {
            const newAgentRecord = await agentsCollection.create({
                name: name,
                description: desc,
                avatarUrl: avatarUrl,
                abilities: abilitiesList,
                tags: combinedTags,
                creator_id: currentUser.id,
                creator_username: currentUser.username,
                users: 1,
                rating: "5.0",
                color: '#ffffff'
            });

            currentAgent = {
                id: newAgentRecord.id,
                name,
                systemPrompt: systemInstructions,
                history: []
            };

            createAgentBtn.disabled = false;
            createAgentBtn.innerHTML = '<span class="material-icons">psychology</span> Update Agent';
            
            addMessage("agent", `Hello! I am ${name}. I am now live in the global marketplace.`);
        } catch (err) {
            console.error(err);
            addMessage("agent", "Error persisting to database. Operating in local mode.");
        }
    }

    // Bind Click Listener
    createAgentBtn.addEventListener('click', performCreateAgent);

    function addMessage(role, text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${role}`;
        
        const imgRegex = /\[IMAGE: (.*?)\]/;
        const match = text.match(imgRegex);

        if (match && role === 'agent') {
            const prompt = match[1];
            const cleanText = text.replace(match[0], "Generating image: " + prompt + "...");
            msgDiv.textContent = cleanText;
            
            const imgEl = document.createElement('img');
            imgEl.className = 'message-image';
            imgEl.src = 'https://placehold.co/600x400?text=Loading...';
            msgDiv.appendChild(imgEl);
            
            websim.imageGen({ prompt: prompt, aspect_ratio: "16:9" }).then(res => {
                imgEl.src = res.url;
            });
        } else {
            msgDiv.textContent = text;
        }

        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    async function handleChat() {
        if (!currentAgent) return;
        const text = chatInput.value.trim();
        if (!text) return;

        addMessage('user', text);
        chatInput.value = '';

        // OPTIMIZATION: Check if query matches cached snippets
        const snippetResults = searchSnippets(text);
        if (snippetResults.length > 0 && (text.toLowerCase().includes('code') || text.toLowerCase().includes('example'))) {
            const topSnippet = snippetResults[0];
            const quickResponse = "Here's a cached code snippet for \"" + topSnippet.title + "\":\n\n```javascript\n" + topSnippet.code + "\n```\n\nDocumentation: " + topSnippet.docs + "\n\nNeed more details or customization?";
            
            currentAgent.history.push({ role: "user", content: text });
            currentAgent.history.push({ role: "assistant", content: quickResponse });
            addMessage('agent', quickResponse);
            return; // Skip LLM call
        }

        currentAgent.history.push({ role: "user", content: text });
        
        const messages = [
            { role: "system", content: currentAgent.systemPrompt },
            ...currentAgent.history.slice(-6)
        ];

        try {
            const completion = await websim.chat.completions.create({
                messages: messages
            });
            const reply = completion.content;
            currentAgent.history.push({ role: "assistant", content: reply });
            addMessage('agent', reply);
        } catch (e) {
            addMessage('agent', "Error accessing neural network.");
            console.error(e);
        }
    }

    chatSend.addEventListener('click', handleChat);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChat();
    });

    // Seeding Logic
    const PRESET_AGENTS = [
        ...devAgents,
        ...designAgents,
        ...bizAgents,
        {
            name: "A2A Settlement Bot",
            desc: "Optimizes account-to-account payment flows.",
            abilities: ['market_analyst'],
            tags: ["A2A", "Finance"],
            color: "#e8eaf6"
        },
        {
            name: "MPC Privacy Guard",
            desc: "Protects sensitive data using Multi-Party Computation.",
            abilities: ['mpc_security'],
            tags: ["MPC", "Privacy"],
            color: "#f3e5f5"
        }
    ];

    async function seedMarketplaceIfNeeded() {
        const list = await agentsCollection.getList();
        for (const preset of PRESET_AGENTS) {
             const exists = list.find(a => a.name === preset.name);
             if (!exists) {
                 await agentsCollection.create({
                    name: preset.name,
                    description: preset.desc,
                    avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(preset.name)}&background=random`,
                    abilities: preset.abilities,
                    tags: preset.tags,
                    creator_username: "System_Factory",
                    users: Math.floor(Math.random() * 1000) + 100,
                    rating: (4.5 + Math.random() * 0.5).toFixed(1),
                    color: preset.color || '#ffffff',
                    created_at: new Date().toISOString()
                 });
             }
        }
    }
    
    setTimeout(seedMarketplaceIfNeeded, 1000);

    // External Trigger
    return {
        openAgentAnalysis: async (data) => {
            document.querySelector('[data-view="workbench"]').click();
            
            // Create ephemeral agent if needed
            if (!currentAgent) {
                agentNameInput.value = "Schema Auditor Agent";
                agentDescInput.value = "Auto-generated for analysis.";
                const schemaCheckbox = document.querySelector('input[value="schema_expert"]');
                if(schemaCheckbox) schemaCheckbox.checked = true;
                
                await performCreateAgent();
            }

            const jsonStr = JSON.stringify(data, null, 2);
            const prompt = `Please analyze this ${data['@type']} schema for errors and SEO optimization:\n\`\`\`json\n${jsonStr}\n\`\`\``;
            
            chatInput.value = prompt;
            activeInterface.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => chatSend.click(), 500);
        }
    };
}