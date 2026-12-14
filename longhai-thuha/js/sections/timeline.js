import { html, bilingual } from '../utils/html.js';
import { sectionTitle, decor as img } from './partials.js';

export function renderTimeline({ timeline, decor }) {
  return html`
    <section class="timeline reveal">
      ${sectionTitle(timeline.title)}
      <div class="timeline__body">
        <div class="timeline__branches" aria-hidden="true">
          ${img(decor.branch, 'timeline__branch')}
          ${img(decor.branch, 'timeline__branch')}
        </div>
        <ol class="timeline__list">
          ${timeline.items.map(
            (item) => html`<li class="timeline__item">
              <span class="timeline__time">${item.time}</span>
              <span class="timeline__dot" aria-hidden="true"></span>
              <span class="timeline__label">${bilingual(item.label)}</span>
            </li>`
          )}
        </ol>
      </div>
      ${img(decor.flower2, 'timeline__flower timeline__flower--a')}
      ${img(decor.tree2, 'timeline__flower timeline__flower--b')}
    </section>
  `;
}
