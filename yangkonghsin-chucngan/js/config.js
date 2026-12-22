/* =====================================================================
   THIỆP CƯỚI "WEDDING FLIGHT · SGN ✈ TPE" — SỬA NỘI DUNG Ở FILE NÀY
   - Tên khách: thêm ?to=Tên  →  …/yangkonghsin-chucngan/?to=Anh%20Minh
   - Ngày, thứ, ngày âm lịch, đếm ngược, tờ lịch đều tự tính từ event.
   - Chỗ ghi [ … ] là thông tin còn thiếu, cần điền.
   ===================================================================== */
window.CARD = {
  groom: {
    name: "Dương Cung Minh",
    altName: "楊恭昕", // dòng nhỏ dưới tên, "" = không hiện
    role: "Út Nam",
    from: "Kim Môn - Đài Loan",
    father: "Ông: Dương Túc Đoàn 楊肅團", // "" = không hiện
    mother: "Bà: Đổng Ngọc Linh 董玉玲",
  },
  bride: {
    name: "Lê Thị Chúc Ngân",
    altName: "",
    role: "Quý Nữ",
    from: "An Hòa - An Phú Tân - Vĩnh Long",
    father: "",
    mother: "Bà: Nguyễn Thị Nhanh",
  },

  // 2 chữ cái lồng nhau (chú rể, cô dâu) — thay cho logo chữ lồng
  initials: ["M", "N"],

  // Chặng bay: từ quê cô dâu tới quê chú rể
  flight: { from: "SGN", to: "TPE", number: "MN 1102" },

  event: {
    date: "2027-02-11", // ngày lễ và tiệc (cùng ngày), dương lịch
    tz: "+07:00", // giờ Việt Nam
    ceremonyTime: "", // giờ lễ, vd "09:00". Để "" thì không hiện; đếm ngược tính tới giờ tiệc
    partyTime: "", // giờ tiệc, vd "11:00". Để "" thì không hiện. Link có &gio=... (trang get-links/) thì dùng giờ trong link
    invite: "Trân trọng kính mời<br>tới dự lễ thành hôn của chúng tôi",
    venue: "Lễ Thành Hôn<br>cử hành tại Tư Gia",
    address: "An Hòa - An Phú Tân - Vĩnh Long",
    mapUrl: "https://www.google.com/maps?cid=12677145198252651608", // nút Chỉ đường
    // Bản đồ nhúng: link trong src="..." của mã iframe Google Maps
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.9033308938415!2d106.0234569!3d9.858477200000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0432a4285116f%3A0xafee446433e5f458!2zQ-G7rWEgSMOgbmcgVOG6oXAgSG_DoSBUxrAgTOG6uQ!5e0!3m2!1svi!2s!4v1797952844611!5m2!1svi!2s",
  },

  // Dòng chữ đỏ trên Boarding Pass khi link không có ?to=
  defaultGuest: "Bạn và người thương",

  photos: {
    polaroids: ["assets/photos/album-4.webp", "assets/photos/album-6.webp"], // 2 ảnh trong phong bì
    cover: "assets/photos/cover.webp",
    wide: "assets/photos/thanks.webp",
    strip: ["assets/photos/strip-gate.webp", "assets/photos/strip-garden.webp"],
    groom: "assets/photos/groom-arch.webp",
    bride: "assets/photos/bride-garden.webp",
    thanks: "assets/photos/album-1.webp",
  },

  story: {
    title: "“Tụi mình”",
    text: "Một người ở Sài Gòn, một người ở Đài Bắc. Cách nhau ba tiếng bay, khác nhau một ngôn ngữ, và chẳng nhớ nổi bao nhiêu cuộc gọi video lúc nửa đêm.<br>" +
      "Anh học nói “anh yêu em”, em học nói “我愛你”. Câu nào cũng còn lơ lớ, nhưng nghe là hiểu.<br>" +
      "Rồi một ngày tụi mình quyết định: không cần vé khứ hồi nữa.",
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
    intro: "Hãy xác nhận sự có mặt của bạn để chúng tôi<br>chuẩn bị đón tiếp một cách chu đáo nhất.<br>Trân trọng!",
    guestOf: [
      "Nhà gái (Việt Nam)",
      "Nhà trai (Đài Loan)",
      "Bạn của cả hai",
    ],
    // Link Web App của Google Apps Script (xem google-sheet/README.md). Để trống: form báo chưa gửi được.
    endpoint: "https://script.google.com/macros/s/AKfycbxcGa9b6ViSoAKdkhQnRjwqDwJv_IpyEe7EvvqYVX5De-DK5ETyW3dirqFGHy3s3GI/exec",
  },

  // Hộp mừng cưới. Tài khoản Việt Nam: điền bankId (mã VietQR, vd "970436" = Vietcombank) thì mã QR tự tạo.
  // Tài khoản Đài Loan: để bankId "", có thể tự bỏ ảnh QR (LINE Pay / JKOPay…) vào qr.
  gifts: [
    { title: "Cô dâu · Việt Nam", bank: "Vietcombank", bankId: "970436", number: "[Số tài khoản]", holder: "[TÊN CHỦ TÀI KHOẢN]", qr: "" },
    { title: "Chú rể · Đài Loan", bank: "[Tên ngân hàng (mã)]", bankId: "", number: "[Số tài khoản]", holder: "YANG KONG HSIN", qr: "" },
  ],

  thanks: "Cảm ơn Quý khách đã dành tình cảm cho chúng tôi!<br>Dù đến từ Việt Nam hay Đài Loan,<br>sự hiện diện của Quý khách<br>chính là món quà ý nghĩa nhất trong ngày trọng đại này.",

  // Nhạc nền: phát khi khách mở phong bì, tự tắt khi rời tab và phát lại khi quay lại. Để trống = không có nhạc.
  music: "assets/music/Beautiful In White.mp3",
};
