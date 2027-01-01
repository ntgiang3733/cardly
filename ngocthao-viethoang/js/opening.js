/** Opening screen: types the message, then fades out. SKIP closes it at once. */
{
  const TYPING_DELAY = 110;
  const CLOSING_DELAY = 1800;

  const opening = $('[data-opening]');
  const message = $('[data-opening-message]');
  const characters = [...message.textContent];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The untyped rest stays in place but invisible, so the lines do not move while typing.
  const typed = createElement('span', { className: 'opening__typed' });
  const rest = createElement('span', { className: 'opening__rest' });
  message.replaceChildren(typed, rest);

  let timer;

  function close() {
    clearTimeout(timer);
    opening.classList.add('is-closed');
    document.documentElement.classList.remove('is-opening');
  }

  function type(count) {
    typed.textContent = characters.slice(0, count).join('');
    rest.textContent = characters.slice(count).join('');

    const isDone = count === characters.length;
    timer = setTimeout(isDone ? close : () => type(count + 1), isDone ? CLOSING_DELAY : TYPING_DELAY);
  }

  document.documentElement.classList.add('is-opening');
  $('[data-opening-skip]').addEventListener('click', close);
  type(reducedMotion ? characters.length : 0);
}
