/**
 * Biểu mẫu: Xác nhận tham dự (RSVP) và Sổ lưu bút.
 * Dữ liệu luôn lưu trên máy khách (localStorage); nếu có rsvp.endpoint thì gửi thêm lên
 * Google Sheet qua Apps Script (google-sheet/Code.gs).
 */
window.Forms = (function () {
  const cfg = window.WEDDING_CONFIG;
  const { $, esc, store, toast, modal, guestFromUrl, deviceId } = window.Utils;
  const KEY = { rsvp: "hl.rsvp", wishes: "hl.wishes", device: "hl.deviceId" };
  const endpoint = cfg.rsvp.endpoint;

  /** Gửi lên Google Sheet. text/plain để tránh preflight CORS (Apps Script không trả lời preflight). */
  async function send(payload) {
    if (!endpoint) return;
    const body = JSON.stringify({ ...payload, invitedAs: guestFromUrl(), deviceId: deviceId(KEY.device) });
    const opts = { method: "POST", body, headers: { "Content-Type": "text/plain;charset=utf-8" } };
    try {
      const res = await fetch(endpoint, opts);
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "rejected");
    } catch (err) {
      // Webview Zalo/Facebook không đọc được phản hồi chuyển hướng của Google → gửi kiểu no-cors
      if (err instanceof TypeError) await fetch(endpoint, { ...opts, mode: "no-cors" });
      else throw err;
    }
  }

  /** Khoá nút trong lúc gửi, báo lỗi nếu mạng hỏng. Trả về true nếu gửi xong. */
  async function submitWith(button, label, payload) {
    button.disabled = true;
    button.textContent = "Đang gửi...";
    try {
      await send(payload);
      return true;
    } catch {
      toast("Gửi chưa được, bạn kiểm tra mạng rồi thử lại nhé!");
      return false;
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  }

  /* ================= Xác nhận tham dự ================= */
  function rsvpStatus(r) {
    return r.attend === "yes"
      ? `Cảm ơn ${r.name}! Chúng mình đã ghi nhận ${r.count} người tham dự.`
      : `Cảm ơn ${r.name} đã phản hồi. Hẹn gặp bạn vào dịp khác nhé!`;
  }

  function showRsvpStatus(r) {
    const el = $("[data-rsvp-status]");
    if (!el || !r) return;
    el.hidden = false;
    el.textContent = rsvpStatus(r);
  }

  function openRsvp() {
    const saved = store.get(KEY.rsvp, null) || { name: guestFromUrl(), attend: "yes", count: 1 };
    const options = Array.from({ length: cfg.rsvp.maxGuests }, (_, i) =>
      `<option value="${i + 1}"${Number(saved.count) === i + 1 ? " selected" : ""}>${i + 1} người</option>`).join("");
    const body = modal.open(`
      <h2 class="modal__title">${esc(cfg.rsvp.heading)}</h2>
      <form class="form" novalidate>
        <label>Họ và tên
          <input name="name" maxlength="60" autocomplete="name" required value="${esc(saved.name)}" placeholder="Tên của bạn">
        </label>
        <fieldset class="form__choice">
          <legend>Bạn sẽ đến chứ?</legend>
          <label><input type="radio" name="attend" value="yes"${saved.attend !== "no" ? " checked" : ""}> Mình sẽ đến</label>
          <label><input type="radio" name="attend" value="no"${saved.attend === "no" ? " checked" : ""}> Tiếc quá, mình bận</label>
        </fieldset>
        <label data-count>Số người tham dự
          <select name="count">${options}</select>
        </label>
        <button class="btn-solid" type="submit">Gửi xác nhận</button>
      </form>`);

    const form = $("form", body);
    const countBox = $("[data-count]", body);
    const sync = () => { countBox.hidden = form.attend.value !== "yes"; };
    form.addEventListener("change", sync);
    sync();

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const r = {
        name: form.name.value.trim(),
        attend: form.attend.value,
        count: form.attend.value === "yes" ? Number(form.count.value) : 0,
      };
      if (!r.name) return form.name.focus();
      const btn = $("button[type=submit]", form);
      if (!(await submitWith(btn, "Gửi xác nhận", r))) return;
      store.set(KEY.rsvp, { ...r, at: new Date().toISOString() });
      showRsvpStatus(r);
      modal.close();
      toast(rsvpStatus(r));
    });
  }

  /* ================= Sổ lưu bút ================= */
  const wishCard = (w) => `
    <article class="wish">
      <p class="wish__to">Gửi ${esc(cfg.groom.shortName)} &amp; ${esc(cfg.bride.shortName)},</p>
      <p class="wish__message">${esc(w.message)}</p>
      <p class="wish__from">— ${esc(w.name)}</p>
    </article>`;

  function openGuestbook() {
    const wishes = [...store.get(KEY.wishes, []), ...cfg.guestbook.samples];
    const body = modal.open(`
      <header class="modal__header">
        <small>THƯ GỬI HAI BẠN</small>
        <h2 class="modal__title">${esc(cfg.guestbook.heading)}</h2>
      </header>
      <div class="wishes">${wishes.map(wishCard).join("")}</div>
      <form class="form form--wish" novalidate>
        <label>Tên của bạn <input name="name" maxlength="60" required value="${esc(guestFromUrl())}"></label>
        <label>Lời chúc <textarea name="message" rows="3" maxlength="500" required placeholder="Viết đôi lời gửi cô dâu chú rể..."></textarea></label>
        <button class="btn-solid" type="submit">Gửi lời chúc</button>
      </form>`, { className: "modal--guestbook" });

    const form = $("form", body);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const w = { name: form.name.value.trim(), message: form.message.value.trim() };
      if (!w.name) return form.name.focus();
      if (!w.message) return form.message.focus();
      if (!(await submitWith($("button[type=submit]", form), "Gửi lời chúc", { type: "wish", ...w }))) return;
      store.set(KEY.wishes, [w, ...store.get(KEY.wishes, [])]);
      $(".wishes", body).insertAdjacentHTML("afterbegin", wishCard(w));
      $(".wishes", body).scrollTop = 0;
      form.message.value = "";
      toast("Cảm ơn lời chúc của bạn!");
    });
  }

  function init() {
    window.Widgets.register("rsvp", openRsvp);
    window.Widgets.register("guestbook", openGuestbook);
    showRsvpStatus(store.get(KEY.rsvp, null));
  }

  return { init };
})();
