/**
 * ============================================================
 *  CẤU HÌNH THIỆP — chỉ cần sửa file này để đổi nội dung.
 * ============================================================
 *  - Ngày giờ viết dạng ISO: "YYYY-MM-DDTHH:mm" (giờ Việt Nam).
 *    Thứ trong tuần, lịch tháng và ngày âm lịch được tính tự động.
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

  /** Lễ thành hôn — dùng cho ngày trên ảnh bìa, lịch, đồng hồ đếm ngược. */
  ceremony: "2027-01-01T15:00",

  /** Tiệc chung vui. */
  reception: {
    date: "2027-01-01",
    welcomeTime: "16:00", // đón khách
    startTime: "16:30",   // khai tiệc
  },

  /** Hiện dòng "(Tức ngày ... tháng ... năm ...)" tính tự động từ ngày lễ. */
  showLunarDate: true,

  families: [
    { label: "Nhà Trai", address: ["Số 1 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"] },
    { label: "Nhà Gái", address: ["Số 2 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"] },
  ],

  /** Nơi tổ chức hôn lễ + bản đồ. */
  venue: {
    title: "Tại tư gia nhà trai",
    address: "Số 1 Nguyễn Trãi, Thanh Xuân - Hà Nội",
    /** Từ khoá tìm trên Google Maps (để "" thì dùng address). */
    mapQuery: "",
  },

  /** Tên hiển thị khi link không có ?to= */
  defaultGuest: "Quý Khách",

  /** Các đoạn chữ của thiệp. */
  texts: {
    heroTitle: ["WE", "GET", "MARRIED"],
    handNote: "Lâu rồi không gặp, hẹn nhau ở hôn lễ",
    loveQuote: ["I love you not for who you are", "but for who I am with you"],
    intro: [
      "Bình minh và hoàng hôn, vòng tuần hoàn của các mùa",
      "ngày này mang một ý nghĩa đặc biệt.",
      "Chúng tôi háo hức chờ đợi sự xuất hiện của bạn,",
      "người đã vượt qua hàng ngàn dặm đường để đến với chúng tôi.",
      "Sự hiện diện của bạn làm cho ngày này càng thêm trọn vẹn.",
    ],
    welcomeArc: "WELCOME TO OUR WEDDING",
    inviteBand: ["Trân trọng mời bạn đến dự", "hôn lễ của chúng tôi"],
    story: [
      "Mỗi câu chuyện chúng ta từng chia sẻ đều độc đáo,",
      "và tôi trân trọng tất cả.",
      "Những kỷ niệm đẹp đẽ ấy, mỗi khi nhớ lại,",
      "vẫn mang đến cho trái tim tôi một cảm giác ấm áp.",
    ],
    luck: "May mắn là có tình yêu, không sợ núi non hay biển cả!",
    songQuote: ["It such as a song to meet", "To know each other as a mirror", "Together the end of the world"],
    eyes: [
      "Qua ánh mắt của nhau, chúng tôi tìm thấy điểm tựa",
      "một nụ cười thấu hiểu, hơi ấm từ bàn tay nhau",
      "những điều đó đã trở thành những chi tiết cảm động nhất trong lời mở đầu.",
    ],
    poemTitle: "HAPPY WEDDING",
    poem: [
      "Nơi câu chuyện bắt đầu",
      "Chúng tôi đã dành một quãng thời gian thật dài",
      "Dọn sạch lớp tuyết đọng trong thế giới nhỏ nơi tim mình",
      "Cây trồng năm ngoái nay đã bắt đầu nảy lộc",
      "Mua thật nhiều những bó hoa đặt vào trong đó",
      "Để rồi cuối cùng Nói với bạn",
      "người từ thế giới bên ngoài, một lời chào mừng",
      "Tình yêu là không bao giờ dứt",
      "Love never fails",
    ],
    guestbookTitle: "Lưu lại kỉ niệm với bọn mình nhé!",
  },

  photos: {
    hero: "assets/photos/photo-1.jpg",       // ảnh bìa lớn
    intro: "assets/photos/photo-2.jpg",      // ảnh ngang dưới tên
    welcome: "assets/photos/photo-3.jpg",    // ảnh khung vòm "Welcome"
    pair: ["assets/photos/photo-4.jpg", "assets/photos/photo-5.jpg"], // 2 ảnh dọc cạnh nhau
    calendar: "assets/photos/photo-6.jpg",   // ảnh nền lịch tháng
    wide: "assets/photos/photo-7.jpg",       // ảnh ngang dưới đồng hồ
    tall: "assets/photos/photo-4.jpg",       // ảnh dọc trước "Happy Wedding"
    venue: ["assets/photos/photo-8.jpg", "assets/photos/photo-5.jpg"], // 2 ảnh dưới bản đồ
    collage: ["assets/photos/photo-6.jpg", "assets/photos/photo-2.jpg"], // 2 ảnh so le cuối thiệp
  },

  /** Nhạc nền: đặt file mp3 vào assets/music/ rồi ghi đường dẫn. Để "" nếu không dùng. */
  music: "",

  /** Xác nhận tham dự (lưu trên trình duyệt của khách). */
  rsvp: {
    enabled: true,
    maxGuests: 5,
  },

  /**
   * Hộp mừng cưới. Để accounts: [] thì ẩn nút.
   * Ví dụ: { owner: "Chú rể", bank: "Vietcombank", number: "0123456789", name: "NGUYEN THANH", qr: "assets/photos/qr-chu-re.png" }
   */
  gift: {
    accounts: [],
  },

  /** Lời chúc mẫu hiển thị sẵn (lời chúc khách gửi được lưu trên trình duyệt của họ). */
  sampleWishes: [
    { name: "Linh", text: "✨ Đồng tâm đồng lòng, xây đắp tổ ấm thịnh vượng!" },
    { name: "Hà", text: "Chúc mừng hạnh phúc!" },
    { name: "Huy", text: "Chúc hai bạn trăm năm hạnh phúc!" },
    { name: "Chinh", text: "Chúc hai bạn trăm năm hạnh phúc!" },
    { name: "Chanh", text: "Chúc mừng hạnh phúc trăm năm!" },
  ],
};
