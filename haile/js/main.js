/**
 * Điểm khởi động: dựng nội dung → gắn tương tác → mở phong bì.
 */
(function () {
  const ctx = window.Render.run();
  window.Utils.modal.init();
  window.Widgets.init(ctx.date);
  window.Forms.init();
  window.Intro.start(ctx.date, () => window.Widgets.music.play());
})();
