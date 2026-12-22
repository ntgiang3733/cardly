/**
 * ============================================================
 *  CẤU HÌNH THIỆP — chỉ cần sửa file này để đổi nội dung.
 * ============================================================
 *  - Ngày giờ viết dạng ISO: "YYYY-MM-DDTHH:mm" (giờ Việt Nam).
 *    Thứ trong tuần, lịch 3 ngày, đồng hồ đếm ngược được tính tự động.
 *  - Ảnh: đặt file vào assets/photos/ rồi sửa đường dẫn bên dưới.
 *  - Tên khách mời: thêm ?to=Tên vào link, ví dụ
 *      index.html?to=Anh%20Minh%20%26%20Ng%C6%B0%E1%BB%9Di%20th%C6%B0%C6%A1ng
 */
window.WEDDING_CONFIG = {
  groom: {
    fullName: "Yang Kong Hsin",
    shortName: "Kong Hsin",
    /* Trang hộ chiếu trong phần Groom & Bride */
    nationality: "TAIWAN · ĐÀI LOAN",
    countryCode: "TWN",          // mã quốc gia trên dòng MRZ
    home: "TPE",                 // mã sân bay quê nhà
    photo: "assets/photos/groom.webp", // ảnh dọc 3:4
  },
  bride: {
    fullName: "Chúc Ngân",
    shortName: "Chúc Ngân",
    nationality: "VIỆT NAM · VIETNAM",
    countryCode: "VNM",
    home: "SGN",
    photo: "assets/photos/bride.webp",
  },

  /** Tấm vé (boarding pass), màn hình mở thiệp và các đường bay. Đổi SGN thành HAN nếu cô dâu ở Hà Nội. */
  flight: {
    airline: "LOVE AIRLINES",
    number: "NK 0101",
    seatClass: "Hạng Thương Gia Hạnh Phúc",
    from: { code: "SGN", city: "Việt Nam" },
    to: { code: "TPE", city: "Taiwan" },
  },

  /** Lễ thành hôn — dùng cho ngày trên thiệp, lịch và đồng hồ đếm ngược. */
  ceremony: "2027-01-01T15:00",

  /** Tiệc chung vui. */
  reception: {
    date: "2027-01-01",
    welcomeTime: "16:00", // đón khách
    startTime: "16:30",   // khai tiệc
  },

  /** Hiện dưới tên chú rể / cô dâu (phần Groom & Bride). */
  families: [
    { label: "Nhà Trai", address: ["(Địa chỉ nhà trai)", "Đài Loan"] },
    { label: "Nhà Gái", address: ["(Địa chỉ nhà gái)", "Việt Nam"] },
  ],

  /** Địa điểm tổ chức + bản đồ (mapQuery: địa chỉ hoặc "vĩ độ,kinh độ" để tìm trên Google Maps). */
  venue: {
    name: "Trung tâm Tiệc cưới",
    address: "Số 1 Nguyễn Trãi, Thanh Xuân, Hà Nội",
    mapQuery: "Số 1 Nguyễn Trãi, Thanh Xuân, Hà Nội",
  },

  /**
   * Lịch trình trong ngày. time: "HH:mm", hoặc dùng sẵn giờ ở trên:
   *   "@ceremony" (giờ lễ), "@welcome" (đón khách), "@start" (khai tiệc).
   * icon: ảnh minh hoạ (có sẵn trong assets/decor/: icon-chandelier.png,
   *       icon-candles.png, icon-ribbon-candles.png). Tối đa 3 mục.
   */
  timeline: [
    { time: "@ceremony", title: "Wedding Ceremony", note: "Our forever takes off", icon: "assets/decor/icon-candles.png" },
    { time: "@welcome", title: "Guest Check-in", note: "Gate opens,\nlet’s meet with joy", icon: "assets/decor/icon-chandelier.png" },
    { time: "@start", title: "Wedding Banquet", note: "Let’s get the meal started.", icon: "assets/decor/icon-ribbon-candles.png" },
  ],

  /** Các đoạn chữ trên thiệp (giữ nguyên chữ mẫu, sửa tuỳ ý). Xuống dòng bằng \n. */
  texts: {
    tagline: "We're getting married.",
    letter: "From Việt Nam to Taiwan,\nacross the sea and the sky,\nwe found our way home —\nto each other.",
    saveTheDate: "Love rises with the wind,\nyet lingers when the wind fades.\nDusk belongs to sunset,\nand I belong to you.",
    grateful: "Grateful for time’s company,\nthe rest of my days belong to you.",
    journey: "I once thought life\nwas a journey to mountains and seas alone.\nUntil you came into my world, I finally understand:\nthe most beautiful scenery lies not in distant lands,\nbut in having you right by my side.",
    counting: "Love is not a matter of\ncounting the days\nIt’s making the days count.",
    ending: "NEXT STOP: HAPPILY EVER AFTER",
    thanks: "Cảm ơn quý khách đã bay cùng chúng tôi\n謝謝您與我們同行",
  },

  /** Tên hiển thị khi link không có ?to= */
  defaultGuest: "Quý Khách",

  /**
   * Ảnh: ghi đường dẫn, hoặc { src, pos } với pos là vị trí cắt (CSS object-position)
   * khi đặt ảnh dọc vào khung ngang.
   */
  photos: {
    hero: "assets/photos/album-6.webp",                          // ảnh nghiêng đầu thiệp
    saveTheDate: "assets/photos/album-3.webp",
    love: { src: "assets/photos/album-4.webp", pos: "50% 14%" }, // khung ngang "Love"
    you: { src: "assets/photos/album-2.webp", pos: "50% 22%" },  // khung ngang "You"
    wedding: "assets/photos/album-5.webp",                       // ảnh dọc "Wedding"
    couple: "assets/photos/album-8.webp",                        // ảnh Groom & Bride
    address: "assets/photos/thanks.webp",                        // ảnh ngang dưới bản đồ
    ending: "assets/photos/album-7.webp",                        // ảnh dọc cuối thiệp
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
    { name: "Mei", text: "新婚快樂，百年好合！" },
  ],
};
