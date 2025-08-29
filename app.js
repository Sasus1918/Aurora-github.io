// Aurora - Interactive functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initAuroraEffects();
    initProjectCards();
    initScrollAnimations();
    initDynamicTitle();
});

// Aurora background effects
function initAuroraEffects() {
    // Create floating aurora particles
    createAuroraParticles();
    
    // Add subtle mouse movement effect to aurora glow
    const auroraGlow = document.querySelector('.aurora-glow');
    document.addEventListener('mousemove', (e) => {
        const mouseX = (e.clientX / window.innerWidth) * 100;
        const mouseY = (e.clientY / window.innerHeight) * 100;
        
        if (auroraGlow) {
            auroraGlow.style.transform = `translate(calc(-50% + ${(mouseX - 50) * 0.05}px), calc(-50% + ${(mouseY - 50) * 0.05}px))`;
        }
    });
}

// Create subtle floating particles for aurora effect
function createAuroraParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'aurora-particles';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    document.body.appendChild(particleContainer);
    
    // Create individual particles
    for (let i = 0; i < 15; i++) {
        createParticle(particleContainer, i);
    }
}

function createParticle(container, index) {
    const particle = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const initialX = Math.random() * window.innerWidth;
    const initialY = Math.random() * window.innerHeight;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 8;
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, rgba(176, 133, 199, 0.4), transparent);
        border-radius: 50%;
        left: ${initialX}px;
        top: ${initialY}px;
        animation: float-particle ${duration}s linear infinite ${delay}s;
    `;
    
    // Add keyframes for particle animation if not already added
    if (!document.getElementById('particle-styles')) {
        const style = document.createElement('style');
        style.id = 'particle-styles';
        style.textContent = `
            @keyframes float-particle {
                0% {
                    transform: translateY(0px) translateX(0px);
                    opacity: 0;
                }
                10% {
                    opacity: 0.4;
                }
                90% {
                    opacity: 0.4;
                }
                100% {
                    transform: translateY(-100vh) translateX(30px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    container.appendChild(particle);
}

// Enhanced project card interactions
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
        // Add entrance animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = `
                0 15px 30px rgba(0, 0, 0, 0.2),
                0 0 20px rgba(176, 133, 199, 0.1)
            `;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
        
        // Ensure project links work properly
        const projectLink = card.querySelector('.project-link');
        if (projectLink) {
            // Remove any event listeners that might interfere
            projectLink.addEventListener('click', function(e) {
                // Let the browser handle the link naturally
                console.log('Opening project:', this.href);
            });
        }
    });
}

// Scroll-triggered animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateElement(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    document.querySelectorAll('.project-card, .stem-card, .intro-text, .section-title').forEach(el => {
        observer.observe(el);
    });
}

// Animate elements on scroll
function animateElement(element) {
    if (element.classList.contains('project-card') || element.classList.contains('stem-card')) {
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    } else if (element.classList.contains('intro-text') || element.classList.contains('section-title')) {
        element.style.transition = 'opacity 0.8s ease';
        element.style.opacity = '1';
    }
}

// Add dynamic title effect
function initDynamicTitle() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        // Add subtle glow animation
        let glowIntensity = 0;
        let increasing = true;
        
        setInterval(() => {
            if (increasing) {
                glowIntensity += 0.3;
                if (glowIntensity >= 6) increasing = false;
            } else {
                glowIntensity -= 0.3;
                if (glowIntensity <= 0) increasing = true;
            }
            
            heroTitle.style.textShadow = `
                0 0 ${glowIntensity}px rgba(176, 133, 199, 0.3),
                0 0 ${glowIntensity * 1.5}px rgba(176, 133, 199, 0.1)
            `;
        }, 150);
    }
}

// Initialize on page load
window.addEventListener('load', () => {
    // Trigger initial animations for visible elements
    setTimeout(() => {
        const visibleCards = document.querySelectorAll('.project-card, .stem-card');
        visibleCards.forEach((card, index) => {
            setTimeout(() => {
                animateElement(card);
            }, index * 100);
        });
        
        // Animate intro text
        const introText = document.querySelector('.intro-text');
        if (introText) {
            animateElement(introText);
        }
    }, 500);
});

// Add smooth fade-in for the entire page
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});