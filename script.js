 tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        brand: {
                            50: '#f0f9ff',
                            100: '#e0f2fe',
                            400: '#38bdf8',
                            500: '#0ea5e9',
                            600: '#0284c7',
                        }
                    },
                    animation: {
                        'slow-spin': 'spin 12s linear infinite',
                        'float': 'float 6s ease-in-out infinite',
                        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                    }
                }
            }
        }
// Custom Cursor
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Hover effects for cursor
const interactables = document.querySelectorAll('a, button, .glass, .bento-card');
interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(3)';
        cursor.style.background = 'rgba(14, 165, 233, 0.1)';
        cursor.style.border = '1px solid rgba(14, 165, 233, 0.3)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.background = 'rgba(14, 165, 233, 0.5)';
        cursor.style.border = 'none';
    });
});

// ScrollReveal
ScrollReveal().reveal('.reveal', {
    distance: '50px',
    duration: 1000,
    easing: 'cubic-bezier(0.5, 0, 0, 1)',
    interval: 100,
    origin: 'bottom'
});

// Form Handling
const contactForm = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    const originalText = btn.innerHTML;

    btn.innerHTML = '<i class="fas fa-circle-notch animate-spin"></i> Processing...';
    btn.disabled = true;

    // Simulate submission
    setTimeout(() => {
        contactForm.reset();
        btn.innerHTML = originalText;
        btn.disabled = false;

        feedback.innerHTML = "Success! Your message has been transmitted. I'll reach out soon.";
        feedback.classList.remove('hidden');
        feedback.classList.add('bg-green-500/10', 'text-green-500', 'border', 'border-green-500/20');

        setTimeout(() => feedback.classList.add('hidden'), 5000);
    }, 1500);
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.classList.add('top-4', 'scale-95');
    } else {
        nav.classList.remove('top-4', 'scale-95');
    }
});