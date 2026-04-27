document.addEventListener('DOMContentLoaded', () => {

    // Reveal animations on scroll
    const fadeElements = document.querySelectorAll('.kit-card, .feat');
    
    // Set initial state
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.5s ease-out';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -50px 0px' });

    fadeElements.forEach(el => observer.observe(el));

    // WhatsApp Button Logic
    const wpForm = document.getElementById('wp-form');
    if(wpForm) {
        wpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('user-name').value;
            const phone = document.getElementById('user-phone').value;
            const query = document.getElementById('user-query').value;
            
            const wpButton = wpForm.querySelector('.wp-contact');
            const targetPhone = wpButton.getAttribute('data-phone'); // Pablo

            const message = `*Nueva Solicitud (CCTV Profesional)*\n\n*Nombre:* ${name}\n*Teléfono:* ${phone}\n*Detalles:* ${query}`;
            window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`, '_blank');
        });
    }
});
