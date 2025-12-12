import { defaultSnippet, schemaExamples } from '../data/schema_examples.js';
import { VALIDATION_RULES } from '../data/validation_rules.js';

export function setupValidator(onAnalyze) {
    // Elements
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const urlInput = document.getElementById('url-input');
    const codeInput = document.getElementById('code-input');
    const exampleSelect = document.getElementById('example-select');
    const runBtn = document.getElementById('run-test-btn');
    const landingOverlay = document.getElementById('landing-dialog-overlay');
    const resultsView = document.getElementById('results-view');
    const fetchUrlDisplay = document.getElementById('fetch-url-display');
    const codeOutput = document.getElementById('code-output');
    const newTestBtn = document.getElementById('new-test-btn');
    const resultsContainer = document.querySelector('.results-content');
    const errorChip = document.querySelector('.chip.error');
    const warningChip = document.querySelector('.chip.warning');
    const autoFixAllBtn = document.getElementById('auto-fix-all-btn');
    const saveSchemaBtn = document.getElementById('save-schema-btn');

    // State
    const state = {
        mode: 'code-snippet',
        url: '',
        code: defaultSnippet
    };

    // Keep track of the latest parsed protocols so we can auto-fix them
    let currentProtocols = [];
    let lastParseErrors = 0;

    // helper: persist schema via websim.upload (no download)
    async function persistFixedSchema(codeString, label = 'manual-save') {
        try {
            if (!window.websim || typeof websim.upload !== 'function') {
                console.warn('websim.upload not available; skipping schema persistence.');
                return;
            }
            const blob = new Blob([codeString], { type: 'application/ld+json;charset=utf-8' });
            const file = new File([blob], `schema-autofixed-${label}.jsonld`, {
                type: 'application/ld+json;charset=utf-8'
            });
            const uploadUrl = await websim.upload(file);
            console.log('Persisted schema:', label, uploadUrl);
        } catch (e) {
            console.error('Schema persistence failed:', e);
        }
    }

    // Initialize Dropdown
    exampleSelect.innerHTML = '<option value="default">Current Code</option>';
    Object.keys(schemaExamples).sort().forEach(key => {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = key;
        if (key === "Hybrid: A2A with MPC Auth") option.selected = true;
        exampleSelect.appendChild(option);
    });

    // Handle Dropdown Change
    exampleSelect.addEventListener('change', (e) => {
        const key = e.target.value;
        if (key === 'default') {
            state.code = defaultSnippet;
        } else if (schemaExamples[key]) {
            const jsonString = JSON.stringify(schemaExamples[key], null, 4);
            state.code = '<script type="application/ld+json">\n' + jsonString + '\n<\/script>';
        }
        codeInput.value = state.code;
        updateRunButton();
    });

    // Initialize Inputs
    state.code = defaultSnippet;
    codeInput.value = state.code;
    updateRunButton();

    // Tab Switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;
            state.mode = target;

            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            tabContents.forEach(c => c.classList.remove('active'));
            document.getElementById(`tab-${target}`).classList.add('active');

            updateRunButton();
        });
    });

    // Input Handling
    urlInput.addEventListener('input', (e) => {
        state.url = e.target.value;
        updateRunButton();
    });

    codeInput.addEventListener('input', (e) => {
        state.code = e.target.value;
        updateRunButton();
    });

    function updateRunButton() {
        let ready = false;
        if (state.mode === 'fetch-url' && state.url.trim().length > 0) {
            ready = true;
        } else if (state.mode === 'code-snippet' && state.code.trim().length > 0) {
            ready = true;
        }
        if (ready) runBtn.classList.add('ready');
        else runBtn.classList.remove('ready');
    }

    // Parse Logic
    function extractJSONLD(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const scripts = doc.querySelectorAll('script[type="application/ld+json"]');
        let extracted = [];
        let errors = 0;

        scripts.forEach(script => {
            try {
                const json = JSON.parse(script.textContent);
                if (json['@graph']) extracted = extracted.concat(json['@graph']);
                else extracted.push(json);
            } catch (e) {
                console.error("JSON Parse Error", e);
                errors++;
            }
        });

        if (extracted.length === 0 && errors === 0) {
            try {
                const json = JSON.parse(html);
                if (json['@graph']) extracted = extracted.concat(json['@graph']);
                else extracted.push(json);
            } catch (e) {
                // Not JSON either
            }
        }
        return { data: extracted, errors };
    }

    function validateItem(item) {
        const type = Array.isArray(item['@type']) ? item['@type'][0] : item['@type'];
        const rules = VALIDATION_RULES[type] || { required: [], recommended: [] };
        const issues = [];

        if (rules.required) {
            rules.required.forEach(field => {
                if (!item[field] && item[field] !== 0) {
                    issues.push({ type: 'error', message: `Missing required field: '${field}'` , field});
                }
            });
        }
        if (rules.recommended) {
            rules.recommended.forEach(field => {
                if (!item[field] && item[field] !== 0) {
                    issues.push({ type: 'warning', message: `Missing recommended field: '${field}'` , field});
                }
            });
        }

        // Advanced simple checks
        if (type === 'Article' && item.author) {
            const author = Array.isArray(item.author) ? item.author[0] : item.author;
            if (typeof author === 'object' && !author.name) {
                issues.push({ type: 'error', message: `Author must have a 'name' property`, field: 'author.name' });
            }
        }

        const errorCount = issues.filter(i => i.type === 'error').length;
        const warningCount = issues.filter(i => i.type === 'warning').length;
        let status = 'valid';
        if (errorCount > 0) status = 'error';
        else if (warningCount > 0) status = 'warning';

        return { status, issues, errorCount, warningCount };
    }

    // Auto-fix helper: add sensible defaults for missing fields per type
    function autoFixItem(item, validation) {
        // Clone to avoid mutating original in-place unexpectedly
        const cloned = JSON.parse(JSON.stringify(item));
        const type = Array.isArray(cloned['@type']) ? cloned['@type'][0] : cloned['@type'];

        const defaultsByType = {
            A2AProtocol: {
                protocolVersion: '1.0',
                supportedNetworks: ['SEPA-INSTANT'],
                currency: 'USD',
                clearingMechanism: 'RTGS'
            },
            MPCProtocol: {
                threshold: '2-of-3',
                nodeCount: 3,
                securityLevel: 'high',
                encryptionType: 'Threshold-Signature'
            }
        };

        const typeDefaults = defaultsByType[type] || {};

        validation.issues.forEach(issue => {
            if (!issue.field) return;
            const field = issue.field;
            if (field.includes('.')) {
                // Nested fields like author.name – keep this simple, only fill top-level known ones for now
                return;
            }
            if (cloned[field] == null && Object.prototype.hasOwnProperty.call(typeDefaults, field)) {
                cloned[field] = typeDefaults[field];
            }
        });

        return cloned;
    }

    function renderResults(protocols, errorCount) {
        // store a deep copy of the current protocols so auto-fix can mutate safely
        currentProtocols = JSON.parse(JSON.stringify(protocols));
        lastParseErrors = errorCount;

        resultsContainer.innerHTML = '';
        let totalErrors = errorCount;
        let totalWarnings = 0;

        errorChip.innerHTML = `<span class="material-icons">error</span> ${totalErrors} Errors`;
        warningChip.innerHTML = `<span class="material-icons">warning</span> 0 Warnings`;

        if (protocols.length === 0) {
            resultsContainer.classList.remove('has-results');
            resultsContainer.innerHTML = `
                <div class="empty-state">
                    <span class="material-icons large-icon">find_in_page</span>
                    <h3>No items detected</h3>
                    <p>The validator did not detect any structured data.</p>
                </div>
            `;
            if (autoFixAllBtn) {
                autoFixAllBtn.classList.add('hidden');
            }
            return;
        }

        resultsContainer.classList.add('has-results');

        protocols.forEach((proto, index) => {
            const validation = validateItem(proto);
            totalErrors += validation.errorCount;
            totalWarnings += validation.warningCount;

            const itemEl = document.createElement('div');
            itemEl.className = `result-item ${validation.status}`;

            let propsHtml = '';
            const type = proto['@type'] || 'Unknown Type';

            for (const [key, value] of Object.entries(proto)) {
                if (key === '@type') continue;
                if (key === '@context') continue;

                let displayValue = value;
                let isComplex = false;

                if (Array.isArray(value)) {
                    displayValue = value.map(v => typeof v === 'object' ? JSON.stringify(v) : v).join(', ');
                } else if (typeof value === 'object' && value !== null) {
                    displayValue = JSON.stringify(value, null, 2);
                    isComplex = true;
                }

                const valHtml = isComplex
                    ? `<pre class="complex-val">${displayValue}</pre>`
                    : `<span class="prop-val">${displayValue}</span>`;

                propsHtml += `
                    <div class="property-row ${isComplex ? 'complex-row' : ''}">
                        <span class="prop-key">${key}</span>
                        ${valHtml}
                    </div>
                `;
            }

            let issuesHtml = '';
            if (validation.issues.length > 0) {
                issuesHtml = `<div class="validation-issues">`;
                validation.issues.forEach(issue => {
                    const icon = issue.type === 'error' ? 'error' : 'warning';
                    issuesHtml += `<div class="v-issue ${issue.type}"><span class="material-icons">${icon}</span>${issue.message}</div>`;
                });
                issuesHtml += `</div>`;
            }

            itemEl.innerHTML = `
                <div class="result-header">
                    <span class="type-label">Detected</span>
                    <span class="type-name">${type}</span>
                </div>
                <div class="result-body">
                    ${propsHtml}
                    ${issuesHtml}
                    <div class="item-actions">
                        <button class="analyze-btn">
                            <span class="material-icons">psychology</span> Analyze with Agent
                        </button>
                        <button class="analyze-btn auto-fix-btn" style="margin-left:8px;">
                            <span class="material-icons">build</span> Auto-Fix Schema
                        </button>
                    </div>
                </div>
            `;

            const analyzeBtn = itemEl.querySelector('.analyze-btn');
            analyzeBtn.addEventListener('click', () => {
                if(onAnalyze) onAnalyze(currentProtocols[index] || proto);
            });

            const autoFixBtn = itemEl.querySelector('.auto-fix-btn');
            autoFixBtn.addEventListener('click', async () => {
                // Auto-fix the specific item, rebuild the graph, and re-run validation
                const fixedItem = autoFixItem(currentProtocols[index] || proto, validation);
                currentProtocols[index] = fixedItem;

                const wrapped = {
                    "@context": "https://schema.org",
                    "@graph": currentProtocols
                };
                const newCode = '<script type="application/ld+json">\n' +
                    JSON.stringify(wrapped, null, 2) +
                    '\n<\/script>';

                // Update the code display so user can copy/use the fixed schema directly in the app
                codeOutput.textContent = newCode;

                // Persist this single-item auto-fix (no download)
                await persistFixedSchema(newCode, `item-${index}`);

                // Re-render results with fixed data
                renderResults(currentProtocols, lastParseErrors);
            });

            resultsContainer.appendChild(itemEl);
        });

        errorChip.innerHTML = `<span class="material-icons">error</span> ${totalErrors} Errors`;
        warningChip.innerHTML = `<span class="material-icons">warning</span> ${totalWarnings} Warnings`;

        if (autoFixAllBtn) {
            if (currentProtocols.length > 0) {
                autoFixAllBtn.classList.remove('hidden');
            } else {
                autoFixAllBtn.classList.add('hidden');
            }
        }
    }

    // Run Test
    runBtn.addEventListener('click', async () => {
        if (!runBtn.classList.contains('ready')) return;
        runBtn.textContent = 'RUNNING...';
        let inputContent = '';
        let sourceUrl = '';

        try {
            if (state.mode === 'fetch-url') {
                sourceUrl = state.url;
                if (!sourceUrl.startsWith('http')) sourceUrl = 'https://' + sourceUrl;
                try {
                    const response = await fetch(sourceUrl);
                    if (!response.ok) throw new Error(`HTTP ${response.status}`);
                    inputContent = await response.text();
                } catch (err) {
                    alert(`Could not fetch URL: ${err.message}.\nTry "Code snippet" mode.`);
                    runBtn.textContent = 'RUN TEST';
                    return;
                }
            } else {
                sourceUrl = 'Code Snippet';
                inputContent = state.code;
            }

            landingOverlay.style.display = 'none';
            resultsView.classList.remove('hidden');
            fetchUrlDisplay.textContent = sourceUrl;
            codeOutput.textContent = inputContent;

            const { data, errors } = extractJSONLD(inputContent);
            renderResults(data, errors);

        } catch (e) {
            console.error(e);
            alert("An error occurred during validation.");
        } finally {
            runBtn.textContent = 'RUN TEST';
        }
    });

    if (autoFixAllBtn) {
        autoFixAllBtn.addEventListener('click', async () => {
            if (!currentProtocols || currentProtocols.length === 0) return;

            const fixedProtocols = currentProtocols.map(proto => {
                const validation = validateItem(proto);
                // Only attempt to fix if there are issues and we actually have defaults for this type
                if (validation.issues.length === 0) return proto;
                return autoFixItem(proto, validation);
            });

            currentProtocols = fixedProtocols;

            const wrapped = {
                "@context": "https://schema.org",
                "@graph": currentProtocols
            };
            const newCode = '<script type="application/ld+json">\n' +
                JSON.stringify(wrapped, null, 2) +
                '\n<\/script>';

            // Just update the in-app code view; no file downloads
            codeOutput.textContent = newCode;
            renderResults(currentProtocols, lastParseErrors);

            // Persist the full auto-fixed schema
            await persistFixedSchema(newCode, 'all');
        });
    }

    if (saveSchemaBtn) {
        saveSchemaBtn.addEventListener('click', async () => {
            const codeString = codeOutput.textContent || '';
            if (!codeString.trim()) {
                alert('Nothing to save yet. Run a test first.');
                return;
            }
            saveSchemaBtn.disabled = true;
            const originalLabel = saveSchemaBtn.textContent;
            saveSchemaBtn.textContent = 'Saving...';
            try {
                await persistFixedSchema(codeString, 'manual');
            } finally {
                saveSchemaBtn.disabled = false;
                saveSchemaBtn.textContent = originalLabel;
            }
        });
    }

    newTestBtn.addEventListener('click', () => {
        resultsView.classList.add('hidden');
        landingOverlay.style.display = 'flex';
        updateRunButton();
    });
}