/**
 * ============================================================
 *  CẤU HÌNH THIỆP — chỉ cần sửa file này để đổi nội dung.
 * ============================================================
 *  - Ngày giờ viết dạng ISO: "YYYY-MM-DDTHH:mm" (giờ Việt Nam).
 *    Thứ trong tuần và ngày âm lịch được tính tự động, không cần gõ tay.
 *  - Ảnh: đặt file vào assets/photos/ rồi sửa đường dẫn bên dưới.
 *  - Tên khách mời: thêm ?to=Tên vào link, ví dụ
 *      index.html?to=Anh%20Minh%20%26%20Ng%C6%B0%E1%BB%9Di%20th%C6%B0%C6%A1ng
 *  - Muốn xuống dòng trong một đoạn văn: tách thành nhiều phần tử của mảng.
 *    Chuỗi rỗng "" = một dòng trống.
 */
window.WEDDING_CONFIG = {
  groom: {
    fullName: "Nguyễn Thanh",
    shortName: "Thanh",
    phone: "", // số điện thoại cho nút "Liên hệ" (để "" thì ẩn nút)
  },
  bride: {
    fullName: "Trần Xuân",
    shortName: "Xuân",
    phone: "",
  },

  /** Lễ thành hôn — dùng cho phần thời gian, ngày âm lịch và đồng hồ đếm ngược. */
  ceremony: "2027-01-01T15:00",

  /** Tiệc chung vui. */
  reception: {
    date: "2027-01-01",
    welcomeTime: "16:00", // đón khách
    startTime: "16:30",   // khai tiệc
  },

  /** Địa điểm tổ chức — hiện trên bản đồ. mapQuery để trống thì dùng address. */
  venue: {
    address: "Số 1 Lương Yên, Bạch Đằng, Hà Nội",
    mapQuery: "",
  },

  families: [
    { label: "Nhà Trai", address: ["Số 1 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"] },
    { label: "Nhà Gái", address: ["Số 2 Nguyễn Trãi,", "Thanh Xuân - Hà Nội"] },
  ],

  /** Tên hiển thị khi link không có ?to= */
  defaultGuest: "Quý Khách",

  /** Các đoạn chữ trang trí (giữ nguyên chữ mẫu của template, sửa tuỳ ý). */
  texts: {
    heroTagline: "Hẹn nhau tại lễ cưới",
    heroSub: "Chúng mình kết hôn rồi!",
    story: [
      "Chúng mình tin rằng trên thế gian này,",
      "có những người, những chuyện, và những tình yêu, ngay từ lần đầu gặp gỡ, đã là định mệnh gắn bó suốt đời.",
      "Đã là duyên, như một cái cây âm thầm lớn lên trong tim, suốt cả kiếp này và những kiếp sau.",
      "Trên hành tinh kỳ diệu này, chúng ta nhất định sẽ gặp được một cực quang thuộc về riêng mình.",
      "Chúng mình tin vào một tình yêu nồng cháy. Chúng mình tin vào từ trường giữa hai ta, sẽ dẫn lối để chúng ta nhận được một lời tỏ tình – vừa trang trọng, vừa lãng mạn.",
    ],
    quoteSmile: ["Every time I think of you,", "I find myself smiling without conscious."],
    letter: [
      "Yêu đúng người là một trải nghiệm như thế này.",
      "Mỗi khoảnh khắc hạnh phúc,",
      "Anh đều nghĩ đến Em.",
      "Không có điều gì khiến Anh chắc chắn hơn",
      "Ngoài việc lựa chọn ở bên Em.",
      "Chọn ở bên Em là quyết định",
      "đúng đắn nhất mà Anh từng đưa ra.",
      "Tình yêu của chúng ta không còn là một trò chơi,",
      "Mà là một hành trình tuyệt đẹp.",
    ],
    marriedSub: "Sao trời rực rỡ, Em là điều dịu dàng nhất.",
    marriedPoem: [
      "Tình yêu là khi em nhìn anh,",
      "Là ánh mắt ấy, những niềm vui thầm lặng.",
      "Là khi đôi tay không cần nói lời,",
      "Vẫn cảm nhận được trái tim chung một nhịp.",
    ],
    quoteGalaxy: ["I've been all over the galaxy,", "and I can't find a star brighter than you"],
    believe: [
      "Chúng mình luôn tin rằng",
      "Tình yêu có thể vượt qua thời gian và không gian,",
      "Những hòn đảo sẽ tìm thấy biển cả, dù chậm rãi.",
      "",
      "Chúng mình luôn tin rằng",
      "Tình yêu đẹp nhất là sự song hành,",
      "Gặp nhau trong ánh sáng tinh khiết, thắp sáng từng bước đi,",
      "Thu lại từng khoảnh khắc yêu thương.",
      "",
      "Cuộc đời là hành trình kỳ diệu,",
      "Chúng mình cùng nhau tìm kiếm bản thân và khám phá thế giới.",
      "",
      "Bên nhau, mọi phong cảnh đều mới mẻ. Chúng mình mời người thân yêu,",
      "Cùng chứng kiến hành trình tình yêu bắt đầu.",
    ],
    poemBeauty: [
      "She walks in beauty",
      "like the night",
      "Of cloudless climes and starry skies And all that's best of dark and bright Meet in her aspect and her eyes",
    ],
    loveYou: "I love you for you",
    flowerPoem: [
      "Tôi chẳng biết phải nói sao cho vừa,",
      "Chỉ một ánh nhìn em trao, tôi đã say đắm.",
      "Ngàn vạn dịu êm dâng tràn trong tim lặng,",
      "Chỉ một đóa hoa",
      "Nói thay lời thầm lặng yêu em.",
    ],
    thanks: "Hẹn gặp bạn trong ngày cưới của chúng mình",
  },

  photos: {
    hero: "assets/photos/photo-1.jpg",       // ảnh lớn đầu thiệp (mờ dần 2 mép)
    story: "assets/photos/photo-2.jpg",      // ảnh dọc cạnh chữ "love"
    wide: "assets/photos/photo-3.jpg",       // ảnh ngang tràn viền
    pairLeft: "assets/photos/photo-4.jpg",   // cặp ảnh so le
    pairRight: "assets/photos/photo-5.jpg",
    believeBg: "assets/photos/photo-6.jpg",  // ảnh nền mờ sau đoạn "Chúng mình luôn tin rằng"
    landscape1: "assets/photos/photo-7.jpg",
    landscape2: "assets/photos/photo-8.jpg",
    big: "assets/photos/photo-9.jpg",        // ảnh lớn trước phần thời gian
    circleGroom: "assets/photos/photo-11.jpg", // ảnh tròn bên trái (nút liên hệ chú rể)
    circleBride: "assets/photos/photo-10.jpg", // ảnh tròn bên phải (nút liên hệ cô dâu)
    final: "assets/photos/photo-12.jpg",     // ảnh lớn trước phần xác nhận tham dự
  },

  /** Nhạc nền: đặt file mp3 vào assets/music/ rồi ghi đường dẫn. Để "" nếu không dùng. */
  music: "",

  /** Lời chúc mẫu hiển thị sẵn (lời chúc khách gửi được lưu trên trình duyệt của họ). */
  sampleWishes: [
    { name: "Linh", text: "✨ Đồng tâm đồng lòng, xây đắp tổ ấm thịnh vượng!" },
    { name: "Hà", text: "Chúc mừng hạnh phúc!" },
    { name: "Huy", text: "Chúc hai bạn trăm năm hạnh phúc!" },
    { name: "Chanh", text: "Chúc mừng hạnh phúc trăm năm!" },
  ],
};
