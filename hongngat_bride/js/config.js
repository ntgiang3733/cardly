/**
 * ============================================================
 *  CẤU HÌNH THIỆP — chỉ cần sửa file này để đổi nội dung.
 * ============================================================
 *  - Ngày giờ viết dạng ISO: "YYYY-MM-DDTHH:mm" (giờ Việt Nam).
 *    Thứ trong tuần và ngày âm lịch được tính tự động, không cần gõ tay.
 *  - Ảnh: đặt file vào assets/photos/ rồi sửa đường dẫn bên dưới.
 *  - Tên khách mời: thêm ?to=Tên vào link, ví dụ index.html?to=Anh%20Minh
 *    Trong các đoạn chữ, {guest} sẽ được thay bằng tên khách mời.
 */
window.WEDDING_CONFIG = {
  bride: {
    fullName: "Lê Thị Hồng Ngát",
    shortName: "Hồng Ngát",
  },
  groom: {
    fullName: "Vũ Văn Long",
    shortName: "Văn Long",
  },

  /** Hôn lễ — hiện trong trái tim ở đầu thiệp, lịch tháng, và là mốc của đồng hồ đếm ngược. (Phần thông tin đã bỏ dòng lễ vu quy, nên title không còn hiện.) */
  ceremony: {
    at: "2027-01-23T10:00",
    title: "Lễ vu quy được cử hành vào",
  },

  /** Tiệc chung vui. time: giờ khai tiệc, để "" nếu không muốn ghi giờ. */
  reception: {
    date: "2027-01-22",
    time: "",
    title: "Tiệc chung vui được tổ chức tại",
    place: "Nhà Văn Hóa",
    address: "Cụm 3, Thôn Kim Ngọc, Xã Ô Diên, TP. Hà Nội",
    /** Địa chỉ rút gọn in trên tấm thiệp nhỏ ở đầu trang (chỗ hẹp). */
    cardAddress: "Kim Ngọc, Ô Diên, Hà Nội",
    /** Link Google Maps ghim sẵn địa điểm (nút "Xem bản đồ" mở thẳng link này). Để "" thì tìm theo mapQuery. */
    mapUrl: "https://maps.app.goo.gl/GMPeUpP2d13Rtt74A",
    /** Từ khoá tìm trên Google Maps. Để "" thì dùng place + address. */
    mapQuery: "Nhà Văn Hóa Thôn Kim Ngọc, Ô Diên, Hà Nội",
  },

  /** Hiện dòng "(Tức ngày ... tháng ... năm ...)" theo âm lịch. */
  showLunar: true,

  /** Màn hình mở phong bì khi vừa vào trang. false để tắt (hoặc thêm #noi-dung vào link). */
  opener: true,

  /** Chữ trên tấm thiệp nhỏ ở đầu trang. */
  cardHeading: "Lễ Thành Hôn",

  /** Lời mời ở đầu phần thông tin. Dòng "{guest}" = tên khách trên link (?to=...), in nghiêng nổi bật. */
  invitation: ["Trân trọng kính mời", "{guest}", "tham dự buổi tiệc cưới thân mật", "cùng gia đình chúng tôi"],
  defaultGuest: "Quý khách",

  /** Thứ tự hiển thị: cột trái, cột phải. */
  families: [
    {
      label: "Nhà Trai",
      parents: ["Ông Vũ Văn Thuận", "Bà Vũ Thị Ngọt"],
      address: "Hoàng Xá 3, phường Ái Quốc, TP. Hải Phòng",
    },
    {
      label: "Nhà Gái",
      parents: ["Ông Lê Quang Cảnh", "Bà Đỗ Thị Thanh Hương"],
      address: "Số 3, ngõ 2, đường nhánh 422, Ô Diên, TP. Hà Nội",
    },
  ],

  /** Xác nhận tham dự. endpoint: link Web app (…/exec) của Google Apps Script để gom phản hồi
   *  về Google Sheet — xem google-sheet/README.md. Để "" thì chỉ lưu trên máy khách. */
  rsvp: {
    enabled: true,
    maxGuests: 5,
    endpoint: "https://script.google.com/macros/s/AKfycbz16KCD_BGhNQt1hXpmKmGuLN65hgvnITXHoUI1Y89ARbPUzKN4qQ8AxhxpvJt8jImbig/exec",
  },

  photos: {
    /** Ảnh trong khung oval ở đầu thiệp (ảnh dọc). */
    cover: "assets/photos/photo-10.jpg",
    /** Ảnh nền đồng hồ đếm ngược (ảnh ngang, đặt đồng hồ ở giữa). Thay bằng ảnh của bạn. */
    countdown: "assets/photos/photo-9.jpg",
    /** Ảnh ngang cuối thiệp, phía sau lời cảm ơn. */
    thanks: "assets/photos/photo-5.jpg",
  },

  /** Lời cảm ơn cuối thiệp. {guest} = tên khách trên link (?to=...). */
  thanks: {
    title: "Thank you",
    text:
      "Cảm ơn {guest} đã dành tình cảm cho gia đình chúng tôi! Sự hiện diện của {guest} chính là món quà ý nghĩa nhất, gia đình chúng tôi vô cùng trân quý khi được cùng {guest} chia sẻ niềm hạnh phúc trong ngày trọng đại này.",
  },

  /** Nhạc nền: đặt file mp3 vào assets/sounds/ rồi ghi đường dẫn. Để "" nếu không dùng.
   *  Trình duyệt không cho tự phát nhạc, nên nhạc bắt đầu khi khách chạm vào trang lần đầu. */
  music: "assets/sounds/Beautiful In White.mp3",
};
