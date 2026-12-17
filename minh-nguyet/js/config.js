/**
 * ============================================================
 *  THIỆP MỜI YEARBOOK DAY — Minh Nguyệt
 *  Chỉ cần sửa file này để đổi chữ, ảnh, nhạc, video.
 * ============================================================
 *  - Tên khách mời: thêm ?to=Tên vào link, ví dụ  index.html?to=Lan%20Anh
 *    → "Gửi Lan Anh thân mến,". Không có ?to= thì dùng defaultGuest.
 *  - Ảnh: bỏ file vào assets/photos/ rồi ghi đường dẫn vào đây.
 *    Ảnh "cutout" nên là PNG đã tách nền (remove.bg...) để có viền sticker trắng.
 *    Để "" thì hiện khung giữ chỗ.
 *  - Những chỗ đánh dấu  ← SỬA  là nội dung mẫu, nhớ thay bằng thông tin thật.
 */
window.YB_CONFIG = {
  name: "Minh Nguyệt",
  defaultGuest: "bạn",

  /* ---------- Thẻ mời (mở bằng nút 💌 ở góc phải) ---------- */
  invite: {
    heading: "YEARBOOK DAY",
    greeting: "Gửi {guest} thân mến,",
    message:
      "Xin chào, đây là lời mời Minh Nguyệt gửi đến bạn. Mình hy vọng bạn sẽ dành chút thời gian để cùng mình lưu giữ những khoảnh khắc thật đẹp trong ngày đặc biệt này!",
    details: [
      { label: "DATE", value: "10.01.2027" },
      { label: "TIME", value: "9:30 - 11:00" },
      { label: "VENUE", value: "THPT Chuyên Hưng Yên" },
    ],
    quote: "One last day, a thousand memories",
    closing: "Sự hiện diện của bạn sẽ khiến ngày hôm ấy thêm trọn vẹn.",
  },

  /* ---------- Phần 1: Nhạc (player kiểu Spotify) ----------
   * src: file mp3 trong assets/sound/ · cover: ảnh vuông trong assets/photos/
   * color: màu nền player (để "" thì tự lấy màu chủ đạo của ảnh bìa). */
  music: {
    title: "Mở cái này trước, ngốc này",
    src: "assets/sound/Paris Phoebe - A Letter From My Heart.mp3",
    cover: "assets/photos/sound.jpeg",
    song: "a letter from my heart",
    artist: "Paris Phoebe",
    album: "a letter from my heart",
    year: "2024",
    color: "#4f8f84",
    autoplayOnOpen: true, // tự phát khi vào trang (trình duyệt chặn thì phát ở lần chạm đầu tiên)
  },

  /* ---------- Phần 2: Sân khấu + phong thư ---------- */
  stage: {
    hint: "Click vào phong thư, sau đó di chuột qua lại sẽ có điều bất ngờ",
    number: "18",
    photo: "", // ← SỬA: ảnh cutout nhân vật chính, vd "assets/photos/stage.png"
    tag: "Minh Nguyệt",
    ribbon: "I DID MY BEST",
    wish:
      "12 năm đi học, cuối cùng cũng tới ngày này rồi! Cảm ơn mọi người đã cùng mình đi qua những năm tháng ngốc nghếch mà rực rỡ nhất. Mình đã cố gắng hết sức — và mình muốn ngày cuối cùng ấy có bạn ở đó ♡",
  },

  /* ---------- Phần 3: Scrapbook ---------- */
  scrapbook: {
    nameLines: ["Minh", "Nguyệt"],
    namePhotos: ["", ""], // ← SỬA: 2 ảnh cutout dán quanh tên
    confession:
      "Ba năm cấp ba trôi nhanh như một cái chớp mắt. Mới hôm nào còn bỡ ngỡ ngày nhập học, vậy mà giờ đã sắp phải nói lời tạm biệt rồi. Sau này mỗi đứa một phương, có lẽ sẽ không còn ngồi chung một lớp, không còn chép bài hộ nhau nữa… nhưng mong rằng mình vẫn sẽ là bạn của nhau như bây giờ.",
    confessionPhoto: "", // ← SỬA: ảnh cutout bên trái thẻ hồng
    shyla: { before: "You're", mid: "my", word: "Shyla!" },
    shylaPhoto: "", // ← SỬA: ảnh cutout bên phải
    clickPhoto: "", // ← SỬA: ảnh cutout cạnh mũi tên "Click here !"
    clickText: "Click here !",
    clickSurprise: "Bất ngờ chưa! Hẹn gặp bạn ngày 10.01 nha ✦",
    dogPhoto: "", // ← SỬA (tuỳ chọn): ảnh chó cutout; để "" sẽ dùng sticker vẽ
    bandText: "see you on yearbook day ♡",
  },

  /* ---------- Phần 4: Our Journey ---------- */
  journey: {
    title: "Our Journey",
    intro:
      "Để giới thiệu chút xíu ha, đây là khu vực kỉ niệm của tụi mình — những ngày ngồi chung bàn, những buổi trốn tiết xuống căng tin, những lần khóc cười vì điểm số. Nhớ hồi mới lên lớp 10 còn chưa biết tên nhau, vậy mà giờ thân như thế này, chắc là định mệnh đó!",
    introHint: "click vô lá thư để xem thêm",
    texts: [
      "Hồi mới vào trường, mình là đứa ít nói nhất lớp. Chẳng ai nghĩ một đứa rụt rè như vậy lại có ngày đứng trên sân khấu hội xuân, hát hò nhảy nhót cùng cả lớp. Cảm ơn mọi người đã kéo mình ra khỏi cái vỏ ốc đó.",
      "Có những ngày ôn thi tới khuya, nhắn tin hỏi bài nhau lúc 1 giờ sáng. Có những hôm cả lớp bị phạt chung vì một đứa nói chuyện. Giờ nghĩ lại thấy thương ghê, những ngày đó sẽ không quay lại nữa đâu.",
      "Dù sau này mỗi người một ngả, mình mong ai cũng sẽ tự tin bước tiếp con đường mình chọn. Và nếu có lúc mệt, cứ quay về đây, lật lại cuốn kỷ yếu này nhé.",
    ],
    /* Ảnh polaroid hiện ra khi bấm phong bì (chia đều cho các phong bì). */
    polaroids: [
      { src: "", note: "ki yeu 2026" },
      { src: "", note: "hoi xuan 12" },
      { src: "", note: "nhung ngay cuoi cung" },
      { src: "", note: "tong ket cuoi nam" },
      { src: "", note: "tong dai va vo be bong" },
      { src: "", note: "sigma boy" },
    ],
    moonText: "Click vào mặt trăng iiiii",
    moonPhoto: "", // ← SỬA: ảnh bí mật hiện trước mặt trăng
    moonCaption: "tụi mình của năm 18 tuổi ♡",
  },

  /* ---------- Phần 5: Video + cuộn phim ---------- */
  video: {
    title: ["Nostalgic", "vlog"],
    /* Link YouTube (dạng https://www.youtube.com/watch?v=... hoặc youtu.be/...) hoặc file mp4 trong assets/.
     * Để "" thì hiện khung "Your video". */
    src: "",
    sidePhoto: "", // ← SỬA: ảnh cutout bên trái khung video
  },
  /* Ảnh cho 2 dải phim. Để "" thì hiện ô "Picture". */
  filmTop: ["", "", "", "", "", ""],
  filmBottom: ["", "", "", "", "", ""],
  quotes: [
    "We might live in different cities, but our memories are in the same place.",
    "Same class, same jokes, same memories — forever.",
    "The days were long, but the years were short.",
    "Thank you for being part of my favorite chapter.",
  ],
  /* ---------- Xác nhận tham dự & lưu bút → Google Sheet ----------
   * endpoint: link Web app (…/exec) của Google Apps Script — cách tạo xem google-sheet/README.md.
   * ĐỂ "" thì khách vẫn gửi được nhưng CHỈ LƯU TRÊN MÁY KHÁCH, bạn sẽ không nhận được gì.
   * relations: giữ giống RELATIONS trong google-sheet/Code.gs (để tab Thống kê đếm đúng). */
  rsvp: {
    endpoint: "",
    title: "Xác nhận tham dự",
    intro: "Báo cho Minh Nguyệt biết bạn có đến được không nha, tiện viết luôn vài dòng lưu bút ♡",
    relations: ["Bạn cùng lớp", "Bạn bè", "Thầy cô", "Gia đình", "Khác"], // mục đầu là mặc định
    maxGuests: 10,
    wishPlaceholder: "Viết đôi dòng kỷ niệm, lời chúc hay điều bạn muốn nói với Minh Nguyệt…",
    doneSticker: "e22.webp", // sticker trong kho assets/emoji/web/ hiện khi gửi xong
    guestbookTitle: "Lưu bút",
    guestbookIntro: "những lời nhắn gửi Minh Nguyệt",
    guestbookEmpty: "Chưa có ai viết lưu bút cả, bạn là người đầu tiên nha ✦",
  },

  theEnd: "The end .",

  /* ---------- Kho sticker (emoji) ----------
   * Ảnh gốc ở assets/emoji/*.png, bản nhẹ cho web ở assets/emoji/web/eXX.webp.
   * - tray: các sticker trong "kho" (nút 🧸) — khách chạm để dán lên thiệp, kéo để di chuyển.
   * - deco: sticker trang trí cố định, nằm vắt ngang ranh giới giữa 2 phần.
   *   after = id phần phía trên (music | stage | scrap | journey); left/right = vị trí ngang;
   *   rot = độ nghiêng; size = hệ số kích thước (1 = mặc định);
   *   y = dịch dọc (mặc định "-50%" = nằm giữa ranh giới, "-12%" = lọt hẳn xuống phần dưới). */
  emoji: {
    dir: "assets/emoji/web/",
    tray: Array.from({ length: 29 }, (_, i) => `e${String(i + 1).padStart(2, "0")}.webp`),
    invite: "e13.webp", // sticker ló ra ở góc thẻ mời
    deco: [
      { after: "music", img: "e03.webp", left: "2%", rot: -10 },
      { after: "music", img: "e09.webp", right: "3%", rot: 8 },
      { after: "stage", img: "e22.webp", left: "4%", rot: 6 },
      { after: "stage", img: "e18.webp", right: "2%", rot: -8, y: "-12%" },
      { after: "scrap", img: "e05.webp", left: "3%", rot: -6 },
      { after: "scrap", img: "e28.webp", right: "3%", rot: 10 },
      { after: "journey", img: "e21.webp", left: "40%", rot: 8, size: 0.9 },
      { after: "journey", img: "e26.webp", right: "2%", rot: -10 },
    ],
  },
};
