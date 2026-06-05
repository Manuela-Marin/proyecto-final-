document.addEventListener('DOMContentLoaded', function() {


    const sr = ScrollReveal({
        origin: 'bottom',
        distance: '50px',
        duration: 1000,
        delay: 200,
        reset: false
    });

    sr.reveal('.reveal');

    sr.reveal('.reveal-left', {
        origin: 'left',
        distance: '100px'
    });

    sr.reveal('.reveal-right', {
        origin: 'right',
        distance: '100px'
    });

    window.addEventListener('scroll', function() {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            nav.classList.add('nav-scrolled');
        } else {
            nav.classList.remove('nav-scrolled');
        }
    });
});

