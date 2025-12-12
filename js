    function renderResults(protocols, errorCount) {
        // store a deep copy of the current protocols so auto-fix can mutate safely
        currentProtocols = JSON.parse(JSON.stringify(protocols));
        lastParseErrors = errorCount;

        resultsContainer.innerHTML = '';
        let totalErrors = errorCount;
        let totalWarnings = 0;

        // ... existing code ...

        protocols.forEach((proto, index) => {
            const validation = validateItem(proto);
            // ... existing code building itemEl ...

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
        // ... existing code ...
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

            // Just update the in-app code view
            codeOutput.textContent = newCode;
            renderResults(currentProtocols, lastParseErrors);

            // Persist the full auto-fixed schema (no download)
            await persistFixedSchema(newCode, 'all');
        });
    }

    newTestBtn.addEventListener('click', () => {
        resultsView.classList.add('hidden');
        landingOverlay.style.display = 'flex';
        updateRunButton();
    });
}

