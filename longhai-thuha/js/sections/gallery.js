import { html } from '../utils/html.js';
import { sectionTitle } from './partials.js';
import { openLightbox } from '../components/lightbox.js';

/**
 * Lưới preview 5 ảnh:
 *   ┌───────┬────┐
 *   │   1   │ 2  │
 *   │       ├────┤
 *   │       │ 3  │
 *   ├────┬──┴────┤
 *   │ 4  │  5 +N │
 *   └────┴───────┘
 */
export function renderGallery({ gallery }) {
  const preview = gallery.photos.slice(0, gallery.previewCount);
  const remaining = gallery.photos.length - preview.length;

  return html`
    <section class="gallery reveal">
      ${sectionTitle(gallery.title)}
      <div class="gallery__grid">
        ${preview.map(
          (src, i) => html`
            <button type="button" class="gallery__item gallery__item--${i + 1}" data-index="${i}" aria-label="Xem ảnh ${i + 1}">
              <img src="${src}" alt="Ảnh cưới ${i + 1}" loading="lazy" decoding="async" />
              ${i === preview.length - 1 && remaining > 0 ? html`<span class="gallery__more">+${remaining}</span>` : ''}
            </button>
          `
        )}
      </div>
    </section>
  `;
}

export function mountGallery(root, { gallery }) {
  root.querySelectorAll('.gallery__item').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(gallery.photos, Number(btn.dataset.index)));
  });
}
