/**
 * Adds an active slide to a CSS scroll-snap carousel (.carousel in components.css).
 * The slide nearest the centre gets the "is-active" class; clicking a side slide centres it.
 */
function createCarousel(container, onChange = () => {}) {
  let activeIndex = -1;

  const slides = () => [...container.children];
  const centreOffset = (slide) => slide.offsetLeft + slide.offsetWidth / 2 - container.clientWidth / 2;

  function update() {
    const distances = slides().map((slide) => Math.abs(centreOffset(slide) - container.scrollLeft));
    const nearest = distances.indexOf(Math.min(...distances));
    if (nearest === activeIndex) return;

    activeIndex = nearest;
    slides().forEach((slide, index) => slide.classList.toggle('is-active', index === activeIndex));
    onChange(activeIndex);
  }

  function goTo(index) {
    const target = slides()[Math.max(0, Math.min(index, slides().length - 1))];
    container.scrollTo({ left: centreOffset(target), behavior: 'smooth' });
  }

  container.addEventListener('scroll', update, { passive: true });
  container.addEventListener('click', (event) => {
    const index = slides().findIndex((slide) => slide.contains(event.target));
    if (index !== -1 && index !== activeIndex) goTo(index);
  });
  update();

  return {
    goTo,
    step: (offset) => goTo(activeIndex + offset),
  };
}
