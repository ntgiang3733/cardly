/**
 * ============================================================
 *  CẤU HÌNH THIỆP TỐT NGHIỆP — chỉ cần sửa file này để đổi nội dung.
 * ============================================================
 *  - Ngày giờ viết dạng ISO: "YYYY-MM-DDTHH:mm" (giờ Việt Nam). Thứ trong tuần tự tính.
 *  - Tên khách mời: thêm ?to=Tên vào link, ví dụ  index.html?to=C%C3%B4%20Lan
 *    Trong các đoạn chữ, {guest} sẽ được thay bằng tên khách mời.
 *  - Những chỗ đánh dấu  ← SỬA  là nội dung mẫu, nhớ thay bằng thông tin thật.
 */
window.GRAD_CONFIG = {
  student: {
    fullName: "Ngọc",          // ← SỬA: họ và tên đầy đủ
    monogram: "N",             // chữ cái hiện trên con dấu sáp / logo đầu thiệp
  },

  school: "Trường THPT Phan Châu Trinh",

  /** Ngày diễn ra buổi lễ (YYYY-MM-DD) — hiện trên thiệp và dùng cho đồng hồ đếm ngược. */
  ceremonyDate: "2027-01-03",
  place: "THPT Phan Châu Trinh – 167 Lê Lợi",

  defaultGuest: "Bạn",

  /** Câu mời trên thiệp. */
  invitation: "Thân mời {guest}",
  invitationTail: "đến chung vui cùng mình nha ♡",

  /** Tạm ẩn/hiện các mục bên dưới thiệp. */
  showSchedule: false,
  showMap: false,

  /** Lịch trình trong ngày (khi showSchedule: true). */
  schedule: [
    { time: "07:00", title: "Đón khách", note: "Cổng chính nhà trường" },
    { time: "07:30", title: "Lễ tốt nghiệp", note: "Sân trường" },
    { time: "09:30", title: "Chụp ảnh kỷ niệm", note: "Sân trường & hành lang lớp học" },
  ],

  /** Album kỷ yếu: đặt ảnh vào assets/photos/ rồi liệt kê ở đây.
   *  Để [] thì hiện khung ảnh trống "đang cập nhật". */
  photos: [
    // "assets/photos/photo-1.jpg",
    // "assets/photos/photo-2.jpg",
  ],

  /** Bản đồ. mapQuery: tên địa điểm hoặc "vĩ độ,kinh độ".
   *  mapEmbed: (tuỳ chọn) src iframe lấy từ Google Maps > Chia sẻ > Nhúng bản đồ — chính xác hơn. */
  map: {
    address: "Trường THPT Phan Châu Trinh – 167 Lê Lợi",
    mapQuery: "Trường THPT Phan Châu Trinh, 167 Lê Lợi", // nên dùng toạ độ cho chính xác
    mapEmbed: "",
  },

  /** Xác nhận tham dự & lưu bút → Google Sheet.
   *  endpoint: link Web app (…/exec) của Google Apps Script — cách tạo xem google-sheet/README.md.
   *  Để "" thì khách vẫn gửi được nhưng chỉ lưu trên máy khách (bạn không nhận được). */
  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbxa6vMniuf6EDgsBtCAlWKkRegM-4JROdinNMcjHkOnvATUIjUFAN8OofKaEfZUTNyh_Q/exec",
    relations: ["Thầy cô", "Gia đình", "Bạn bè", "Khác"],
  },

  /** Nhạc nền (mp3). Không có file thì nút nhạc tự ẩn. */
  music: "assets/bgm.mp3",

  thanks: "Cảm ơn vì đã là một phần thanh xuân của mình ♡",
};
