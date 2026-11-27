
(() => {
    'use strict';

    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
    const lightbox = document.querySelector('#lightbox');
    if (!lightbox) return;

    const lightboxImage = lightbox.querySelector('img');
    const lightboxCaption = lightbox.querySelector('p');
    const closeButton = lightbox.querySelector('.lightbox-close');
    const previousButton = lightbox.querySelector('.lightbox-prev');
    const nextButton = lightbox.querySelector('.lightbox-next');

    let currentIndex = 0;
    let previousFocus = null;

    const visibleItems = () => galleryItems.filter((item) => !item.hidden);

    function renderPhoto(item) {
        if (!item) return;
        lightboxImage.src = item.dataset.image;
        lightboxImage.alt = item.querySelector('img')?.alt || 'Resort inspiration photograph';
        lightboxCaption.textContent = item.dataset.caption || '';
        currentIndex = visibleItems().indexOf(item);
    }

    function openLightbox(item) {
        previousFocus = document.activeElement;
        renderPhoto(item);
        lightbox.hidden = false;
        document.body.classList.add('modal-open');
        closeButton.focus();
    }

    function closeLightbox() {
        lightbox.hidden = true;
        document.body.classList.remove('modal-open');
        lightboxImage.removeAttribute('src');
        previousFocus?.focus();
    }

    function changePhoto(offset) {
        const photos = visibleItems();
        if (photos.length === 0) return;
        const nextIndex = (currentIndex + offset + photos.length) % photos.length;
        renderPhoto(photos[nextIndex]);
    }

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const activeFilter = button.dataset.filter;
            filterButtons.forEach((other) => {
                const isActive = other === button;
                other.classList.toggle('active', isActive);
                other.setAttribute('aria-pressed', String(isActive));
            });
            galleryItems.forEach((item) => {
                item.hidden = activeFilter !== 'All' && item.dataset.category !== activeFilter;
            });
        });
    });

    galleryItems.forEach((item) => item.addEventListener('click', () => openLightbox(item)));
    closeButton.addEventListener('click', closeLightbox);
    previousButton.addEventListener('click', () => changePhoto(-1));
    nextButton.addEventListener('click', () => changePhoto(1));

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (event) => {
        if (lightbox.hidden) return;

        if (event.key === 'Escape') closeLightbox();
        if (event.key === 'ArrowLeft') changePhoto(-1);
        if (event.key === 'ArrowRight') changePhoto(1);

        if (event.key === 'Tab') {
            const buttons = [closeButton, previousButton, nextButton];
            const first = buttons[0];
            const last = buttons[buttons.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });
})();
