import { html, bilingual } from '../utils/html.js';

export function renderFooter({ footer, decor }) {
  return html`
    <footer class="footer reveal">
      <p class="footer__message">${bilingual(footer.message)}</p>
      <img class="footer__fountain" src="${decor.fountain}" alt="" aria-hidden="true" loading="lazy" />
    </footer>
  `;
}
