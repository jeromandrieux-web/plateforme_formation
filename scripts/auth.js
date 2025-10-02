'use strict';
// Gestionnaire d'authentification simplifié
class AuthManager {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('mercureUsers')) || {};
        this.currentUser = localStorage.getItem('currentUser') || null;
        this.initEventListeners();
    }

    initEventListeners() {
        // Login
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Register
        document.getElementById('register-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // Navigation login/register
        document.getElementById('show-register').addEventListener('click', (e) => {
            e.preventDefault();
            this.showRegisterForm();
        });

        document.getElementById('show-login').addEventListener('click', (e) => {
            e.preventDefault();
            this.showLoginForm();
        });

        // Logout
        document.getElementById('logout-btn').addEventListener('click', () => {
            this.handleLogout();
        });
    }

    handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (this.users[username] && this.users[username].password === password) {
            this.currentUser = username;
            localStorage.setItem('currentUser', username);
            this.showApp();
            alert('Connexion réussie!');
        } else {
            alert('Nom d\'utilisateur ou mot de passe incorrect');
        }
    }

    handleRegister() {
        const username = document.getElementById('reg-username').value;
        const password = document.getElementById('reg-password').value;
        const email = document.getElementById('reg-email').value;

        if (this.users[username]) {
            alert('Ce nom d\'utilisateur est déjà pris');
            return;
        }

        this.users[username] = {
            password: password,
            email: email,
            joinDate: new Date().toISOString(),
            tests: [],
            operations: {
                investigations: { open: 0, closed: 0 },
                dataProcessed: { fadettes: 0, bornages: 0, extractions: 0 },
                analyses: { requetes: 0, correlations: 0 }
            }
        };

        localStorage.setItem('mercureUsers', JSON.stringify(this.users));
        alert('Compte créé avec succès!');
        this.showLoginForm();
    }

    showLoginForm() {
        document.getElementById('login-section').style.display = 'flex';
        document.getElementById('register-section').style.display = 'none';
        document.getElementById('app-section').style.display = 'none';
    }

    showRegisterForm() {
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('register-section').style.display = 'flex';
        document.getElementById('app-section').style.display = 'none';
    }

    showApp() {
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('register-section').style.display = 'none';
        document.getElementById('app-section').style.display = 'block';
        this.updateUserInterface();
    }

    updateUserInterface() {
        if (this.currentUser) {
            const firstLetter = this.currentUser.charAt(0).toUpperCase();
            document.getElementById('user-avatar').textContent = firstLetter;
            document.getElementById('user-name').textContent = this.currentUser;
        }
    }

    handleLogout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.showLoginForm();
    }
}

// Démarrer l'application
let authManager;

document.addEventListener('DOMContentLoaded', () => {
    authManager = new AuthManager();
    
    // Afficher le login par défaut
    authManager.showLoginForm();
});
