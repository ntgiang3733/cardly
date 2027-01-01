/** Photo gallery: main carousel, arrows and thumbnails. */
{
  const slides = $('[data-gallery-slides]');
  const thumbnails = $('[data-gallery-thumbnails]');

  slides.append(...WEDDING.gallery.map(({ image }, index) =>
    createElement('img', {
      className: 'carousel__slide gallery__photo',
      loading: 'lazy', // before src, or the download starts at once
      src: image,
      alt: `Ảnh cưới ${index + 1}`,
    })));

  const carousel = createCarousel(slides, (activeIndex) => {
    $$('button', thumbnails).forEach((button, index) => {
      button.setAttribute('aria-current', index === activeIndex);
    });
  });

  thumbnails.append(...WEDDING.gallery.map(({ thumbnail }, index) =>
    createElement('button', { type: 'button', onclick: () => carousel.goTo(index) },
      createElement('img', { loading: 'lazy', src: thumbnail, alt: `Xem ảnh ${index + 1}` }))));

  $$('[data-gallery-step]').forEach((button) => {
    button.addEventListener('click', () => carousel.step(Number(button.dataset.galleryStep)));
  });
}
