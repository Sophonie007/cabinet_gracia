import { companyInfo } from '../data.js';
import { createElement } from '../utils/dom_helpers.js';

export function setupNavbar() {
    const headerContainer = document.getElementById('header-container');

    const navbar = createElement('nav', 'container mx-auto px-6 py-4 flex items-center justify-between');
    navbar.innerHTML = `
        <div class="flex items-center">
            <a href="#hero-section" class="text-xl font-bold text-white hover:text-gold-accent transition-colors duration-300 flex items-center gap-2">
                <i data-lucide="scale" class="w-6 h-6"></i>
                <span>${companyInfo.name}</span>
            </a>
        </div>
        <div class="hidden md:flex items-center space-x-8">
            <a href="#about-section" class="text-white hover:text-gold-accent transition-colors duration-300 font-medium">À propos</a>
            <a href="#services-section" class="text-white hover:text-gold-accent transition-colors duration-300 font-medium">Domaines d'intervention</a>
            <a href="#testimonials-section" class="text-white hover:text-gold-accent transition-colors duration-300 font-medium">Avis clients</a>
            <a href="#contact-section" class="text-white hover:text-gold-accent transition-colors duration-300 font-medium">Contact</a>
            <a href="tel:${companyInfo.phone}" class="bg-gold-accent text-blue-marine px-5 py-2 rounded-full hover:bg-white transition-colors duration-300 flex items-center gap-2 font-medium">
                <i data-lucide="phone" class="w-4 h-4"></i>
                Appeler
            </a>
        </div>
        <div class="md:hidden flex items-center">
            <button id="menu-toggle" class="text-white focus:outline-none">
                <i data-lucide="menu" class="w-7 h-7"></i>
            </button>
        </div>
    `;

    const mobileMenu = createElement('div', 'md:hidden bg-blue-marine absolute top-full left-0 w-full pb-4 shadow-lg hidden');
    mobileMenu.id = 'mobile-menu';
    mobileMenu.innerHTML = `
        <div class="flex flex-col items-center space-y-4 px-6">
            <a href="#about-section" class="block text-white hover:text-gold-accent py-2 font-medium w-full text-center">À propos</a>
            <a href="#services-section" class="block text-white hover:text-gold-accent py-2 font-medium w-full text-center">Domaines d'intervention</a>
            <a href="#testimonials-section" class="block text-white hover:text-gold-accent py-2 font-medium w-full text-center">Avis clients</a>
            <a href="#contact-section" class="block text-white hover:text-gold-accent py-2 font-medium w-full text-center">Contact</a>
            <a href="tel:${companyInfo.phone}" class="bg-gold-accent text-blue-marine px-5 py-2 rounded-full hover:bg-white transition-colors duration-300 flex items-center gap-2 font-medium w-max">
                <i data-lucide="phone" class="w-4 h-4"></i>
                Appeler
            </a>
        </div>
    `;

    headerContainer.appendChild(navbar);
    headerContainer.appendChild(mobileMenu);

    lucide.createIcons(); // Re-render lucide icons after DOM insertion

    const menuToggle = document.getElementById('menu-toggle');
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        const icon = menuToggle.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.setAttribute('data-lucide', 'menu');
        } else {
            icon.setAttribute('data-lucide', 'x');
        }
        lucide.createIcons();
    });


    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            headerContainer.classList.add('bg-blue-marine', 'shadow-md');
        } else {
            headerContainer.classList.remove('bg-blue-marine', 'shadow-md');
        }
    });


    if (window.scrollY > 50) {
        headerContainer.classList.add('bg-blue-marine', 'shadow-md');
    }
}
