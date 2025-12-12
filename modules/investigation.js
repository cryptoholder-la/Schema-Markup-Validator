import { AGENT_ABILITIES } from '../data/agent_abilities.js';

export function setupInvestigation(room) {
    const investigationCollection = room.collection('investigation_report');

    const startInvBtn = document.getElementById('start-investigation-btn');
    const invTitle = document.getElementById('inv-title');
    const invStatusBar = document.getElementById('inv-status-bar');
    const invEmptyState = document.getElementById('inv-empty-state');
    const invActiveView = document.getElementById('inv-active-view');
    const invTeamGrid = document.getElementById('inv-team-grid');
    const invLogConsole = document.getElementById('inv-log-console');

    // Check for critical elements to prevent crash if HTML is out of sync
    if (!startInvBtn) {
        console.warn('Investigation elements not found in DOM.');
        return;
    }

    let activeInvestigation = null;
    let invLoopInterval = null;

    startInvBtn.addEventListener('click', initNewInvestigation);

    async function initNewInvestigation() {
        const id = 'inv_' + Date.now();
        activeInvestigation = {
            id: id,
            status: 'running',
            progress: 0,
            startTime: Date.now(),
            agents: [
                createInvAgentState('device_fingerprint'),
                createInvAgentState('biometric_analyst'),
                createInvAgentState('trend_analyst'),
                createInvAgentState('activity_logger'),
                createInvAgentState('location_tracker')
            ],
            logs: []
        };

        invTitle.textContent = `Investigation #${id.slice(-6)}`;
        invStatusBar.style.display = 'flex';
        invEmptyState.classList.add('hidden');
        invActiveView.classList.remove('hidden');

        renderInvTeam();
        logInv('SYSTEM', 'Investigation initialized. Deploying Fingerprint Team.', 'system');

        if (invLoopInterval) clearInterval(invLoopInterval);
        invLoopInterval = setInterval(runInvestigationCycle, 2000);
    }

    function createInvAgentState(typeId) {
        const ability = AGENT_ABILITIES[typeId];
        return {
            id: typeId,
            name: ability ? ability.name : typeId,
            icon: typeId === 'device_fingerprint' ? 'fingerprint' : 
                  typeId === 'biometric_analyst' ? 'face' : 
                  typeId === 'trend_analyst' ? 'timeline' :
                  typeId === 'activity_logger' ? 'history' : 'public',
            status: 'working',
            failures: 0,
            lastAction: 'Initializing...',
            data: null,
            prompt: ability ? ability.systemPrompt : ""
        };
    }

    async function runInvestigationCycle() {
        if (!activeInvestigation || activeInvestigation.status !== 'running') return;

        const agents = activeInvestigation.agents;
        let completedCount = 0;
        let anyActionTaken = false;

        for (let agent of agents) {
            if (agent.status === 'success') {
                completedCount++;
                continue;
            }

            if (Math.random() > 0.3) {
                const roll = Math.random();

                if (roll < 0.1) {
                    agent.failures++;
                    agent.status = 'error';
                    agent.lastAction = `Error detected. Retrying (${agent.failures}/3)...`;
                    logInv(agent.name, `Probe failed. Connection timeout.`, 'error');

                    if (agent.failures >= 3) {
                        agent.failures = 0;
                        agent.status = 'working';
                        agent.lastAction = 'Rebooting module...';
                        logInv('SYSTEM', `${agent.name} reset.`, 'system');
                    }
                } else if (roll > 0.85) {
                    agent.status = 'success';
                    agent.lastAction = 'Analysis complete. Data secured.';

                    const mockData = generateMockData(agent.id);
                    agent.data = mockData;

                    try {
                        await saveInvestigationRecord(agent.name, mockData);
                        logInv(agent.name, 'Data filed to DB.', 'success');
                    } catch (e) {
                        logInv(agent.name, 'DB Write failed.', 'error');
                    }
                } else {
                    agent.status = 'working';
                    agent.lastAction = getRandomActionMsg(agent.id);
                    if (Math.random() > 0.7) logInv(agent.name, `Processing: ${agent.lastAction}`);
                }
                anyActionTaken = true;
            }
        }

        const progress = Math.floor((completedCount / agents.length) * 100);
        activeInvestigation.progress = progress;
        updateInvUI();

        if (progress >= 100 || (progress >= 85 && Math.random() > 0.9)) {
            finishInvestigation('Complete');
        } else if (!anyActionTaken && Math.random() > 0.9) {
            logInv('SYSTEM', 'Progress stalled. Consulting AI Ops...', 'system');
            await refineStrategy(agents.find(a => a.status !== 'success'));
        }
    }

    function generateMockData(type) {
        if (type === 'device_fingerprint') return { "@type": "DeviceFingerprint", "userAgent": navigator.userAgent, "canvasHash": "x89s7df98s7d" };
        if (type === 'biometric_analyst') return { "@type": "BiometricSample", "typingSpeed": "65wpm", "jitter": "0.12ms" };
        if (type === 'location_tracker') return { "@type": "GeoCoordinates", "ip": "192.168.1.1", "matchScore": 0.99 };
        return { "@type": "LogEntry", "timestamp": new Date().toISOString() };
    }

    async function saveInvestigationRecord(agentName, data) {
        await investigationCollection.create({
            investigationId: activeInvestigation.id,
            agent: agentName,
            data: data,
            timestamp: new Date().toISOString()
        });
    }

    async function refineStrategy(stuckAgent) {
        if (!stuckAgent) return;
        try {
            const completion = await websim.chat.completions.create({
                messages: [
                    { role: "system", content: "You are an AI Ops Manager." },
                    { role: "user", content: `The agent '${stuckAgent.name}' is stuck analyzing user data. Suggest a 1-sentence pivot strategy.` }
                ]
            });
            const advice = completion.content;
            logInv('OPS_AI', `Strategy Refinement: "${advice}"`, 'system');
            stuckAgent.lastAction = "Applying strategy...";
        } catch (e) {
            logInv('SYSTEM', 'LLM unavailable.', 'error');
        }
    }

    function finishInvestigation(status) {
        activeInvestigation.status = status;
        logInv('SYSTEM', `Investigation ${status}.`, 'success');
        clearInterval(invLoopInterval);
        document.querySelector('.status-pill').textContent = status;
        document.querySelector('.status-pill').classList.remove('running');
        document.querySelector('.status-pill').classList.add('success');
    }

    function getRandomActionMsg(id) {
        const msgs = {
            device_fingerprint: ["Hashing canvas...", "Checking WebGL...", "Parsing User-Agent...", "Detecting virtualization..."],
            biometric_analyst: ["Sampling keyup events...", "Calculating flight time...", "Analyzing touch pressure...", "Verifying human cadence..."],
            trend_analyst: ["Comparing historical sessions...", "Mapping clickstream...", "Checking velocity...", "Detecting bot patterns..."],
            location_tracker: ["Pinging IP geo...", "Verifying timezone offset...", "Checking proxy headers...", "Triangulating..."],
            activity_logger: ["Aggregating time-on-page...", "Summarizing feature usage...", "Writing buffer...", "Compressing logs..."]
        };
        const list = msgs[id] || ["Processing...", "Analyzing..."];
        return list[Math.floor(Math.random() * list.length)];
    }

    function logInv(src, msg, type = 'info') {
        const entry = { ts: new Date().toLocaleTimeString(), src, msg, type };

        const div = document.createElement('div');
        div.className = 'log-entry';
        div.innerHTML = `<span class="log-ts">[${entry.ts}]</span><span class="log-src">${entry.src}</span><span class="log-msg ${type}">${entry.msg}</span>`;
        invLogConsole.appendChild(div);
        invLogConsole.scrollTop = invLogConsole.scrollHeight;
    }

    function renderInvTeam() {
        invTeamGrid.innerHTML = '';
        activeInvestigation.agents.forEach(agent => {
            const card = document.createElement('div');
            card.className = 'agent-card-mini';
            card.id = `card-${agent.id}`;
            card.innerHTML = `
                <div class="ac-header">
                    <span class="material-icons ac-icon">${agent.icon}</span>
                    <span class="ac-name">${agent.name}</span>
                </div>
                <div class="ac-status ${agent.status}">${agent.status.toUpperCase()}</div>
                <div class="ac-log">${agent.lastAction}</div>
            `;
            invTeamGrid.appendChild(card);
        });
    }

    function updateInvUI() {
        const text = document.querySelector('.progress-text');
        if (activeInvestigation.status === 'running') {
            text.textContent = `Team Progress: ${activeInvestigation.progress}%`;
        }
        activeInvestigation.agents.forEach(agent => {
            const card = document.getElementById(`card-${agent.id}`);
            if (card) {
                const statusEl = card.querySelector('.ac-status');
                const logEl = card.querySelector('.ac-log');
                statusEl.className = `ac-status ${agent.status}`;
                statusEl.textContent = agent.status.toUpperCase();
                logEl.textContent = agent.lastAction;
            }
        });
    }
}