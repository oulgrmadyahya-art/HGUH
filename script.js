// Variables globales
let currentSlide = 1;
const totalSlides = 7;

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    updateSlideCounter();
    updateNavButtons();
    
    // Gestion des touches du clavier
    document.addEventListener('keydown', function(e) {
        switch(e.key) {
            case 'ArrowLeft':
                previousSlide();
                break;
            case 'ArrowRight':
                nextSlide();
                break;
            case 'Home':
                goToSlide(1);
                break;
            case 'End':
                goToSlide(totalSlides);
                break;
        }
    });
});

// Navigation entre slides
function nextSlide() {
    if (currentSlide < totalSlides) {
        goToSlide(currentSlide + 1);
    }
}

function previousSlide() {
    if (currentSlide > 1) {
        goToSlide(currentSlide - 1);
    }
}

function goToSlide(slideNumber) {
    if (slideNumber >= 1 && slideNumber <= totalSlides) {
        // Cacher le slide actuel
        document.getElementById(`slide${currentSlide}`).classList.remove('active');
        
        // Afficher le nouveau slide
        currentSlide = slideNumber;
        document.getElementById(`slide${currentSlide}`).classList.add('active');
        
        // Mettre à jour l'interface
        updateSlideCounter();
        updateNavButtons();
        
        // Déclencher des animations spécifiques si nécessaire
        triggerSlideAnimations(currentSlide);
    }
}

function updateSlideCounter() {
    document.getElementById('currentSlide').textContent = currentSlide;
    document.getElementById('totalSlides').textContent = totalSlides;
}

function updateNavButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = (currentSlide === 1);
    nextBtn.disabled = (currentSlide === totalSlides);
}

// Animations spécifiques par slide
function triggerSlideAnimations(slideNumber) {
    switch(slideNumber) {
        case 1:
            animateStatistics();
            break;
        case 2:
            animateProcessSteps();
            break;
        case 3:
            animateSMARTItems();
            break;
        case 4:
            animateTableRows();
            break;
        case 5:
            animateCaseStudies();
            break;
        case 6:
            animateTimeline();
            break;
        case 7:
            animateConclusion();
            break;
    }
}

// Animations pour le slide 1 (statistiques)
function animateStatistics() {
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Animations pour le slide 2 (processus)
function animateProcessSteps() {
    const steps = document.querySelectorAll('.process-step');
    steps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = 'translateX(-30px)';
        
        setTimeout(() => {
            step.style.transition = 'all 0.5s ease';
            step.style.opacity = '1';
            step.style.transform = 'translateX(0)';
        }, index * 300);
    });
    
    // Animer les flèches
    const arrows = document.querySelectorAll('.process-arrow');
    arrows.forEach((arrow, index) => {
        arrow.style.opacity = '0';
        setTimeout(() => {
            arrow.style.transition = 'opacity 0.3s ease';
            arrow.style.opacity = '1';
        }, (index + 1) * 300 + 150);
    });
}

// Animations pour le slide 3 (SMART)
function animateSMARTItems() {
    const smartItems = document.querySelectorAll('.smart-item');
    smartItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 150);
    });
}

// Animations pour le slide 4 (tableau)
function animateTableRows() {
    const rows = document.querySelectorAll('.methods-table tbody tr');
    rows.forEach((row, index) => {
        row.style.opacity = '0';
        row.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            row.style.transition = 'all 0.4s ease';
            row.style.opacity = '1';
            row.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Animations pour le slide 5 (études de cas)
function animateCaseStudies() {
    const cases = document.querySelectorAll('.case-study');
    cases.forEach((caseStudy, index) => {
        caseStudy.style.opacity = '0';
        caseStudy.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            caseStudy.style.transition = 'all 0.6s ease';
            caseStudy.style.opacity = '1';
            caseStudy.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Animations pour le slide 6 (timeline)
function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 150);
    });
}

// Animations pour le slide 7 (conclusion)
function animateConclusion() {
    const takeaways = document.querySelectorAll('.takeaway-item');
    takeaways.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 150);
    });
    
    // Animer la formule du succès
    setTimeout(() => {
        const formula = document.querySelector('.formula');
        if (formula) {
            formula.style.opacity = '0';
            formula.style.transform = 'scale(0.9)';
            formula.style.transition = 'all 0.8s ease';
            
            setTimeout(() => {
                formula.style.opacity = '1';
                formula.style.transform = 'scale(1)';
            }, 100);
        }
    }, 800);
}

// Fonction utilitaire pour réinitialiser les animations
function resetAnimations() {
    const elements = document.querySelectorAll('[style*="opacity"], [style*="transform"]');
    elements.forEach(el => {
        el.style.opacity = '';
        el.style.transform = '';
        el.style.transition = '';
    });
}

// Gestion du plein écran
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log(`Erreur lors du passage en plein écran: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

// Ajout des raccourcis clavier supplémentaires
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'f':
        case 'F':
            toggleFullscreen();
            break;
        case 'r':
        case 'R':
            resetAnimations();
            triggerSlideAnimations(currentSlide);
            break;
    }
});

// Navigation par clic sur les éléments
document.addEventListener('click', function(e) {
    // Navigation par clic sur les côtés de l'écran
    const clickX = e.clientX;
    const screenWidth = window.innerWidth;
    
    if (clickX < screenWidth * 0.1) {
        previousSlide();
    } else if (clickX > screenWidth * 0.9) {
        nextSlide();
    }
});

// Gestion du redimensionnement de la fenêtre
window.addEventListener('resize', function() {
    // Réajuster les éléments si nécessaire
    updateSlideLayout();
});

function updateSlideLayout() {
    // Fonction pour ajuster la mise en page en cas de redimensionnement
    // Utile pour les éléments qui nécessitent un calcul de taille
}

// Initialiser les animations au chargement
window.addEventListener('load', function() {
    setTimeout(() => {
        triggerSlideAnimations(currentSlide);
    }, 500);
});

// Export des fonctions principales pour utilisation externe
window.presentationAPI = {
    nextSlide,
    previousSlide,
    goToSlide,
    toggleFullscreen,
    getCurrentSlide: () => currentSlide,
    getTotalSlides: () => totalSlides
};
