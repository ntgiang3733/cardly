/**
 * ============================================================
 *  CẤU HÌNH THIỆP — chỉ cần sửa file này để đổi nội dung.
 * ============================================================
 *  - Ngày giờ viết dạng ISO: "YYYY-MM-DDTHH:mm" (giờ Việt Nam).
 *    Thứ trong tuần và ngày âm lịch được tính tự động, không cần gõ tay.
 *  - Ảnh: đặt file vào assets/photos/ rồi sửa đường dẫn bên dưới.
 *  - Tên khách mời: thêm ?to=Tên vào link, ví dụ
 *      index.html?to=Anh%20Minh%20%26%20Ng%C6%B0%E1%BB%9Di%20th%C6%B0%C6%A1ng
 */
window.WEDDING_CONFIG = {
  groom: {
    fullName: "Nguyễn Thanh",
    shortName: "Thanh",
    /** Đoạn giới thiệu ở phần "Chuyện của Chú Rể" (mỗi phần tử là 1 đoạn). */
    intro: [
      "Mời chú rể giới thiệu về bản thân ở đây nha. Chú rể có thể trả lời những câu hỏi cơ bản như tên đầy đủ là gì nè, bao tuổi rùi, nhà ở đâu, sở thích, ưu điểm, khuyết điểm, ...",
      "Tất cả những gì mà chú rể muốn chia sẻ về bản thân thì mời chú rể hãy chia sẻ ở đây nha",
    ],
  },
  bride: {
    fullName: "Trần Xuân",
    shortName: "Xuân",
    intro: [
      "Mời cô dâu giới thiệu về bản thân ở đây nha. Cô dâu có thể trả lời những câu hỏi cơ bản như tên đầy đủ là gì nè, bao tuổi rùi, nhà ở đâu, sở thích, ưu điểm, khuyết điểm, ...",
      "Tất cả những gì mà cô dâu muốn chia sẻ về bản thân thì mời cô dâu hãy chia sẻ ở đây nha",
    ],
  },

  /** Lễ thành hôn — dùng cho phần "Save The Date". */
  ceremony: "2027-01-01T15:00",

  /** Tiệc chung vui — dùng cho tấm thiệp mời. */
  reception: {
    date: "2027-01-01",
    welcomeTime: "16:00", // đón khách
    startTime: "16:30",   // khai tiệc
  },

  /** Hiện dòng "(Tức ngày ... âm lịch)" dưới ngày tiệc. */
  showLunarDate: true,

  /** Nơi tổ chức tiệc. mapUrl để "" thì tự tạo link Google Maps từ địa chỉ. */
  venue: {
    name: "Trung Tâm Tiệc Cưới",
    address: ["Số 1 Lương Yên, Bạch Đằng,", "Hai Bà Trưng, Hà Nội"],
    mapUrl: "",
  },

  families: [
    { label: "Nhà Trai", address: ["Số 1 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"] },
    { label: "Nhà Gái", address: ["Số 2 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"] },
  ],

  /** Tên hiển thị khi link không có ?to= */
  defaultGuest: "Quý Khách",

  /** Chuyện tình yêu: khoảng năm + các đoạn kể kèm ảnh (ảnh và chữ so le trái/phải). */
  story: {
    years: "2013 - 2025",
    chapters: [
      {
        photo: "assets/photos/photo-4.jpg",
        text: "Trong một thị trấn nhỏ dọc bờ biển xanh mướt, có hai người trẻ trung, một anh chàng tên là Thanh và một cô gái xinh đẹp tên là Xuân. Họ đã gặp nhau vào một ngày nắng đẹp trên bãi biển. Thanh, một chàng trai tốt bụng và tận tụy, luôn biết cách để che chở cho người khác xung quanh. Trong khi đó, Xuân là một cô gái thông minh và độc lập, sẵn sàng đối mặt với mọi thách thức của cuộc sống.",
      },
      {
        photo: "assets/photos/photo-1.jpg",
        text: "Tình yêu giữa Thanh và Xuân bắt đầu từ những cái nhìn đầu tiên. Dần dần, họ hiểu và yêu thương nhau nhiều hơn qua từng ngày. Tình cảm ấy dần trở nên mạnh mẽ và chắc chắn hơn khi họ cùng nhau trải qua nhiều khoảnh khắc đẹp trong cuộc sống. Mặc cho mọi khó khăn và thách thức, Thanh và Xuân luôn cùng nhau vượt qua. Họ biết rằng tình yêu của họ là sức mạnh, và nó sẽ luôn đồng hành cùng họ trong mọi cuộc sống.",
      },
    ],
  },

  /** Các câu chữ trên thiệp mời và phần cuối thiệp. */
  texts: {
    inviteTop: ["Tới dự bữa tiệc mừng", "Lễ Thành Hôn của chúng tôi"],
    inviteVenue: ["Đến dự buổi tiệc chung vui cùng", "gia đình chúng tôi tại"],
    inviteThanks: [
      "Sự hiện diện của quý vị",
      "là niềm vinh hạnh cho gia đình chúng tôi.",
      "Rất hân hạnh được đón tiếp.",
    ],
    closing: [
      "Chúng mình đã rất chờ đón sự kiện trọng đại này của cuộc đời. Đám cưới của chúng mình sẽ trọn vẹn hơn khi có thêm lời chúc phúc và sự hiện diện của những người thương quý.",
      "Xin hãy xác nhận sự có mặt của mình để chúng mình chuẩn bị đón tiếp một cách chu đáo nhất nha.",
    ],
  },

  photos: {
    hero: "assets/photos/photo-9.jpg",          // ảnh nền tối phần đầu thiệp
    /** 4 ảnh polaroid ở 4 góc phần đầu: trên-trái, trên-phải, dưới-trái, dưới-phải */
    heroCorners: [
      "assets/photos/photo-1.jpg",
      "assets/photos/photo-2.jpg",
      "assets/photos/photo-3.jpg",
      "assets/photos/photo-4.jpg",
    ],
    storyPins: ["assets/photos/photo-2.jpg", "assets/photos/photo-5.jpg"], // 2 ảnh nhỏ cạnh tiêu đề "Chuyện của chúng mình"
    brideLarge: "assets/photos/photo-6.jpg",
    brideSmall: "assets/photos/photo-7.jpg",
    groomLarge: "assets/photos/photo-8.jpg",
    groomSmall: "assets/photos/photo-2.jpg",
    inviteSides: ["assets/photos/photo-5.jpg", "assets/photos/photo-2.jpg"], // 2 ảnh hai bên phong bì
    /** Dải ảnh (bấm để phóng to). */
    gallery: [
      "assets/photos/photo-5.jpg",
      "assets/photos/photo-1.jpg",
      "assets/photos/photo-2.jpg",
      "assets/photos/photo-8.jpg",
    ],
  },

  /** Nhạc nền: đặt file mp3 vào assets/music/ rồi ghi đường dẫn. Để "" nếu không dùng. */
  music: "",

  /**
   * Hộp quà mừng cưới (nút 🎁 ở thanh dưới). Để gift: null để ẩn nút.
   * Để trống accounts thì nút được ẩn.
   */
  gift: {
    // Điền tài khoản thật để hiện nút mừng cưới, ví dụ:
    // { label: "Chú rể", bank: "Tên ngân hàng", number: "Số tài khoản", holder: "TEN CHU TAI KHOAN" },
    accounts: [],
  },

  /** Lời chúc mẫu hiển thị sẵn (lời chúc khách gửi được lưu trên trình duyệt của họ). */
  sampleWishes: [
    { name: "Linh", text: "✨ Đồng tâm đồng lòng, xây đắp tổ ấm thịnh vượng!" },
    { name: "Hà", text: "Chúc mừng hạnh phúc!" },
    { name: "Huy", text: "Chúc hai bạn trăm năm hạnh phúc!" },
    { name: "Chanh", text: "Chúc mừng hạnh phúc trăm năm!" },
    { name: "Chinh", text: "Chúc hai bạn trăm năm hạnh phúc!" },
  ],
};
