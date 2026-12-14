import { html } from '../utils/html.js';
import { openModal } from './modal.js';

/** Xem ảnh toàn màn hình: nút ‹ ›, phím mũi tên, vuốt trái/phải, thumbnail. */
export function openLightbox(photos, startIndex = 0) {
  let index = startIndex;

  const dialog = openModal(
    html`
      <div class="lightbox__counter"></div>
      <button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="Ảnh trước">‹</button>
      <img class="lightbox__image" alt="" draggable="false" />
      <button type="button" class="lightbox__nav lightbox__nav--next" aria-label="Ảnh sau">›</button>
      <div class="lightbox__thumbs">
        ${photos.map(
          (src, i) => html`<button type="button" class="lightbox__thumb" data-index="${i}" aria-label="Xem ảnh ${i + 1}">
            <img src="${src}" alt="" loading="lazy" draggable="false" />
          </button>`
        )}
      </div>
    `,
    { className: 'lightbox' }
  );

  const image = dialog.querySelector('.lightbox__image');
  const counter = dialog.querySelector('.lightbox__counter');
  const thumbs = [...dialog.querySelectorAll('.lightbox__thumb')];

  function show(i) {
    index = (i + photos.length) % photos.length;
    image.src = photos[index];
    image.alt = `Wedding photo ${index + 1}`;
    counter.textContent = `${index + 1} / ${photos.length}`;
    thumbs.forEach((t, ti) => t.toggleAttribute('aria-current', ti === index));
    thumbs[index].scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  dialog.querySelector('.lightbox__nav--prev').addEventListener('click', () => show(index - 1));
  dialog.querySelector('.lightbox__nav--next').addEventListener('click', () => show(index + 1));
  thumbs.forEach((t) => t.addEventListener('click', () => show(Number(t.dataset.index))));

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  let touchX = null;
  image.addEventListener('touchstart', (e) => (touchX = e.touches[0].clientX), { passive: true });
  image.addEventListener('touchend', (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  show(index);
  return dialog;
}
