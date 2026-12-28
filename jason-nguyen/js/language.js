/**
 * Đa ngôn ngữ Việt / Anh. Chạy trong <head> để trang không bị nháy sai ngôn ngữ.
 *   - Chữ: viết cả hai bản trong index.html với lang="vi" / lang="en", css/language.css ẩn bản còn lại.
 *   - Form: placeholder và option dùng data-vi / data-en (value gửi đi luôn giữ nguyên).
 *   - Ngôn ngữ ban đầu: ?lang=vi|en trên link → lựa chọn lần trước → ngôn ngữ trình duyệt.
 */
(function () {
  const LANGS = ["vi", "en"];
  const STORAGE_KEY = "card-lang";
  const root = document.documentElement;

  function readSaved() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null; // chế độ riêng tư có thể chặn localStorage
    }
  }

  function save(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
  }

  function initialLang() {
    const requested = new URLSearchParams(location.search).get("lang");
    const browser = (navigator.languages || []).some((l) => /^vi\b/i.test(l)) ? "vi" : "en";
    return [requested, readSaved(), browser].find((l) => LANGS.includes(l));
  }

  function render() {
    const lang = root.lang;

    document.querySelectorAll("[data-vi][data-en]").forEach((el) => {
      const text = el.dataset[lang];
      if (el.tagName === "OPTION") el.textContent = text;
      else el.placeholder = text;
    });

    document.querySelectorAll("#lang-switch button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });

    document.dispatchEvent(new Event("languagechange"));
  }

  root.lang = initialLang();

  document.addEventListener("DOMContentLoaded", () => {
    render();

    document.getElementById("lang-switch").addEventListener("click", (event) => {
      event.stopPropagation(); // không tính là cú chạm bật nhạc nền
      const button = event.target.closest("button");
      if (!button) return;
      root.lang = button.dataset.lang;
      save(root.lang);
      render();
    });
  });
})();
