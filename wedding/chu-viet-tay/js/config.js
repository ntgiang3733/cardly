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
    fullName: "Nguyễn Thanh",
    shortName: "Thanh",
  },
  bride: {
    fullName: "Trần Xuân",
    shortName: "Xuân",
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
    { label: "Nhà Trai", address: ["Số 1 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"] },
    { label: "Nhà Gái", address: ["Số 2 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"] },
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
    { time: "@ceremony", title: "Wedding Ceremony", note: "The fruit of our love", icon: "assets/decor/icon-candles.png" },
    { time: "@welcome", title: "Guest Check-in", note: "Let’s meet with joy", icon: "assets/decor/icon-chandelier.png" },
    { time: "@start", title: "Wedding Banquet", note: "Let’s get the meal started.", icon: "assets/decor/icon-ribbon-candles.png" },
  ],

  /** Các đoạn chữ trên thiệp (giữ nguyên chữ mẫu, sửa tuỳ ý). Xuống dòng bằng \n. */
  texts: {
    tagline: "We're getting married.",
    letter: "The most beautiful love,\nthere is no end of time, there is no land,\njust want to accompany you for life,\nthat's all",
    saveTheDate: "Love rises with the wind,\nyet lingers when the wind fades.\nDusk belongs to sunset,\nand I belong to you.",
    grateful: "Grateful for time’s company,\nthe rest of my days belong to you.",
    journey: "I once thought life\nwas a journey to mountains and seas alone.\nUntil you came into my world, I finally understand:\nthe most beautiful scenery lies not in distant lands,\nbut in having you right by my side.",
    counting: "Love is not a matter of\ncounting the days\nIt’s making the days count.",
    ending: "HAPPILY EVER AFTER STARTS HERE",
  },

  /** Tên hiển thị khi link không có ?to= */
  defaultGuest: "Quý Khách",

  photos: {
    hero: "assets/photos/photo-1.jpg",       // ảnh nghiêng đầu thiệp
    saveTheDate: "assets/photos/photo-2.jpg",
    love: "assets/photos/photo-3.jpg",       // ảnh ngang "Love"
    you: "assets/photos/photo-4.jpg",        // ảnh ngang "You"
    wedding: "assets/photos/photo-5.jpg",    // ảnh dọc "Wedding"
    couple: "assets/photos/photo-6.jpg",     // ảnh Groom & Bride
    address: "assets/photos/photo-7.jpg",    // ảnh ngang dưới bản đồ
    ending: "assets/photos/photo-8.jpg",     // ảnh dọc cuối thiệp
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
