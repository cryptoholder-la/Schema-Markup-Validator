import { setupValidator } from './modules/validator.js';
import { setupFactory } from './modules/factory.js';
import { setupInvestigation } from './modules/investigation.js';

document.addEventListener('DOMContentLoaded', () => {
    const room = new WebsimSocket();

    // Nav Setup
    const navValidator = document.getElementById('nav-validator');
    const navFactory = document.getElementById('nav-factory');
    const mobNavValidator = document.getElementById('mob-nav-validator');
    const mobNavFactory = document.getElementById('mob-nav-factory');
    const validatorApp = document.getElementById('validator-app');
    const factoryApp = document.getElementById('agent-factory-app');
    const navToggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    // Navigation
    function showValidator() {
        validatorApp.classList.remove('hidden');
        factoryApp.classList.add('hidden');
        navValidator.classList.add('text-primary', 'font-bold');
        navValidator.classList.remove('text-gray-600', 'dark:text-gray-400');
        navFactory.classList.remove('text-primary', 'font-bold');
        navFactory.classList.add('text-gray-600', 'dark:text-gray-400');
        mobNavValidator.classList.add('text-primary', 'font-bold');
        mobNavValidator.classList.remove('text-gray-600', 'dark:text-gray-400');
        mobNavFactory.classList.remove('text-primary', 'font-bold');
        mobNavFactory.classList.add('text-gray-600', 'dark:text-gray-400');
    }

    function showFactory() {
        validatorApp.classList.add('hidden');
        factoryApp.classList.remove('hidden');
        navFactory.classList.add('text-primary', 'font-bold');
        navFactory.classList.remove('text-gray-600', 'dark:text-gray-400');
        navValidator.classList.remove('text-primary', 'font-bold');
        navValidator.classList.add('text-gray-600', 'dark:text-gray-400');
        mobNavFactory.classList.add('text-primary', 'font-bold');
        mobNavFactory.classList.remove('text-gray-600', 'dark:text-gray-400');
        mobNavValidator.classList.remove('text-primary', 'font-bold');
        mobNavValidator.classList.add('text-gray-600', 'dark:text-gray-400');
    }

    navValidator.addEventListener('click', (e) => { e.preventDefault(); showValidator(); });
    navFactory.addEventListener('click', (e) => { e.preventDefault(); showFactory(); });
    mobNavValidator.addEventListener('click', (e) => { e.preventDefault(); showValidator(); mobileMenu.classList.add('hidden'); });
    mobNavFactory.addEventListener('click', (e) => { e.preventDefault(); showFactory(); mobileMenu.classList.add('hidden'); });

    navToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Tab Switching for Validator
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => {
                b.classList.remove('bg-white', 'dark:bg-gray-900', 'text-primary', 'shadow-sm');
                b.classList.add('text-gray-600', 'dark:text-gray-400');
            });
            btn.classList.add('bg-white', 'dark:bg-gray-900', 'text-primary', 'shadow-sm');
            btn.classList.remove('text-gray-600', 'dark:text-gray-400');

            document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
            document.getElementById(`tab-${btn.dataset.tab}`).classList.remove('hidden');
        });
    });

    // Factory Tabs
    const factoryTabs = document.querySelectorAll('.f-tab');
    factoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            factoryTabs.forEach(t => {
                t.classList.remove('bg-white', 'dark:bg-gray-900', 'text-primary', 'shadow-sm');
                t.classList.add('text-gray-600', 'dark:text-gray-400');
            });
            tab.classList.add('bg-white', 'dark:bg-gray-900', 'text-primary', 'shadow-sm');
            tab.classList.remove('text-gray-600', 'dark:text-gray-400');

            document.querySelectorAll('.factory-view').forEach(v => v.classList.remove('active', 'flex', 'flex-1'));
            const viewId = tab.dataset.view;
            const view = document.getElementById(`factory-${viewId}`);
            view.classList.add('active');
            if (viewId === 'workbench' || viewId === 'investigation') {
                view.classList.add('flex', 'flex-1');
            }
        });
    });

    // Initialize modules
    const factory = setupFactory(room);
    setupValidator((data) => {
        if (factory && factory.openAgentAnalysis) {
            factory.openAgentAnalysis(data);
        }
    });
    setupInvestigation(room);
});