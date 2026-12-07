(() => {
    const filterButtons = document.querySelectorAll('.project-filter');
    const projectCards = document.querySelectorAll('.project-card[data-project-type]');
    const count = document.querySelector('.project-count');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!filterButtons.length || !projectCards.length) return;

    const updateProjects = (filter) => {
        let visibleCount = 0;

        projectCards.forEach((card) => {
            const shouldShow = filter === 'all' || card.dataset.projectType === filter;
            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCount += 1;
                if (!reduceMotion.matches) {
                    card.style.animation = 'none';
                    void card.offsetHeight;
                    card.style.animation = '';
                }
            }
        });

        filterButtons.forEach((button) => {
            const isActive = button.dataset.filter === filter;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });

        if (count) {
            const prefix = filter === 'all' ? 'all ' : '';
            const group = filter === 'all' ? '' : `${filter} `;
            const noun = visibleCount === 1 ? 'project' : 'projects';
            count.textContent = `Showing ${prefix}${visibleCount} ${group}${noun}`;
        }
    };

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => updateProjects(button.dataset.filter));
    });
})();
