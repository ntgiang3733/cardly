/** Khởi động: dựng nội dung → gắn tương tác → chờ khách mở phong bì. */
(function () {
  // Tải lại trang thì luôn về đầu thiệp, không giữ vị trí cuộn cũ
  history.scrollRestoration = "manual";
  scrollTo(0, 0);

  window.Sections.render();
  window.Rsvp.init();
  window.Intro.init(() => {
    window.Effects.init();
    window.Countdown.init();
  });
})();
