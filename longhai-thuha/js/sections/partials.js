/** Mảnh giao diện dùng lại ở nhiều section. */
import { html, bilingual } from '../utils/html.js';

export function sectionTitle(text, { inline = false, tag = 'h2' } = {}) {
  const content = bilingual(text, { inline });
  return tag === 'h3'
    ? html`<h3 class="section-title">${content}</h3>`
    : html`<h2 class="section-title">${content}</h2>`;
}

/** Khối ngày:  SUNDAY | 24 | JANUARY  /  2027  /  (âm lịch) */
export function dateBlock(date, { divider = 'bar' } = {}) {
  return html`
    <div class="date-block">
      <div class="date-block__row">
        <span class="date-block__side date-block__side--right">${bilingual(date.weekday)}</span>
        <span class="date-block__sep date-block__sep--${divider}" aria-hidden="true"></span>
        <span class="date-block__day">${date.day}</span>
        <span class="date-block__sep date-block__sep--${divider}" aria-hidden="true"></span>
        <span class="date-block__side">${bilingual(date.month)}</span>
      </div>
      <div class="date-block__year">${date.year}</div>
      ${date.lunar ? html`<div class="date-block__lunar">${date.lunar}</div>` : ''}
    </div>
  `;
}

export function decor(src, className, attrs = {}) {
  const extra = Object.entries(attrs).map(([k, v]) => html` ${k}="${v}"`);
  return html`<img src="${src}" alt="" aria-hidden="true" class="decor ${className}" loading="lazy" decoding="async"${extra} />`;
}

/**
 * Khoá nút + đổi chữ "Đang gửi..." trong lúc chạy task (gửi lên Google Sheet).
 * Lỗi -> báo khách thử lại. Trả về true nếu thành công.
 */
export async function withBusyButton(button, task, ctx) {
  const label = button.textContent;
  button.disabled = true;
  button.textContent = 'Đang gửi...';
  try {
    await task();
    return true;
  } catch (err) {
    console.error('[card] send failed:', err);
    ctx.toast('Gửi chưa được, bạn kiểm tra mạng rồi thử lại nhé!');
    return false;
  } finally {
    button.disabled = false;
    button.textContent = label;
  }
}

/** Địa chỉ + bản đồ Google Maps + nút Chỉ đường. mapEmbed: link "Nhúng bản đồ"; thiếu thì tạo từ mapQuery. mapLink: link riêng cho nút Chỉ đường (tuỳ chọn). */
export function mapBlock({ address, mapQuery, mapEmbed, mapLink }) {
  const q = encodeURIComponent(mapQuery);
  const embedUrl = mapEmbed || `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
  const directionsUrl = mapLink || `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  return html`
    <p class="venue__address">${address}</p>
    <iframe class="venue__map" src="${embedUrl}" title="Bản đồ" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <a class="btn btn--outline" href="${directionsUrl}" target="_blank" rel="noopener noreferrer">📍 Chỉ đường</a>
  `;
}
