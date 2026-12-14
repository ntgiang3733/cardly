import { html } from '../utils/html.js';
import { sectionTitle, decor as img } from './partials.js';

export function renderVenue({ venue, decor }) {
  const q = encodeURIComponent(venue.mapQuery);
  const embedUrl = venue.mapEmbed || `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

  return html`
    <section class="venue reveal">
      ${img(decor.tree1, 'venue__tree')}
      ${img(decor.flower2, 'venue__flower')}
      ${sectionTitle(venue.title)}
      <p class="venue__address">${venue.address}</p>
      <iframe class="venue__map" src="${embedUrl}" title="Bản đồ" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      <a class="btn btn--outline" href="${directionsUrl}" target="_blank" rel="noopener noreferrer">📍 Chỉ đường</a>
    </section>
  `;
}
