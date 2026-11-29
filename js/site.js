(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    document.addEventListener('click', (event) => {
        const backToTop = event.target.closest('.back-to-top');
        if (!backToTop) return;

        event.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: reducedMotion.matches ? 'auto' : 'smooth'
        });
    });
})();
