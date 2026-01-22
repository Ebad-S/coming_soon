// ========================================
// Particle Animation System
// ========================================
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particleCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 80;
        this.mouse = { x: null, y: null, radius: 150 };
        
        this.init();
        this.setupEventListeners();
    }

    init() {
        this.resize();
        this.createParticles();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    setupEventListeners() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });

        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        window.addEventListener('mouseout', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
    }

    connectParticles(p1, p2) {
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 120) {
            const opacity = (1 - distance / 120) * 0.3;
            this.ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.moveTo(p1.x, p1.y);
            this.ctx.lineTo(p2.x, p2.y);
            this.ctx.stroke();
        }
    }

    updateParticles() {
        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Mouse interaction
            if (this.mouse.x !== null && this.mouse.y !== null) {
                const dx = this.mouse.x - particle.x;
                const dy = this.mouse.y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < this.mouse.radius) {
                    const force = (this.mouse.radius - distance) / this.mouse.radius;
                    particle.x -= (dx / distance) * force * 2;
                    particle.y -= (dy / distance) * force * 2;
                }
            }

            // Bounce off edges
            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.vx *= -1;
                particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
            }
            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.vy *= -1;
                particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
            }
        });
    }

    drawParticles() {
        this.particles.forEach(particle => {
            this.ctx.fillStyle = `rgba(99, 102, 241, ${particle.opacity})`;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                this.connectParticles(this.particles[i], this.particles[j]);
            }
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.updateParticles();
        this.drawConnections();
        this.drawParticles();

        requestAnimationFrame(() => this.animate());
    }
}

// ========================================
// Countdown Timer
// ========================================
class CountdownTimer {
    constructor(targetDate) {
        this.targetDate = targetDate;
        this.elements = {
            days: document.getElementById('days'),
            hours: document.getElementById('hours'),
            minutes: document.getElementById('minutes'),
            seconds: document.getElementById('seconds')
        };
        
        this.start();
    }

    start() {
        this.update();
        setInterval(() => this.update(), 1000);
    }

    update() {
        const now = new Date().getTime();
        const distance = this.targetDate - now;

        if (distance < 0) {
            this.setValues(0, 0, 0, 0);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        this.setValues(days, hours, minutes, seconds);
    }

    setValues(days, hours, minutes, seconds) {
        this.elements.days.textContent = this.formatNumber(days);
        this.elements.hours.textContent = this.formatNumber(hours);
        this.elements.minutes.textContent = this.formatNumber(minutes);
        this.elements.seconds.textContent = this.formatNumber(seconds);
        
        // Add pulse animation on seconds change
        if (seconds !== this.lastSecond) {
            this.elements.seconds.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.elements.seconds.style.transform = 'scale(1)';
            }, 200);
            this.lastSecond = seconds;
        }
    }

    formatNumber(num) {
        return num < 10 ? '0' + num : num.toString();
    }
}

// ========================================
// Email Notification Form Handler
// ========================================
class EmailNotification {
    constructor() {
        this.form = document.getElementById('notifyForm');
        this.input = document.getElementById('emailInput');
        this.successMessage = document.getElementById('successMessage');
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }

    handleSubmit() {
        const email = this.input.value.trim();
        
        if (this.validateEmail(email)) {
            // Store email in localStorage (in production, send to backend)
            this.saveEmail(email);
            
            // Show success message
            this.showSuccess();
            
            // Reset form
            this.form.reset();
        }
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    saveEmail(email) {
        // Get existing emails or initialize empty array
        let emails = JSON.parse(localStorage.getItem('notificationEmails') || '[]');
        
        // Add new email if not already present
        if (!emails.includes(email)) {
            emails.push(email);
            localStorage.setItem('notificationEmails', JSON.stringify(emails));
            console.log('Email saved:', email);
        }
    }

    showSuccess() {
        this.successMessage.classList.add('show');
        
        // Hide after 5 seconds
        setTimeout(() => {
            this.successMessage.classList.remove('show');
        }, 5000);
    }
}

// ========================================
// Scroll Animations
// ========================================
class ScrollAnimations {
    constructor() {
        this.observeElements();
    }

    observeElements() {
        const elements = document.querySelectorAll('.content > *');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(el => {
            observer.observe(el);
        });
    }
}

// ========================================
// Dynamic Background Gradient
// ========================================
class DynamicGradient {
    constructor() {
        this.angle = 135;
        this.speed = 0.2;
        this.animate();
    }

    animate() {
        this.angle += this.speed;
        if (this.angle >= 360) this.angle = 0;
        
        // Subtle gradient rotation effect
        document.body.style.background = `
            linear-gradient(${this.angle}deg, 
                #020617 0%, 
                #0f172a 50%, 
                #1e293b 100%)
        `;
        
        requestAnimationFrame(() => this.animate());
    }
}

// ========================================
// Typing Effect for Main Message
// ========================================
class TypingEffect {
    constructor(element, text, speed = 100) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.currentIndex = 0;
        
        // Save original text and clear it
        this.originalText = this.element.textContent;
        this.element.textContent = '';
        
        this.type();
    }

    type() {
        if (this.currentIndex < this.text.length) {
            this.element.textContent += this.text.charAt(this.currentIndex);
            this.currentIndex++;
            setTimeout(() => this.type(), this.speed);
        }
    }
}

// ========================================
// Initialize Everything
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particle system
    new ParticleSystem();
    
    // Set countdown target date (30 days from now as example)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);
    new CountdownTimer(targetDate.getTime());
    
    // Initialize email notification handler
    new EmailNotification();
    
    // Initialize scroll animations
    new ScrollAnimations();
    
    // Initialize dynamic gradient (optional - can be removed if too heavy)
    // new DynamicGradient();
    
    // Add typing effect to main message (optional)
    const mainMessage = document.querySelector('.main-message');
    if (mainMessage) {
        const originalText = mainMessage.textContent;
        mainMessage.textContent = '';
        setTimeout(() => {
            new TypingEffect(mainMessage, originalText, 80);
        }, 1000);
    }
    
    // Add smooth scrolling for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Log initialization
    console.log('%c🚀 Coming Soon Page Loaded!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
    console.log('%cBuilt by Serenity WebCrafts', 'color: #8b5cf6; font-size: 14px;');
});

// ========================================
// Performance Monitoring (Optional)
// ========================================
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Page loaded in ${loadTime.toFixed(2)}ms`);
});

// ========================================
// Easter Egg: Konami Code
// ========================================
(function() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Easter egg activated!
                document.body.style.animation = 'rainbow 2s linear infinite';
                console.log('🎉 Easter Egg Activated! You found the secret!');
                
                // Add rainbow animation
                const style = document.createElement('style');
                style.textContent = `
                    @keyframes rainbow {
                        0% { filter: hue-rotate(0deg); }
                        100% { filter: hue-rotate(360deg); }
                    }
                `;
                document.head.appendChild(style);
                
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
})();
