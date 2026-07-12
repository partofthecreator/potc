/**
 * POTC - Official Links Hub Interactive Features
 */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initTiltEffect();
    initCopyButtons();
});

/* ==========================================================================
   1. Interactive Particles Canvas Background
   ========================================================================== */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    // Track mouse position
    const mouse = {
        x: null,
        y: null,
        radius: 120 // Radius of interaction
    };
    
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    // Re-adjust on resize
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        createParticles();
    });
    
    // Particle Class
    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 1.5 + 0.5; // Small stars
            this.baseX = x;
            this.baseY = y;
            this.density = (Math.random() * 15) + 5;
            
            // Random direction vectors
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
        }
        
        draw() {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
        }
        
        update() {
            // Drift organically
            this.x += this.vx;
            this.y += this.vy;
            
            // Bounce off edges
            if (this.x < 0 || this.x > width) this.vx = -this.vx;
            if (this.y < 0 || this.y > height) this.vy = -this.vy;
            
            // Mouse Interaction (Push/Pull)
            if (mouse.x != null && mouse.y != null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < mouse.radius) {
                    // Pull particles gently towards cursor
                    const force = (mouse.radius - distance) / mouse.radius;
                    const directionX = (dx / distance) * force * 0.6;
                    const directionY = (dy / distance) * force * 0.6;
                    
                    this.x += directionX;
                    this.y += directionY;
                }
            }
        }
    }
    
    let particlesArray = [];
    const numberOfParticles = Math.min(Math.floor((width * height) / 14000), 80); // Cap particles for performance
    
    function createParticles() {
        particlesArray = [];
        for (let i = 0; i < numberOfParticles; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            particlesArray.push(new Particle(x, y));
        }
    }
    
    // Connect particles with lines
    function connect() {
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 110) {
                    opacityValue = 1 - (distance / 110);
                    ctx.strokeStyle = `rgba(127, 0, 255, ${opacityValue * 0.12})`; // Cyber purple link lines
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        
        connect();
        requestAnimationFrame(animate);
    }
    
    createParticles();
    animate();
}

/* ==========================================================================
   2. Interactive 3D Tilt Effect for Cards
   ========================================================================== */
function initTiltEffect() {
    const cards = document.querySelectorAll('.link-card');
    
    // Disable tilt on small touchscreen devices to prevent lag and weird scroll behavior
    if (window.matchMedia('(max-width: 768px)').matches) return;
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            
            // Mouse position relative to card boundaries
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Normalize values (-0.5 to 0.5)
            const xc = x / rect.width - 0.5;
            const yc = y / rect.height - 0.5;
            
            // Calculate tilt angle (max 6 degrees tilt)
            const tiltX = -yc * 12;
            const tiltY = xc * 12;
            
            // Apply 3D transform style
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
            
            // Shift target visual elements inside card for deep parallax feel
            const icon = card.querySelector('.icon-wrapper');
            if (icon) {
                icon.style.transform = `translateZ(30px) rotate(${tiltY * 1.5}deg)`;
            }
        });
        
        card.addEventListener('mouseleave', () => {
            // Restore default
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
            
            const icon = card.querySelector('.icon-wrapper');
            if (icon) {
                icon.style.transform = 'translateZ(0) rotate(0)';
            }
        });
    });
}

/* ==========================================================================
   3. Copy Link Action & Toast Notification
   ========================================================================== */
function initCopyButtons() {
    const copyBtns = document.querySelectorAll('.copy-btn');
    const toast = document.getElementById('toast');
    let toastTimeout;
    
    copyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Stop anchor click from navigating to placeholder href
            e.preventDefault();
            e.stopPropagation();
            
            const linkText = btn.getAttribute('data-link');
            if (!linkText) return;
            
            // Clipboard API
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(linkText)
                    .then(() => showToast())
                    .catch(err => {
                        console.error('Failed to copy text: ', err);
                        fallbackCopy(linkText);
                    });
            } else {
                fallbackCopy(linkText);
            }
        });
    });
    
    function fallbackCopy(text) {
        // Fallback for non-secure contexts (HTTP) or older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed'; // Avoid scrolling to bottom
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            const successful = document.execCommand('copy');
            if (successful) {
                showToast();
            } else {
                console.error('Fallback copy failed');
            }
        } catch (err) {
            console.error('Fallback copy exception', err);
        }
        
        document.body.removeChild(textArea);
    }
    
    function showToast() {
        if (!toast) return;
        
        // Clear active timer if click is spammed
        clearTimeout(toastTimeout);
        
        toast.classList.add('show');
        
        // Hide after 2.5 seconds
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }
}
