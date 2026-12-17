import { html } from '../utils/html.js';
import { sectionTitle, mapBlock, decor as img } from './partials.js';

export function renderVenue({ venue, decor }) {
  return html`
    <section class="venue reveal">
      ${img(decor.tree1, 'venue__tree')}
      ${img(decor.flower2, 'venue__flower')}
      ${sectionTitle(venue.title)}
      ${mapBlock(venue)}
    </section>
  `;
}
