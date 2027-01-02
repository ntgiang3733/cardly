/**
 * ============================================================
 *  THIỆP MỜI YEARBOOK DAY — Minh Nguyệt
 *  Chỉ cần sửa file này để đổi chữ, ảnh, nhạc, video.
 * ============================================================
 *  - Tên khách mời: thêm ?to=Tên vào link, ví dụ  index.html?to=Lan%20Anh
 *    → "Gửi Lan Anh thân mến,". Không có ?to= thì dùng defaultGuest.
 *  - Ảnh: bỏ file vào assets/photos/ rồi ghi đường dẫn vào đây.
 *    Ảnh "cutout" nên là ảnh đã tách nền, có sẵn viền trắng sticker vẽ trong ảnh (CSS chỉ thêm bóng).
 *    Để "" thì hiện khung giữ chỗ.
 *  - Những chỗ đánh dấu  ← SỬA  là nội dung mẫu, nhớ thay bằng thông tin thật.
 */
window.YB_CONFIG = {
  name: "Minh Nguyệt",
  defaultGuest: "bạn",

  /* ---------- Thẻ mời YEARBOOK DAY (mở khi bấm phong thư trên sân khấu) ---------- */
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
    hint: "Bấm vào phong thư để mở thiệp mời ✦",
  },

  /* ---------- Phần 3: Scrapbook ---------- */
  scrapbook: {
    nameLines: ["Minh", "Nguyệt"],
    namePhotos: ["assets/photos/cutout-name-1.webp", "assets/photos/cutout-name-2.webp"], // 2 ảnh cutout dán quanh tên
    confession:
      "Thời gian trôi qua nhanh hơn chúng ta vẫn tưởng. Mới ngày nào còn ngập ngừng làm quen, cùng nhau tạo nên những kỷ niệm chẳng thể nào quên, vậy mà giờ đây đã đến lúc lưu giữ những khoảnh khắc ấy trong một cuốn kỷ yếu. Có thể sau này, mỗi người sẽ đi trên một hành trình riêng, gặp gỡ những con người mới và viết tiếp những câu chuyện của riêng mình. Nhưng mình mong rằng, dù thời gian có trôi qua bao lâu, chúng ta vẫn sẽ nhớ về nhau như một phần thật đẹp của những năm tháng thanh xuân.",
    confessionPhoto: "assets/photos/cutout-mouse.webp", // ảnh cutout bên trái thẻ hồng (cạnh chú chuột)
    shyla: { before: "You're", mid: "my", word: "Shyla!" },
    shylaPhoto: "assets/photos/cutout-shyla.webp", // ảnh cutout bên phải
    clickPhoto: "assets/photos/cutout-click.webp", // ảnh cutout cạnh mũi tên "Click here !"
    clickText: "Click here !",
    clickSurprise: "Bất ngờ chưa! Hẹn gặp bạn ngày 10.01 nha ✦",
    dogPhoto: "", // ← SỬA (tuỳ chọn): ảnh chó cutout; để "" sẽ dùng sticker vẽ
    bandText: "see you on yearbook day ♡",
  },

  /* ---------- Phần 4: Our Journey ---------- */
  journey: {
    title: "Our Journey",
    intro:
      "Để giới thiệu một chút xíu ha, đây là khu vực kỷ niệm của chúng ta – nơi lưu giữ những bức ảnh, những khoảnh khắc và những câu chuyện đáng nhớ bên mọi người. Mỗi bức ảnh là một mảnh ghép nhỏ, cùng tạo nên một thanh xuân thật đáng nhớ!",
    introHint: "click vô lá thư để xem thêm",
    texts: [
      "Có những người bạn đã xuất hiện từ những năm tháng tiểu học, trung học và vẫn đồng hành cùng mình cho đến tận bây giờ. Cùng nhau lớn lên, trải qua biết bao đổi thay và góp nhặt thật nhiều kỷ niệm. Thật vui vì trên hành trình thanh xuân này, chúng ta vẫn có nhau!",
      "Năm con người, cùng một lớp học và vô số câu chuyện chẳng thể kể hết. Cảm ơn vì đã cùng nhau trải qua những ngày tháng cấp ba, từ những khoảnh khắc bình thường nhất đến những kỷ niệm đáng nhớ nhất. Mong rằng sau này, chúng ta vẫn sẽ luôn là một phần trong cuộc sống của nhau.",
      "Có những nơi mình đến rồi đi, nhưng cũng có những nơi để lại thật nhiều điều hơn cả những gì mình từng mong đợi. Với mình, L’AFRA là một nơi như thế. Là những con người, những lần đồng hành, những câu chuyện và cả những tình bạn thật đẹp được bắt đầu từ đây. Cảm ơn vì đã trở thành một phần đặc biệt trong những năm tháng cấp 3 của mình.",
    ],
    /* Ảnh polaroid hiện ra khi bấm phong bì: 3 phong bì, mỗi phong bì 2 ảnh, theo thứ tự texts ở trên. */
    polaroids: [
      { src: "assets/photos/mem-kyyeu-1st.webp", note: "ky yeu 1st" },
      { src: "assets/photos/mem-dreamcows.webp", note: "my.dreamcows" },
      { src: "assets/photos/mem-rauma-1610.webp", note: "rau má cô nương 16/10" },
      { src: "assets/photos/mem-rauma-2011.webp", note: "rau má cô nương 20/11" },
      { src: "assets/photos/mem-lafra-26.webp", note: "L'AFRA 26" },
      { src: "assets/photos/mem-tam-minh.webp", note: "tam minh" },
    ],
    moonText: "Click vào mặt trăng iiiii",
    moonPhoto: "assets/photos/moon-secret.webp", // ảnh bí mật hiện trước mặt trăng
    moonCaption: "hãy tạo ra vụ nổ lớn vào ngày của tuii",
  },

  /* ---------- Phần 5: Video + cuộn phim ---------- */
  video: {
    title: ["Nostalgic", "vlog"],
    /* Link YouTube (dạng https://www.youtube.com/watch?v=... hoặc youtu.be/...) hoặc file mp4 trong assets/.
     * Để "" thì hiện khung "Your video". */
    src: "assets/video/vlog.mp4",
    poster: "assets/video/poster.jpg", // ảnh bìa video (bắt buộc nên có để Zalo trên iPhone không hiện khung đen)
    sidePhoto: "assets/photos/cutout-vlog.webp", // ảnh cutout bên trái khung video
  },
  /* Ảnh cho 2 dải phim (chỉ hiện ảnh). Để "" thì hiện ô "Picture". */
  filmTop: [
    "assets/photos/film-01.webp",
    "assets/photos/film-16.webp",
    "assets/photos/film-12.webp",
    "assets/photos/film-02.webp",
    "assets/photos/film-17.webp",
    "assets/photos/film-03.webp",
    "assets/photos/film-13.webp",
    "assets/photos/film-18.webp",
    "assets/photos/film-04.webp",
    "assets/photos/film-05.webp",
    "assets/photos/film-19.webp",
    "assets/photos/film-06.webp",
  ],
  filmBottom: [
    "assets/photos/film-07.webp",
    "assets/photos/film-20.webp",
    "assets/photos/film-14.webp",
    "assets/photos/film-08.webp",
    "assets/photos/film-21.webp",
    "assets/photos/film-09.webp",
    "assets/photos/film-15.webp",
    "assets/photos/film-22.webp",
    "assets/photos/film-10.webp",
    "assets/photos/film-11.webp",
    "assets/photos/film-23.webp",
  ],
  /* ---------- Xác nhận tham dự & lưu bút → Google Sheet ----------
   * endpoint: link Web app (…/exec) của Google Apps Script — cách tạo xem google-sheet/README.md.
   * ĐỂ "" thì khách vẫn gửi được nhưng CHỈ LƯU TRÊN MÁY KHÁCH, bạn sẽ không nhận được gì.
   * maxGuests: giữ giống MAX_GUESTS trong google-sheet/Code.gs. */
  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbxZNdL_Q7_Lg1kVAWmT1llKw6nXQK-o0s9X_6u-rZh70dy9w6zETfSbRGErAFSNTbpo9w/exec",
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
   * Sticker ở assets/emoji/web/eXX.webp (ảnh PNG gốc đã xoá, lấy lại từ git nếu cần).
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
