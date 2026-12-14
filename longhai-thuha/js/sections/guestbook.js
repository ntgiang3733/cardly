import { html, toElement } from '../utils/html.js';
import { formatDateTime } from '../utils/date.js';
import { wishStore } from '../services/storage.js';
import { sectionTitle, decor as img, withBusyButton } from './partials.js';

function wishCard({ name, time, message }) {
  return html`
    <article class="wish">
      <header class="wish__head">
        <span class="wish__name">${name}</span>
        <time class="wish__time" datetime="${time}">${formatDateTime(time)}</time>
      </header>
      <p class="wish__message">${message}</p>
    </article>
  `;
}

export function renderGuestbook({ guestbook, decor }, ctx) {
  return html`
    <section class="guestbook reveal">
      ${img(decor.flower1, 'guestbook__flower guestbook__flower--right')}
      ${img(decor.flower2, 'guestbook__flower guestbook__flower--left')}
      ${sectionTitle(guestbook.title, { inline: true })}

      <form class="form card-box guestbook__form">
        <input class="form__input" name="name" required maxlength="500" placeholder="Nhập tên*" value="${ctx.guestName}" />
        <textarea class="form__input" name="message" required maxlength="10000" rows="4" placeholder="Nhập lời chúc*"></textarea>
        <div class="guestbook__actions">
          <button type="button" class="btn btn--icon js-suggest" title="Gợi ý lời chúc">🪄</button>
          <button type="submit" class="btn btn--primary">GỬI LỜI CHÚC</button>
        </div>
      </form>

      <div class="guestbook__list" aria-live="polite"></div>
    </section>
  `;
}

export async function mountGuestbook(root, { guestbook }, ctx) {
  const form = root.querySelector('.guestbook__form');
  const list = root.querySelector('.guestbook__list');

  const wishes = await wishStore.list(guestbook.seed);
  list.innerHTML = wishes.map((w) => wishCard(w)).join('');

  root.querySelector('.js-suggest').addEventListener('click', () => {
    const options = guestbook.suggestions;
    form.message.value = options[Math.floor(Math.random() * options.length)];
    form.message.focus();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const message = form.message.value.trim();
    if (!name || !message) return;

    let wish;
    const ok = await withBusyButton(form.querySelector('[type="submit"]'), async () => {
      wish = await wishStore.add({ name, message });
    }, ctx);
    if (!ok) return;
    list.prepend(toElement(wishCard(wish)));
    form.message.value = '';
    ctx.toast('Cảm ơn lời chúc của bạn! 💚');
  });
}
