(() => {
    const backToTop = document.querySelector('.back-to-top');
    if (!backToTop) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    backToTop.addEventListener('click', (event) => {
        event.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: reducedMotion.matches ? 'auto' : 'smooth'
        });
    });
})();
