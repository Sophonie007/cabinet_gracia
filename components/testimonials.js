import { companyInfo, testimonials } from '../data.js';
import { createElement } from '../utils/dom_helpers.js';
import { animateSection } from '../utils/gsap_animations.js';

export function setupTestimonials() {
    const testimonialsSection = document.getElementById('testimonials-section');
    testimonialsSection.classList.add('relative', 'py-16', 'md:py-24');

    const container = createElement('div', 'container mx-auto px-6');
    container.innerHTML = `
        <h2 class="text-4xl font-bold text-center mb-12 text-blue-marine section-title">
            Ce que nos clients disent de nous
        </h2>
        <div class="max-w-3xl mx-auto text-center mb-12 section-content">
            <div class="flex items-center justify-center text-gold-accent mb-2">
                ${'<i data-lucide="star" class="w-6 h-6 fill-current"></i>'.repeat(5)}
            </div>
            <p class="text-2xl font-semibold text-blue-marine">${companyInfo.googleRating}</p>
            <p class="text-gray-600">Basé sur ${companyInfo.googleReviewsCount} avis Google</p>
            <p class="text-lg mt-4 text-gray-700">La satisfaction et la confiance de nos clients sont notre plus grande récompense.</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto section-content">
            ${testimonials.map(testimonial => `
                <div class="bg-subtle-gray p-6 rounded-lg shadow-sm border border-gray-200 testimonial-card">
                    <div class="flex items-center text-gold-accent mb-3">
                        ${'<i data-lucide="star" class="w-5 h-5 fill-current"></i>'.repeat(testimonial.rating)}
                    </div>
                    <p class="italic text-gray-700 mb-4">"${testimonial.review}"</p>
                    <p class="font-semibold text-blue-marine">- ${testimonial.name}</p>
                </div>
            `).join('')}
        </div>
    `;

    testimonialsSection.appendChild(container);
    lucide.createIcons();

    animateSection(testimonialsSection);
}
