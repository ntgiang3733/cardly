/**
 * Xác nhận tham dự: lưu localStorage trên máy khách (để mở lại thiệp vẫn thấy), và nếu có
 * cfg.rsvp.endpoint thì gửi lên Google Sheet qua Apps Script (google-sheet/Code.gs).
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const KEY = { rsvp: "hongngat.rsvp", device: "hongngat.deviceId" };

  const store = {
    get: (k, fallback) => {
      try { return JSON.parse(localStorage.getItem(k)) ?? fallback; }
      catch { return fallback; }
    },
    set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  };

  /* ================= Thêm vào lịch (tiệc chung vui: có giờ thì 3 tiếng, không giờ thì cả ngày) ================= */
  (function addToCalendar() {
    const F = window.Format;
    const start = window.WEDDING_VIEW.reception;
    const timed = Boolean(cfg.reception.time);
    const ymd = (d) => `${d.getFullYear()}${F.pad(d.getMonth() + 1)}${F.pad(d.getDate())}`;
    const stamp = (d) => `${ymd(d)}T${F.pad(d.getHours())}${F.pad(d.getMinutes())}00`;
    const end = timed
      ? new Date(start.getTime() + 3 * 3600 * 1000)
      : new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1);
    const title = `Tiệc cưới ${cfg.bride.shortName} & ${cfg.groom.shortName}`;
    const where = `${cfg.reception.place}, ${cfg.reception.address}`;

    document.getElementById("addcal-google").href =
      "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      `&text=${encodeURIComponent(title)}` +
      (timed ? `&dates=${stamp(start)}/${stamp(end)}&ctz=Asia/Ho_Chi_Minh` : `&dates=${ymd(start)}/${ymd(end)}`) +
      `&location=${encodeURIComponent(where)}`;

    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding-card//VI", "BEGIN:VEVENT",
      `UID:${stamp(start)}-wedding@card`, `DTSTAMP:${stamp(new Date())}`,
      ...(timed
        ? [`DTSTART;TZID=Asia/Ho_Chi_Minh:${stamp(start)}`, `DTEND;TZID=Asia/Ho_Chi_Minh:${stamp(end)}`]
        : [`DTSTART;VALUE=DATE:${ymd(start)}`, `DTEND;VALUE=DATE:${ymd(end)}`]),
      `SUMMARY:${title}`, `LOCATION:${where.replace(/,/g, "\\,")}`,
      "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    document.getElementById("addcal-ics").href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);

    const btn = document.getElementById("btn-addcal");
    const menu = document.getElementById("addcal-menu");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      menu.hidden = !menu.hidden;
      btn.setAttribute("aria-expanded", String(!menu.hidden));
    });
    document.addEventListener("click", () => { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); });
  })();

  /* ================= Xác nhận tham dự ================= */
  const form = document.getElementById("rsvp-form");
  const done = document.getElementById("rsvp-done");
  const countBox = form.querySelector(".rsvp__count");

  function syncAttend() {
    const yes = form.attend.value === "yes";
    countBox.hidden = !yes;
    form.count.required = yes;
  }
  form.querySelectorAll('input[name="attend"]').forEach((r) => r.addEventListener("change", syncAttend));

  function showDone(r) {
    done.hidden = false;
    done.textContent = r.attend === "yes"
      ? `Cảm ơn ${r.name}! Đã ghi nhận ${r.count} người tham dự.`
      : `Cảm ơn ${r.name} đã phản hồi. Hẹn gặp lại vào dịp khác!`;
  }

  const saved = store.get(KEY.rsvp, null);
  if (saved) {
    form.name.value = saved.name;
    form.attend.value = saved.attend;
    if (saved.count) form.count.value = saved.count;
    showDone(saved);
  }
  syncAttend();

  // Mã ngẫu nhiên cho mỗi máy: khách gửi lại thì Sheet sửa dòng cũ thay vì thêm dòng trùng
  function deviceId() {
    let id = localStorage.getItem(KEY.device);
    if (!id) {
      id = (crypto.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`);
      localStorage.setItem(KEY.device, id);
    }
    return id;
  }

  // Gửi dạng text/plain để không bị trình duyệt chặn CORS (Apps Script không trả lời preflight)
  async function sendToSheet(r) {
    const body = JSON.stringify({
      ...r,
      invitedAs: new URLSearchParams(location.search).get("to") || "",
      deviceId: deviceId(),
    });
    const opts = { method: "POST", body, headers: { "Content-Type": "text/plain;charset=utf-8" } };
    try {
      const res = await fetch(endpoint, opts);
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "rejected");
    } catch (err) {
      // Một số webview (Zalo/Facebook) không đọc được phản hồi chuyển hướng của Google:
      // gửi lại kiểu no-cors — vẫn ghi được vào Sheet, chỉ là không biết kết quả.
      if (err instanceof TypeError) await fetch(endpoint, { ...opts, mode: "no-cors" });
      else throw err;
    }
  }

  const endpoint = cfg.rsvp?.endpoint;
  const submitBtn = form.querySelector(".rsvp__submit");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const r = {
      name: form.name.value.trim(),
      attend: form.attend.value,
      count: form.attend.value === "yes" ? Number(form.count.value) : 0,
      at: new Date().toISOString(),
    };
    if (!r.name) return;

    if (endpoint) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Đang gửi...";
      done.hidden = true;
      try {
        await sendToSheet(r);
      } catch {
        done.hidden = false;
        done.textContent = "Gửi chưa được, bạn kiểm tra mạng rồi bấm gửi lại giúp nhé!";
        return;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Gửi xác nhận";
      }
    }
    store.set(KEY.rsvp, r);
    showDone(r);
  });
})();
