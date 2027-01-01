/** Fades [data-reveal] elements in the first time they enter the viewport. */
{
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
      target.classList.add('is-visible');
      observer.unobserve(target);
    });
  });

  $$('[data-reveal]').forEach((element) => observer.observe(element));
}
