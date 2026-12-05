/**
 * ============================================================
 *  CẤU HÌNH THIỆP — chỉ cần sửa file này để đổi nội dung.
 * ============================================================
 *  - Ngày giờ viết dạng ISO: "YYYY-MM-DDTHH:mm" (giờ Việt Nam).
 *    Thứ trong tuần được tính tự động, không cần gõ tay.
 *  - Ảnh: đặt file vào assets/photos/ rồi sửa đường dẫn bên dưới.
 *  - Tên khách mời: thêm ?to=Tên vào link, ví dụ
 *      index.html?to=Anh%20Minh%20%26%20Ng%C6%B0%E1%BB%9Di%20th%C6%B0%C6%A1ng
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

  /** Lễ thành hôn — dùng cho phần đầu thiệp và đồng hồ đếm ngược. */
  ceremony: "2027-01-01T15:00",

  /** Tiệc chung vui. */
  reception: {
    date: "2027-01-01",
    welcomeTime: "16:00", // đón khách
    startTime: "16:30",   // khai tiệc
  },

  families: [
    { label: "Nhà Trai", address: ["Số 1 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"] },
    { label: "Nhà Gái", address: ["Số 2 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"] },
  ],

  /** Tên hiển thị khi link không có ?to= */
  defaultGuest: "Quý Khách",

  photos: {
    cover: "assets/photos/photo-1.jpg",     // ảnh lớn đầu thiệp
    portrait: "assets/photos/photo-2.jpg",  // ảnh dọc ở phần lời mời
    guestbook: "assets/photos/photo-3.jpg", // ảnh trong khung ký tên
    footer: "assets/photos/photo-1.jpg",    // ảnh nền phần cảm ơn
    /** Album: 3 cột, đọc từ trên xuống, trái sang phải. */
    gallery: [
      ["assets/photos/photo-5.jpg", "assets/photos/photo-3.jpg", "assets/photos/photo-2.jpg"],
      ["assets/photos/photo-4.jpg", "assets/photos/photo-2.jpg", "assets/photos/photo-6.jpg"],
      ["assets/photos/photo-3.jpg", "assets/photos/photo-1.jpg", "assets/photos/photo-7.jpg"],
    ],
  },

  /** Nhạc nền: đặt file mp3 vào assets/music/ rồi ghi đường dẫn. Để "" nếu không dùng. */
  music: "",

  /** Lời chúc mẫu hiển thị sẵn (lời chúc khách gửi được lưu trên trình duyệt của họ). */
  sampleWishes: [
    { name: "Linh", text: "Đồng tâm đồng lòng, xây đắp tổ ấm thịnh vượng!" },
    { name: "Hà", text: "Chúc mừng hạnh phúc!" },
    { name: "Huy", text: "Chúc hai bạn trăm năm hạnh phúc!" },
    { name: "Chanh", text: "Chúc mừng hạnh phúc trăm năm!" },
  ],
};
