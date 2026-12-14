import { html, bilingual } from '../utils/html.js';
import { decor as img } from './partials.js';

export function renderDressCode({ dressCode, decor }) {
  return html`
    <section class="dress-code reveal">
      ${img(decor.flower1, 'dress-code__flower')}
      <h2 class="section-title">${dressCode.title}</h2>
      <p class="dress-code__subtitle">${bilingual(dressCode.subtitle)}</p>
      <div class="dress-code__swatches">
        ${dressCode.colors.map((c) => html`<span class="swatch" style="--swatch:${c}" title="${c}"></span>`)}
      </div>
    </section>
  `;
}
