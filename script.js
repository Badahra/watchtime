// Configuration des montres pour la personnalisation
const watchConfig = {
    classic: {
        name: 'Classique',
        basePrice: 2850,
        images: {
            black: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            white: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            blue: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            green: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        }
    },
    sport: {
        name: 'Sport',
        basePrice: 3200,
        images: {
            black: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            white: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            blue: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            green: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        }
    },
    minimalist: {
        name: 'Minimaliste',
        basePrice: 1950,
        images: {
            black: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            white: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            blue: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            green: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        }
    }
};

// État actuel de la personnalisation
let currentCustomization = {
    model: 'classic',
    color: 'black',
    bracelet: 'leather'
};

// État des prix des bracelets
const braceletPrices = {
    leather: 0,
    steel: 150,
    rubber: 50
};

// Initialisation du site
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeCustomization();
    initializeAnimations();
    initializeForms();
    initializeScrollEffects();
});

// Navigation mobile
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle du menu mobile
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fermer le menu lors du clic sur un lien
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navigation smooth scroll
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Ajustement pour la navbar fixe
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Changement de style de la navbar au scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Système de personnalisation
function initializeCustomization() {
    const modelButtons = document.querySelectorAll('[data-model]');
    const colorButtons = document.querySelectorAll('[data-color]');
    const braceletButtons = document.querySelectorAll('[data-bracelet]');
    const previewImage = document.getElementById('preview-image');
    const selectionSummary = document.getElementById('selection-summary');
    const priceDisplay = document.querySelector('.price');

    // Gestion des boutons de modèle
    modelButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            modelButtons.forEach(btn => btn.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Mettre à jour l'état
            currentCustomization.model = this.getAttribute('data-model');
            
            // Mettre à jour l'interface
            updateCustomization();
        });
    });

    // Gestion des boutons de couleur
    colorButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            colorButtons.forEach(btn => btn.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Mettre à jour l'état
            currentCustomization.color = this.getAttribute('data-color');
            
            // Mettre à jour l'interface
            updateCustomization();
        });
    });

    // Gestion des boutons de bracelet
    braceletButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            braceletButtons.forEach(btn => btn.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Mettre à jour l'état
            currentCustomization.bracelet = this.getAttribute('data-bracelet');
            
            // Mettre à jour l'interface
            updateCustomization();
        });
    });

    // Fonction de mise à jour de l'interface
    function updateCustomization() {
        const config = watchConfig[currentCustomization.model];
        const braceletPrice = braceletPrices[currentCustomization.bracelet];
        const totalPrice = config.basePrice + braceletPrice;

        // Mettre à jour l'image
        if (previewImage) {
            previewImage.src = config.images[currentCustomization.color];
            previewImage.style.opacity = '0';
            setTimeout(() => {
                previewImage.style.opacity = '1';
            }, 150);
        }

        // Mettre à jour le résumé
        if (selectionSummary) {
            const modelName = config.name;
            const colorName = getColorName(currentCustomization.color);
            const braceletName = getBraceletName(currentCustomization.bracelet);
            selectionSummary.textContent = `Modèle ${modelName} - Cadran ${colorName} - Bracelet ${braceletName}`;
        }

        // Mettre à jour le prix
        if (priceDisplay) {
            priceDisplay.textContent = `€${totalPrice.toLocaleString()}`;
        }
    }

    // Fonctions utilitaires pour les noms
    function getColorName(color) {
        const colorNames = {
            black: 'Noir',
            white: 'Blanc',
            blue: 'Bleu',
            green: 'Vert'
        };
        return colorNames[color] || color;
    }

    function getBraceletName(bracelet) {
        const braceletNames = {
            leather: 'Cuir',
            steel: 'Acier',
            rubber: 'Caoutchouc'
        };
        return braceletNames[bracelet] || bracelet;
    }

    // Initialiser l'interface
    updateCustomization();
}

// Animations au scroll
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observer les éléments à animer
    const animatedElements = document.querySelectorAll('.watch-card, .testimonial-card, .stat, .about-image');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Animation des statistiques
    const stats = document.querySelectorAll('.stat h3');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => statsObserver.observe(stat));
}

