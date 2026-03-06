import { aboutContent } from '../data.js';
import { createElement } from '../utils/dom_helpers.js';
import { animateSection } from '../utils/gsap_animations.js';

export function setupAbout() {
    const aboutSection = document.getElementById('about-section');
    aboutSection.classList.add('relative', 'flex', 'items-center', 'py-16', 'md:py-24');

    const container = createElement('div', 'container mx-auto px-6');
    container.innerHTML = `
        <h2 class="text-4xl font-bold text-center mb-12 text-blue-marine section-title">
            ${aboutContent.title}
        </h2>
        <div class="max-w-4xl mx-auto text-lg text-center text-gray-700 leading-relaxed mb-12 section-content">
            <p class="mb-6">${aboutContent.description}</p>
            <p>${aboutContent.approach}</p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto section-content">
            ${aboutContent.values.map(value => `
                <div class="flex flex-col items-center text-center p-6 bg-subtle-gray rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300 value-card">
                    <div class="p-3 bg-gold-accent text-blue-marine rounded-full mb-4">
                        <i data-lucide="${value.icon}" class="w-6 h-6"></i>
                    </div>
                    <h3 class="text-xl font-semibold mb-2">${value.title}</h3>
                    <p class="text-gray-600">${value.description}</p>
                </div>
            `).join('')}
        </div>
    `;

    aboutSection.appendChild(container);
    lucide.createIcons();

    animateSection(aboutSection);
}
