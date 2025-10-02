'use strict';
// Gestionnaire de la formation et QCM
class FormationManager {
    constructor() {
        this.currentUser = authManager.currentUser;
        this.userData = authManager.users[this.currentUser];
        this.correctAnswers = {
            q1: 'b', q2: 'a', q3: 'b', q4: 'a', q5: 'b',
            q6: 'a', q7: 'a', q8: 'b', q9: 'a', q10: 'a'
        };
        this.initEventListeners();
    }

    loadTrainingContent() {
        const trainingContent = document.getElementById('training-content');
        if (!trainingContent) return;

        trainingContent.innerHTML = this.getTrainingHTML();
        this.attachTrainingEvents();
    }

    getTrainingHTML() {
        return `
            <div class="training-modules">
                <div class="training-module">
                    <div class="module-header">
                        <i class="fas fa-desktop"></i>
                        <h3>Environnement Mercure</h3>
                    </div>
                    <div class="module-content">
                        <h4>Objectifs d'apprentissage</h4>
                        <ul class="module-objectives">
                            <li>Maîtriser l'interface utilisateur</li>
                            <li>Comprendre l'organisation des données</li>
                            <li>Configurer les préférences</li>
                            <li>Naviguer dans les menus</li>
                        </ul>
                        
                        <div class="module-resources">
                            <h5>Ressources</h5>
                            <div class="resources-list">
                                <a href="#" class="resource-link">
                                    <i class="fas fa-file-pdf"></i>
                                    <span>Guide d'installation</span>
                                </a>
                                <a href="#" class="resource-link">
                                    <i class="fas fa-video"></i>
                                    <span>Vidéo tutoriel</span>
                                </a>
                                <a href="#" class="resource-link">
                                    <i class="fas fa-book"></i>
                                    <span>Fiche mémo</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="training-module">
                    <div class="module-header">
                        <i class="fas fa-database"></i>
                        <h3>Import des Données</h3>
                    </div>
                    <div class="module-content">
                        <h4>Objectifs d'apprentissage</h4>
                        <ul class="module-objectives">
                            <li>Importer des fichiers opérateurs</li>
                            <li>Configurer le mapping des colonnes</li>
                            <li>Gérer les imports en masse</li>
                            <li>Vérifier la qualité des données</li>
                        </ul>
                        
                        <div class="module-resources">
                            <h5>Ressources</h5>
                            <div class="resources-list">
                                <a href="#" class="resource-link">
                                    <i class="fas fa-file-pdf"></i>
                                    <span>Formats supportés</span>
                                </a>
                                <a href="#" class="resource-link">
                                    <i class="fas fa-video"></i>
                                    <span>Démonstration import</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="training-module">
                    <div class="module-header">
                        <i class="fas fa-chart-bar"></i>
                        <h3>Analyse Avancée</h3>
                    </div>
                    <div class="module-content">
                        <h4>Objectifs d'apprentissage</h4>
                        <ul class="module-objectives">
                            <li>Exécuter des requêtes complexes</li>
                            <li>Analyser les corrélations</li>
                            <li>Générer des visualisations</li>
                            <li>Interpréter les résultats</li>
                        </ul>
                        
                        <div class="module-resources">
                            <h5>Ressources</h5>
                            <div class="resources-list">
                                <a href="#" class="resource-link">
                                    <i class="fas fa-file-pdf"></i>
                                    <span>Guide des requêtes</span>
                                </a>
                                <a href="#" class="resource-link">
                                    <i class="fas fa-video"></i>
                                    <span>Cas pratiques</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="training-stats">
                <div class="stat-card">
                    <i class="fas fa-clock"></i>
                    <div class="stat-value">${this.getTrainingProgress()}%</div>
                    <div class="stat-label">Progression formation</div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-star"></i>
                    <div class="stat-value">${this.getAverageScore()}%</div>
                    <div class="stat-label">Score moyen</div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-book"></i>
                    <div class="stat-value">${this.getModulesCompleted()}/3</div>
                    <div class="stat-label">Modules complétés</div>
                </div>
            </div>
        `;
    }

    getTrainingProgress() {
        const tests = this.userData.tests || [];
        if (tests.length === 0) return 0;
        return Math.min(100, tests.length * 25);
    }

    getAverageScore() {
        const tests = this.userData.tests || [];
        if (tests.length === 0) return 0;
        return Math.round(tests.reduce((sum, test) => sum + test.score, 0) / tests.length);
    }

