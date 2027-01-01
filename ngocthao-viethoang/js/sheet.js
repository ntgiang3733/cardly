/** Sends form entries to, and reads the wishes from, the Google Sheet (google-sheet/Code.gs). */
const sheet = {
  async request(options) {
    if (!WEDDING.sheetEndpoint) throw new Error('sheetEndpoint is empty in js/config.js');

    const response = await fetch(WEDDING.sheetEndpoint, { ...options, signal: AbortSignal.timeout?.(20000) });
    const data = await response.json();
    if (!data.ok) throw new Error(data.error);
    return data;
  },

  // A plain text body avoids the CORS preflight, which Apps Script does not support.
  send: (entry) => sheet.request({ method: 'POST', body: JSON.stringify(entry) }),

  wishes: async () => (await sheet.request()).wishes,
};

/** Sends a form to the sheet. onSent receives the entry once it has been saved. */
function connectForm(form, type, onSent) {
  const button = $('[type="submit"]', form);
  const label = button.textContent;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const entry = { type, ...Object.fromEntries(new FormData(form)) };

    button.disabled = true;
    button.textContent = 'Đang gửi...';
    try {
      await sheet.send(entry);
      form.reset();
      onSent(entry);
    } catch (error) {
      console.error(error);
      showToast('Chưa gửi được, Quý khách vui lòng thử lại.');
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}
