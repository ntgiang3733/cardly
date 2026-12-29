/**
 * Phong bì mở thiệp: chạm → con dấu phát sáng → nắp nhấc lên, ánh sáng hắt ra → thiệp hiện dần.
 * Chuyển động nằm trong css/intro.css; có intro.video thì phát video thay cho phong bì.
 * Nhạc nền bắt đầu từ lần chạm này.
 */
window.Intro = (function () {
  const cfg = window.CARD_CONFIG;
  const { $, esc, reducedMotion } = window.Utils;
  const IMG = "assets/images";
  const OPEN_MS = 4000; // nắp vẫn đang nhấc lên khi thiệp bắt đầu hiện ra
  const FADE_MS = 1400; // khớp transition của .intro
  const VIDEO_FADE_BEFORE_END = 0.8; // giây

  const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 9-14 9z"/></svg>';

  function createMusic() {
    if (!cfg.music) return { play() {}, showButton() {} };
    const button = $("#music");
    const audio = new Audio(cfg.music);
    audio.loop = true;

    function sync() {
      button.innerHTML = audio.paused ? ICON_PLAY : ICON_PAUSE;
      button.setAttribute("aria-label", audio.paused ? "Phát nhạc" : "Tạm dừng nhạc");
    }
    const play = () => audio.play().catch(sync);

    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    button.addEventListener("click", () => (audio.paused ? play() : audio.pause()));

    // Rời tab / chuyển ứng dụng thì tắt nhạc; quay lại thì phát tiếp nếu trước đó đang phát
    let resumeOnReturn = false;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        resumeOnReturn = !audio.paused;
        audio.pause();
      } else if (resumeOnReturn) {
        resumeOnReturn = false;
        play();
      }
    });

    sync();
    return { play, showButton() { button.hidden = false; } };
  }

  function init(onOpened) {
    const intro = $("#intro");
    const music = createMusic();
    const { label, video: videoSrc } = cfg.intro;

    intro.innerHTML = `
      <button class="intro__cover" type="button">
        <span class="envelope" role="img" aria-label="Mở thiệp mời">
          <span class="envelope__light"></span>
          <img class="envelope__body" src="${IMG}/envelope-body.webp" alt="" draggable="false">
          <span class="envelope__shade"></span>
          <span class="envelope__rim"></span>
          <span class="envelope__flap">
            <img class="envelope__paper" src="${IMG}/envelope-flap.webp" alt="" draggable="false">
            <span class="envelope__halo"></span>
            <span class="envelope__seal">
              <img src="${IMG}/envelope-seal.webp" alt="" draggable="false">
              <span class="envelope__ring"></span>
            </span>
          </span>
        </span>
        <span class="intro__tap"><i class="intro__chevron"></i><span class="intro__label">${esc(label)}</span></span>
      </button>
      ${videoSrc ? `<video class="intro__video" src="${esc(videoSrc)}" muted playsinline preload="auto"></video>` : ""}`;
    document.documentElement.classList.add("is-locked");

    let revealed = false;
    function reveal() {
      if (revealed) return;
      revealed = true;
      intro.classList.add("is-open");
      document.documentElement.classList.remove("is-locked");
      music.showButton();
      onOpened();
      setTimeout(() => intro.remove(), FADE_MS);
    }

    const video = $(".intro__video", intro);
    $(".intro__cover", intro).addEventListener("click", () => {
      music.play();
      if (!video) {
        intro.classList.add("is-opening");
        setTimeout(reveal, reducedMotion() ? 0 : OPEN_MS);
        return;
      }
      intro.classList.add("is-playing");
      video.addEventListener("timeupdate", () => {
        if (video.currentTime >= video.duration - VIDEO_FADE_BEFORE_END) reveal();
      });
      video.addEventListener("ended", reveal);
      video.addEventListener("error", reveal);
      video.play().catch(reveal); // video hỏng thì vẫn vào được thiệp
    }, { once: true });
  }

  return { init };
})();
