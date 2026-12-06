/**
 * Màn hình mở thiệp: phong bì xanh rêu có viền ren và con dấu sáp.
 *
 *  - Ảnh phong bì: assets/decor/envelope-closed.png, cắt thành 2 lớp nắp/thân bằng clip-path
 *    (xem .opener__flap-img và .opener__pocket trong style.css) để nắp lật lên được.
 *  - Con dấu: assets/decor/wax-seal-blank.webp, chữ cái đầu tên hai bạn được chèn lên bằng chữ.
 *  - Chữ hiện lần lượt từng ký tự: "You're invited to" → tên → "Wedding day" → "Click to open".
 *  - Bấm bất kỳ đâu (hoặc Enter/Space): con dấu mờ đi, nắp lật lên, trang chính trượt từ trong
 *    phong bì lên phủ màn hình, thân phong bì trượt xuống biến mất.
 *
 *  Tắt màn này bằng `opener: false` trong config.js hoặc thêm #noi-dung vào link.
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const opener = document.getElementById("opener");          // lớp trước: thân + nắp + con dấu
  const back = document.getElementById("opener-back");       // lớp sau: lòng phong bì
  const card = document.querySelector("main.page");
  if (!opener) return;
  if (cfg.opener === false || location.hash === "#noi-dung") { opener.remove(); back.remove(); return; }
  window.WEDDING_OPENER = true;

  /* Thời gian (ms) — chỉnh ở đây */
  const T = {
    typeStart: 900,   // phong bì đứng yên trước khi chạy chữ
    perChar: 45,      // khoảng cách giữa 2 ký tự
    perCharNames: 85, // tên cô dâu chú rể chạy chậm hơn
    lineGap: 180,     // nghỉ giữa các dòng
    unveil: 700,      // trang chính vào vị trí chờ trong phong bì (sau khi túi đổi xong)
    rise: 1500,       // trang chính bắt đầu trượt lên (nắp gần lật xong)
    leave: 2700,      // thân phong bì bắt đầu trượt xuống (trang chính gần lên hết)
    done: 4100,       // dọn màn mở thiệp, trả trang về bình thường
  };

  document.body.classList.add("is-locked");

  /* Chữ cái đầu của tên gọi (chữ cuối trong shortName) trên con dấu: "Hồng Ngát" + "Văn Long" -> "N&L" */
  const initial = (name) => ((name || "").trim().split(/\s+/).pop() || "").charAt(0).toUpperCase();
  document.getElementById("opener-seal-text").textContent =
    `${initial(cfg.bride.shortName)}&${initial(cfg.groom.shortName)}`;

  /* ================= Chạy chữ ================= */
  function splitChars(el) {
    const text = el.textContent;
    el.setAttribute("aria-label", text);
    // Giữ khoảng trắng thật giữa các từ để dòng dài vẫn xuống hàng được
    // Dòng tên: dấu "&" nằm riêng 1 dòng -> "Hồng Ngát" / "&" / "Văn Long"
    const names = el.classList.contains("opener__line--names");
    el.innerHTML = text.split(" ").map((w) =>
      `<span class="word">${[...w].map((c) => `<span class="ch" aria-hidden="true">${c.replace("&", "&amp;")}</span>`).join("")}</span>`
    ).join(" ");
    if (names) el.innerHTML = el.innerHTML.replace(/ (<span class="word"><span class="ch" aria-hidden="true">&amp;<\/span><\/span>) /, "<br>$1<br>");
    return [...el.querySelectorAll(".ch")];
  }

  function typeAll() {
    const lines = [...opener.querySelectorAll("[data-type]")];
    let t = T.typeStart;
    lines.forEach((line, idx) => {
      const step = line.classList.contains("opener__line--names") ? T.perCharNames : T.perChar;
      splitChars(line).forEach((ch, i) => setTimeout(() => ch.classList.add("on"), t + i * step));
      t += line.querySelectorAll(".ch").length * step + T.lineGap;
      if (idx === lines.length - 1) setTimeout(() => line.classList.add("is-done"), t);
    });
  }

  /* ================= Mở phong bì ================= */
  let opened = false;
  function open() {
    if (opened) return;
    opened = true;
    window.scrollTo(0, 0);
    opener.querySelectorAll(".ch").forEach((c) => c.classList.add("on"));
    opener.classList.add("is-opening");
    back.classList.add("is-opening");
    // Đợi túi cũ mờ hẳn rồi mới đưa trang chính vào giữa 2 lớp, tránh lộ qua lớp đang mờ
    setTimeout(() => document.body.classList.add("is-unveiling"), T.unveil);

    setTimeout(() => {
      card.classList.add("is-rising");
      document.dispatchEvent(new Event("wedding:open")); // ảnh + thiệp nhỏ trượt ra (effects.js)
    }, T.rise);
    setTimeout(() => {
      opener.classList.add("is-leaving");
      back.classList.add("is-leaving");
    }, T.leave);
    setTimeout(() => {
      opener.remove();
      back.remove();
      document.body.classList.remove("is-locked", "is-unveiling");
      card.classList.remove("is-rising");
    }, T.done);
  }

  opener.addEventListener("click", open);
  opener.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
  });

  // Đợi font tải xong để chữ chạy không bị nhảy font giữa chừng
  (document.fonts?.ready || Promise.resolve()).then(typeAll);
})();
