// Slide navigation functionality
let currentSlide = 1;
const totalSlides = 7;

// Initialize presentation
document.addEventListener('DOMContentLoaded', function() {
    updateSlideDisplay();
    updateNavigation();
    
    // Add keyboard navigation
    document.addEventListener('keydown', handleKeyNavigation);
    
    // Add touch/swipe support for mobile
    addSwipeSupport();
    
    // Add auto-progress for demo (optional)
    // startAutoProgress();
});

// Change slide function
function changeSlide(direction) {
    const newSlide = currentSlide + direction;
    
    if (newSlide >= 1 && newSlide <= totalSlides) {
        currentSlide = newSlide;
        updateSlideDisplay();
        updateNavigation();
        updateIndicators();
    }
}

// Go to specific slide
function goToSlide(slideNumber) {
    if (slideNumber >= 1 && slideNumber <= totalSlides) {
        currentSlide = slideNumber;
        updateSlideDisplay();
        updateNavigation();
        updateIndicators();
    }
}

// Update slide display
function updateSlideDisplay() {
    // Hide all slides
    document.querySelectorAll('.slide').forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Show current slide
    const activeSlide = document.getElementById(`slide-${currentSlide}`);
    if (activeSlide) {
        activeSlide.classList.add('active');
    }
    
    // Update slide counter
    document.getElementById('current-slide').textContent = currentSlide;
    
    // Trigger animations for slide content
    triggerSlideAnimations();
}

// Update navigation buttons
function updateNavigation() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    // Disable/enable previous button
    if (currentSlide === 1) {
        prevBtn.disabled = true;
    } else {
        prevBtn.disabled = false;
    }
    
    // Disable/enable next button
    if (currentSlide === totalSlides) {
        nextBtn.disabled = true;
    } else {
        nextBtn.disabled = false;
    }
}

// Update slide indicators
function updateIndicators() {
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        if (index + 1 === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

// Trigger slide animations
function triggerSlideAnimations() {
    const activeSlide = document.querySelector('.slide.active');
    if (activeSlide) {
        // Remove and re-add animation classes
        const elements = activeSlide.querySelectorAll('.slide-content > *');
        elements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateX(30px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.6s ease-out';
                element.style.opacity = '1';
                element.style.transform = 'translateX(0)';
            }, index * 100 + 100);
        });
    }
}

// Keyboard navigation
function handleKeyNavigation(e) {
    switch (e.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
            e.preventDefault();
            changeSlide(-1);
            break;
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ': // Spacebar
            e.preventDefault();
            changeSlide(1);
            break;
        case 'Home':
            e.preventDefault();
            goToSlide(1);
            break;
        case 'End':
            e.preventDefault();
            goToSlide(totalSlides);
            break;
        case 'Escape':
            e.preventDefault();
            exitFullscreen();
            break;
        case 'f':
        case 'F':
            e.preventDefault();
            toggleFullscreen();
            break;
    }
}

// Add swipe support for touch devices
function addSwipeSupport() {
    let touchStartX = 0;
    let touchEndX = 0;
    
    const slidesWrapper = document.querySelector('.slides-wrapper');
    
    slidesWrapper.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    slidesWrapper.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const swipeDistance = touchEndX - touchStartX;
        
        if (Math.abs(swipeDistance) > swipeThreshold) {
            if (swipeDistance > 0) {
                // Swipe right - previous slide
                changeSlide(-1);
            } else {
                // Swipe left - next slide
                changeSlide(1);
            }
        }
    }
}

// Fullscreen functionality
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log('Error attempting to enable fullscreen:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

function exitFullscreen() {
    if (document.fullscreenElement) {
        document.exitFullscreen();
    }
}

// Auto-progress functionality (optional)
function startAutoProgress(intervalMs = 10000) {
    const autoProgressInterval = setInterval(() => {
        if (currentSlide < totalSlides) {
            changeSlide(1);
        } else {
            clearInterval(autoProgressInterval);
        }
    }, intervalMs);
    
    // Stop auto-progress on user interaction
    document.addEventListener('click', () => clearInterval(autoProgressInterval), { once: true });
    document.addEventListener('keydown', () => clearInterval(autoProgressInterval), { once: true });
    document.addEventListener('touchstart', () => clearInterval(autoProgressInterval), { once: true });
}

// Add click handlers for CTA buttons
document.addEventListener('DOMContentLoaded', function() {
    // Handle CTA buttons in conclusion slide
    const ctaPrimary = document.querySelector('.cta-primary');
    const ctaSecondary = document.querySelector('.cta-secondary');
    
    if (ctaPrimary) {
        ctaPrimary.addEventListener('click', function() {
            alert('Redirection vers l\'évaluation de niveau... (fonctionnalité à implémenter)');
        });
    }
    
    if (ctaSecondary) {
        ctaSecondary.addEventListener('click', function() {
            alert('Téléchargement du guide... (fonctionnalité à implémenter)');
        });
    }
    
    // Add print functionality
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
            e.preventDefault();
            window.print();
        }
    });
});

// Add smooth scrolling for slide content
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.slide-content').forEach(content => {
        content.style.scrollBehavior = 'smooth';
    });
});

// Add hover effects for interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Add hover sound effect (optional)
    const hoverElements = document.querySelectorAll('.nav-btn, .indicator, .cta-primary, .cta-secondary');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
});

// Performance optimization: Lazy load heavy content
document.addEventListener('DOMContentLoaded', function() {
    // Preload next slide for smoother transitions
    const preloadNextSlide = () => {
        if (currentSlide < totalSlides) {
            const nextSlide = document.getElementById(`slide-${currentSlide + 1}`);
            if (nextSlide) {
                // Preload images or heavy content in next slide
                const images = nextSlide.querySelectorAll('img');
                images.forEach(img => {
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                    }
                });
            }
        }
    };
    
    // Call preload function when slide changes
    document.addEventListener('slideChange', preloadNextSlide);
});

// Analytics tracking (optional)
function trackSlideView(slideNumber) {
    // Add your analytics tracking code here
    console.log(`Slide ${slideNumber} viewed`);
    
    // Example: Google Analytics
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', 'slide_view', {
    //         slide_number: slideNumber,
    //         slide_title: document.querySelector(`#slide-${slideNumber} h2`)?.textContent || 'Unknown'
    //     });
    // }
}

// Call tracking function when slide changes
const originalUpdateSlideDisplay = updateSlideDisplay;
updateSlideDisplay = function() {
    originalUpdateSlideDisplay();
    trackSlideView(currentSlide);
};

// Add presentation timer (optional)
let presentationStartTime = Date.now();

function getPresentationDuration() {
    return Math.floor((Date.now() - presentationStartTime) / 1000);
}

// Display timer in console (for development)
setInterval(() => {
    console.log(`Presentation duration: ${getPresentationDuration()}s, Current slide: ${currentSlide}`);
}, 10000);
