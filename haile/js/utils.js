/**
 * Tiện ích dùng chung: chọn phần tử, thoát HTML, tên khách, lưu trữ, thông báo, hộp thoại, sao chép.
 */
window.Utils = (function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  /** Thoát ký tự HTML — mọi chữ lấy từ config/khách nhập đều đi qua hàm này. */
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ESC[c]);

  /** Tên khách lấy từ ?to=... trên link (nếu có). */
  const guestFromUrl = () => (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 60);

  /** Thay {guest} trong chuỗi bằng tên khách (đã thoát HTML). */
  function withGuest(text, fallback) {
    return esc(text).replace(/\{guest\}/g, esc(guestFromUrl() || fallback));
  }

  const store = {
    get(key, fallback) {
      try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* chế độ ẩn danh: bỏ qua */ }
    },
  };

  /* ---------- Thông báo nhỏ ở đáy màn hình ---------- */
  let toastTimer;
  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-shown"), 2200);
  }

  async function copyText(text, done = "Đã sao chép") {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Webview cũ (Zalo/Facebook) không có Clipboard API
      const area = Object.assign(document.createElement("textarea"), { value: text });
      area.style.cssText = "position:fixed;opacity:0";
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    toast(done);
  }

  /* ---------- Hộp thoại dùng chung (<dialog id="modal">) ---------- */
  const modal = {
    open(html, { className = "", onClose } = {}) {
      const dlg = $("#modal");
      const previous = dlg._onClose; // hộp thoại trước chưa kịp dọn dẹp
      dlg._onClose = null;
      previous?.();
      $("#modal-body").innerHTML = html;
      dlg.className = `modal ${className}`.trim();
      dlg._onClose = onClose;
      if (!dlg.open) dlg.showModal();
      document.documentElement.classList.add("is-locked");
      return $("#modal-body");
    },
    close() {
      const dlg = $("#modal");
      if (dlg.open) dlg.close();
    },
    init() {
      const dlg = $("#modal");
      dlg.addEventListener("close", () => {
        // Sự kiện close đến sau một nhịp: nếu đã mở hộp thoại khác ngay sau đó thì không xoá nội dung mới
        if (dlg.open) return;
        document.documentElement.classList.remove("is-locked");
        $("#modal-body").innerHTML = ""; // dừng video YouTube nếu đang phát
        const onClose = dlg._onClose;
        dlg._onClose = null;
        onClose?.();
      });
      // Bấm ra ngoài khung để đóng
      dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
      $("#modal-close").addEventListener("click", () => dlg.close());
    },
  };

  /** Mã ngẫu nhiên cho mỗi máy (để Google Sheet sửa dòng cũ khi khách gửi lại). */
  function deviceId(key) {
    let id = localStorage.getItem(key);
    if (!id) {
      id = crypto.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try { localStorage.setItem(key, id); } catch { /* bỏ qua */ }
    }
    return id;
  }

  return { $, $$, esc, guestFromUrl, withGuest, store, toast, copyText, modal, deviceId };
})();
