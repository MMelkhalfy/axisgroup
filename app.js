// ==========================================
// 1. Dynamic Navbar & Scroll Animations
// ==========================================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const revealElements = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 80) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Trigger immediately on load

// ==========================================
// 2. Background Particles Generator
// ==========================================
const createParticles = () => {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 25;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomize dimensions and timings
        const size = Math.random() * 4 + 2 + 'px';
        const left = Math.random() * 100 + 'vw';
        const top = Math.random() * 100 + 'vh';
        const duration = Math.random() * 15 + 10 + 's';
        const delay = Math.random() * 10 + 's';

        particle.style.width = size;
        particle.style.height = size;
        particle.style.left = left;
        particle.style.top = top;
        particle.style.animationDuration = duration;
        particle.style.animationDelay = delay;

        particlesContainer.appendChild(particle);
    }
};
createParticles();

// ==========================================
// 3. Custom Language Switcher (Arabic ⇄ English)
// ==========================================
const langBtn = document.getElementById('lang-switch');
const htmlRoot = document.getElementById('html-root');
let currentLang = 'ar'; // Default language

langBtn.addEventListener('click', () => {
    // Toggle language state
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    
    // Update HTML attributes for layout direction (RTL/LTR)
    htmlRoot.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    htmlRoot.setAttribute('lang', currentLang);
    
    // Update the button text itself
    langBtn.innerHTML = currentLang === 'ar' 
        ? '<i class="fa-solid fa-globe"></i> English' 
        : '<i class="fa-solid fa-globe"></i> عربي';

    // Swap data attributes across the DOM
    const translatableElements = document.querySelectorAll('[data-ar][data-en]');
    translatableElements.forEach(el => {
        // If it's a link in the navbar, we keep its href functionality
        if(el.tagName === 'A' && el.parentElement.classList.contains('nav-links')) {
            el.innerText = el.getAttribute(`data-${currentLang}`);
        } 
        // If it's a general span, header, or paragraph, update innerText safely
        else {
            el.innerText = el.getAttribute(`data-${currentLang}`);
        }
    });
});