    getModulesCompleted() {
        const tests = this.userData.tests || [];
        return Math.min(3, Math.floor(tests.length / 2));
    }

    loadQCMContent() {
        const qcmContent = document.getElementById('qcm-content');
        if (!qcmContent) return;

        qcmContent.innerHTML = this.getQCMHTML();
        this.attachQCMEvents();
    }

    getQCMHTML() {
        return `
            <div class="qcm-container">
                <div class="qcm-header">
                    <h2>Questionnaire Mercure V5</h2>
                    <p>Testez vos connaissances - 10 questions</p>
                    <div class="progress-container">
                        <div class="progress-bar" id="qcm-progress-bar"></div>
                    </div>
                </div>
                
                <div class="instructions">
                    <h3>Instructions :</h3>
                    <ul>
                        <li>Ce test comporte 10 questions sur Mercure V5</li>
                        <li>Choisissez la réponse correcte pour chaque question</li>
                        <li>Votre score sera enregistré dans votre progression</li>
                        <li>Vous pouvez repasser le test pour améliorer votre score</li>
                    </ul>
                </div>
                
                <form id="qcm-form">
                    ${this.generateQuestions()}
                    
                    <div class="submit-container">
                        <button type="button" class="btn btn-primary" id="submit-qcm">Soumettre le QCM</button>
                    </div>
                </form>
                
                <div class="results" id="qcm-results" style="display: none;">
                    <div class="score" id="qcm-score"></div>
                    <div id="qcm-message"></div>
                    <div id="qcm-corrections"></div>
                    <button class="btn btn-secondary" id="retry-qcm">Repasser le test</button>
                </div>
            </div>
        `;
    }

