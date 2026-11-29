(() => {
    const portrait = document.querySelector('.profile-frame');
    const visual = document.querySelector('.hero-visual');
    const menu = document.querySelector('#menu-toggle');
    const navLinks = document.querySelectorAll('.nav-links a');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    // Keep the mobile menu easy to use with either a link or the back button.
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (menu) menu.checked = false;
        });
    });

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
