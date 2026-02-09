// Main Application Logic
class NeuroVisionApp {
    constructor() {
        this.isDarkMode = true;
        this.isInitialized = false;
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.setupThemeToggle();
        this.setupSmoothScrolling();
        this.setupIntersectionObserver();
        this.setupNeuralEffects();
    }
    
    setupEventListeners() {
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });
        
        // Navigation smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
        
        // Parallax effect on scroll
        window.addEventListener('scroll', () => {
            this.handleParallax();
        });
    }
    
    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }
    
    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        document.body.classList.toggle('light-theme');
        
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.textContent = this.isDarkMode ? '🌙' : '☀️';
        
        // Update neural network colors
        if (neuralNetwork) {
            this.updateNeuralColors();
        }
    }
    
    updateNeuralColors() {
        // Update neuron colors based on theme
        const colors = this.isDarkMode ? 
            [0x00ff88, 0xff006e, 0x0088ff] : 
            [0x0066cc, 0xcc0000, 0x00cc66];
        
        neuralNetwork.neurons.forEach((neuron, index) => {
            const color = colors[index % colors.length];
            neuron.material.color.setHex(color);
        });
    }
    
    setupSmoothScrolling() {
        // Add smooth reveal animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal');
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.glass-card, .hero-content').forEach(el => {
            observer.observe(el);
        });
    }
    
    setupIntersectionObserver() {
        // Lazy load charts when in view
        const chartObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.isInitialized) {
                    this.isInitialized = true;
                    initializeCharts();
                }
            });
        });
        
        const dashboard = document.getElementById('dashboard');
        if (dashboard) {
            chartObserver.observe(dashboard);
        }
    }
    
    setupNeuralEffects() {
        // Add floating particles effect
        this.createFloatingParticles();
        
        // Add neural pulse effect
        this.createNeuralPulse();
    }
    
    createFloatingParticles() {
        const particleCount = 50;
        const particles = [];
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'neural-particle';
            particle.style.cssText = `
                position: fixed;
                width: 2px;
                height: 2px;
                background: #00ff88;
                border-radius: 50%;
                pointer-events: none;
                z-index: -1;
                opacity: 0.5;
            `;
            
            document.body.appendChild(particle);
            particles.push({
                element: particle,
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5
            });
        }
        
        // Animate particles
        const animateParticles = () => {
            particles.forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around screen
                if (particle.x < 0) particle.x = window.innerWidth;
                if (particle.x > window.innerWidth) particle.x = 0;
                if (particle.y < 0) particle.y = window.innerHeight;
                if (particle.y > window.innerHeight) particle.y = 0;
                
                particle.element.style.left = particle.x + 'px';
                particle.element.style.top = particle.y + 'px';
            });
            
            requestAnimationFrame(animateParticles);
        };
        
        animateParticles();
    }
    
    createNeuralPulse() {
        // Create pulsing neural connections
        const createPulse = (x, y) => {
            const pulse = document.createElement('div');
            pulse.className = 'neural-pulse';
            pulse.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                width: 20px;
                height: 20px;
                border: 2px solid #00ff88;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
            `;
            
            document.body.appendChild(pulse);
            
            // Animate pulse
            pulse.animate([
                { transform: 'scale(1)', opacity: 1 },
                { transform: 'scale(4)', opacity: 0 }
            ], {
                duration: 1000,
                easing: 'ease-out'
            }).onfinish = () => pulse.remove();
        };
        
        // Add click effect
        document.addEventListener('click', (e) => {
            createPulse(e.clientX, e.clientY);
        });
    }
    
    handleParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.neural-particle');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }
    
    // Performance monitoring
    monitorPerformance() {
        if ('performance' in window) {
            window.addEventListener('load', () => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart);
            });
        }
    }
    
    // Accessibility features
    setupAccessibility() {
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });
        
        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });
        
        // Screen reader support
        const srAnnouncements = document.createElement('div');
        srAnnouncements.setAttribute('aria-live', 'polite');
        srAnnouncements.setAttribute('aria-atomic', 'true');
        srAnnouncements.className = 'sr-only';
        document.body.appendChild(srAnnouncements);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new NeuroVisionApp();
    app.monitorPerformance();
    app.setupAccessibility();
});

// Service Worker Registration (for PWA)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').then(registration => {
            console.log('SW registered: ', registration);
        }).catch(registrationError => {
            console.log('SW registration failed: ', registrationError);
        });
    });
}
