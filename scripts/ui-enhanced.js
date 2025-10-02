'use strict';
// scripts/ui-enhanced.js
class EnhancedUI {
    constructor() {
        this.initEnhancedUI();
    }

    initEnhancedUI() {
        this.observeAppSection();
        this.setupSidebarNavigation();
        this.setupMobileMenu();
        this.setupTooltips();
        this.setupSmoothAnimations();
        this.setupLoadingStates();
    }

    setupSidebarNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Retirer la classe active de tous les items
                navItems.forEach(nav => nav.classList.remove('active'));
                
                // Ajouter la classe active à l'item cliqué
                item.classList.add('active');
                
                // Changer de section
                const tabName = item.dataset.tab;
                this.switchTab(tabName);
            });
        });
    }

    switchTab(tabName) {
        // Masquer toutes les sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Afficher la section correspondante
        const targetSection = document.getElementById(tabName);
        if (targetSection) {
            targetSection.classList.add('active');
            targetSection.classList.add('fade-in');
            
            // Déclencher le chargement du contenu spécifique
            this.loadTabContent(tabName);
        }
    }

    setupMobileMenu() {
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const sidebar = document.querySelector('.sidebar');
        
        if (mobileMenuBtn && sidebar) {
            mobileMenuBtn.addEventListener('click', () => {
                sidebar.classList.toggle('mobile-open');
            });
        }
    }

    setupTooltips() {
        // Les tooltips sont gérés par CSS, mais on peut ajouter du JS pour plus de fonctionnalités
        const tooltips = document.querySelectorAll('.tooltip');
        
        tooltips.forEach(tooltip => {
            tooltip.addEventListener('click', (e) => {
                e.preventDefault();
                // Logique supplémentaire pour les tooltips si nécessaire
            });
        });
    }

    setupSmoothAnimations() {
        // Observer pour les animations au scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('slide-in-left');
                }
            });
        }, observerOptions);

        // Observer les éléments à animer
        document.querySelectorAll('.stat-card-enhanced, .card-enhanced').forEach(el => {
            observer.observe(el);
        });
    }

    setupLoadingStates() {
        // Gérer les états de chargement
        document.addEventListener('ajaxStart', () => {
            document.body.classList.add('loading');
        });

        document.addEventListener('ajaxEnd', () => {
            document.body.classList.remove('loading');
        });
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;

        // Styles pour la notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            border-left: 4px solid ${this.getNotificationColor(type)};
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            display: flex;
            align-items: center;
            gap: 1rem;
            max-width: 400px;
        `;

        document.body.appendChild(notification);

        // Auto-suppression après 5 secondes
        setTimeout(() => {
            notification.remove();
        }, 5000);

        // Bouton de fermeture
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
    }

    getNotificationIcon(type) {
        const icons = {
            'success': 'check-circle',
            'error': 'exclamation-triangle',
            'warning': 'exclamation-circle',
            'info': 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    getNotificationColor(type) {
        const colors = {
            'success': '#27ae60',
            'error': '#e74c3c',
            'warning': '#f39c12',
            'info': '#3498db'
        };
        return colors[type] || '#3498db';
    }
}

// Initialiser l'UI améliorée
let enhancedUI;

document.addEventListener('DOMContentLoaded', () => {
    enhancedUI = new EnhancedUI();
});

    observeAppSection() {/* ... */}
