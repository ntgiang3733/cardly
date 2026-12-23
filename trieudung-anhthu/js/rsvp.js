/** Gửi xác nhận tham dự và lời nhắn vào Google Sheet. */
(function () {
  // Link Web App của Google Apps Script, cách lấy: google-sheet/README.md
  const ENDPOINT = "https://script.google.com/macros/s/AKfycbzGUfQyBsXaCcWoaKgZE-s421SmgK_5wlUFfPoM_yDAcBjfskWhS3TdkW67cLuMYQEU/exec";
  const THANK_YOU_POPUP = "POPUP1";
  const ERROR_DISPLAY_MS = 4000;

  const form = document.getElementById("rsvp-form");
  const button = document.getElementById("rsvp-submit");
  const { name, message, attend, companions, guestOf } = form.elements;
  const defaultLabel = button.textContent;

  async function send(payload) {
    if (!ENDPOINT) throw new Error("Chưa điền ENDPOINT trong js/rsvp.js (xem google-sheet/README.md)");

    // text/plain để trình duyệt không gửi preflight, Apps Script không hỗ trợ.
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const isAttending = attend.value === "Có";
    button.disabled = true;
    button.textContent = "Đang gửi...";

    try {
      await send({
        name: name.value.trim(),
        message: message.value.trim(),
        attend: attend.value,
        companions: isAttending ? companions.value : "",
        guestOf: guestOf.value,
      });
      message.value = "";
      button.textContent = defaultLabel;
      window.openPopup(THANK_YOU_POPUP);
    } catch (error) {
      console.error("RSVP:", error);
      button.textContent = "Chưa gửi được, bạn thử lại nhé";
      setTimeout(() => (button.textContent = defaultLabel), ERROR_DISPLAY_MS);
    } finally {
      button.disabled = false;
    }
  });
})();
