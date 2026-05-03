document.addEventListener('DOMContentLoaded', () => {

    // --- Preloader ---
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.classList.add('fade-out');
        document.body.classList.remove('loading');
        
        // Trigger hero animations after preloader
        setTimeout(() => {
            document.querySelectorAll('.fade-up').forEach(el => {
                el.classList.add('visible');
            });
        }, 300);
    }, 2000);

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with fade-up class
    document.querySelectorAll('.fade-up').forEach(el => {
        // Only observe if it's not in the hero section (which animates immediately)
        if(!el.closest('.hero')) {
            observer.observe(el);
        }
    });

});
