import { config } from './config.js';
import { html, toElement } from './utils/html.js';
import { mountMusicPlayer } from './components/musicPlayer.js';
import { mountParallax, mountReveal } from './components/effects.js';
import { showIntroCover } from './components/introCover.js';

import { renderHero } from './sections/hero.js';
import { renderCeremony } from './sections/ceremony.js';
import { renderGallery, mountGallery } from './sections/gallery.js';
import { renderReception, mountReception } from './sections/reception.js';
import { renderCalendar, mountCalendar } from './sections/calendar.js';
import { renderVenue } from './sections/venue.js';
import { renderGuestbook, mountGuestbook } from './sections/guestbook.js';
import { renderGift, mountGift } from './sections/gift.js';
import { renderFooter } from './sections/footer.js';

/**
 * Thứ tự hiển thị trên trang. Thêm / bớt / đổi chỗ section chỉ cần sửa mảng này.
 * render(config, ctx) -> HTML,  mount(root, config, ctx) -> gắn sự kiện (tuỳ chọn)
 */
const SECTIONS = [
  { render: renderHero },
  { render: renderCeremony },
  { render: renderGallery, mount: mountGallery },
  { render: renderReception, mount: mountReception },
  { render: renderCalendar, mount: mountCalendar },
  { render: renderVenue },
  { render: renderGuestbook, mount: mountGuestbook },
  { render: renderGift, mount: mountGift },
  { render: renderFooter },
];

function applyTheme({ primary, background }) {
  const s = document.documentElement.style;
  s.setProperty('--color-primary', primary);
  s.setProperty('--color-bg', background);
}

function createToast() {
  const el = toElement(html`<div class="toast" role="status" aria-live="polite"></div>`);
  document.body.append(el);
  let timer;
  return (message) => {
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove('is-visible'), 2500);
  };
}

/** Tên khách lấy từ URL: index.html?guest=Anh%20Nam */
function getGuestName() {
  return new URLSearchParams(location.search).get('guest')?.trim() || config.meta.defaultGuest;
}

async function bootstrap() {
  const root = document.getElementById('app');
  const ctx = { guestName: getGuestName(), toast: createToast() };

  document.title = config.meta.title;
  applyTheme(config.theme);

  root.innerHTML = SECTIONS.map((s) => s.render(config, ctx)).join('');

  for (const { mount } of SECTIONS) {
    if (!mount) continue;
    try {
      await mount(root, config, ctx);
    } catch (err) {
      // Một section lỗi không làm hỏng cả thiệp
      console.error('[card] mount failed:', err);
    }
  }

  mountParallax(root);
  const music = mountMusicPlayer(config.music);

  // Màn hình mở thiệp: thiệp đã render sẵn bên dưới, mở xong thì chạy hiệu ứng vào trang
  if (config.intro?.enabled) {
    await showIntroCover(config, { guestName: ctx.guestName, onOpen: music.play });
  }
  document.documentElement.classList.add('is-opened');
  mountReveal(root);
}

bootstrap();
