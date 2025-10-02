'use strict';
// Gestionnaire des graphiques avancés
class ChartsManager {
    constructor() {
        this.charts = {};
    }

    createAdvancedCharts(userData) {
        this.createPerformanceChart(userData);
        this.createActivityDistributionChart(userData.operations);
        this.createTrainingImpactChart(userData);
    }

    createPerformanceChart(userData) {
        const ctx = document.getElementById('performance-chart')?.getContext('2d');
        if (!ctx) return;

        const tests = userData.tests || [];
        const operations = userData.operations || {};
        
        // Données de démonstration - corrélation formation/performance
        const labels = tests.map((test, index) => `Test ${index + 1}`);
        const scores = tests.map(test => test.score);
        
        // Simuler l'impact sur les opérations (pour la démo)
        const operationalEfficiency = tests.map((test, index) => {
            return Math.min(100, 50 + (test.score * 0.5) + (index * 5));
        });

        if (this.charts.performance) {
            this.charts.performance.destroy();
        }

        this.charts.performance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Score Formation (%)',
                        data: scores,
                        borderColor: '#3498db',
                        backgroundColor: 'rgba(52, 152, 219, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Efficacité Opérationnelle (%)',
                        data: operationalEfficiency,
                        borderColor: '#2ecc71',
                        backgroundColor: 'rgba(46, 204, 113, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        },
                        grid: {
                            drawOnChartArea: false
                        }
                    }
                }
            }
        });
    }

    createActivityDistributionChart(operations) {
        const ctx = document.getElementById('activity-distribution-chart')?.getContext('2d');
        if (!ctx) return;

        const data = {
            fadettes: operations.dataProcessed?.fadettes || 0,
            bornages: operations.dataProcessed?.bornages || 0,
            extractions: operations.dataProcessed?.extractions || 0,
            lapi: operations.dataProcessed?.lapi || 0,
            financier: operations.dataProcessed?.financier || 0
        };

        if (this.charts.activityDistribution) {
            this.charts.activityDistribution.destroy();
        }

        this.charts.activityDistribution = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Fadettes', 'Bornages', 'Extractions', 'LAPI', 'Financier'],
                datasets: [{
                    data: Object.values(data),
                    backgroundColor: [
                        '#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw} unités`;
                            }
                        }
                    }
                }
            }
        });
    }

    createTrainingImpactChart(userData) {
        const ctx = document.getElementById('training-impact-chart')?.getContext('2d');
        if (!ctx) return;

        const tests = userData.tests || [];
        if (tests.length < 2) return;

        // Calculer l'amélioration entre le premier et dernier test
        const firstScore = tests[0].score;
        const lastScore = tests[tests.length - 1].score;
        const improvement = lastScore - firstScore;

        // Simuler l'impact sur les métriques opérationnelles
        const operationalImpact = Math.min(100, 30 + (improvement * 0.7));

        if (this.charts.trainingImpact) {
            this.charts.trainingImpact.destroy();
        }

        this.charts.trainingImpact = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Score Initial', 'Score Final', 'Amélioration', 'Impact Opérationnel'],
                datasets: [{
                    label: 'Impact de la Formation',
                    data: [firstScore, lastScore, improvement, operationalImpact],
                    backgroundColor: [
                        'rgba(52, 152, 219, 0.6)',
                        'rgba(52, 152, 219, 0.8)',
                        'rgba(46, 204, 113, 0.6)',
                        'rgba(243, 156, 18, 0.6)'
                    ],
                    borderColor: [
                        '#3498db',
                        '#3498db',
                        '#2ecc71',
                        '#f39c12'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw}%`;
                            }
                        }
                    }
                }
            }
        });
    }

    createMonthlyTrendsChart(operationsHistory) {
        const ctx = document.getElementById('monthly-trends-chart')?.getContext('2d');
        if (!ctx) return;

        // Grouper les opérations par mois
        const monthlyData = this.groupOperationsByMonth(operationsHistory);

        if (this.charts.monthlyTrends) {
            this.charts.monthlyTrends.destroy();
        }

        this.charts.monthlyTrends = new Chart(ctx, {
            type: 'line',
            data: {
                labels: monthlyData.labels,
                datasets: [{
                    label: 'Activité Mensuelle',
                    data: monthlyData.values,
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
                        beginAtZero: true
                    }
                }
            }
        });
    }

    groupOperationsByMonth(operations) {
        const monthly = {};
        
        operations.forEach(op => {
            const date = new Date(op.date);
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            
            if (!monthly[monthKey]) {
                monthly[monthKey] = 0;
            }
            monthly[monthKey] += op.quantite;
        });

        // Trier par mois
        const sortedMonths = Object.keys(monthly).sort();
        const labels = sortedMonths.map(month => {
            const [year, monthNum] = month.split('-');
            return `${monthNum}/${year}`;
        });
        const values = sortedMonths.map(month => monthly[month]);

        return { labels, values };
    }

    
    loadAnalyticsContent() {
        const container = document.getElementById('analytics-content');
        if (!container || !authManager || !authManager.currentUser) return;

        // Build analytics layout
        container.innerHTML = `
            <div class="analytics-grid">
                <div class="card">
                    <h3>Performance aux tests</h3>
                    <canvas id="performance-chart" height="220"></canvas>
                </div>
                <div class="card">
                    <h3>Répartition de l'activité</h3>
                    <canvas id="activity-distribution-chart" height="220"></canvas>
                </div>
                <div class="card">
                    <h3>Impact de la formation</h3>
                    <canvas id="training-impact-chart" height="220"></canvas>
                </div>
                <div class="card">
                    <h3>Tendances mensuelles</h3>
                    <canvas id="monthly-trends-chart" height="220"></canvas>
                </div>
            </div>
        `;

        // Render charts with current user data
        const userData = authManager.users[authManager.currentUser] || {};
        this.createAdvancedCharts(userData);
        this.createMonthlyTrendsChart(userData);
    }

    createMonthlyTrendsChart(userData) {
        const ctx = document.getElementById('monthly-trends-chart')?.getContext('2d');
        if (!ctx) return;

        // Example mock data if none present
        const labels = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
        const opsCount = (userData.operations?.monthlyCounts) || [3,5,4,6,7,5,8,9,6,7,5,4];

        if (this.charts.monthlyTrends) {
            this.charts.monthlyTrends.destroy();
        }

        this.charts.monthlyTrends = new Chart(ctx, {
            type: 'line',
            data: {
                labels,
                datasets: [{
                    label: 'Opérations / mois',
                    data: opsCount,
                    borderWidth: 2,
                    fill: false
                }]
            },
            options: {
                responsive: true
            }
        });
    }
destroyAllCharts() {
        Object.values(this.charts).forEach(chart => {
            if (chart && typeof chart.destroy === 'function') {
                chart.destroy();
            }
        });
        this.charts = {};
    }
}

// Initialiser le gestionnaire de graphiques
let chartsManager;

document.addEventListener('DOMContentLoaded', () => {
    chartsManager = new ChartsManager();
});
