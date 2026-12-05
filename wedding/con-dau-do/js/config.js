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
    fullName: "Nguyễn Thanh",
    shortName: "Thanh",
  },
  bride: {
    fullName: "Trần Xuân",
    shortName: "Xuân",
  },

  /** Lễ thành hôn — dùng cho phần đầu thiệp và đồng hồ đếm ngược. */
  ceremony: "2027-01-01T15:00",

  /** Tiệc chung vui — dùng cho phần "Vào lúc" và lịch tháng. */
  reception: {
    date: "2027-01-01",
    welcomeTime: "16:00", // đón khách
    startTime: "16:30",   // khai tiệc
  },

  /** Nhà trai bên trái, nhà gái bên phải. */
  families: [
    {
      label: "Nhà Trai",
      parents: ["Ông Nguyễn Văn Hải", "Bà Trịnh Thị Tú"],
      address: ["Số 1 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"],
    },
    {
      label: "Nhà Gái",
      parents: ["Ông Lê Văn Quý", "Bà Lê Thị Hà"],
      address: ["Số 2 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"],
    },
  ],

  /** Địa điểm tổ chức tiệc. mapQuery: chuỗi tìm kiếm trên Google Maps. */
  venue: {
    name: "Nhà hàng Dinamond Palace,",
    address: "Hai Bà Trưng, Hà Nội",
    mapQuery: "Hai Bà Trưng, Hà Nội",
  },

  /** Tên hiển thị khi link không có ?to= */
  defaultGuest: "Quý Khách",

  /** Các câu trích dẫn trong thiệp. */
  quotes: {
    interlude: "Hạnh phúc lớn nhất chính là có thể đặt tay mình vào tay em.",
    story: "Em không phải là điểm cuối của tình yêu, mà là động lực nguyên sơ của nó. Vì em, anh đã yêu thế giới này.",
    chapterTitle: "Chapter Three",
    chapter: "“ Giữa thế gian huyên náo, em là điều duy nhất đáng giá. ”",
  },

  photos: {
    hero: "assets/photos/photo-1.png",       // ảnh đầu thiệp (PNG nền trong suốt là đẹp nhất)
    groom: "assets/photos/photo-6.jpg",      // ảnh tròn chú rể
    bride: "assets/photos/photo-7.jpg",      // ảnh tròn cô dâu
    /** 3 ảnh dưới "Trân Trọng Kính Mời": trái, giữa (cao hơn), phải */
    invite: ["assets/photos/photo-4.jpg", "assets/photos/photo-2.jpg", "assets/photos/photo-3.jpg"],
    story: "assets/photos/photo-4.jpg",      // ảnh dọc cạnh tên cô dâu chú rể
    pair: ["assets/photos/photo-6.jpg", "assets/photos/photo-7.jpg"], // 2 ảnh ngang
    wide: "assets/photos/photo-3.jpg",       // ảnh ngang lớn
    chapter: ["assets/photos/photo-5.jpg", "assets/photos/photo-3.jpg"], // 2 ảnh dọc cuối album
    footer: "assets/photos/photo-2.jpg",     // ảnh nền phần cảm ơn
  },

  /** Nhạc nền: đặt file mp3 vào assets/music/ rồi ghi đường dẫn. Để "" nếu không dùng. */
  music: "",

  /** Lời chúc mẫu hiển thị sẵn (lời chúc khách gửi được lưu trên trình duyệt của họ). */
  sampleWishes: [
    { name: "Linh", text: "✨ Đồng tâm đồng lòng, xây đắp tổ ấm thịnh vượng!" },
    { name: "Hà", text: "Chúc mừng hạnh phúc!" },
    { name: "Huy", text: "Chúc hai bạn trăm năm hạnh phúc!" },
    { name: "Chanh", text: "Chúc mừng hạnh phúc trăm năm!" },
    { name: "Chinh", text: "Chúc hai bạn trăm năm hạnh phúc!" },
  ],
};
