/** Gửi/đọc dữ liệu qua Google Apps Script (google-sheet/Code.gs). */
window.Sheet = (function () {
  const url = window.WEDDING_CONFIG.sheetEndpoint;

  async function request(options) {
    if (!url) throw new Error("Chưa điền sheetEndpoint trong js/config.js");
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 20000);
    try {
      const res = await fetch(url, { ...options, signal: abort.signal });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    /** Body là chuỗi thuần (text/plain) để trình duyệt không gửi preflight, thứ Apps Script không hỗ trợ. */
    send: (data) => request({ method: "POST", body: JSON.stringify(data) }),
    wishes: async () => (await request()).wishes,
  };
})();
