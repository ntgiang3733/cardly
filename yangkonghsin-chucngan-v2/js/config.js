/* =====================================================================
   THIỆP CƯỚI "WEDDING FLIGHT · SGN ✈ TPE" — SỬA NỘI DUNG Ở FILE NÀY
   - Song ngữ: chữ viết dạng { vi: "...", zh: "..." } (zh = tiếng Trung phồn thể, Đài Loan).
     Chỗ chỉ ghi một chuỗi thì hai ngôn ngữ dùng chung.
   - Link tiếng Trung: thêm ?lang=zh (hoặc khách bấm nút 中文 ở góc trên).
   - Tên khách: thêm ?to=Tên  →  …/sgn-tpe-v2/?to=Anh%20Minh&lang=zh
   - Ngày, giờ, thứ, ngày âm lịch, đếm ngược, tờ lịch đều tự tính từ event.date.
   - Chỗ ghi [ … ] là thông tin còn thiếu, cần điền.
   ===================================================================== */
window.CARD = {
  lang: "vi", // ngôn ngữ mặc định khi link không có ?lang=

  groom: {
    name: "Yang Kong Hsin",
    zhName: "", // tên chữ Hán của chú rể, vd "楊…". Để "" thì chỉ hiện tên Latin
    from: { vi: "Đài Bắc, Đài Loan", zh: "台灣 · 台北" },
    father: { vi: "Ông: [Tên bố chú rể]", zh: "[父親姓名] 先生" },
    mother: { vi: "Bà: [Tên mẹ chú rể]", zh: "[母親姓名] 女士" },
  },
  bride: {
    name: "Chúc Ngân",
    zhName: "", // tên phiên âm Hán nếu có
    from: { vi: "Sài Gòn, Việt Nam", zh: "越南 · 西貢" },
    father: { vi: "Ông: [Tên bố cô dâu]", zh: "[父親姓名] 先生" },
    mother: { vi: "Bà: [Tên mẹ cô dâu]", zh: "[母親姓名] 女士" },
  },

  // 2 chữ cái lồng nhau (chú rể, cô dâu) — thay cho logo chữ lồng
  initials: ["Y", "N"],

  // Chặng bay: từ quê cô dâu tới quê chú rể
  flight: { from: "SGN", to: "TPE", number: "YN 0101" },

  event: {
    date: "2027-01-01T17:30:00+07:00", // giờ Việt Nam; tiệc ở Đài Loan thì đổi +08:00
    invite: { vi: "Trân trọng kính mời<br>tới dự lễ thành hôn của chúng tôi", zh: "誠摯邀請您<br>蒞臨我們的婚禮" },
    venue: { vi: "Tại nhà hàng khách sạn<br>The Mira", zh: "婚宴地點<br>The Mira 飯店" },
    address: "555B Đại lộ Bình Dương, Phường Thủ Dầu Một,<br>Hồ Chí Minh",
    mapUrl: "https://maps.google.com/?q=The+Mira+Hotel+Binh+Duong",
  },

  // Dòng chữ đỏ trên Boarding Pass khi link không có ?to=
  defaultGuest: { vi: "Bạn và người thương", zh: "您與摯愛" },

  // 4 mốc theo thứ tự trên đường bay (biểu tượng: máy ảnh, nhẫn, bữa tiệc, âm nhạc)
  timeline: [
    { time: "17:00", label: { vi: "Đón khách", zh: "迎賓" } },
    { time: "18:00", label: { vi: "Lễ thành hôn", zh: "結婚儀式" } },
    { time: "18:30", label: { vi: "Khai tiệc", zh: "開席" } },
    { time: "20:00", label: { vi: "Âm nhạc", zh: "音樂派對" } },
  ],

  dresscode: ["#000000", "#ffffff", "#ffeed9", "#ffffe3", "#ffb3c3", "#9edfff"],

  photos: {
    polaroids: ["assets/photos/album-4.webp", "assets/photos/album-6.webp"], // 2 ảnh trong phong bì
    cover: "assets/photos/album-8.webp",
    wide: "assets/photos/thanks.webp",
    strip: ["assets/photos/album-2.webp", "assets/photos/album-7.webp"],
    groom: "assets/photos/groom.webp",
    bride: "assets/photos/bride.webp",
    thanks: "assets/photos/album-1.webp",
  },

  story: {
    title: { vi: "“Tụi mình”", zh: "「我們」" },
    text: {
      vi:
        "Một người ở Sài Gòn, một người ở Đài Bắc. Cách nhau ba tiếng bay, khác nhau một ngôn ngữ, và chẳng nhớ nổi bao nhiêu cuộc gọi video lúc nửa đêm.<br>" +
        "Anh học nói “anh yêu em”, em học nói “我愛你”. Câu nào cũng còn lơ lớ, nhưng nghe là hiểu.<br>" +
        "Rồi một ngày tụi mình quyết định: không cần vé khứ hồi nữa.",
      zh:
        "一個在西貢，一個在台北。相隔三小時的航程、兩種不同的語言，還有數不清的深夜視訊。<br>" +
        "他學說「Anh yêu em」，她學說「我愛你」。發音都還不太標準，卻一聽就懂。<br>" +
        "於是有一天，我們決定：從此不再需要回程機票。",
    },
  },

  // Album 2 cột. pos = phần ảnh giữ lại khi cắt (object-position), bỏ trống = giữa.
  album: [
    { src: "assets/photos/album-6.webp", pos: "50% 20%" },
    { src: "assets/photos/album-1.webp", pos: "50% 30%" },
    { src: "assets/photos/album-4.webp", pos: "50% 25%" },
    { src: "assets/photos/album-3.webp", pos: "50% 60%" },
    { src: "assets/photos/album-5.webp", pos: "50% 40%" },
    { src: "assets/photos/album-2.webp", pos: "50% 30%" },
    { src: "assets/photos/album-7.webp", pos: "50% 60%" },
    { src: "assets/photos/album-8.webp", pos: "50% 30%" },
  ],

  rsvp: {
    intro: {
      vi: "Hãy xác nhận sự có mặt của bạn để chúng tôi<br>chuẩn bị đón tiếp một cách chu đáo nhất.<br>Trân trọng!",
      zh: "敬請回覆出席意願，<br>讓我們能為您做最周全的準備。<br>感謝您！",
    },
    guestOf: [
      { vi: "Nhà gái (Việt Nam)", zh: "女方親友（越南）" },
      { vi: "Nhà trai (Đài Loan)", zh: "男方親友（台灣）" },
      { vi: "Bạn của cả hai", zh: "兩人共同的朋友" },
    ],
    // Link Web App của Google Apps Script (xem google-sheet/README.md). Để trống: chỉ lưu trên máy khách.
    endpoint: "",
  },

  // Hộp mừng cưới. Tài khoản Việt Nam: điền bankId (mã VietQR, vd "970436" = Vietcombank) thì mã QR tự tạo.
  // Tài khoản Đài Loan: để bankId "", có thể tự bỏ ảnh QR (LINE Pay / JKOPay…) vào qr.
  gifts: [
    { title: { vi: "Cô dâu · Việt Nam", zh: "新娘 · 越南帳戶" }, bank: "Vietcombank", bankId: "970436", number: "[Số tài khoản]", holder: "[TÊN CHỦ TÀI KHOẢN]", qr: "" },
    { title: { vi: "Chú rể · Đài Loan", zh: "新郎 · 台灣帳戶" }, bank: "[Tên ngân hàng (mã)]", bankId: "", number: "[帳號]", holder: "YANG KONG HSIN", qr: "" },
  ],

  thanks: {
    vi: "Cảm ơn Quý khách đã dành tình cảm cho chúng tôi!<br>Dù đến từ Việt Nam hay Đài Loan, sự hiện diện của Quý khách<br>chính là món quà ý nghĩa nhất trong ngày trọng đại này.",
    zh: "感謝您一路以來的關愛！<br>無論來自越南或台灣，<br>您的蒞臨就是我們最珍貴的祝福。",
  },

  // Nhạc nền: bỏ file mp3 vào assets/ rồi điền, ví dụ "assets/music.mp3". Để trống = không có nhạc.
  music: "",
};
