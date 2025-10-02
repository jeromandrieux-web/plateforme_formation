'use strict';
// Gestionnaire des opérations
class OperationsManager {
    constructor() {
        this.currentUser = authManager.currentUser;
        this.userData = authManager.users[this.currentUser];
        this.initEventListeners();
    }

    initEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            const addOpBtn = document.getElementById('add-operation');
            const addRetexBtn = document.getElementById('add-retex');
            
            if (addOpBtn) addOpBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.addOperation();
            });
            
            if (addRetexBtn) addRetexBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.addRetex();
            });
        });
    }

    loadOperations() {
        if (!this.currentUser) return;
        
        const operationsContent = document.getElementById('operations-content');
        if (!operationsContent) return;

        operationsContent.innerHTML = this.getOperationsHTML();
        this.updateOperationsStats();
        this.attachOperationsEvents();
    }

    getOperationsHTML() {
        const operations = this.userData.operations || {};
        
        return `
            <div class="operations-grid">
                <div class="operation-card">
                    <h3><i class="fas fa-search"></i> Enquêtes</h3>
                    <div class="stat-item">
                        <span class="stat-label">Enquêtes ouvertes</span>
                        <span class="stat-value" id="open-investigations">${operations.investigations?.open || 0}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Enquêtes clôturées</span>
                        <span class="stat-value" id="closed-investigations">${operations.investigations?.closed || 0}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Moyenne durée (jours)</span>
                        <span class="stat-value" id="avg-duration">${operations.investigations?.avgDuration || 0}</span>
                    </div>
                </div>
                
                <div class="operation-card">
                    <h3><i class="fas fa-database"></i> Données Importées</h3>
                    <div class="stat-item">
                        <span class="stat-label">Fadettes traitées</span>
                        <span class="stat-value" id="fadettes-processed">${operations.dataProcessed?.fadettes || 0}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Bornages analysés</span>
                        <span class="stat-value" id="celltowers-analyzed">${operations.dataProcessed?.bornages || 0}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Extractions téléphones</span>
                        <span class="stat-value" id="phone-extractions">${operations.dataProcessed?.extractions || 0}</span>
                    </div>
                </div>
                
                <div class="operation-card">
                    <h3><i class="fas fa-chart-bar"></i> Analyses Réalisées</h3>
                    <div class="stat-item">
                        <span class="stat-label">Requêtes exécutées</span>
                        <span class="stat-value" id="queries-executed">${operations.analyses?.requetes || 0}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Corrélations identifiées</span>
                        <span class="stat-value" id="correlations-found">${operations.analyses?.correlations || 0}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Cartographies générées</span>
                        <span class="stat-value" id="maps-generated">${operations.analyses?.cartes || 0}</span>
                    </div>
                </div>
            </div>

            <div class="operation-form">
                <h3><i class="fas fa-plus"></i> Nouvelle Saisie Opérationnelle</h3>
                <div class="form-grid">
                    <div class="form-group">
                        <label>Type d'opération</label>
                        <select class="form-control" id="operation-type">
                            <option value="investigation">Ouverture enquête</option>
                            <option value="data-import">Import données</option>
                            <option value="analysis">Analyse</option>
                            <option value="extraction">Extraction</option>
                            <option value="lapi">Données LAPI</option>
                            <option value="financier">Données financières</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Date</label>
                        <input type="date" class="form-control" id="operation-date" value="${new Date().toISOString().split('T')[0]}">
                    </div>
                    <div class="form-group">
                        <label>Quantité</label>
                        <input type="number" class="form-control" id="operation-quantity" min="1" value="1">
                    </div>
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <input type="text" class="form-control" id="operation-description" placeholder="Détails de l'opération...">
                </div>
                <button class="btn btn-primary" id="add-operation">Enregistrer l'opération</button>
            </div>

            <div class="operations-history">
                <h3><i class="fas fa-history"></i> Historique des Opérations</h3>
                ${this.getOperationsHistoryHTML()}
            </div>

            <div class="retex-section">
                <h3><i class="fas fa-comments"></i> Retour d'Expérience (Retex)</h3>
                <div class="retex-form">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Type de Retex</label>
                            <select class="form-control" id="retex-type">
                                <option value="success">Succès</option>
                                <option value="improvement">Amélioration</option>
                                <option value="difficulty">Difficulté</option>
                                <option value="innovation">Innovation</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Date</label>
                            <input type="date" class="form-control" id="retex-date" value="${new Date().toISOString().split('T')[0]}">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Titre</label>
                        <input type="text" class="form-control" id="retex-title" placeholder="Titre du Retex">
                    </div>
                    <div class="form-group">
                        <label>Contenu</label>
                        <textarea class="form-control" id="retex-content" placeholder="Décrivez votre expérience..."></textarea>
                    </div>
                    <button class="btn btn-primary" id="add-retex">Publier le Retex</button>
                </div>
                
                <div class="retex-list">
                    ${this.getRetexHTML()}
                </div>
            </div>
        `;
    }

    getOperationsHistoryHTML() {
        const history = this.userData.operations?.operationsHistory || [];
        
        if (history.length === 0) {
            return '<p class="no-data">Aucune opération enregistrée</p>';
        }

        return `
            <div class="table-responsive">
                <table class="table-enhanced">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Type</th>
                            <th>Description</th>
                            <th>Quantité</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${history.slice(0, 10).map(op => `
                            <tr>
                                <td>${op.date}</td>
                                <td>${this.getOperationTypeLabel(op.type)}</td>
                                <td>${op.description}</td>
                                <td>${op.quantite}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    getRetexHTML() {
        const retex = this.userData.operations?.retex || [];
        
        if (retex.length === 0) {
            return '<p class="no-data">Aucun Retex publié</p>';
        }

        return retex.map(item => `
            <div class="retex-item">
                <div class="retex-header">
                    <span class="retex-type ${item.type}">${this.getRetexTypeLabel(item.type)}</span>
                    <span class="retex-date">${item.date}</span>
                </div>
                <div class="retex-title">${item.title}</div>
                <div class="retex-content">${item.content}</div>
            </div>
        `).join('');
    }

    addOperation() {
        const type = document.getElementById('operation-type').value;
        const date = document.getElementById('operation-date').value;
        const quantity = parseInt(document.getElementById('operation-quantity').value);
        const description = document.getElementById('operation-description').value;

        if (!date || !quantity || !description) {
            alert('Veuillez remplir tous les champs');
            return;
        }

        if (!this.userData.operations) {
            this.userData.operations = this.getDefaultOperationsData();
        }

        if (!this.userData.operations.operationsHistory) {
            this.userData.operations.operationsHistory = [];
        }

        this.userData.operations.operationsHistory.unshift({
            date: date,
            type: type,
            description: description,
            quantite: quantity,
            timestamp: new Date().toISOString()
        });

        this.updateOperationStats(type, quantity);

        authManager.users[this.currentUser] = this.userData;
        localStorage.setItem('mercureUsers', JSON.stringify(authManager.users));

        this.loadOperations();
        alert('Opération enregistrée avec succès!');
    }

    updateOperationStats(type, quantity) {
        const ops = this.userData.operations;

        switch(type) {
            case 'investigation':
                ops.investigations.open += quantity;
                break;
            case 'data-import':
                ops.dataProcessed.fadettes += quantity;
                break;
            case 'analysis':
                ops.analyses.requetes += quantity;
                break;
            case 'extraction':
                ops.dataProcessed.extractions += quantity;
                break;
            case 'lapi':
                if (!ops.dataProcessed.lapi) ops.dataProcessed.lapi = 0;
                ops.dataProcessed.lapi += quantity;
                break;
            case 'financier':
                if (!ops.dataProcessed.financier) ops.dataProcessed.financier = 0;
                ops.dataProcessed.financier += quantity;
                break;
        }
    }

    addRetex() {
        const type = document.getElementById('retex-type').value;
        const date = document.getElementById('retex-date').value;
        const title = document.getElementById('retex-title').value.trim();
        const content = document.getElementById('retex-content').value.trim();

        if (!title || !content) {
            alert('Veuillez remplir le titre et le contenu');
            return;
        }

        if (!this.userData.operations.retex) {
            this.userData.operations.retex = [];
        }

        this.userData.operations.retex.unshift({
            type: type,
            date: date,
            title: title,
            content: content,
            timestamp: new Date().toISOString()
        });

        authManager.users[this.currentUser] = this.userData;
        localStorage.setItem('mercureUsers', JSON.stringify(authManager.users));

        this.loadOperations();
        alert('Retex publié avec succès!');
    }

    getOperationTypeLabel(type) {
        const labels = {
            'investigation': '🔍 Enquête',
            'data-import': '📥 Import',
            'analysis': '📊 Analyse',
            'extraction': '📱 Extraction',
            'lapi': '🚗 LAPI',
            'financier': '💳 Financier'
        };
        return labels[type] || type;
    }

    getRetexTypeLabel(type) {
        const labels = {
            'success': '✅ Succès',
            'improvement': '📈 Amélioration',
            'difficulty': '⚠️ Difficulté',
            'innovation': '💡 Innovation'
        };
        return labels[type] || type;
    }

    getDefaultOperationsData() {
        return {
            investigations: { open: 0, closed: 0, avgDuration: 0 },
            dataProcessed: { fadettes: 0, bornages: 0, extractions: 0, lapi: 0, financier: 0 },
            analyses: { requetes: 0, correlations: 0, cartes: 0 },
            operationsHistory: [],
            retex: []
        };
    }

    attachOperationsEvents() {
        const addOpBtn = document.getElementById('add-operation');
        const addRetexBtn = document.getElementById('add-retex');
        
        if (addOpBtn) {
            addOpBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.addOperation();
            });
        }
        
        if (addRetexBtn) {
            addRetexBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.addRetex();
            });
        }
    }

    updateOperationsStats() {
        // Les stats sont mises à jour via le HTML généré
    }
}

let operationsManager;

document.addEventListener('DOMContentLoaded', () => {
    if (authManager && authManager.currentUser) {
        operationsManager = new OperationsManager();
    }
});
