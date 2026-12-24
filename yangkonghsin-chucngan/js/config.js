/* =====================================================================
   THIỆP CƯỚI "WEDDING FLIGHT · SGN ✈ TPE" — SỬA NỘI DUNG Ở FILE NÀY
   - Tên khách: thêm ?to=Tên  →  …/yangkonghsin-chucngan/?to=Anh%20Minh
   - Ngày, thứ, ngày âm lịch, đếm ngược, tờ lịch đều tự tính từ event.
   - Chỗ ghi [ … ] là thông tin còn thiếu, cần điền.
   ===================================================================== */
window.CARD = {
  groom: {
    name: "Dương Cung Minh",
    altName: "楊恭昕", // dòng nhỏ dưới tên, "" = không hiện
    role: "Út Nam",
    from: "Kim Môn - Đài Loan",
    father: "Ông: Dương Túc Đoàn 楊肅團", // "" = không hiện
    mother: "Bà: Đổng Ngọc Linh 董玉玲",
  },
  bride: {
    name: "Lê Thị Chúc Ngân",
    altName: "",
    role: "Quý Nữ",
    from: "An Hòa - An Phú Tân - Vĩnh Long",
    father: "",
    mother: "Bà: Nguyễn Thị Nhanh",
  },

  // Chặng bay: từ quê cô dâu tới quê chú rể
  flight: { from: "SGN", to: "TPE", number: "MN 1102" },

  event: {
    date: "2027-02-11", // ngày lễ và tiệc (cùng ngày), dương lịch
    tz: "+07:00", // giờ Việt Nam
    time: "", // giờ làm lễ, vd "09:00". Link có &gio=... (trang get-links/) thì dùng giờ trong link. Không có thì thiệp hiện "..."
    invite: "Trân trọng kính mời",                       // tên khách mời hiện ngay dưới dòng này
    inviteTo: "tới dự lễ thành hôn của chúng tôi",
    venue: "cử hành tại Tư Gia",
    address: "An Hòa - An Phú Tân - Vĩnh Long",
    mapUrl: "https://www.google.com/maps?cid=12677145198252651608", // nút Chỉ đường
    // Bản đồ nhúng: link trong src="..." của mã iframe Google Maps
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d29504.829405390567!2d106.02413385883426!3d9.858598517525113!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0432a4285116f%3A0xafee446433e5f458!2zQ-G7rWEgSMOgbmcgVOG6oXAgSG_DoSBUxrAgTOG6uQ!5e0!3m2!1svi!2sus!4v1798046382265!5m2!1svi!2sus",
  },

  // Dòng chữ đỏ ở phần Chuyến bay khi link không có ?to=
  defaultGuest: "Bạn và người thương",

  photos: {
    polaroids: ["assets/photos/album-4.webp", "assets/photos/album-6.webp"], // 2 ảnh trong phong bì
    cover: "assets/photos/cover.webp",
    wide: "assets/photos/thanks.webp",
    strip: ["assets/photos/strip-gate.webp", "assets/photos/strip-garden.webp"],
    groom: "assets/photos/groom-arch.webp",
    bride: "assets/photos/bride-garden.webp",
    thanks: "assets/photos/og-garden.jpg",
  },

  story: {
    title: "“Chúng con”",
    text: "Từ những đồng nghiệp nâng đỡ nhau bằng sự nghiêm túc và chân thành, cả hai trở thành tri kỷ qua từng chuyến tàu tan làm, để rồi một ngày tìm thấy nhau. Bớt đi khoảng cách, thêm thật nhiều thấu hiểu, hành trình ấy khép lại ở hai chữ gia đình. " +
      "Trân trọng kính mời gia đình, người thân và bạn bè cùng nâng ly rượu mừng, thưởng thức một buổi tiệc thật ngon, thật vui vẻ và chứng kiến khoảnh khắc chúng con về chung một nhà.",
  },

  // Album slide ngang, ảnh dọc 2:3. pos = phần ảnh giữ lại khi cắt (object-position), bỏ trống = giữa.
  album: [
    { src: "assets/photos/album-6.webp", pos: "50% 20%" },
    { src: "assets/photos/album-1.webp", pos: "50% 30%" },
    { src: "assets/photos/album-4.webp", pos: "50% 25%" },
    { src: "assets/photos/album-3.webp", pos: "50% 60%" },
    { src: "assets/photos/album-5.webp", pos: "50% 40%" },
    { src: "assets/photos/album-2.webp", pos: "50% 30%" },
    { src: "assets/photos/album-7.webp", pos: "50% 60%" },
    { src: "assets/photos/album-8.webp", pos: "50% 30%" },
  ],

  rsvp: {
    intro: "Hãy xác nhận sự có mặt của bạn để chúng tôi<br>chuẩn bị đón tiếp một cách chu đáo nhất.<br>Trân trọng!",
    guestOf: [
      "Nhà gái (Việt Nam)",
      "Nhà trai (Đài Loan)",
      "Bạn của cả hai",
    ],
    // Link Web App của Google Apps Script (xem google-sheet/README.md). Để trống: form báo chưa gửi được.
    endpoint: "https://script.google.com/macros/s/AKfycbxcGa9b6ViSoAKdkhQnRjwqDwJv_IpyEe7EvvqYVX5De-DK5ETyW3dirqFGHy3s3GI/exec",
  },

  thanks: "Với tất cả niềm vui và sự háo hức, mọi người trong gia đình cùng cô dâu, chú rể đang mong chờ được chào đón Quý khách tại bữa tiệc đặc biệt của chúng tôi.<br><br>" +
    "Hãy đến để cùng nâng ly, thưởng thức những món ngon, hòa mình vào âm nhạc, cười thật nhiều và lưu giữ những khoảnh khắc đáng nhớ bên nhau.<br><br>" +
    "Chúng tôi đã sẵn sàng cho một ngày thật hạnh phúc, chỉ còn chờ sự hiện diện của bạn!",

  // Nhạc nền: phát khi khách mở phong bì, tự tắt khi rời tab và phát lại khi quay lại. Để trống = không có nhạc.
  music: "assets/music/Beautiful In White.mp3",
};