// Animation des compteurs
function animateCounter(element) {
    const target = parseInt(element.textContent.replace(/\D/g, ''));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (element.textContent.includes('+')) {
            element.textContent = Math.floor(current).toLocaleString() + '+';
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Effets de scroll
function initializeScrollEffects() {
    // Parallax effect pour la section héro
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const watchFloat = document.querySelector('.watch-float');
        
        if (hero && watchFloat) {
            const rate = scrolled * -0.5;
            watchFloat.style.transform = `translateY(${rate}px)`;
        }
    });

    // Effet de révélation au scroll pour les sections
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// Gestion des formulaires
function initializeForms() {
    // Formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupération des données
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simulation d'envoi
            showNotification('Message envoyé avec succès !', 'success');
            this.reset();
        });
    }

    // Formulaire newsletter
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            // Simulation d'inscription
            showNotification('Inscription à la newsletter réussie !', 'success');
            this.reset();
        });
    }

    // Boutons "Voir Détails" des montres
    const detailButtons = document.querySelectorAll('.watch-card .btn-outline');
    detailButtons.forEach(button => {
        button.addEventListener('click', function() {
            const watchName = this.closest('.watch-card').querySelector('h3').textContent;
            showNotification(`Détails de ${watchName} - Fonctionnalité à venir`, 'info');
        });
    });

    // Bouton "Commander Maintenant"
    const orderButton = document.querySelector('.customization-summary .btn-primary');
    if (orderButton) {
        orderButton.addEventListener('click', function() {
            const summary = document.getElementById('selection-summary').textContent;
            showNotification(`Commande pour ${summary} - Redirection vers le panier...`, 'success');
        });
    }
}

// Système de notifications
function showNotification(message, type = 'info') {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Styles pour la notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;

    // Ajouter au DOM
    document.body.appendChild(notification);

    // Animation d'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Gestion de la fermeture
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });

    // Auto-fermeture après 5 secondes
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Amélioration de l'accessibilité
function initializeAccessibility() {
    // Gestion du focus pour la navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--secondary-color)';
            this.style.outlineOffset = '2px';
        });
        
        link.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });

    // Gestion du clavier pour la personnalisation
    const optionButtons = document.querySelectorAll('.option-btn, .color-btn');
    optionButtons.forEach(button => {
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// Initialisation de l'accessibilité
document.addEventListener('DOMContentLoaded', initializeAccessibility);

// Gestion du mode sombre (optionnel)
function initializeDarkMode() {
    const darkModeToggle = document.createElement('button');
    darkModeToggle.innerHTML = '🌙';
    darkModeToggle.className = 'dark-mode-toggle';
    darkModeToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: var(--secondary-color);
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;

    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        this.innerHTML = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    });

    document.body.appendChild(darkModeToggle);
}

// Initialisation du mode sombre
document.addEventListener('DOMContentLoaded', initializeDarkMode);

// Styles CSS pour le mode sombre
const darkModeStyles = `
    .dark-mode {
        --text-dark: #ffffff;
        --text-light: #a1a1aa;
        --text-white: #1a1a1a;
        --bg-light: #1a1a1a;
        --bg-dark: #ffffff;
        --border-color: #374151;
    }
    
    .dark-mode .navbar {
        background: rgba(26, 26, 26, 0.95);
    }
    
    .dark-mode .watch-card,
    .dark-mode .testimonial-card,
    .dark-mode .customization-summary {
        background: #262626;
        border: 1px solid #374151;
    }
`;

// Ajouter les styles du mode sombre
const styleSheet = document.createElement('style');
styleSheet.textContent = darkModeStyles;
document.head.appendChild(styleSheet);

// Performance et optimisation
function optimizePerformance() {
    // Lazy loading des images
    const images = document.querySelectorAll('img[src]');
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        if (img.dataset.src) {
            imageObserver.observe(img);
        }
    });

    // Debounce pour les événements de scroll
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(() => {
            // Actions à effectuer après l'arrêt du scroll
        }, 100);
    });
}

// Initialisation des optimisations
document.addEventListener('DOMContentLoaded', optimizePerformance);
