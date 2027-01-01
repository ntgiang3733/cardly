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
if (WEDDING.musicUrl) {
  const audio = new Audio();
  const button = $('[data-music]');
  // Every kind of first move counts, scrolling included: which ones unlock sound is up to the browser.
  const gestures = ['touchstart', 'touchmove', 'touchend', 'pointerdown', 'pointerup', 'mousedown', 'click', 'wheel', 'scroll', 'keydown'];
  let resumeOnReturn = false;

  audio.preload = 'auto'; // buffered right away, so the first touch plays at once
  audio.src = WEDDING.musicUrl;
  audio.loop = true;
  button.hidden = false;

  const play = () => audio.play().catch(() => {}); // browsers refuse until the guest has tapped

  function startOnGesture(event) {
    if (!button.contains(event.target)) play();
  }
  gestures.forEach((name) => document.addEventListener(name, startOnGesture, { passive: true }));

  if (!document.hidden) play(); // some in-app browsers allow sound without a touch

  button.addEventListener('click', () => (audio.paused ? play() : audio.pause()));
  audio.addEventListener('playing', () => {
    gestures.forEach((name) => document.removeEventListener(name, startOnGesture));
  });
  audio.addEventListener('play', () => button.classList.add('is-playing'));
  audio.addEventListener('pause', () => button.classList.remove('is-playing'));

  function pauseInBackground() {
    if (audio.paused) return;
    resumeOnReturn = true;
    audio.pause();
  }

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
