// Global variables
let currentSlideIndex = 0;
const totalSlides = 7;

// Initialize presentation
document.addEventListener('DOMContentLoaded', function() {
    initializePresentation();
    initializeChart();
    animateStatNumbers();
    initializeKeyboardNavigation();
    animateProcessSteps();
});

function initializePresentation() {
    updateSlideDisplay();
    updateProgressBar();
    updateNavButtons();
}

function changeSlide(direction) {
    const newIndex = currentSlideIndex + direction;
    
    if (newIndex >= 0 && newIndex < totalSlides) {
        // Hide current slide
        const currentSlide = document.getElementById(`slide${currentSlideIndex + 1}`);
        currentSlide.classList.remove('active');
        
        // Update index
        currentSlideIndex = newIndex;
        
        // Show new slide
        const newSlide = document.getElementById(`slide${currentSlideIndex + 1}`);
        newSlide.classList.add('active');
        
        // Update UI
        updateSlideDisplay();
        updateProgressBar();
        updateNavButtons();
        
        // Trigger animations for specific slides
        triggerSlideAnimations();
    }
}

function updateSlideDisplay() {
    document.getElementById('currentSlide').textContent = currentSlideIndex + 1;
    document.getElementById('totalSlides').textContent = totalSlides;
}

function updateProgressBar() {
    const progressPercentage = ((currentSlideIndex + 1) / totalSlides) * 100;
    document.getElementById('progressFill').style.width = progressPercentage + '%';
}

function updateNavButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = currentSlideIndex === 0;
    nextBtn.disabled = currentSlideIndex === totalSlides - 1;
}

function initializeKeyboardNavigation() {
    document.addEventListener('keydown', function(event) {
        switch(event.key) {
            case 'ArrowLeft':
            case 'ArrowUp':
                changeSlide(-1);
                break;
            case 'ArrowRight':
            case 'ArrowDown':
            case ' ':
                changeSlide(1);
                break;
            case 'Home':
                goToSlide(0);
                break;
            case 'End':
                goToSlide(totalSlides - 1);
                break;
            case 'Escape':
                toggleFullscreen();
                break;
        }
    });
}

function goToSlide(slideIndex) {
    if (slideIndex >= 0 && slideIndex < totalSlides) {
        const currentSlide = document.getElementById(`slide${currentSlideIndex + 1}`);
        currentSlide.classList.remove('active');
        
        currentSlideIndex = slideIndex;
        
        const newSlide = document.getElementById(`slide${currentSlideIndex + 1}`);
        newSlide.classList.add('active');
        
        updateSlideDisplay();
        updateProgressBar();
        updateNavButtons();
        triggerSlideAnimations();
    }
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

// Statistics animation
function animateStatNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        const duration = 2000;
        const stepTime = duration / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current);
        }, stepTime);
    });
}

// Chart initialization
function initializeChart() {
    const ctx = document.getElementById('statsChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Méthode Traditionnelle', 'Méthode Mixte', 'Auto-apprentissage'],
            datasets: [{
                data: [30, 55, 15],
                backgroundColor: [
                    '#ff6b6b',
                    '#4ecdc4',
                    '#45b7d1'
                ],
                borderWidth: 3,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: {
                            size: 14
                        }
                    }
                },
                title: {
                    display: true,
                    text: 'Efficacité des Méthodes d\'Apprentissage',
                    font: {
                        size: 16,
                        weight: 'bold'
                    },
                    padding: 20
                }
            }
        }
    });
}

// Process steps animation
function animateProcessSteps() {
    const processSteps = document.querySelectorAll('.process-step');
    
    processSteps.forEach((step, index) => {
        step.style.setProperty('--step', index);
        step.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
        });
        step.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
        });
    });
}

// Trigger slide-specific animations
function triggerSlideAnimations() {
    switch(currentSlideIndex) {
        case 0: // Slide 1
            setTimeout(animateStatNumbers, 300);
            break;
        case 1: // Slide 2
            animateProcessSteps();
            break;
        case 2: // Slide 3
            animateSMARTItems();
            break;
        case 4: // Slide 5
            animateCaseStudies();
            break;
        case 5: // Slide 6
            animateTimeline();
            break;
        case 6: // Slide 7
            animateConclusion();
            break;
    }
}

