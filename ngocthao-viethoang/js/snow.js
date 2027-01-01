/** Snow over the cover photo. Drawn with CSS: phones in Low Power Mode show a play button on videos instead. */
{
  const FLAKES = 26;
  const random = (min, max) => min + Math.random() * (max - min);

  $('[data-snow]').append(...Array.from({ length: FLAKES }, () => {
    const flake = createElement('i');
    const duration = random(7, 14);
    flake.style.left = `${random(0, 100)}%`;
    flake.style.setProperty('--size', `${random(2, 6)}px`);
    flake.style.setProperty('--drift', `${random(-30, 30)}px`);
    flake.style.opacity = random(.4, .9);
    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `${-random(0, duration)}s`; // already falling when the page opens
    return flake;
  }));
}
