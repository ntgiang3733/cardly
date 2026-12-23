import { html, bilingual } from '../utils/html.js';
import { sectionTitle, dateBlock, mapBlock, decor as img } from './partials.js';

function family({ label, names, address }) {
  return html`
    <div class="family">
      <span class="family__label">${bilingual(label, { inline: true })}</span>
      ${names.map((n) => html`<span class="family__name">${n}</span>`)}
      ${address ? html`<span class="family__address">${address}</span>` : ''}
    </div>
  `;
}

export function renderCeremony({ ceremony, decor }) {
  const [bride, groom] = ceremony.couple;
  const { event, party } = ceremony;

  return html`
    <section class="ceremony">
      ${img(decor.tree1, 'ceremony__tree ceremony__tree--left', { 'data-parallax-y': '0.08' })}
      ${img(decor.tree2, 'ceremony__tree ceremony__tree--right', { 'data-parallax-y': '0.06' })}

      <div class="reveal">
        ${sectionTitle(ceremony.title, { inline: true })}
        <div class="families">
          ${family(ceremony.families[1])}
          <div class="families__divider" aria-hidden="true"></div>
          ${family(ceremony.families[0])}
        </div>
        <p class="announcement">${bilingual(ceremony.announcement)}</p>
      </div>

      <div class="couple reveal">
        ${img(decor.flower1, 'couple__flower couple__flower--tr')}
        ${img(decor.flower2, 'couple__flower couple__flower--bl')}
        <h3 class="couple__name">${groom.name}</h3>
        <div class="couple__role">${bilingual(groom.role, { inline: true })}</div>
        <div class="couple__amp">&amp;</div>
        <h3 class="couple__name">${bride.name}</h3>
        <div class="couple__role">${bilingual(bride.role, { inline: true })}</div>
      </div>

      <div class="event reveal">
        <p class="event__desc">${bilingual(event.description)}</p>
        <p class="event__at">VÀO LÚC</p>
        <div class="event__time">${event.time}</div>
        ${dateBlock(event.date)}
      </div>

      ${party
        ? html`<div class="event event--party reveal">
            ${sectionTitle(party.title, { inline: true })}
            <h3 class="reception__intro">${bilingual(party.intro)}</h3>
            ${dateBlock(party.date, { divider: 'line' })}
            <div class="event__venue">${sectionTitle(party.venueTitle)}</div>
            ${mapBlock(party)}
          </div>`
        : ''}
    </section>
  `;
}
