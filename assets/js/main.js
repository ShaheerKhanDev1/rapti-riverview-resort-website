
(() => {
    'use strict';

    const menuButton = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('#mobileNav');

    function closeMenu() {
        if (!menuButton || !mobileNav) return;
        mobileNav.hidden = true;
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation menu');
    }

    if (menuButton && mobileNav) {
        menuButton.addEventListener('click', () => {
            const willOpen = mobileNav.hidden;
            mobileNav.hidden = !willOpen;
            menuButton.setAttribute('aria-expanded', String(willOpen));
            menuButton.setAttribute(
                'aria-label',
                willOpen ? 'Close navigation menu' : 'Open navigation menu'
            );
        });

        mobileNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !mobileNav.hidden) {
                closeMenu();
                menuButton.focus();
            }
        });
    }

    const year = document.querySelector('#year');
    if (year) year.textContent = String(new Date().getFullYear());

    let toastTimeout;

    window.showRaptiToast = (message) => {
        const toast = document.querySelector('#toast');
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add('show');
        window.clearTimeout(toastTimeout);
        toastTimeout = window.setTimeout(() => toast.classList.remove('show'), 3500);
    };
})();
