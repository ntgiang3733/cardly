/** Map links and background music. */

// Google Maps links and embedded maps
$$('[data-map-link]').forEach((link) => {
  const place = encodeURIComponent(WEDDING.places[link.dataset.mapLink]);
  link.href = `https://www.google.com/maps/search/?api=1&query=${place}`;
});

$$('[data-map-embed]').forEach((frame) => {
  const place = encodeURIComponent(WEDDING.places[frame.dataset.mapEmbed]);
  frame.src = `https://maps.google.com/maps?q=${place}&hl=vi&z=15&output=embed`;
});

// Background music: starts at the guest's first touch and stops while the tab is in the background.
// Functions in this block are arrow functions: Safari on iOS 16 loses the block's constants inside function declarations.
if (WEDDING.musicUrl) {
  const audio = $('[data-audio]');
  const button = $('[data-music]');
  // Every kind of first move counts, scrolling included: which ones unlock sound is up to the browser.
  const gestures = ['touchstart', 'touchmove', 'touchend', 'pointerdown', 'pointerup', 'mousedown', 'click', 'wheel', 'scroll', 'keydown'];
  let resumeOnReturn = false;

  audio.src = WEDDING.musicUrl;
  button.hidden = false;

  const play = () => audio.play().catch(() => {}); // browsers refuse until the guest has tapped

  const startOnGesture = (event) => {
    if (!button.contains(event.target)) play();
  };
  gestures.forEach((name) => document.addEventListener(name, startOnGesture, { passive: true }));

  if (!document.hidden) play(); // some in-app browsers allow sound without a touch

  button.addEventListener('click', () => (audio.paused ? play() : audio.pause()));
  audio.addEventListener('playing', () => {
    gestures.forEach((name) => document.removeEventListener(name, startOnGesture));
  });
  audio.addEventListener('play', () => button.classList.add('is-playing'));
  audio.addEventListener('pause', () => button.classList.remove('is-playing'));

  const pauseInBackground = () => {
    if (audio.paused) return;
    resumeOnReturn = true;
    audio.pause();
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pauseInBackground();
    } else if (resumeOnReturn) {
      resumeOnReturn = false;
      play();
    }
  });
  window.addEventListener('pagehide', pauseInBackground); // in-app browsers on iOS may skip visibilitychange
  window.addEventListener('pageshow', () => {
    if (!resumeOnReturn || document.hidden) return;
    resumeOnReturn = false;
    play();
  });
}
