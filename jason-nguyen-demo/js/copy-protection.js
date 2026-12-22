/** Hạn chế sao chép: chặn chuột phải, xem mã nguồn và phím tắt DevTools. */
(function () {
  window.oncontextmenu = () => false;

  document.addEventListener("keydown", (event) => {
    const { key, ctrlKey, metaKey, shiftKey } = event;

    const isDevTools =
      key === "F12" || (ctrlKey && shiftKey && (key === "I" || key === "J"));
    const isViewSource = (ctrlKey || metaKey) && key.toLowerCase() === "u";

    if (isDevTools || isViewSource) event.preventDefault();

    // Ctrl+U (chữ thường) chỉ bị chặn, không hiện thông báo.
    if (isDevTools || (ctrlKey && key === "U")) alert("Không được phép!");
  });

  console.log("%cDừng lại!", "font-size: 48px; font-weight: bold; color: red;");
  console.log(
    '%cĐây là một tính năng của trình duyệt dành cho các nhà phát triển. Nếu ai đó bảo bạn sao chép-dán nội dung nào đó vào đây để bật một tính năng của LadiPage hoặc "hack" tài khoản của người khác, thì đó là hành vi lừa đảo và sẽ khiến họ có thể truy cập vào tài khoản của bạn.',
    "font-size: 16px;"
  );
})();