    generateQuestions() {
        const questions = [
            {
                num: 1,
                text: "Que permet le menu non contextuel dans Mercure ?",
                options: [
                    "Fusionner les cellules dans l'affichage",
                    "Effectuer des recherches sur l'ensemble de la base",
                    "Fusionner des réquisitions",
                    "Retirer les doublons contenus dans une réquisition"
                ]
            },
            {
                num: 2,
                text: "Que peut-on faire avec les menus de l'espace de travail ?",
                options: [
                    "Ajouter/supprimer une procédure",
                    "Changer les préférences de l'interface",
                    "Changer la couleur de fond",
                    "Créer un raccourci clavier"
                ]
            },
            {
                num: 3,
                text: "Dans une procédure, le menu déroulant permet de…",
                options: [
                    "Fusionner des procédures",
                    "Ajouter dossiers ou réquisitions",
                    "Copier des réquisitions",
                    "Changer les préférences"
                ]
            },
            {
                num: 4,
                text: "Sur une réquisition, quelles actions sont-elles possibles ?",
                options: [
                    "Enlever, Détruire, Fusionner des données",
                    "Créer un mot de passe",
                    "Imprimer les résultats d'une analyse",
                    "Créer des dossiers"
                ]
            },
            {
                num: 5,
                text: "Quelles sont les actions directes proposées par l'espace de travail ?",
                options: [
                    "Enregistrer des préférences",
                    "Regrouper des procédures/dossiers/réquisitions",
                    "Importer des communications",
                    "Créer des dossiers"
                ]
            }
        ];

        return questions.map(q => `
            <div class="question">
                <h3><span class="question-number">${q.num}</span>${q.text}</h3>
                <div class="options">
                    ${q.options.map((opt, index) => `
                        <div class="option">
                            <input type="radio" name="q${q.num}" id="q${q.num}${index}" value="${String.fromCharCode(97 + index)}">
                            <label for="q${q.num}${index}">${opt}</label>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('') + this.generateAdditionalQuestions();
    }

    generateAdditionalQuestions() {
        const additionalQuestions = [
            {
                num: 6,
                text: "Quelles types de données sont importables ?",
                options: [
                    "De téléphonie, banque, géolocalisation",
                    "Photos",
                    "Vidéos",
                    "Audio"
                ]
            },
            {
                num: 7,
                text: "Peut-on déplacer des réquisitions entre dossiers ?",
                options: ["Oui", "Non", "Seulement bancaires", "Seulement admin"]
            },
            {
                num: 8,
                text: "Quel format est le plus utilisé pour l'importation ?",
                options: ["PDF", "CSV", "DOC", "JPEG"]
            },
            {
                num: 9,
                text: "Lors d'un import, il est important de vérifier:",
                options: [
                    "La correspondance des colonnes",
                    "Le nombre de colonnes",
                    "Le nombre de lignes",
                    "Les identités"
                ]
            },
            {
                num: 10,
                text: "L'import en masse permet ?",
                options: [
                    "D'importer plusieurs fichiers en une seule fois",
                    "De supprimer des réquisitions en une fois",
                    "D'importer automatiquement un dossier sans vérification",
                    "De clôturer plusieurs procédures"
                ]
            }
        ];

        return additionalQuestions.map(q => `
            <div class="question">
                <h3><span class="question-number">${q.num}</span>${q.text}</h3>
                <div class="options">
                    ${q.options.map((opt, index) => `
                        <div class="option">
                            <input type="radio" name="q${q.num}" id="q${q.num}${index}" value="${String.fromCharCode(97 + index)}">
                            <label for="q${q.num}${index}">${opt}</label>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    attachTrainingEvents() {
        const resourceLinks = document.querySelectorAll('.resource-link');
        resourceLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                alert('Ressource en cours de développement');
            });
        });
    }

    attachQCMEvents() {
        const submitBtn = document.getElementById('submit-qcm');
        const retryBtn = document.getElementById('retry-qcm');
        
        if (submitBtn) {
            submitBtn.addEventListener('click', () => {
                this.submitQCM();
            });
        }
        
        if (retryBtn) {
            retryBtn.addEventListener('click', () => {
                this.retryQCM();
            });
        }

        document.addEventListener('input', (e) => {
            if (e.target.name && e.target.name.startsWith('q')) {
                this.updateQCMProgress();
            }
        });

        this.updateQCMProgress();
    }

    submitQCM() {
        let score = 0;
        const totalQuestions = Object.keys(this.correctAnswers).length;
        let correctionsHTML = '<h4>Corrections :</h4>';

        for (let i = 1; i <= totalQuestions; i++) {
            const questionName = `q${i}`;
            const selectedOption = document.querySelector(`input[name="${questionName}"]:checked`);
            
            correctionsHTML += `<p><strong>Question ${i} :</strong> `;
            
            if (selectedOption) {
                if (selectedOption.value === this.correctAnswers[questionName]) {
                    score++;
                    correctionsHTML += `<span class="correct">✓ Correct</span>`;
                } else {
                    correctionsHTML += `<span class="incorrect">✗ Incorrect</span>`;
                }
            } else {
                correctionsHTML += `<span class="incorrect">○ Non répondue</span>`;
            }
            
            correctionsHTML += '</p>';
        }

        const percentage = Math.round((score / totalQuestions) * 100);
        this.saveTestResult(percentage);

        document.getElementById('qcm-score').textContent = `Score: ${percentage}%`;
        document.getElementById('qcm-message').textContent = this.getScoreMessage(percentage);
        document.getElementById('qcm-corrections').innerHTML = correctionsHTML;
        document.getElementById('qcm-results').style.display = 'block';
    }

    getScoreMessage(score) {
        if (score >= 90) return 'Excellent ! Maîtrise parfaite de Mercure V5';
        if (score >= 70) return 'Très bien ! Bonne connaissance de Mercure V5';
        if (score >= 50) return 'Assez bien ! Bases acquises';
        return 'Révision recommandée';
    }

    saveTestResult(score) {
        if (!this.userData.tests) {
            this.userData.tests = [];
        }

        this.userData.tests.push({
            score: score,
            date: new Date().toISOString(),
            type: 'qcm'
        });

        authManager.users[this.currentUser] = this.userData;
        localStorage.setItem('mercureUsers', JSON.stringify(authManager.users));
    }

    retryQCM() {
        document.getElementById('qcm-form').reset();
        document.getElementById('qcm-results').style.display = 'none';
        document.getElementById('qcm-progress-bar').style.width = '0%';
    }

    updateQCMProgress() {
        const totalQuestions = Object.keys(this.correctAnswers).length;
        let answered = 0;

        for (let i = 1; i <= totalQuestions; i++) {
            if (document.querySelector(`input[name="q${i}"]:checked`)) {
                answered++;
            }
        }

        const progress = (answered / totalQuestions) * 100;
        const progressBar = document.getElementById('qcm-progress-bar');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
    }

    initEventListeners() {
        // Les événements sont attachés lors du chargement du contenu
    }
}

let formationManager;

document.addEventListener('DOMContentLoaded', () => {
    if (authManager && authManager.currentUser) {
        formationManager = new FormationManager();
    }
});
