import { html } from '../utils/html.js';

export function renderHero({ hero, decor }) {
  return html`
    <section class="hero">
      <img class="hero__ornament" src="${decor.ornament}" alt="" aria-hidden="true" />
      <div class="hero__welcome">
        <img src="${decor.divider}" alt="" aria-hidden="true" />
        <p>${hero.welcome}</p>
        <img src="${decor.divider}" alt="" aria-hidden="true" class="flip-x" />
      </div>

      <h1 class="hero__names">
        <span>${hero.groom}</span>
        <span class="hero__amp">&amp;</span>
        <span>${hero.bride}</span>
      </h1>

      <div class="hero__scene" aria-hidden="true">
        <img class="hero__cloud hero__cloud--1" src="${decor.clouds[0]}" alt="" data-parallax-x="0.25" />
        <img class="hero__cloud hero__cloud--2" src="${decor.clouds[1]}" alt="" data-parallax-x="-0.4" />
        <img class="hero__cloud hero__cloud--3" src="${decor.clouds[2]}" alt="" data-parallax-x="-0.15" />
        <img class="hero__chateau" src="${decor.chateau}" alt="" />
      </div>
    </section>
  `;
}
