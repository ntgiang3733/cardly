/**
 * ============================================================
 *  CẤU HÌNH THIỆP — chỉ cần sửa file này để đổi nội dung.
 * ============================================================
 *  - Ngày giờ viết dạng ISO: "YYYY-MM-DDTHH:mm" (giờ Việt Nam).
 *    Thứ trong tuần và ngày âm lịch được tính tự động, không cần gõ tay.
 *  - Ảnh: đặt file vào assets/photos/ rồi sửa đường dẫn bên dưới.
 *  - Tên khách mời: thêm ?to=Tên vào link, ví dụ
 *      index.html?to=Anh%20Minh%20%26%20Ng%C6%B0%E1%BB%9Di%20th%C6%B0%C6%A1ng
 *  - Trong các đoạn chữ, {guest} sẽ được thay bằng tên khách mời.
 */
window.WEDDING_CONFIG = {
  groom: {
    fullName: "Đinh Văn Thọ",
    shortName: "Văn Thọ",
  },
  bride: {
    fullName: "Phạm Thu Phương",
    shortName: "Thu Phương",
  },

  /** Lễ vu quy — dùng cho khung "Thông tin lễ cưới" và đồng hồ đếm ngược. */
  ceremony: "2027-01-03T07:30",
  ceremonyPlace: ["Lễ vu quy được cử hành", "tại tư gia"],

  /** Bữa cơm thân mật. welcomeTime để "" thì chỉ hiện "Vào lúc {startTime}". */
  reception: {
    date: "2027-01-02",
    welcomeTime: "",      // đón khách
    startTime: "17:30",   // khai tiệc
  },

  /** Hiện dòng "(Tức ngày ... tháng ... năm ...)" theo âm lịch. */
  showLunar: true,

  families: [
    {
      label: "Nhà Gái",
      honorific: "Ông Bà",
      parents: ["Phạm Văn Tiến", "Vũ Thị Luyến"],
      address: [],
    },
    {
      label: "Nhà Trai",
      honorific: "Bà",
      parents: ["Nguyễn Thị Tuyết"],
      address: [],
    },
  ],

  /** Tên hiển thị khi link không có ?to= */
  defaultGuest: "Quý Khách",

  /** Màn hình "Mở thiệp" khi vừa vào trang. false để tắt (hoặc thêm #noi-dung vào link). */
  opener: true,

  saveTheDate: "Save the date",
  announcement: ["Trân trọng báo tin lễ vu quy"],
  invitation: ["Trân trọng kính mời", "{guest}", "đến dự bữa cơm thân mật cùng gia đình chúng tôi"],

  /** Nơi tổ chức tiệc + bản đồ. mapQuery để trống thì dùng luôn address. */
  venue: {
    title: "Địa điểm tổ chức",
    address: "Đội 8, Thôn Phượng Hoàng, Phường Sơn Nam, TP. Hưng Yên",
    mapQuery: "Thôn Phượng Hoàng, Sơn Nam, Hưng Yên",
    /** Link nhúng bản đồ (Google Maps → Chia sẻ → Nhúng bản đồ, lấy phần src). Để "" thì tìm theo mapQuery. */
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3732.345132805849!2d106.0427246!3d20.6962051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDQxJzQ2LjMiTiAxMDbCsDAyJzMzLjgiRQ!5e0!3m2!1svi!2s!4v1796742420364!5m2!1svi!2s",
    /** Link nút "Mở trong Google Map". Để "" thì tìm theo mapQuery. */
    mapUrl: "https://www.google.com/maps/search/?api=1&query=20.696194,106.042722",
  },

  /** Màu trang phục gợi ý. Để [] nếu không dùng. */
  dressCode: [],

  /** Xác nhận tham dự. endpoint: link Web app (…/exec) của Google Apps Script để gom phản hồi
   *  về Google Sheet — xem google-sheet/README.md. Để "" thì chỉ lưu trên máy khách. */
  rsvp: {
    enabled: true,
    maxGuests: 5,
    endpoint: "https://script.google.com/macros/s/AKfycbxRTNnAPAWsIOtdpUFGmNh_urUqE5gOzprpK35PsJYv6r2wqatwK3xr_okuGxPodCqz1w/exec",
  },

  /** Hộp mừng cưới: bấm vào trái tim để xem. Để accounts: [] nếu không dùng. */
  gift: {
    title: "Mừng cưới",
    // Điền tài khoản thật để hiện mục mừng cưới. qr: đường dẫn ảnh QR (tuỳ chọn). Ví dụ:
    // { label: "Chú rể", bank: "Tên ngân hàng", number: "Số tài khoản", name: "TEN CHU TAI KHOAN", qr: "" },
    // Trường nào để trống ("") thì không hiện.
    accounts: [
      { label: "Cô dâu", bank: "", number: "0793226206", name: "PHAM THU PHUONG", qr: "assets/photos/qr.png" },
    ],
  },

  thanks: {
    title: "Thank you",
    text: "Cảm ơn mọi người vì đã trở thành một phần quan trọng trong ngày đặc biệt này",
  },

  photos: {
    cover: "assets/photos/photo-10.jpg",  // ảnh trong phong bì đầu thiệp
    thanks: "assets/photos/photo-9.jpg", // ảnh ngang cuối thiệp
    /** Trình chiếu ảnh (tự chuyển, bấm để phóng to). */
    slideshow: [
      "assets/photos/photo-1.jpg",
      "assets/photos/photo-2.jpg",
      "assets/photos/photo-3.jpg",
      "assets/photos/photo-4.jpg",
      "assets/photos/photo-5.jpg",
      "assets/photos/photo-6.jpg",
      "assets/photos/photo-7.jpg",
      "assets/photos/photo-8.jpg",
    ],
  },

  /** Nhạc nền: đặt file mp3 vào assets/sounds/ rồi ghi đường dẫn. Để "" nếu không dùng.
   *  Trình duyệt không cho tự phát nhạc, nên nhạc bắt đầu khi khách chạm lần đầu (bấm mở thiệp). */
  music: "assets/sounds/music.mp3",
};
