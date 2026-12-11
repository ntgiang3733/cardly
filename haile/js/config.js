/**
 * ============================================================
 *  CẤU HÌNH THIỆP "WHITE LETTER" — chỉ cần sửa file này để đổi nội dung.
 * ============================================================
 *  - Ngày giờ viết dạng ISO "YYYY-MM-DDTHH:mm" (giờ Việt Nam). Thứ, ngày âm lịch,
 *    lịch tháng và đồng hồ đếm ngược đều tự tính từ đây.
 *  - Xuống dòng trong đoạn chữ: dùng "\n".
 *  - Tên khách mời: thêm ?to=Tên vào link (vd: index.html?to=Anh%20Minh).
 *    Trong các đoạn chữ, {guest} được thay bằng tên khách (hoặc defaultGuest).
 *  - Muốn ẩn một phần nào: đặt enabled: false ở phần đó.
 *  - Ảnh: đặt vào assets/images/ rồi sửa đường dẫn. Ảnh hiện tại là ảnh mẫu của template.
 */
window.WEDDING_CONFIG = {
  groom: {
    fullName: "Nguyễn Minh Quân",
    shortName: "Minh Quân",
    photo: "assets/images/photos/groom.webp",
    intro: "Người luôn ở đó,\ncùng em cười mỗi ngày",
  },
  bride: {
    fullName: "Trần Thu Hà",
    shortName: "Thu Hà",
    photo: "assets/images/photos/bride.webp",
    intro: "Người trân trọng\ntừng khoảnh khắc nhỏ bé",
  },

  /** Giờ làm lễ / khai tiệc: mốc của lịch tháng và đồng hồ đếm ngược. */
  weddingAt: "2027-12-26T12:00",
  showLunar: true,

  venue: {
    name: "Nhà hàng Tiệc cưới Hoa Sen – Sảnh Majestic, tầng 2",
    address: "123 Đường Hoa Sen, Phường Bến Nghé, TP. Hồ Chí Minh",
    /** Link Google Maps ghim sẵn địa điểm. Để "" thì tự tìm theo address. */
    mapUrl: "",
    /** Hướng dẫn đường đi (bấm để mở từng mục). */
    guides: [
      { title: "Gửi xe", text: "Khách mời vui lòng gửi xe tại hầm B1–B2 của trung tâm tiệc cưới (miễn phí)." },
      { title: "Taxi / Grab", text: "Đặt điểm đón – trả: \"Nhà hàng Hoa Sen\", xe dừng ngay sảnh chính." },
      { title: "Xe buýt", text: "Các tuyến 07, 18, 33 có trạm dừng cách sảnh khoảng 100 m." },
    ],
  },

  /** Màn hình phong bì lúc vừa vào trang. */
  intro: {
    enabled: true,
    label: "THƯ MỜI GỬI BẠN",
    signature: "Thương gửi",
    hint: "Chạm để mở thiệp",
    /** false: phong bì tự mở sau ~1 giây (không phát được nhạc nền vì trình duyệt chặn). */
    tapToOpen: true,
  },

  /** Nhạc nền (mp3 trong assets/). Để "" nếu không dùng. Chỉ phát sau khi khách chạm mở thiệp. */
  music: "",

  cover: {
    title: "Mãi mãi bên nhau",
    photo: "assets/images/photos/cover.webp",
    lines: ["CHÚNG MÌNH SẮP CƯỚI", "MỜI BẠN ĐẾN CHUNG VUI"],
  },

  defaultGuest: "bạn thân mến",

  greeting: {
    heading: "Gửi {guest},",
    message:
      "Hai con người từng bước trên hai lối riêng,\n" +
      "nay hẹn nhau cùng một ngày mai.\n\n" +
      "Trong ngày vui này, chúng mình mong được\n" +
      "cùng những người thân yêu bước những bước đầu tiên.\n" +
      "Hãy đến và gửi cho chúng mình lời chúc phúc nhé.",
    signature: "Thương mến",
  },

  /** Gia đình hai bên. relation: "Trưởng nam", "Thứ nam", "Út nam", "Trưởng nữ", "Ái nữ"... */
  families: [
    { side: "groom", label: "Nhà trai", parents: ["Ông Nguyễn Văn Thành", "Bà Lê Thị Mai"], relation: "Trưởng nam" },
    { side: "bride", label: "Nhà gái", parents: ["Ông Trần Quốc Hùng", "Bà Phạm Thị Lan"], relation: "Ái nữ" },
  ],

  /** Nút "Liên hệ" ở phần lời mời. */
  contacts: {
    enabled: true,
    list: [
      { side: "groom", role: "Chú rể", name: "Nguyễn Minh Quân", phone: "0900000001" },
      { side: "groom", role: "Bố chú rể", name: "Nguyễn Văn Thành", phone: "0900000002" },
      { side: "groom", role: "Mẹ chú rể", name: "Lê Thị Mai", phone: "0900000003" },
      { side: "bride", role: "Cô dâu", name: "Trần Thu Hà", phone: "0900000004" },
      { side: "bride", role: "Bố cô dâu", name: "Trần Quốc Hùng", phone: "0900000005" },
      { side: "bride", role: "Mẹ cô dâu", name: "Phạm Thị Lan", phone: "0900000006" },
    ],
  },

  couple: { enabled: true, heading: "Hai đứa mình", groomRole: "Chú rể", brideRole: "Cô dâu" },

  interview: {
    enabled: true,
    heading: "Chuyện của chúng mình",
    items: [
      {
        question: "Hai bạn gặp nhau lần đầu khi nào?",
        groom: "Một chiều mưa ở quán cà phê quen,\nem ngồi đúng chiếc bàn anh hay ngồi.",
        bride: "Hôm đó em chỉ định trú mưa một lát,\nai ngờ lại ngồi đến tận lúc quán đóng cửa.",
      },
      {
        question: "Ấn tượng đầu tiên về nhau là gì?",
        groom: "Một cô gái cười rất tươi,\nnói chuyện gì cũng thấy dễ chịu.",
        bride: "Một người hơi ít nói,\nnhưng lắng nghe rất chăm chú.",
      },
      {
        question: "Khoảnh khắc quyết định về chung một nhà?",
        groom: "Khi nhận ra ngày bình thường nào có em\ncũng là ngày anh muốn nhớ thật lâu.",
        bride: "Người khiến em được cười đúng là mình nhất.\nEm muốn ở bên người ấy mỗi ngày.",
      },
      {
        question: "Kỷ niệm đáng nhớ nhất cùng nhau?",
        groom: "Chuyến đi Đà Lạt đầu tiên,\nlạc đường mà vẫn thấy vui.",
        bride: "Lần anh nấu bữa cơm đầu tiên —\nhơi mặn, nhưng là bữa ngon nhất.",
      },
      {
        question: "Hai bạn muốn trở thành vợ chồng như thế nào?",
        groom: "Luôn là người bạn thân nhất của nhau,\ndù có bao nhiêu năm trôi qua.",
        bride: "Cùng nhau lớn lên, cùng nhau già đi,\nvà chẳng bao giờ thôi nắm tay.",
      },
    ],
  },

  schedule: {
    enabled: true,
    /** Tuần bắt đầu từ thứ Hai (true) hay Chủ nhật (false). */
    weekStartsMonday: true,
    countdown: true,
  },

  gallery: {
    enabled: true,
    heading: "Khoảnh khắc",
    signature: "Yêu thương",
    photos: [
      "assets/images/gallery/01.webp",
      "assets/images/gallery/02.webp",
      "assets/images/gallery/03.webp",
      "assets/images/gallery/04.webp",
      "assets/images/gallery/05.webp",
      "assets/images/gallery/06.webp",
      "assets/images/gallery/07.webp",
      "assets/images/gallery/08.webp",
      "assets/images/gallery/09.webp",
    ],
  },

  video: {
    enabled: true,
    heading: "Thước phim cưới",
    /** ID video YouTube (phần sau "v=" trong link). Để "" thì bấm vào chỉ báo "sắp ra mắt". */
    youtubeId: "",
    title: "Thước phim cưới của Minh Quân & Thu Hà",
    poster: "assets/images/photos/video-poster.webp",
  },

  notices: {
    enabled: true,
    heading: "Thông tin cho khách mời",
    tabs: [
      {
        title: "Photobooth",
        photo: "assets/images/photos/photo-booth.webp",
        text: "Góc chụp ảnh lấy liền đã sẵn sàng.\nHãy lưu lại cho hai đứa một tấm ảnh thật ấm áp nhé.",
      },
      { title: "Tiệc cưới", photo: "", text: "Tiệc được phục vụ tại sảnh ngay sau nghi lễ.\nMời quý khách dùng tiệc thân mật cùng gia đình." },
      { title: "Gửi xe", photo: "", text: "Bãi giữ xe ở tầng hầm B1–B2 của trung tâm.\nQuý khách vui lòng nhận vé gửi xe tại quầy lễ tân." },
    ],
  },

  /** Hộp mừng cưới. showQr: hiện mã VietQR (bankId là mã ngân hàng VietQR, vd "VCB", "TCB", "MB"). */
  gift: {
    enabled: true,
    heading: "Hộp mừng cưới",
    message: "Cảm ơn tấm lòng của bạn dành cho chúng mình.",
    showQr: true,
    groups: [
      {
        title: "Mừng cưới nhà trai",
        accounts: [
          { role: "Chú rể", holder: "NGUYEN MINH QUAN", bank: "Vietcombank", bankId: "VCB", number: "0000000000" },
          { role: "Bố", holder: "NGUYEN VAN THANH", bank: "Techcombank", bankId: "TCB", number: "0000000000" },
        ],
      },
      {
        title: "Mừng cưới nhà gái",
        accounts: [
          { role: "Cô dâu", holder: "TRAN THU HA", bank: "MB Bank", bankId: "MB", number: "0000000000" },
          { role: "Mẹ", holder: "PHAM THI LAN", bank: "VietinBank", bankId: "ICB", number: "0000000000" },
        ],
      },
    ],
  },

  /** Sổ lưu bút. Lời chúc mới của khách được lưu trên máy khách (và gửi lên Google Sheet nếu có rsvp.endpoint). */
  guestbook: {
    enabled: true,
    heading: "Lời chúc",
    hint: "Chạm vào phong bì để đọc lời chúc",
    samples: [
      { name: "Lan Anh", message: "Chúc hai bạn trăm năm hạnh phúc, mãi yêu thương nhau như ngày đầu!" },
      { name: "Hoàng", message: "Cuối cùng cũng đến ngày này rồi! Chúc mừng hai bạn nhé, nhớ giữ cho tôi một chỗ ở bàn đầu." },
      { name: "Chị Ngọc", message: "Chúc hai em luôn bình yên, đủ đầy và có thật nhiều chuyến đi cùng nhau." },
    ],
  },

  /** Xác nhận tham dự. endpoint: link Web app (…/exec) của Google Apps Script — xem google-sheet/README.md. */
  rsvp: {
    enabled: true,
    heading: "Xác nhận tham dự",
    message: "Để chúng mình chuẩn bị chu đáo hơn,\nbạn cho biết mình có đến được không nhé.\nChúng mình háo hức chờ bạn!",
    maxGuests: 5,
    endpoint: "",
  },

  /** Khách gửi ảnh: link thư mục Google Drive / album Google Photos cho phép tải lên. */
  guestPhotos: {
    enabled: true,
    heading: "Qua ống kính của bạn",
    message: "Nếu bạn có những tấm ảnh chụp\nkhoảnh khắc cùng nhau cười, hãy chia sẻ với chúng mình nhé.",
    photo: "assets/images/decor/swans.webp",
    uploadUrl: "",
  },

  closing: {
    enabled: true,
    heading: "Lời cảm ơn",
    photo: "assets/images/photos/closing.webp",
    /** Chữ viết tay mờ phía sau ảnh. */
    poem: [
      "Chúng mình sẽ nhớ mãi hơi ấm của ngày hôm nay,",
      "và tất cả yêu thương đã đưa hai đứa đến đây.",
      "Trong những phút lặng yên lẫn những giờ rộn rã,",
      "chúng mình vẫn sẽ luôn chọn nhau.",
      "Cảm ơn mọi người đã bước cùng chúng mình",
      "và làm nên một ngày thật đáng nhớ.",
      "Với trái tim biết ơn và trọn vẹn yêu thương,",
      "chúng mình mang theo những kỷ niệm này.",
    ],
    message:
      "Chúng mình sẽ luôn ghi nhớ tấm lòng của mọi người hôm nay,\n" +
      "và sẽ là người bạn đồng hành tốt nhất của nhau.\n" +
      "Cảm ơn bạn đã đến chung vui.",
  },

  share: {
    enabled: true,
    /** Tiêu đề và mô tả khi chia sẻ (ảnh xem trước sửa trong thẻ <meta> ở index.html). */
    title: "Thiệp cưới Minh Quân & Thu Hà",
    text: "Trân trọng mời bạn đến dự lễ cưới của chúng mình.",
  },
};
