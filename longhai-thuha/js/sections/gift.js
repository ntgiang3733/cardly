import { html } from '../utils/html.js';
import { sectionTitle } from './partials.js';
import { openModal } from '../components/modal.js';

export function renderGift({ gift }) {
  return html`
    <section class="gift reveal">
      ${sectionTitle(gift.title)}
      <button type="button" class="gift__box js-gift" aria-label="Mở hộp quà">
        ${['✦', '✦', '✦', '✦'].map((s, i) => html`<span class="gift__spark gift__spark--${i + 1}" aria-hidden="true">${s}</span>`)}
        ${gift.decorations.map((src, i) => html`<img class="gift__mini gift__mini--${i + 1}" src="${src}" alt="" loading="lazy" />`)}
        <img class="gift__main" src="${gift.boxImage}" alt="" loading="lazy" />
        <span class="gift__hint">Nhấn để mở</span>
      </button>
    </section>
  `;
}

function accountView(acc) {
  return html`
    <div class="account">
      <h3 class="account__label">${acc.label}</h3>
      <img class="account__qr" src="${acc.qr}" alt="QR - ${acc.label}" />
      <p class="account__bank">${acc.bank}</p>
      <p class="account__number">
        <span>${acc.number}</span>
        <button type="button" class="btn btn--icon js-copy" data-copy="${acc.number}" title="Sao chép">⧉</button>
      </p>
      <p class="account__holder">${acc.holder}</p>
      <a class="btn btn--primary" href="${acc.qr}" download="qr-${acc.number}.png">⬇ Lưu QR</a>
    </div>
  `;
}

export function mountGift(root, { gift }, ctx) {
  root.querySelector('.js-gift')?.addEventListener('click', () => {
    const dialog = openModal(
      html`<h2 class="section-title">Hộp Quà Mừng</h2>${gift.accounts.map(accountView)}`,
      { className: 'modal--gift' }
    );
    dialog.querySelectorAll('.js-copy').forEach((btn) =>
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          ctx.toast('Đã copy số tài khoản');
        } catch {
          ctx.toast(btn.dataset.copy);
        }
      })
    );
  });
}
