/**
 * Template helper nhỏ gọn, tự escape giá trị chèn vào để chống XSS
 * (quan trọng với lời chúc do khách nhập).
 *
 *   html`<p>${userText}</p>`        -> userText được escape
 *   html`<ul>${items.map(i => html`<li>${i}</li>`)}</ul>` -> lồng nhau OK
 *   raw('<b>trusted</b>')           -> chèn nguyên văn (chỉ dùng cho chuỗi tin cậy)
 */

class SafeHtml {
  constructor(value) {
    this.value = value;
  }
  toString() {
    return this.value;
  }
}

const ESCAPE_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ESCAPE_MAP[ch]);
}

export function raw(value) {
  return new SafeHtml(String(value));
}

function stringify(value) {
  if (value == null || value === false) return '';
  if (value instanceof SafeHtml) return value.value;
  if (Array.isArray(value)) return value.map(stringify).join('');
  return escapeHtml(value);
}

export function html(strings, ...values) {
  let out = strings[0];
  values.forEach((v, i) => {
    out += stringify(v) + strings[i + 1];
  });
  return new SafeHtml(out);
}

/** Tạo DOM element từ một SafeHtml (lấy phần tử gốc đầu tiên). */
export function toElement(safe) {
  const tpl = document.createElement('template');
  tpl.innerHTML = stringify(safe).trim();
  return tpl.content.firstElementChild;
}

/**
 * Text { en, vi } -> chỉ hiển thị tiếng Việt (thiệp này bỏ tiếng Anh).
 * Nếu chỉ là string thì trả nguyên. Thiếu vi thì dùng en.
 */
export function bilingual(text, { inline = false } = {}) {
  if (text == null) return '';
  if (typeof text === 'string') return html`${text}`;
  const value = text.vi ?? text.en ?? '';
  if (inline) return html`${value}`;
  return html`<span class="bi"><span class="bi__en">${value}</span></span>`;
}
