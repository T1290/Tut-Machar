(() => {
    const layers = document.querySelectorAll('.forest-layer');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    if (!layers.length || reducedMotion.matches || !finePointer.matches) return;

    let frame = 0;
    let pointerX = window.innerWidth / 2;
    let currentX = pointerX;

    const move = () => {
        const delta = (pointerX - currentX) * 0.08;
        currentX += delta;
        layers.forEach((layer, index) => {
            const depth = (index + 1) * 0.012;
            layer.style.setProperty('--forest-offset', `${(currentX - window.innerWidth / 2) * depth}px`);
        });

        if (Math.abs(delta) > 0.1) frame = requestAnimationFrame(move);
        else frame = 0;
    };

    window.addEventListener('pointermove', (event) => {
        pointerX = event.clientX;
        if (!frame) frame = requestAnimationFrame(move);
    }, { passive: true });
})();
