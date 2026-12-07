(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const menu = document.querySelector('#menu-toggle');

    // Close mobile drawer when any navigation link is selected.
    document.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) return;

        if (event.target.closest('.nav-links a') && menu) {
            menu.checked = false;
        }

        const backToTop = event.target.closest('.back-to-top');
        if (backToTop) {
            event.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: reducedMotion.matches ? 'auto' : 'smooth'
            });
        }
    });

    // Lightweight prefetch on hover/focus for instant page transitions.
    const prefetched = new Set();
    const saveData = navigator.connection && navigator.connection.saveData;
    const prefetchLink = (event) => {
        if (saveData || !(event.target instanceof Element)) return;
        const link = event.target.closest('a[href]');
        if (!link) return;
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) return;
        if (prefetched.has(href)) return;
        prefetched.add(href);

        const hint = document.createElement('link');
        hint.rel = 'prefetch';
        hint.as = 'document';
        hint.href = href;
        document.head.appendChild(hint);
    };

    document.addEventListener('pointerenter', prefetchLink, true);
    document.addEventListener('focusin', prefetchLink, true);

    // Progressive-enhancement lightbox for Gallery images.
    const galleryLinks = document.querySelectorAll('.gallery-image[href]');
    if (!galleryLinks.length) return;

    const backdrop = document.createElement('div');
    backdrop.className = 'lightbox-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Image preview');
    backdrop.hidden = true;
    backdrop.innerHTML = `
        <div class="lightbox-dialog">
            <img src="" alt="">
            <div class="lightbox-bar">
                <span class="lightbox-caption"></span>
                <button type="button" class="lightbox-close" aria-label="Close preview">&times;</button>
            </div>
        </div>
    `;
    document.body.appendChild(backdrop);

    const previewImg = backdrop.querySelector('img');
    const previewCaption = backdrop.querySelector('.lightbox-caption');
    const closeBtn = backdrop.querySelector('.lightbox-close');
    let lastTrigger = null;

    const closeLightbox = () => {
        backdrop.classList.remove('is-open');
        backdrop.hidden = true;
        if (lastTrigger) lastTrigger.focus();
    };

    galleryLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const thumb = link.querySelector('img');
            const title = link.closest('.gallery-item')?.querySelector('h3')?.textContent || 'Gallery preview';
            lastTrigger = link;
            previewImg.src = link.getAttribute('href');
            previewImg.alt = thumb ? thumb.alt : title;
            previewCaption.textContent = title;
            backdrop.hidden = false;
            requestAnimationFrame(() => backdrop.classList.add('is-open'));
            closeBtn.focus();
        });
    });

    closeBtn.addEventListener('click', closeLightbox);
    backdrop.addEventListener('click', (event) => {
        if (event.target === backdrop) closeLightbox();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !backdrop.hidden) closeLightbox();
    });
})();
