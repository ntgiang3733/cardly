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
    fullName: "Chen Chia Ching",
    shortName: "Ching",
  },
  bride: {
    fullName: "Hồ Nhì Phối",
    shortName: "Phối",
  },

  /** Lễ vu quy — dùng cho khung "Thông tin lễ cưới" và đồng hồ đếm ngược. */
  ceremony: "2027-01-01T09:00",
  ceremonyPlace: ["Lễ vu quy được cử hành", "tại tư gia"],

  /** Tiệc chung vui. */
  reception: {
    date: "2027-01-01",
    welcomeTime: "11:00", // đón khách
    startTime: "12:00",   // khai tiệc
  },

  /** Hiện dòng "(Tức ngày ... tháng ... năm ...)" theo âm lịch. */
  showLunar: true,

  families: [
    {
      label: "Nhà Gái",
      honorific: "Ông Bà",
      parents: ["Hồ Hứng Quay", "Trần Quý Mai"],
      address: ["Số 356 - Tổ 10,", "Ấp Bảo Bình 2,", "TP. Đồng Nai"],
    },
    {
      label: "Nhà Trai",
      honorific: "Ông Bà",
      parents: ["Chen Ching Jung", "Hsu Li Yu"],
      address: ["TP. Cao Hùng -", "Đài Loan"],
    },
  ],

  /** Tên hiển thị khi link không có ?to= */
  defaultGuest: "Quý Khách",

  /** Màn hình "Mở thiệp" khi vừa vào trang. false để tắt (hoặc thêm #noi-dung vào link). */
  opener: true,

  saveTheDate: "Save the date",
  announcement: ["Trân trọng báo tin lễ vu quy"],
  invitation: ["Trân trọng kính mời", "{guest}", "đến dự bữa tiệc chung vui cùng gia đình chúng tôi"],

  /** Nơi tổ chức tiệc + bản đồ. mapQuery để trống thì dùng luôn address. */
  venue: {
    title: "Tiệc cưới tổ chức tại",
    address: "Resort Năm Hồng - Nhà hàng Năm Hồng, Ấp Bảo Bình 2, Xã Cẩm Mỹ, TP. Đồng Nai",
    mapQuery: "",
  },

  /** Màu trang phục gợi ý. Để [] nếu không dùng. */
  dressCode: [],

  /** Xác nhận tham dự. endpoint: link Web app (…/exec) của Google Apps Script để gom phản hồi
   *  về Google Sheet — xem google-sheet/README.md. Để "" thì chỉ lưu trên máy khách. */
  rsvp: {
    enabled: true,
    maxGuests: 5,
    endpoint: "https://script.google.com/macros/s/AKfycbwHeEzBAvA6z2--osr-xHIEPQJKdipS5c-jcfG313qOxBsH3uo92LPKHR5l8Z7GAmIfiA/exec",
  },

  /** Hộp mừng cưới: bấm vào trái tim để xem. Để accounts: [] nếu không dùng. */
  gift: {
    title: "Mừng cưới",
    // Điền tài khoản thật để hiện mục mừng cưới. qr: đường dẫn ảnh QR (tuỳ chọn). Ví dụ:
    // { label: "Chú rể", bank: "Tên ngân hàng", number: "Số tài khoản", name: "TEN CHU TAI KHOAN", qr: "" },
    // Trường nào để trống ("") thì không hiện.
    accounts: [
      { label: "Cô dâu", bank: "", number: "0901695423", name: "HO NHI PHOI", qr: "assets/photos/qr.png" },
    ],
  },

  thanks: {
    title: "Thank you",
    text:
      "Cảm ơn {guest} đã dành tình cảm cho gia đình chúng tôi! Sự hiện diện của {guest} chính là món quà ý nghĩa nhất, gia đình chúng tôi vô cùng trân quý khi được cùng {guest} chia sẻ niềm hạnh phúc trong ngày trọng đại này.",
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
  music: "assets/sounds/Beautiful In White.mp3",
};
