import { companyInfo } from '../data.js';
import { createElement } from '../utils/dom_helpers.js';
import { validateForm } from '../utils/form_validator.js';
import { animateSection } from '../utils/gsap_animations.js';

export function setupContact() {
    const contactSection = document.getElementById('contact-section');
    contactSection.classList.add('relative', 'py-16', 'md:py-24');

    const container = createElement('div', 'container mx-auto px-6');
    container.innerHTML = `
        <h2 class="text-4xl font-bold text-center mb-12 text-blue-marine section-title">
            Nous Contacter
        </h2>

        <div class="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto section-content">
            <div class="bg-white p-8 rounded-lg shadow-lg border border-gray-200">
                <h3 class="text-2xl font-semibold mb-6 text-blue-marine">Informations de contact</h3>
                <p class="text-lg text-gray-700 mb-4">${companyInfo.name}</p>
                <p class="text-gray-600 mb-2 flex items-center gap-3"><i data-lucide="map-pin" class="w-5 h-5 text-gold-accent"></i>${companyInfo.location}</p>
                <a href="tel:${companyInfo.phone}" class="text-gray-600 mb-2 flex items-center gap-3 hover:text-gold-accent transition-colors duration-200">
                    <i data-lucide="phone" class="w-5 h-5 text-gold-accent"></i>${companyInfo.phone}
                </a>
                <p class="text-gray-600 mb-6 flex items-center gap-3"><i data-lucide="clock" class="w-5 h-5 text-gold-accent"></i>${companyInfo.hours}</p>

                <div class="flex flex-col space-y-4 mb-8">
                    <a href="https://wa.me/${companyInfo.phone.replace(/\s/g, '')}" target="_blank" rel="noopener noreferrer"
                       class="bg-[#25D366] text-white px-6 py-3 rounded-full text-lg font-semibold hover:opacity-90 transition-opacity duration-300 flex items-center justify-center gap-3 shadow-md">
                        <i data-lucide="message-circle" class="w-6 h-6"></i>
                        Envoyer un message WhatsApp
                    </a>
                    <a href="tel:${companyInfo.phone}"
                       class="bg-blue-marine text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-gold-accent hover:text-blue-marine transition-colors duration-300 flex items-center justify-center gap-3 shadow-md">
                        <i data-lucide="phone" class="w-6 h-6"></i>
                        Appeler directement
                    </a>
                </div>

                <h3 class="text-2xl font-semibold mb-6 text-blue-marine">Localisation</h3>
                <div class="h-64 bg-gray-200 rounded-lg overflow-hidden border border-gray-300 shadow-inner">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15852.19637775986!2d2.4172404!3d6.3768826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjInMzYuOCJOIDLCozMjUnMDQuMSJF!5e0!3m2!1sen!2sbj!4v1678886400000!5m2!1sen!2sbj"
                        width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade">
                    </iframe>
                </div>
            </div>

            <div class="bg-white p-8 rounded-lg shadow-lg border border-gray-200">
                <h3 class="text-2xl font-semibold mb-6 text-blue-marine">Envoyez-nous un message</h3>
                <form id="contact-form" class="space-y-6">
                    <div>
                        <label for="name" class="block text-gray-700 text-sm font-medium mb-2">Nom complet</label>
                        <input type="text" id="name" name="name" required
                               class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-accent focus:border-transparent transition-all duration-200"
                               placeholder="Votre nom">
                        <p class="text-red-500 text-sm mt-1 hidden" id="name-error">Le nom est requis.</p>
                    </div>
                    <div>
                        <label for="email" class="block text-gray-700 text-sm font-medium mb-2">Adresse email</label>
                        <input type="email" id="email" name="email" required
                               class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-accent focus:border-transparent transition-all duration-200"
                               placeholder="Votre email">
                        <p class="text-red-500 text-sm mt-1 hidden" id="email-error">Veuillez entrer une adresse email valide.</p>
                    </div>
                    <div>
                        <label for="phone" class="block text-gray-700 text-sm font-medium mb-2">Téléphone (optionnel)</label>
                        <input type="tel" id="phone" name="phone"
                               class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-accent focus:border-transparent transition-all duration-200"
                               placeholder="Votre numéro de téléphone">
                        <p class="text-red-500 text-sm mt-1 hidden" id="phone-error">Veuillez entrer un numéro de téléphone valide.</p>
                    </div>
                    <div>
                        <label for="message" class="block text-gray-700 text-sm font-medium mb-2">Votre message</label>
                        <textarea id="message" name="message" rows="5" required
                                  class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-accent focus:border-transparent transition-all duration-200"
                                  placeholder="Décrivez votre demande ou votre situation juridique..."></textarea>
                        <p class="text-red-500 text-sm mt-1 hidden" id="message-error">Le message est requis.</p>
                    </div>
                    <button type="submit"
                            class="w-full bg-gold-accent text-blue-marine px-6 py-3 rounded-full text-lg font-semibold hover:bg-blue-marine hover:text-white transition-colors duration-300 shadow-md flex items-center justify-center gap-3">
                        <i data-lucide="send" class="w-6 h-6"></i>
                        Envoyer le message
                    </button>
                    <p id="form-success-message" class="text-green-600 text-center mt-4 hidden">Votre message a été envoyé avec succès !</p>
                    <p id="form-error-message" class="text-red-600 text-center mt-4 hidden">Une erreur est survenue lors de l'envoi du message. Veuillez réessayer.</p>
                </form>
            </div>
        </div>
    `;

    contactSection.appendChild(container);
    lucide.createIcons();

    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const successMessage = document.getElementById('form-success-message');
        const errorMessage = document.getElementById('form-error-message');
        successMessage.classList.add('hidden');
        errorMessage.classList.add('hidden');

        if (validateForm(contactForm)) {


            console.log("Form data submitted:", {
                name: contactForm.name.value,
                email: contactForm.email.value,
                phone: contactForm.phone.value,
                message: contactForm.message.value,
            });


            setTimeout(() => {
                successMessage.classList.remove('hidden');
                contactForm.reset();
            }, 1000);
            







        } else {
            errorMessage.classList.remove('hidden');
        }
    });

    animateSection(contactSection);
}
