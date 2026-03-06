export function initializeAnimations() {
    gsap.registerPlugin(ScrollTrigger);


    document.querySelectorAll('section').forEach(section => {
        if (section.id === 'hero-section') return; // Hero is handled separately

        gsap.fromTo(section.querySelectorAll('.section-title, .section-content, .value-card, .service-card, .testimonial-card'),
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                }
            }
        );
    });
}

export function animateHero() {
    gsap.fromTo("#hero-section h1",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );
    gsap.fromTo("#hero-section p",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, delay: 0.2, ease: "power3.out" }
    );
    gsap.fromTo("#hero-section .hero-button",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.4, stagger: 0.2, ease: "power3.out" }
    );
}

export function animateSection(sectionElement) {
    gsap.fromTo(sectionElement,
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: sectionElement,
                start: "top 80%",
                toggleActions: "play none none reverse",
                once: true // Only animate once
            }
        }
    );
}
