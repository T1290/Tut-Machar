(() => {
    const portrait = document.querySelector('.profile-frame');
    const visual = document.querySelector('.hero-visual');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    // Give the portrait a subtle 3D response on mouse devices only.
    if (!portrait || !visual || reduceMotion.matches || !finePointer.matches) return;

    let frame = 0;
    visual.addEventListener('pointermove', (event) => {
        const bounds = visual.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
            portrait.style.transform = `rotateY(${x * 7}deg) rotateX(${y * -6}deg) translateY(-3px)`;
        });
    });

    visual.addEventListener('pointerleave', () => {
        cancelAnimationFrame(frame);
        portrait.style.transform = '';
    });
})();