function animateSMARTItems() {
    const smartItems = document.querySelectorAll('.smart-item');
    smartItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.animation = 'slideIn 0.5s ease-out forwards';
        }, index * 100);
    });
}

function animateCaseStudies() {
    const caseStudies = document.querySelectorAll('.case-study');
    caseStudies.forEach((study, index) => {
        setTimeout(() => {
            study.style.animation = 'slideIn 0.5s ease-out forwards';
        }, index * 200);
    });
}

function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.animation = 'slideIn 0.5s ease-out forwards';
        }, index * 300);
    });
}

function animateConclusion() {
    const pointItems = document.querySelectorAll('.point-item');
    pointItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.animation = 'slideIn 0.5s ease-out forwards';
        }, index * 150);
    });
}

// Touch/swipe support for mobile
let startX = 0;
let startY = 0;

document.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
});

document.addEventListener('touchend', function(e) {
    if (!startX || !startY) return;
    
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    
    const diffX = startX - endX;
    const diffY = startY - endY;
    
    // Horizontal swipe detection
    if (Math.abs(diffX) > Math.abs(diffY)) {
        if (Math.abs(diffX) > 50) { // Minimum swipe distance
            if (diffX > 0) {
                // Swipe left - next slide
                changeSlide(1);
            } else {
                // Swipe right - previous slide
                changeSlide(-1);
            }
        }
    }
    
    startX = 0;
    startY = 0;
});

// Presentation controls
function startPresentation() {
    document.body.requestFullscreen?.();
    goToSlide(0);
}

function endPresentation() {
    document.exitFullscreen?.();
    goToSlide(0);
}

// Auto-advance presentation (optional)
let autoAdvance = false;
let autoAdvanceTimer = null;

function toggleAutoAdvance() {
    autoAdvance = !autoAdvance;
    
    if (autoAdvance) {
        autoAdvanceTimer = setInterval(() => {
            if (currentSlideIndex < totalSlides - 1) {
                changeSlide(1);
            } else {
                autoAdvance = false;
                clearInterval(autoAdvanceTimer);
            }
        }, 10000); // 10 seconds per slide
    } else {
        clearInterval(autoAdvanceTimer);
    }
}

// Add click handlers for CTA buttons
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.cta-btn');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent.includes('Commencer')) {
                alert('Redirection vers la page d\'inscription...');
            } else if (this.textContent.includes('Consultation')) {
                alert('Ouverture du calendrier de rendez-vous...');
            }
        });
    });
});

// Slide indicators (dots navigation)
function createSlideIndicators() {
    const indicatorsContainer = document.createElement('div');
    indicatorsContainer.className = 'slide-indicators';
    indicatorsContainer.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: 10px;
        z-index: 1000;
    `;
    
    for (let i = 0; i < totalSlides; i++) {
        const indicator = document.createElement('button');
        indicator.className = 'slide-indicator';
        indicator.style.cssText = `
            width: 12px;
            height: 12px;
            border-radius: 50%;
            border: none;
            background: rgba(255, 255, 255, 0.5);
            cursor: pointer;
            transition: all 0.3s ease;
        `;
        
        if (i === 0) {
            indicator.style.background = 'rgba(255, 255, 255, 1)';
        }
        
        indicator.addEventListener('click', () => goToSlide(i));
        indicatorsContainer.appendChild(indicator);
    }
    
    document.body.appendChild(indicatorsContainer);
    
    // Update indicators when slide changes
    const originalChangeSlide = changeSlide;
    changeSlide = function(direction) {
        originalChangeSlide(direction);
        updateIndicators();
    };
    
    function updateIndicators() {
        const indicators = document.querySelectorAll('.slide-indicator');
        indicators.forEach((indicator, index) => {
            if (index === currentSlideIndex) {
                indicator.style.background = 'rgba(255, 255, 255, 1)';
            } else {
                indicator.style.background = 'rgba(255, 255, 255, 0.5)';
            }
        });
    }
}

// Initialize slide indicators
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(createSlideIndicators, 100);
});

// Print support
function printPresentation() {
    window.print();
}

// Export functionality (basic)
function exportToHTML() {
    const presentationHTML = document.documentElement.outerHTML;
    const blob = new Blob([presentationHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'presentation-amelioration-linguistique.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
