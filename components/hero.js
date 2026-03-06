import { companyInfo } from '../data.js';
import { createElement } from '../utils/dom_helpers.js';
import { animateHero } from '../utils/gsap_animations.js';

export function setupHero() {
    const heroSection = document.getElementById('hero-section');

    const heroContent = createElement('div', 'container mx-auto px-6 text-center z-10 relative');
    heroContent.innerHTML = `
        <h1 class="text-4xl md:text-6xl font-bold leading-tight mb-4 animate-fade-in-up">
            ${companyInfo.heroTitle}
        </h1>
        <p class="text-lg md:text-2xl font-light italic mb-8 animate-fade-in-up delay-100">
            ${companyInfo.heroSubtitle}
        </p>
        <div class="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a href="#contact-section" class="hero-button bg-gold-accent text-blue-marine px-8 py-3 rounded-full text-lg font-semibold hover:bg-white transition-colors duration-300 shadow-lg flex items-center justify-center gap-2 animate-fade-in-up delay-200">
                <i data-lucide="calendar-check" class="w-5 h-5"></i>
                ${companyInfo.heroCallToAction1}
            </a>
            <a href="#contact-section" class="hero-button border-2 border-white text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-marine transition-colors duration-300 shadow-lg flex items-center justify-center gap-2 animate-fade-in-up delay-300">
                <i data-lucide="mail" class="w-5 h-5"></i>
                ${companyInfo.heroCallToAction2}
            </a>
        </div>
    `;

    heroSection.appendChild(heroContent);
    lucide.createIcons(); // Render icons after injection

    animateHero(); // Trigger GSAP animations for hero section
}
