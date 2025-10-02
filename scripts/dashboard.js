'use strict';
class DashboardManager {
    constructor() {
        this.charts = {};
    }

    initialize() {
        this.setupNavigation();
        this.loadDashboard();
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
                this.switchTab(item.dataset.tab);
            });
        });
    }

    switchTab(tabName) {
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        const targetSection = document.getElementById(tabName);
        if (targetSection) {
            targetSection.classList.add('active');
            this.loadTabContent(tabName);
        }
    }

    loadTabContent(tabName) {
        switch(tabName) {
            case 'operations':
                if (operationsManager) operationsManager.loadOperations();
                break;
            case 'training':
                if (formationManager) formationManager.loadTrainingContent();
                break;
            case 'qcm':
                if (formationManager) formationManager.loadQCMContent();
                break;
            case 'analytics':
                if (chartsManager) chartsManager.loadAnalyticsContent();
                break;
        }
    }

    loadDashboard() {
        if (!authManager.currentUser) return;
        
        const userData = authManager.users[authManager.currentUser];
        this.updateStats(userData);
        this.createCharts(userData);
    }

    updateStats(userData) {
        const tests = userData.tests || [];
        const operations = userData.operations || {};
        
        document.getElementById('total-tests').textContent = tests.length;
        
        if (tests.length > 0) {
            const averageScore = Math.round(tests.reduce((sum, test) => sum + test.score, 0) / tests.length);
            document.getElementById('average-score').textContent = averageScore + '%';
        }
        
        document.getElementById('total-investigations').textContent = 
            (operations.investigations?.open || 0) + (operations.investigations?.closed || 0);
        
        document.getElementById('total-data').textContent = 
            (operations.dataProcessed?.fadettes || 0) + (operations.dataProcessed?.bornages || 0);
    }

    createCharts(userData) {
        this.createProgressChart(userData.tests || []);
        this.createActivityChart(userData.operations || {});
    }

    createProgressChart(tests) {
        const ctx = document.getElementById('progress-chart')?.getContext('2d');
        if (!ctx) return;
        
        const labels = tests.map((test, index) => `Test ${index + 1}`);
        const scores = tests.map(test => test.score);
        
        this.charts.progress = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels.length > 0 ? labels : ['Test 1', 'Test 2', 'Test 3'],
                datasets: [{
                    label: 'Score (%)',
                    data: scores.length > 0 ? scores : [60, 75, 80],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    borderWidth: 2,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }

    createActivityChart(operations) {
        const ctx = document.getElementById('activity-chart')?.getContext('2d');
        if (!ctx) return;
        
        this.charts.activity = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
                datasets: [{
                    label: 'Activité',
                    data: [12, 19, 8, 15, 12, 5, 2],
                    backgroundColor: 'rgba(52, 152, 219, 0.6)'
                }]
            },
            options: {
                responsive: true
            }
        });
    }
}

let dashboardManager;

document.addEventListener('DOMContentLoaded', () => {
    dashboardManager = new DashboardManager();
    // Initialize navigation and attempt to load dashboard (will noop if not logged in)
    if (typeof dashboardManager.initialize === 'function') {
        dashboardManager.initialize();
    }
});
