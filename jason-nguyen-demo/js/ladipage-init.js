/** Khởi chạy thư viện LadiPage (animation, popup, form, gallery, countdown). */
(function () {
  const RETRY_DELAY_MS = 100;

  const RUNTIME_CONFIG = {
    ladipage_id: "6b2282ff1df92bfc141e09eb",
    publish_platform: "LADIPAGEDNS",
    is_mobile_only: true,
    version: "1797388113578",
    cdn_url: "https://w.ladicdn.com/v5/source/",
    DOMAIN_SET_COOKIE: ["nawngswedding.online"],
    DOMAIN_FREE: ["preview.ldpdemo.com", "ldp.page"],
    bodyFontSize: 12,
    store_id: "691804d3a89f3900120ca482",
    store_id_int: 80084,
    store_id_int_counpon: 80084,
    store_ladiuid: "691804cf58bf5f00128438c7",
    time_zone: 7,
    currency: "VND",
    convert_replace_str: true,
    desktop_width: 960,
    mobile_width: 420,
    formdata: true,
    tracking_button_click: true,
    publish_time: 1797424774321,
    lang: "vi",
  };

  function start() {
    // Thư viện có thể chưa sẵn sàng, thử lại sau.
    if (!window.LadiPageScript || !window.ladi) {
      setTimeout(start, RETRY_DELAY_MS);
      return;
    }

    window.LadiPageApp = window.LadiPageApp || new window.LadiPageAppV2();
    Object.assign(window.LadiPageScript.runtime, RUNTIME_CONFIG);
    window.LadiPageScript.run(true);
    window.LadiPageScript.runEventScroll();
  }

  start();
})();
