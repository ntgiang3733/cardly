/**
 * Màn hình phong bì: nắp lật lên, túi trượt xuống, hai cánh bên tách ra, lộ thiệp phía sau.
 * Tắt bằng intro.enabled: false trong config, hoặc thêm #thiep vào cuối link.
 * Thời gian hiệu ứng nằm ở --intro-* trong css/intro.css; OPEN_MS phải khớp tổng thời gian đó.
 */
window.Intro = (function () {
  const cfg = window.WEDDING_CONFIG;
  const { $, esc } = window.Utils;
  const F = window.Format;
  const OPEN_MS = 2300;
  const AUTO_OPEN_DELAY = 900;

  function markup(date) {
    const i = cfg.intro;
    const front = `
      <small>${esc(i.label)}</small>
      <strong>${esc(cfg.groom.shortName)} <i class="intro__amp">&amp;</i> ${esc(cfg.bride.shortName)}</strong>
      <time datetime="${esc(cfg.weddingAt)}">${F.dots(date, " . ")}</time>`;
    const signature = `<em>${esc(i.signature)}</em>`;
    // .intro__closed: phong bì nguyên vẹn lúc chờ. Khi mở thì ẩn đi, để lộ 4 mảnh cắt bên dưới chuyển động.
    return `
      <div class="intro__piece intro__piece--left"></div>
      <div class="intro__piece intro__piece--right"></div>
      <div class="intro__piece intro__piece--pocket">${signature}</div>
      <div class="intro__piece intro__piece--flap">${front}</div>
      <div class="intro__piece intro__closed">
        ${front}${signature}
        ${i.tapToOpen ? `<span class="intro__hint">${esc(i.hint)}</span>` : ""}
      </div>`;
  }

  function finish(intro) {
    intro.remove();
    document.body.classList.remove("is-intro", "is-opening");
  }

  function open(intro, onOpen) {
    if (intro.dataset.phase === "opening") return;
    intro.dataset.phase = "opening";
    document.body.classList.add("is-opening");
    onOpen?.();
    setTimeout(() => finish(intro), OPEN_MS);
  }

  /** onOpen: chạy ngay khi phong bì bắt đầu mở (vd: phát nhạc — cần thao tác chạm của khách). */
  function start(date, onOpen) {
    const intro = $("#intro");
    const skip = !cfg.intro.enabled || location.hash === "#thiep"
      || matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (skip) return intro.remove();

    intro.innerHTML = markup(date);
    intro.hidden = false;
    document.body.classList.add("is-intro");

    if (cfg.intro.tapToOpen) {
      intro.setAttribute("role", "button");
      intro.setAttribute("tabindex", "0");
      intro.setAttribute("aria-label", cfg.intro.hint);
      intro.addEventListener("click", () => open(intro, onOpen));
      intro.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(intro, onOpen); }
      });
      intro.focus({ preventScroll: true });
    } else {
      setTimeout(() => open(intro, onOpen), AUTO_OPEN_DELAY);
    }
  }

  return { start };
})();
