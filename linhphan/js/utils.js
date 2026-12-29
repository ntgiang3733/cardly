/** Tiện ích dùng chung. */
window.Utils = (function () {
  const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  /** Thoát ký tự HTML. */
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ESCAPES[c]);

  /** Như esc, và đổi "\n" thành <br>. */
  const lines = (value) => esc(value).replace(/\n/g, "<br>");

  /** Gọi callback một lần khi phần tử vào khung nhìn. */
  function onceVisible(elements, callback, threshold = 0.2) {
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        observer.unobserve(entry.target);
        callback(entry.target);
      });
    }, { threshold });
    elements.forEach((el) => observer.observe(el));
  }

  const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  return { $, $$, esc, lines, onceVisible, reducedMotion };
})();
