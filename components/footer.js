import { companyInfo, legalInfo } from '../data.js';
import { createElement } from '../utils/dom_helpers.js';

export function setupFooter() {
    const footerContainer = document.getElementById('footer-container');

    const footerContent = createElement('div', 'container mx-auto px-6 text-center');
    footerContent.innerHTML = `
        <div class="mb-8">
            <a href="#hero-section" class="text-2xl font-bold text-white hover:text-gold-accent transition-colors duration-300 flex items-center justify-center gap-2">
                <i data-lucide="scale" class="w-7 h-7"></i>
                <span>${companyInfo.name}</span>
            </a>
            <p class="mt-2 text-gray-400">${companyInfo.activity}</p>
        </div>

        <div class="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-8 text-sm">
            <a href="#about-section" class="text-gray-300 hover:text-white transition-colors duration-200">À propos</a>
            <a href="#services-section" class="text-gray-300 hover:text-white transition-colors duration-200">Domaines d'intervention</a>
            <a href="#testimonials-section" class="text-gray-300 hover:text-white transition-colors duration-200">Avis clients</a>
            <a href="#contact-section" class="text-gray-300 hover:text-white transition-colors duration-200">Contact</a>
            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyInfo.googleMapsAddress)}" target="_blank" rel="noopener noreferrer" class="text-gray-300 hover:text-white transition-colors duration-200">
                Lien Google Maps
            </a>
        </div>

        <div class="flex flex-wrap justify-center gap-x-8 gap-y-4 text-gray-500 text-xs mb-8">
            <a href="#" class="hover:text-white transition-colors duration-200">${legalInfo.legalNotice}</a>
            <a href="#" class="hover:text-white transition-colors duration-200">${legalInfo.privacyPolicy}</a>
        </div>

        <p class="text-gray-500 text-sm">
            &copy; ${legalInfo.copyrightYear} ${companyInfo.name}. ${legalInfo.allRightsReserved}
        </p>
    `;

    footerContainer.appendChild(footerContent);
    lucide.createIcons();
}
