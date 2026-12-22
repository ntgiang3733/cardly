/** Thiết lập viewport và các biến toàn cục mà thư viện LadiPage cần. */
(function () {
  const MOBILE_WIDTH = 420;

  /** Phóng/thu trang rộng 420px cho vừa bề ngang màn hình. LadiPage cũng gọi lại hàm này. */
  window.ladi_viewport = function (widthProperty = "innerWidth") {
    const scale = window[widthProperty] / MOBILE_WIDTH;

    let viewport = document.getElementById("viewport");
    if (!viewport) {
      viewport = document.createElement("meta");
      viewport.id = "viewport";
      viewport.name = "viewport";
      document.head.appendChild(viewport);
    }

    viewport.content = [
      `width=${MOBILE_WIDTH}`,
      "user-scalable=no",
      `initial-scale=${scale}`,
      `minimum-scale=${scale}`,
      `maximum-scale=${scale}`,
    ].join(",");
  };

  window.ladi_is_desktop = false;
  window.ladi_viewport();

  window.LADI_CONFIG = window.LADI_CONFIG || {};
  window.LADI_CONFIG.cookie_consent = {
    enabled: false,
    analytics: true,
    marketing: true,
    functional: true,
  };

  // Hàng đợi sự kiện Facebook / TikTok Pixel.
  window.ladi_fbq_data = [];
  window.ladi_fbq = function () {
    window.ladi_fbq_data.push(arguments);
  };
  window.ladi_ttq_data = [];
  window.ladi_ttq = function () {
    window.ladi_ttq_data.push(arguments);
  };
})();
