// Enhanced JavaScript for presentation interactivity
class PresentationEnhancer {
    constructor() {
        this.init();
    }

    init() {
        this.addProgressIndicator();
        this.enhanceAnimations();
        this.addKeyboardShortcuts();
        this.setupPollInteractivity();
        this.addSlideTransitionEffects();
    }

    addProgressIndicator() {
        // Create progress indicator
        const progressDiv = document.createElement('div');
        progressDiv.className = 'progress-indicator';
        progressDiv.textContent = '1 / 8';
        document.body.appendChild(progressDiv);

        // Update progress on slide change
        Reveal.on('slidechanged', (event) => {
            const currentSlide = event.indexh + 1;
            const totalSlides = document.querySelectorAll('.reveal .slides > section').length;
            progressDiv.textContent = `${currentSlide} / ${totalSlides}`;
        });
    }

    enhanceAnimations() {
        // Add entrance animations to elements
        Reveal.on('slidechanged', (event) => {
            const slide = event.currentSlide;
            
            // Add animations based on slide content
            const processSteps = slide.querySelectorAll('.process-step');
            processSteps.forEach((step, index) => {
                setTimeout(() => {
                    step.classList.add(index % 2 === 0 ? 'animate-left' : 'animate-right');
                }, index * 200);
            });

            // Animate statistics
            const statNumbers = slide.querySelectorAll('.stat-number');
            statNumbers.forEach((stat, index) => {
                setTimeout(() => {
                    this.animateNumber(stat);
                }, index * 300);
            });
        });
    }

    animateNumber(element) {
        const target = parseInt(element.textContent.replace(/[^\d]/g, ''));
        const duration = 1500;
        const step = target / (duration / 50);
        let current = 0;
        const suffix = element.textContent.replace(/[\d]/g, '');

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 50);
    }

    addKeyboardShortcuts() {
        document.addEventListener('keydown', (event) => {
            switch(event.key) {
                case 'h':
                    this.showHelp();
                    break;
                case 'p':
                    this.togglePresenterMode();
                    break;
                case 'f':
                    this.toggleFullscreen();
                    break;
            }
        });
    }

    setupPollInteractivity() {
        const pollOptions = document.querySelectorAll('.poll-option');
        const results = {};

        pollOptions.forEach((option, index) => {
            results[index] = 0;
            
            option.addEventListener('click', () => {
                // Visual feedback
                this.highlightOption(option);
                
                // Increment counter
                results[index]++;
                
                // Show live results after a few votes
                this.updatePollResults(results);
            });
        });
    }

    highlightOption(selectedOption) {
        document.querySelectorAll('.poll-option').forEach(option => {
            option.style.backgroundColor = '#f8f9fa';
            option.style.color = 'black';
            option.style.border = '2px solid #dee2e6';
        });
        
        selectedOption.style.backgroundColor = '#667eea';
        selectedOption.style.color = 'white';
        selectedOption.style.border = '2px solid #667eea';
        selectedOption.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            selectedOption.style.transform = 'scale(1)';
        }, 200);
    }

    updatePollResults(results) {
        const total = Object.values(results).reduce((a, b) => a + b, 0);
        if (total > 0) {
            // Could add real-time results visualization here
            console.log('Poll Results:', results);
        }
    }

    addSlideTransitionEffects() {
        Reveal.on('slidechanged', (event) => {
            // Add slide-specific effects
            const slideIndex = event.indexh;
            
            switch(slideIndex) {
                case 0: // Title slide
                    this.addParticleEffect();
                    break;
                case 1: // Poll slide
                    this.resetPoll();
                    break;
                case 2: // Process slide
                    this.animateProcessFlow();
                    break;
            }
        });
    }

    addParticleEffect() {
        // Simple particle effect for title slide
        const particles = [];
        const canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '999';
        document.body.appendChild(canvas);
        
        // Particle animation logic would go here
        setTimeout(() => {
            document.body.removeChild(canvas);
        }, 3000);
    }

    resetPoll() {
        document.querySelectorAll('.poll-option').forEach(option => {
            option.style.backgroundColor = '#f8f9fa';
            option.style.color = 'black';
            option.style.border = '2px solid #dee2e6';
            option.style.transform = 'scale(1)';
        });
    }

    animateProcessFlow() {
        const arrows = document.querySelectorAll('.process-arrow');
        arrows.forEach((arrow, index) => {
            setTimeout(() => {
                arrow.style.animation = 'bounce 0.5s ease-in-out';
            }, (index + 1) * 1000);
        });
    }

    showHelp() {
        const helpText = `
Raccourcis clavier:
- ← → : Navigation
- F : Plein écran
- P : Mode présentateur
- H : Aide
- Esc : Sortir du plein écran
        `;
        alert(helpText);
    }

    togglePresenterMode() {
        // Toggle presenter notes visibility
        const notes = document.querySelectorAll('.notes');
        notes.forEach(note => {
            note.style.display = note.style.display === 'block' ? 'none' : 'block';
        });
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PresentationEnhancer();
});

// Add some CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
        40% { transform: translateY(-10px); }
        60% { transform: translateY(-5px); }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .pulse {
        animation: pulse 2s infinite;
    }
`;
document.head.appendChild(style);
