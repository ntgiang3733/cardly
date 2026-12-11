/**
 * Đổ nội dung config vào các <section data-section="..."> trong index.html.
 * Phần nào có enabled: false trong config thì bị gỡ khỏi trang.
 */
window.Render = (function () {
  const cfg = window.WEDDING_CONFIG;
  const { $$ } = window.Utils;

  /** Tên section trong index.html -> khoá trong config (để đọc enabled). */
  const CONFIG_KEY = {
    greeting: "greeting", people: "couple", interview: "interview", schedule: "schedule",
    gallery: "gallery", video: "video", notices: "notices", gift: "gift", guestbook: "guestbook",
    rsvp: "rsvp", guestPhotos: "guestPhotos", closing: "closing",
  };

  const isEnabled = (name) => {
    const part = cfg[CONFIG_KEY[name]];
    return !part || part.enabled !== false;
  };

  function run() {
    const ctx = { date: window.Format.parse(cfg.weddingAt) };
    document.title = cfg.share.title;

    $$("[data-section]").forEach((el) => {
      const name = el.dataset.section;
      const build = window.Sections[name];
      if (!build || !isEnabled(name)) return el.remove();
      el.innerHTML = build(cfg, ctx);
    });
    return ctx;
  }

  return { run };
})();
