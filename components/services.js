import { services } from '../data.js';
import { createElement } from '../utils/dom_helpers.js';
import { animateSection } from '../utils/gsap_animations.js';

export function setupServices() {
    const servicesSection = document.getElementById('services-section');
    servicesSection.classList.add('relative', 'py-16', 'md:py-24');

    const container = createElement('div', 'container mx-auto px-6');
    container.innerHTML = `
        <h2 class="text-4xl font-bold text-center mb-12 text-blue-marine section-title">
            Domaines d'intervention
        </h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto section-content">
            ${services.map(service => `
                <div class="flex flex-col items-start p-6 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300 service-card">
                    <div class="p-3 bg-blue-marine text-gold-accent rounded-full mb-4">
                        <i data-lucide="${service.icon}" class="w-6 h-6"></i>
                    </div>
                    <h3 class="text-xl font-semibold mb-2 text-blue-marine">${service.title}</h3>
                    <p class="text-gray-700">${service.description}</p>
                </div>
            `).join('')}
        </div>
    `;

    servicesSection.appendChild(container);
    lucide.createIcons();

    animateSection(servicesSection);
}
