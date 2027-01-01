/**
 * ============================================================
 *  CẤU HÌNH THIỆP — chỉ cần sửa file này để đổi nội dung.
 * ============================================================
 *  - Ngày giờ viết dạng ISO: "YYYY-MM-DDTHH:mm" (giờ Việt Nam).
 *    Thứ trong tuần và lịch tháng được tính tự động, không cần gõ tay.
 *  - Ảnh: đặt file vào assets/photos/ rồi sửa đường dẫn bên dưới.
 *  - Tên khách mời: thêm ?to=Tên vào link, ví dụ
 *      index.html?to=Anh%20Minh%20%26%20Ng%C6%B0%E1%BB%9Di%20th%C6%B0%C6%A1ng
 */
window.WEDDING_CONFIG = {
  groom: {
    fullName: "Đỗ Thành",
    shortName: "Thành",
  },
  bride: {
    fullName: "Minh Tâm",
    shortName: "Tâm",
  },

  /** Ngày cưới — dùng cho phần đầu thiệp, lịch tháng và đồng hồ đếm ngược. */
  ceremony: "2027-01-09T11:00",
  ceremonyLunar: "02/12/2026", // ngày âm lịch (gõ tay)

  /** Nhà trai bên trái, nhà gái bên phải. */
  families: [
    {
      label: "Nhà Trai",
      parents: ["Bà Trần Thị Kim Loan"],
      address: ["Thôn Liên Minh,", "xã Hải Hậu,", "Tỉnh Ninh Bình"],
    },
    {
      label: "Nhà Gái",
      parents: ["Ông Nguyễn Mạnh Thường", "Bà Tống Thị Tuyết"],
      address: ["Khu Thanh Sơn,", "Phường Vũ Ninh,", "Thành phố Bắc Ninh"],
    },
  ],

  /**
   * Các buổi tiệc, theo thứ tự thời gian. Mỗi tiệc có giờ, địa chỉ và bản đồ riêng.
   *  - time: chữ hiển thị; lunar: ngày âm lịch (gõ tay)
   *  - mapEmbed: src của iframe Google Maps (Chia sẻ > Nhúng bản đồ)
   *  - mapLink: link mở ứng dụng bản đồ
   */
  parties: [
    {
      label: "Tiệc Nhà Gái",
      date: "2027-01-08",
      time: "16h chiều",
      lunar: "01/12/2026",
      address: ["Khu Thanh Sơn, Phường Vũ Ninh,", "Thành phố Bắc Ninh"],
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.169332325492!2d106.0834764!3d21.1854312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31350dd9b054737d%3A0x895f0073e03c285a!2zTmjDoCBWxINuIEjDs2EgS2h1IFBo4buRIFRoYW5oIEFu!5e0!3m2!1svi!2s!4v1798793653262!5m2!1svi!2s",
      mapLink: "https://www.google.com/maps?cid=9898631003666917466",
    },
    {
      label: "Tiệc Nhà Trai",
      date: "2027-01-09",
      time: "11h trưa",
      lunar: "02/12/2026",
      address: ["Thôn Liên Minh, xã Hải Hậu,", "Tỉnh Ninh Bình"],
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3744.434568929566!2d106.281044!3d20.199255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDExJzU3LjMiTiAxMDbCsDE2JzUxLjgiRQ!5e0!3m2!1svi!2s!4v1798793631073!5m2!1svi!2s",
      mapLink: "https://www.google.com/maps/search/?api=1&query=20.199255,106.281044",
    },
  ],

  /** Tên hiển thị khi link không có ?to= */
  defaultGuest: "Quý Khách",

  /** Các câu trích dẫn trong thiệp. */
  quotes: {
    interlude: "Hạnh phúc lớn nhất chính là có thể đặt tay mình vào tay em.",
    story: "Em chính là mọi lý do, mọi hy vọng và mọi mơ ước mà anh có trong đời. Cảm ơn em đã lựa chọn bên anh. ❤️",
    chapterTitle: "Chapter Three",
    chapter: "Hy vọng từ nay về sau, ta sẽ là xuân, hạ, thu, đông, của một người. ❤️",
  },

  photos: {
    hero: "assets/photos/photo-1.webp",      // ảnh đầu thiệp (PNG/WebP nền trong suốt là đẹp nhất)
    groom: "assets/photos/avatar-groom.jpg", // ảnh tròn chú rể
    bride: "assets/photos/avatar-bride.jpg", // ảnh tròn cô dâu
    /** 3 ảnh dưới "Trân Trọng Kính Mời": trái, giữa (cao hơn), phải.
     *  Ảnh viết dạng { src, pos } nếu cần chỉnh phần nào của ảnh được giữ lại khi cắt khung. */
    invite: [
      { src: "assets/photos/invite-1.webp", pos: "50% 75%" },
      "assets/photos/invite-2.webp",
      { src: "assets/photos/invite-3.webp", pos: "46% 50%" },
    ],
    story: "assets/photos/story.webp",       // ảnh dọc cạnh tên cô dâu chú rể
    album: ["assets/photos/album-1.webp", "assets/photos/album-2.webp"], // 2 ảnh dọc
    /** Cuối album: ảnh đầu lớn hết bề ngang, 2 ảnh sau nằm cạnh nhau */
    chapter: [
      { src: "assets/photos/chapter-1.webp", pos: "50% 75%" },
      "assets/photos/chapter-2.webp",
      "assets/photos/chapter-3.webp",
    ],
    footer: "assets/photos/thanks.webp",     // ảnh phần cảm ơn
  },

  /** Mừng cưới. Để [] nếu không dùng. */
  gifts: [
    { label: "Chú rể", bank: "Techcombank", owner: "DO VAN THANH", account: "1907 3207 5390 13", qr: "assets/photos/qr-groom.png" },
    { label: "Cô dâu", bank: "BIDV", owner: "NGUYEN MINH TAM", account: "1252453894", qr: "assets/photos/qr-bride.png" },
  ],

  /** Link Google Apps Script ".../exec" ghi xác nhận tham dự & lời chúc vào Google Sheet.
   *  Cách tạo: google-sheet/README.md. Để trống thì khách KHÔNG gửi được. */
  sheetEndpoint: "https://script.google.com/macros/s/AKfycbwGnAl0eM0miHOLW8wK8o7dzoOrok_kbduZ24mmrOY3PTUvFGhQMqz062-RdlkDtoGiiQ/exec",

  /** Nhạc nền: đặt file mp3 vào assets/music/ rồi ghi đường dẫn. Để "" nếu không dùng.
   *  Nên dùng file không kèm ảnh bìa album để nhạc phát nhanh hơn. */
  music: "assets/music/le-duong.mp3",
};
