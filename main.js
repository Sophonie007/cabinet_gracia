import { setupNavbar } from './components/navbar.js';
import { setupHero } from './components/hero.js';
import { setupAbout } from './components/about.js';
import { setupServices } from './components/services.js';
import { setupTestimonials } from './components/testimonials.js';
import { setupContact } from './components/contact.js';
import { setupFooter } from './components/footer.js';
import { initializeAnimations } from './utils/gsap_animations.js';

document.addEventListener('DOMContentLoaded', () => {

    lucide.createIcons();


    setupNavbar();
    setupHero();
    setupAbout();
    setupServices();
    setupTestimonials();
    setupContact();
    setupFooter();


    initializeAnimations();


    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                const menuToggle = document.getElementById('menu-toggle');
                if (menuToggle) menuToggle.click();
            }
        });
    });
});
