import { html, bilingual, toElement } from '../utils/html.js';
import { mountFallingPetals } from './fallingPetals.js';

/**
 * Màn hình mở thiệp lúc vào trang: nền xanh + hoa rơi + thẻ mời có tên khách.
 *
 * Khi khách nhấn "Open / Mở thiệp":
 *   - onOpen() được gọi NGAY trong click handler (còn "user gesture") -> phát nhạc được
 *   - thẻ phóng nhẹ rồi mờ đi, nền mờ dần lộ ra thiệp bên dưới
 * Trả về Promise, resolve khi animation kết thúc và overlay đã bị gỡ.
 */

const LEAVE_MS = 1100;

export function showIntroCover({ intro, hero, decor }, { guestName, onOpen } = {}) {
  const cover = toElement(html`
    <div class="intro" role="dialog" aria-modal="true" aria-label="Thiệp mời cưới">
      <div class="intro__card">
        <img class="intro__flowers intro__flowers--left" src="${decor.flower1}" alt="" aria-hidden="true" />
        <img class="intro__flowers intro__flowers--right" src="${decor.flower2}" alt="" aria-hidden="true" />

        <div class="intro__content">
          <span class="intro__heart" aria-hidden="true">♥</span>

          <h1 class="intro__names">
            <span>${hero.groom}</span>
            <span class="intro__amp">&amp;</span>
            <span>${hero.bride}</span>
          </h1>

          <div class="intro__divider" aria-hidden="true"><span>❦</span></div>

          <p class="intro__date">${bilingual(intro.date)}</p>

          <p class="intro__greeting">${bilingual(intro.greeting, { inline: true })}</p>
          <p class="intro__guest">${guestName}</p>

          <p class="intro__message">${bilingual(intro.message)}</p>

          <button type="button" class="intro__open">${bilingual(intro.button, { inline: true })}</button>
        </div>
      </div>
    </div>
  `);

  document.body.append(cover);
  document.documentElement.classList.add('is-locked');
  mountFallingPetals(cover, { count: intro.petals });

  return new Promise((resolve) => {
    cover.querySelector('.intro__open').addEventListener(
      'click',
      () => {
        onOpen?.();
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        cover.classList.add('is-leaving');
        setTimeout(
          () => {
            cover.remove();
            document.documentElement.classList.remove('is-locked');
            resolve();
          },
          reduced ? 300 : LEAVE_MS
        );
      },
      { once: true }
    );
  });
}
