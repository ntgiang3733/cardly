/**
 * Form xác nhận tham dự. Các ô nhập khai báo trong rsvp.fields (js/config.js).
 * Phản hồi lưu trên máy khách; có rsvp.endpoint thì gửi thêm lên đó.
 */
window.Rsvp = (function () {
  const cfg = window.CARD_CONFIG.rsvp;
  const { $, $$, esc } = window.Utils;
  const STORAGE_KEY = "linhphan.rsvp";

  function field(f) {
    const required = f.required ? "required" : "";
    if (f.options) {
      return `
        <fieldset class="rsvp__field">
          <legend>${esc(f.label)}</legend>
          ${f.options.map((o) => `
            <label class="rsvp__option">
              <input type="radio" name="${esc(f.name)}" value="${esc(o.value)}" ${required}> ${esc(o.label)}
            </label>`).join("")}
        </fieldset>`;
    }
    return `
      <label class="rsvp__field">
        ${esc(f.label)}
        ${f.note ? `<small>${esc(f.note)}</small>` : ""}
        <input type="text" name="${esc(f.name)}" maxlength="200" ${required}
          ${f.autocomplete ? `autocomplete="${esc(f.autocomplete)}"` : ""}
          ${f.inputmode ? `inputmode="${esc(f.inputmode)}"` : ""}>
      </label>`;
  }

  const template = () => `
    <button class="rsvp__close" type="button" aria-label="Đóng">&times;</button>
    <h2 class="rsvp__title" id="rsvp-title">${esc(cfg.heading)}</h2>
    ${cfg.deadline ? `<p class="rsvp__deadline">${esc(cfg.deadline)}</p>` : ""}
    <form class="rsvp__form">
      ${cfg.fields.map(field).join("")}
      <p class="rsvp__error" role="alert" hidden>${esc(cfg.error)}</p>
      <button class="rsvp__submit" type="submit">${esc(cfg.submit)}</button>
    </form>
    <p class="rsvp__success" role="status" hidden>${esc(cfg.success)}</p>`;

  /** text/plain để tránh preflight CORS mà Apps Script không trả lời. */
  async function send(payload) {
    if (!cfg.endpoint) {
      console.warn("rsvp.endpoint đang trống: phản hồi chỉ được lưu trên máy này.");
      return;
    }
    const response = await fetch(cfg.endpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "rejected");
  }

  function saveLocally(payload) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch { /* trình duyệt chặn localStorage: bỏ qua */ }
  }

  function init() {
    const dialog = $("#rsvp");
    dialog.innerHTML = template();
    const form = $("form", dialog);
    const error = $(".rsvp__error", dialog);
    const success = $(".rsvp__success", dialog);
    const button = $(".rsvp__submit", dialog);

    $$("[data-open-rsvp]").forEach((el) => el.addEventListener("click", () => dialog.showModal()));
    $(".rsvp__close", dialog).addEventListener("click", () => dialog.close());
    // Vùng nền mờ quanh hộp thoại cũng thuộc <dialog>, nên phải so toạ độ
    dialog.addEventListener("mousedown", (e) => {
      const box = dialog.getBoundingClientRect();
      const inside = e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom;
      if (e.target === dialog && !inside) dialog.close();
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const payload = Object.fromEntries(new FormData(form));
      error.hidden = true;
      button.disabled = true;
      button.textContent = cfg.sending;
      try {
        await send(payload);
        saveLocally(payload);
        form.hidden = true;
        success.hidden = false;
      } catch {
        error.hidden = false;
      } finally {
        button.disabled = false;
        button.textContent = cfg.submit;
      }
    });
  }

  return { init };
})();
