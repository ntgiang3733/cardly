// ============================================================
//  SỬA THÔNG TIN THIỆP CƯỚI TẠI ĐÂY
//  Link cá nhân hoá cho từng khách:  <mẫu>/?to=Anh%20Minh
// ============================================================
window.WEDDING = {
  groom: {
    short: "Minh",
    full: "Nguyễn Văn Minh",
    parents: "Con ông Nguyễn Văn A & bà Trần Thị B",
    photo: "https://picsum.photos/seed/groom/400/400",
  },
  bride: {
    short: "Lan",
    full: "Trần Thị Lan",
    parents: "Con ông Trần Văn C & bà Lê Thị D",
    photo: "https://picsum.photos/seed/bride/400/400",
  },

  // Thời điểm dùng để đếm ngược (giờ địa phương)
  weddingDate: "2027-01-16T11:00:00",

  // Nhạc nền (để trống "" nếu không dùng). Đặt file music.mp3 ở thư mục gốc (cạnh config.js)
  music: "../music.mp3",

  story: [
    { date: "03/2021", title: "Lần đầu gặp gỡ", text: "Một buổi chiều mưa ở quán cà phê nhỏ, hai người vô tình ngồi chung bàn.", img: "https://picsum.photos/seed/s1/600/400" },
    { date: "08/2021", title: "Buổi hẹn đầu tiên", text: "Đi dạo phố đi bộ, ăn kem và nói chuyện đến tận khuya.", img: "https://picsum.photos/seed/s2/600/400" },
    { date: "12/2023", title: "Chuyến đi Đà Lạt", text: "Chuyến du lịch đầu tiên cùng nhau, nơi cả hai biết đây là người ấy.", img: "https://picsum.photos/seed/s3/600/400" },
    { date: "06/2026", title: "Lời cầu hôn", text: "Dưới bầu trời đầy sao, anh quỳ xuống và em đã nói “Đồng ý”.", img: "https://picsum.photos/seed/s4/600/400" },
  ],

  events: [
    {
      name: "Lễ Vu Quy",
      time: "08:00 · Thứ Bảy, 16/01/2027",
      lunar: "Nhằm ngày 09/12 năm Bính Ngọ",
      place: "Tư gia nhà gái",
      address: "123 Đường Hoa Sữa, Quận 1, TP.HCM",
      map: "https://maps.google.com/?q=Quan+1+Ho+Chi+Minh",
    },
    {
      name: "Tiệc Cưới",
      time: "11:00 · Thứ Bảy, 16/01/2027",
      lunar: "Nhằm ngày 09/12 năm Bính Ngọ",
      place: "Trung tâm Tiệc cưới Hoa Hồng – Sảnh A",
      address: "456 Đường Lê Lợi, Quận 3, TP.HCM",
      map: "https://maps.google.com/?q=Quan+3+Ho+Chi+Minh",
    },
  ],

  gallery: Array.from({ length: 9 }, (_, i) => `https://picsum.photos/seed/wed${i}/800/800`),

  gifts: [
    { side: "Mừng cưới chú rể", bank: "Ngân hàng ABC", account: "0123456789", holder: "NGUYEN VAN MINH", qr: "" },
    { side: "Mừng cưới cô dâu", bank: "Ngân hàng XYZ", account: "9876543210", holder: "TRAN THI LAN", qr: "" },
  ],
};
