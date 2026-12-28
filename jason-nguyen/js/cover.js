/**
 * Màn hình mở thiệp: chạm vào bất kỳ đâu để mở.
 * Tên khách mời lấy từ link: ?to=Bạn%20Linh%20Trang (không có thì giữ tên mặc định trong index.html).
 */
(function () {
  // Dài hơn một chút so với transition của hai cánh thiệp trong css/cover.css.
  const OPEN_MS = 2100;
  const GUEST_MAX_LENGTH = 60;

  const root = document.documentElement;
  const cover = document.getElementById("cover");
  const page = document.querySelector(".ladi-wraper");

  const guest = (new URLSearchParams(location.search).get("to") || "")
    .trim()
    .slice(0, GUEST_MAX_LENGTH);
  if (guest) document.getElementById("cover-guest").textContent = guest;

  // Luôn bắt đầu từ đầu trang, kể cả khi tải lại giữa chừng.
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  page.inert = true;

  // Nhạc nền tự phát từ chính cú click này (js/music-player.js).
  cover.addEventListener(
    "click",
    () => {
      cover.classList.add("is-opening");
      page.inert = false;
      setTimeout(() => {
        root.classList.remove("cover-closed");
      }, OPEN_MS / 2);
      setTimeout(() => cover.remove(), OPEN_MS);
    },
    { once: true }
  );
})();
