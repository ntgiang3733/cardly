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
    fullName: "Nguyễn Thanh",
    shortName: "Thanh",
  },
  bride: {
    fullName: "Trần Xuân",
    shortName: "Xuân",
  },

  /** Lễ thành hôn — dùng cho khung "Thông tin lễ cưới" và đồng hồ đếm ngược. */
  ceremony: "2027-01-01T15:00",
  ceremonyPlace: ["Lễ thành hôn được cử hành", "tại tư gia"],

  /** Tiệc chung vui. */
  reception: {
    date: "2027-01-01",
    welcomeTime: "16:00", // đón khách
    startTime: "16:30",   // khai tiệc
  },

  /** Hiện dòng "(Tức ngày ... tháng ... năm ...)" theo âm lịch. */
  showLunar: true,

  families: [
    {
      label: "Nhà Trai",
      honorific: "Ông Bà",
      parents: ["Lê Văn Thắng", "Ngô Thị Ân"],
      address: ["Số 1 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"],
    },
    {
      label: "Nhà Gái",
      honorific: "Ông Bà",
      parents: ["Trần Đức Tuấn", "Trần Thị Nga"],
      address: ["Số 2 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"],
    },
  ],

  /** Tên hiển thị khi link không có ?to= */
  defaultGuest: "Quý Khách",

  /** Màn hình "Mở thiệp" khi vừa vào trang. false để tắt (hoặc thêm #noi-dung vào link). */
  opener: true,

  saveTheDate: "Save the date",
  announcement: ["Trân trọng báo tin lễ thành hôn", "của con chúng tôi"],
  invitation: ["Trân trọng kính mời", "{guest}", "đến dự bữa tiệc chung vui cùng gia đình chúng tôi"],

  /** Nơi tổ chức tiệc + bản đồ. mapQuery để trống thì dùng luôn address. */
  venue: {
    title: "Tiệc cưới tổ chức tại",
    address: "Số 1 Lương Yên, Bạch Đằng, Tp Nghệ An",
    mapQuery: "",
  },

  /** Màu trang phục gợi ý. Để [] nếu không dùng. */
  dressCode: ["#000000", "#990f0f", "#511419"],

  /** Xác nhận tham dự (chỉ lưu trên trình duyệt của khách — xem README). */
  rsvp: {
    enabled: true,
    maxGuests: 5,
  },

  /** Hộp mừng cưới: bấm vào trái tim để xem. Để accounts: [] nếu không dùng. */
  gift: {
    title: "Mừng cưới",
    // Điền tài khoản thật để hiện mục mừng cưới. qr: đường dẫn ảnh QR (tuỳ chọn). Ví dụ:
    // { label: "Chú rể", bank: "Tên ngân hàng", number: "Số tài khoản", name: "TEN CHU TAI KHOAN", qr: "" },
    accounts: [],
  },

  thanks: {
    title: "Thank you",
    text:
      "Cảm ơn {guest} đã dành tình cảm cho gia đình chúng tôi! Sự hiện diện của {guest} chính là món quà ý nghĩa nhất, gia đình chúng tôi vô cùng trân quý khi được cùng {guest} chia sẻ niềm hạnh phúc trong ngày trọng đại này.",
  },

  photos: {
    cover: "assets/photos/photo-1.jpg",  // ảnh trong phong bì đầu thiệp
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

  /** Nhạc nền: đặt file mp3 vào assets/music/ rồi ghi đường dẫn. Để "" nếu không dùng. */
  music: "",
};
