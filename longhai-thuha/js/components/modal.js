import { html, toElement } from '../utils/html.js';

/**
 * Mở 1 hộp thoại dùng <dialog> native (có sẵn focus trap, phím Esc).
 * Trả về element dialog; tự xoá khỏi DOM khi đóng.
 */
export function openModal(content, { className = '' } = {}) {
  const dialog = toElement(html`
    <dialog class="modal ${className}">
      <button type="button" class="modal__close" aria-label="Đóng">✕</button>
      <div class="modal__body">${content}</div>
    </dialog>
  `);

  dialog.querySelector('.modal__close').addEventListener('click', () => dialog.close());
  // Click ra ngoài nền mờ để đóng
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => dialog.remove());

  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}
