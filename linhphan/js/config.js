/**
 * TOÀN BỘ NỘI DUNG THIỆP — chỉ cần sửa file này.
 * Trong chuỗi: "\n" là xuống dòng. Để trống ("") một đường dẫn = tắt phần đó.
 */
window.CARD_CONFIG = {
  name: "Linh Phan",

  // Giờ Việt Nam (+07:00). Lịch tháng, thứ, ngày, giờ trên thiệp và đồng hồ đếm ngược đều tính từ đây.
  event: {
    start: "2027-01-31T08:00:00+07:00",
    end: "2027-01-31T11:00:00+07:00",
  },

  intro: {
    label: "Chạm để mở",
    video: "", // để trống = hiệu ứng mở phong bì có sẵn; điền file mp4 = phát video đó thay thế
  },

  // Nhạc nền, bắt đầu khi khách chạm mở thiệp và lặp lại; tự tắt khi khách rời tab.
  // File đã cắt sẵn từ 0:00 đến 1:30 của bài "Xe Đạp".
  music: "assets/music/xe-dap.mp3",

  hero: {
    title: "The Final Chapter of Youth",
    place: "Trường THPT Nguyễn Văn Trỗi\n32 Hàn Thuyên",
    phone: "0703365744", // chạm vào là gọi; để trống thì không hiện
  },

  invitation: {
    verse: "Một chặng đường\nkhép lại\nMột hành trình\nmở ra",
    message: [ // mỗi dòng là một đoạn
      "Có những hành trình rồi sẽ khép lại, nhưng những kỷ niệm đẹp đẽ sẽ mãi là một phần đáng quý của thanh xuân.",
      "Ngày tốt nghiệp là dấu mốc khép lại một chặng đường học tập, ghi dấu biết bao nỗ lực, trải nghiệm và những tháng năm trưởng thành.",
      "Mình trân trọng mời bạn đến chung vui và cùng mình lưu giữ khoảnh khắc đặc biệt này. Sự hiện diện của bạn sẽ là một niềm hạnh phúc, góp phần làm cho ngày hôm ấy thêm trọn vẹn và ý nghĩa.",
    ],
  },

  countdown: {
    heading: "Cùng đếm ngược",
    units: { days: "Ngày", hours: "Giờ", minutes: "Phút", seconds: "Giây" },
    finished: "Hẹn gặp bạn nhé!",
  },

  schedule: { heading: "Thời gian" },

  location: {
    heading: "Địa điểm",
    name: "Trường THPT Nguyễn Văn Trỗi",
    address: "32 Hàn Thuyên",
    image: "", // ảnh phía trên bản đồ — để trống thì không hiện
    // Google Maps → Chia sẻ → Nhúng bản đồ → chép phần src="..."
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3898.9394406381284!2d109.19463270000001!3d12.252377499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31706700729cf8af%3A0xd0242667e559f0c!2zVHLGsOG7nW5nIFRIUFQgTmd1eeG7hW4gVsSDbiBUcuG7l2k!5e0!3m2!1svi!2s!4v1798561753942!5m2!1svi!2s",
  },

  dresscode: {
    heading: "Dress Code",
    text: "Bạn chọn giúp mình trang phục theo một trong các tông màu này nhé",
    colors: [
      { name: "Xanh đen", hex: "#0d1b2e" },
      { name: "Đen", hex: "#0a0a0b" },
      { name: "Xanh than", hex: "#24427a" },
      { name: "Trắng", hex: "#ffffff" },
    ],
  },

  // focus: phần ảnh được giữ lại khi cắt khung (object-position); full: true = hiện nguyên ảnh, không cắt
  album: {
    heading: "Tuổi học trò",
    lead: { src: "assets/images/photo-portrait.webp", focus: "50% 20%" }, // ảnh chính, khung lớn
    photos: [
      { src: "assets/images/album-3.webp" },
      { src: "assets/images/album-4.webp", focus: "50% 100%" },
      { src: "assets/images/album-1.webp", focus: "50% 90%" },
      { src: "assets/images/album-2.webp" },
      { src: "assets/images/album-5.webp", focus: "50% 100%" },
      { src: "assets/images/photo-school.webp", full: true },
    ],
  },

  attendance: {
    heading: "Xác nhận tham dự",
    text: "Để mình chuẩn bị chu đáo hơn, bạn xác nhận giúp mình nhé.",
    hint: "Chạm để xác nhận",
  },

  rsvp: {
    // Link Google Apps Script ".../exec" ghi phản hồi vào Google Sheet — cách tạo: google-sheet/README.md.
    // Để trống thì phản hồi KHÔNG được gửi đi đâu, chỉ lưu trên máy khách.
    endpoint: "https://script.google.com/macros/s/AKfycbwqnh7Gq3txp8W6C6oSWTFXjwSXywCfQ8ipetJjPuqQkF6y0OVadHJrQUM5Mj4_3YdR2Q/exec",
    heading: "Xác nhận tham dự",
    deadline: "", // vd "Vui lòng phản hồi trước ngày 24/01" — để trống thì không hiện
    fields: [
      { name: "name", label: "Tên của bạn", required: true, autocomplete: "name" },
      {
        name: "attend", label: "Bạn sẽ đến chứ?", required: true,
        options: [
          { value: "yes", label: "Mình sẽ đến" },
          { value: "no", label: "Tiếc quá, mình không đến được" },
        ],
      },
      { name: "message", label: "Lời nhắn gửi Linh Phan" },
    ],
    submit: "Gửi",
    sending: "Đang gửi...",
    success: "Cảm ơn bạn! Phản hồi đã được ghi nhận.",
    error: "Chưa gửi được phản hồi. Bạn kiểm tra kết nối mạng rồi thử lại nhé.",
  },

  thanks: {
    heading: "Lời cảm ơn",
    message: [
      "Cảm ơn vì đã luôn yêu thương, đồng hành và trở thành một phần đẹp đẽ trong hành trình thanh xuân của mình.",
      "Hẹn gặp bạn nhé, để chúng mình cùng làm ngày hôm ấy thêm thật đẹp! 🤍",
    ],
  },

  closing: {
    photo: "assets/images/closing-photo.webp",
  },
};
