import { html, bilingual } from '../utils/html.js';
import { splitDuration } from '../utils/date.js';
import { sectionTitle, dateBlock, decor as img } from './partials.js';

export function renderReception({ reception, decor }) {
  return html`
    <div class="brick-divider" aria-hidden="true"><img src="${decor.brick}" alt="" loading="lazy" /></div>

    <section class="reception">
      ${img(decor.flower1, 'reception__flower', { 'data-rotate': '-25' })}
      ${img(decor.tree2, 'reception__branch', { 'data-parallax-y': '0.07', 'data-rotate': '50' })}

      ${reception.preface
        ? html`<div class="reception__preface reveal">
            <h3 class="reception__intro">${bilingual(reception.preface.description)}</h3>
            <div class="event__time">${reception.preface.time}</div>
          </div>`
        : ''}

      <div class="reveal">
        ${sectionTitle(reception.title, { inline: true })}
        <h3 class="reception__intro">${bilingual(reception.intro)}</h3>
        <div class="event__time">${reception.time}</div>
        ${dateBlock(reception.date, { divider: 'line' })}

        <div class="reception__highlights">
          ${reception.highlights.map(
            (h) => html`<div class="highlight">
              <span class="highlight__label">${bilingual(h.label)}</span>
              <span class="highlight__time">${h.time}</span>
            </div>`
          )}
        </div>
      </div>

      <div class="countdown reveal" data-target="${reception.countdownTo}">
        <h2 class="countdown__title">Cùng đếm ngược</h2>
        <div class="countdown__grid">
          ${[
            ['days', 'Ngày'],
            ['hours', 'Giờ'],
            ['minutes', 'Phút'],
            ['seconds', 'Giây'],
          ].map(
            ([key, vi]) => html`<div class="countdown__cell">
              <span class="countdown__value" data-unit="${key}">--</span>
              <span class="countdown__unit">${vi}</span>
            </div>`
          )}
        </div>
      </div>
    </section>
  `;
}

export function mountReception(root) {
  const box = root.querySelector('.countdown');
  if (!box) return;
  const target = new Date(box.dataset.target).getTime();
  const cells = Object.fromEntries([...box.querySelectorAll('[data-unit]')].map((el) => [el.dataset.unit, el]));

  const tick = () => {
    const parts = splitDuration(target - Date.now());
    for (const [unit, el] of Object.entries(cells)) el.textContent = String(parts[unit]).padStart(2, '0');
  };
  tick();
  setInterval(tick, 1000);
}
