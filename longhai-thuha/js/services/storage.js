/**
 * Lớp lưu trữ cho lời chúc & RSVP.
 *  - Luôn lưu trên máy khách (localStorage) để khách thấy lại lời chúc / xác nhận của mình.
 *  - Nếu có config.sheet.endpoint thì gửi thêm lên Google Sheet qua Apps Script (google-sheet/Code.gs):
 *      sheet "Xác nhận tham dự" và sheet "Lưu bút".
 * Gửi lỗi (mất mạng...) -> hàm ném lỗi, section báo cho khách thử lại; không lưu local.
 */
import { config } from '../config.js';

const KEYS = {
  wishes: 'wedding-card:wishes',
  rsvp: 'wedding-card:rsvp',
  device: 'wedding-card:device',
};

function read(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage đầy / bị chặn (private mode) -> bỏ qua */
  }
}

/** Mã ngẫu nhiên cho mỗi trình duyệt: khách gửi lại RSVP thì Sheet cập nhật dòng cũ thay vì thêm dòng mới. */
function deviceId() {
  let id = read(KEYS.device, null);
  if (!id) {
    id = crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    write(KEYS.device, id);
  }
  return id;
}

/** Tên khách trên link mời (?guest=...) — giúp đối chiếu khi khách gõ tên khác. */
function invitedAs() {
  return new URLSearchParams(location.search).get('guest')?.trim() ?? '';
}

/**
 * Gửi lên Google Sheet. Content-Type text/plain để tránh preflight CORS (Apps Script không trả lời preflight).
 * Không cấu hình endpoint -> bỏ qua (chỉ lưu local).
 */
async function sendToSheet(payload) {
  const endpoint = config.sheet?.endpoint;
  if (!endpoint) return;
  const opts = {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...payload, invitedAs: invitedAs(), deviceId: deviceId() }),
  };
  try {
    const res = await fetch(endpoint, opts);
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'rejected');
  } catch (err) {
    // Webview Zalo/Facebook không đọc được phản hồi chuyển hướng của Google -> gửi lại kiểu no-cors
    // (vẫn ghi được vào Sheet, chỉ là không đọc được kết quả). Mất mạng thì lần này cũng lỗi -> ném ra ngoài.
    if (err instanceof TypeError) await fetch(endpoint, { ...opts, mode: 'no-cors' });
    else throw err;
  }
}

export const wishStore = {
  /** Lời chúc mới (localStorage) + lời chúc có sẵn, mới nhất lên đầu. */
  async list(seed = []) {
    const local = read(KEYS.wishes, []);
    return [...local, ...seed].sort((a, b) => new Date(b.time) - new Date(a.time));
  },
  async add({ name, message }) {
    const wish = { name: name.trim(), message: message.trim(), time: new Date().toISOString() };
    await sendToSheet({ type: 'wish', name: wish.name, message: wish.message });
    write(KEYS.wishes, [wish, ...read(KEYS.wishes, [])]);
    return wish;
  },
};

export const rsvpStore = {
  async get() {
    return read(KEYS.rsvp, null);
  },
  async save(data) {
    const entry = { ...data, time: new Date().toISOString() };
    await sendToSheet({ type: 'rsvp', name: data.name, attending: data.attending, guests: data.guests });
    write(KEYS.rsvp, entry);
    return entry;
  },
};
