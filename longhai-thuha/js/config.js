/**
 * Toàn bộ NỘI DUNG của thiệp nằm ở file này.
 * Muốn đổi tên, ngày giờ, địa điểm, ảnh… chỉ cần sửa ở đây — không phải đụng vào HTML/CSS.
 *
 * Text dạng { vi: '...' } — chỉ hiển thị tiếng Việt.
 */

const IMG = './assets/images';

/** Lễ vu quy — Chủ nhật 17/01/2027 (tức 10/12 Bính Ngọ). */
const CEREMONY_DAY = {
  weekday: { vi: 'CHỦ NHẬT' },
  day: '17',
  month: { vi: 'THÁNG 01' },
  year: '2027',
  lunar: '(Tức ngày 10 tháng 12 năm Bính Ngọ)',
};

/** Tiệc cưới nhà gái — Thứ Hai 18/01/2027 (tức 11/12 Bính Ngọ). */
const BRIDE_PARTY_DAY = {
  weekday: { vi: 'THỨ HAI' },
  day: '18',
  month: { vi: 'THÁNG 01' },
  year: '2027',
  lunar: '(Tức ngày 11 tháng 12 năm Bính Ngọ)',
};

/** Tiệc cưới — Thứ Ba 19/01/2027 (tức 12/12 Bính Ngọ). */
const RECEPTION_DAY = {
  weekday: { vi: 'THỨ BA' },
  day: '19',
  month: { vi: 'THÁNG 01' },
  year: '2027',
  lunar: '(Tức ngày 12 tháng 12 năm Bính Ngọ)',
};

const VENUE_ADDRESS = 'NHÀ VĂN HOÁ THÔN 2 KIM LAN\nBát Tràng, Hà Nội';

export const config = {
  meta: {
    title: 'Thiệp cưới Phạm Long Hải & Hoàng Thu Hà',
    /** Lời mời mặc định khi URL không có ?guest=... */
    defaultGuest: 'Quý khách',
  },

  theme: {
    primary: '#3a5a2c',
    background: '#ffffff',
  },

  music: {
    src: './assets/sound/music.mp3',
    /** Bỏ qua đoạn đầu: phát (và lặp lại) từ giây thứ start. */
    start: 17,
  },

  /** Màn hình mở thiệp lúc mới vào trang. enabled: false để bỏ qua. */
  intro: {
    enabled: true,
    date: { vi: '19 tháng 01, 2027' },
    greeting: { vi: 'Thân mời' },
    message: { vi: 'Đến dự buổi tiệc chung vui cùng gia đình chúng tôi' },
    button: { vi: 'Mở thiệp' },
    /** Số bông hoa rơi trên màn hình mở thiệp */
    petals: 22,
  },

  hero: {
    welcome: 'Thiệp Mời Cưới',
    bride: 'Thu Hà',
    groom: 'Long Hải',
  },

  ceremony: {
    title: { vi: 'THÔNG TIN LỄ CƯỚI' },
    families: [
      {
        label: { vi: 'Nhà gái — Ông Bà' },
        names: ['Hoàng Minh Nam', 'Trần Thị Bích Hường'],
      },
      {
        label: { vi: 'Nhà trai — Ông Bà' },
        names: ['Phạm Như Long', 'Dương Thanh Tú'],
      },
    ],
    announcement: { vi: 'TRÂN TRỌNG BÁO TIN\nLỄ THÀNH HÔN CỦA CON CHÚNG TÔI' },
    couple: [
      { name: 'Hoàng Thu Hà', role: { vi: 'Cô dâu' } },
      { name: 'Phạm Long Hải', role: { vi: 'Chú rể' } },
    ],
    event: {
      description: { vi: 'LỄ VU QUY ĐƯỢC CỬ HÀNH TẠI\nTƯ GIA NHÀ GÁI' },
      time: '14h00',
      date: CEREMONY_DAY,
    },
    /** Tiệc cưới nhà gái — hiển thị ngay dưới khối Lễ vu quy, kèm bản đồ. */
    party: {
      title: { vi: 'THÔNG TIN TIỆC CƯỚI NHÀ GÁI' },
      intro: { vi: 'Tiệc cưới sẽ diễn ra vào ngày:' },
      date: BRIDE_PARTY_DAY,
      venueTitle: { vi: 'Tiệc cưới sẽ tổ chức tại' },
      address: 'Thạch Cầu, Long Biên, Hà Nội',
      mapQuery: '17 Ngõ 14 Thạch Cầu, Long Biên, Hà Nội',
      mapEmbed:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.209467328323!2d105.88050129999999!3d21.024303099999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135a95e8d187eb9%3A0x15cb47ec858aaa27!2zMTcgTmfDtSAxNCBUaOG6oWNoIEPhuqd1LCBUaOG6oWNoIEPhuqd1LCBMb25nIEJpw6puLCBIw6AgTuG7mWksIFZp4buHdCBOYW0!5e0!3m2!1svi!2s!4v1797517272754!5m2!1svi!2s',
    },
  },

  gallery: {
    title: { vi: 'Album Ảnh' },
    /** Số ảnh hiển thị trong lưới preview; phần còn lại xem trong lightbox. */
    previewCount: 5,
    photos: Array.from({ length: 20 }, (_, i) => `${IMG}/gallery/photo-${String(i + 1).padStart(2, '0')}.jpg`),
  },

  reception: {
    /** Hiển thị ngay phía trên tiêu đề "THÔNG TIN TIỆC CƯỚI". */
    preface: {
      description: { vi: 'LỄ THÀNH HÔN DIỄN RA VÀO LÚC' },
      time: '16h30',
    },
    title: { vi: 'THÔNG TIN TIỆC CƯỚI' },
    intro: { vi: 'Tiệc cưới sẽ diễn ra vào lúc:' },
    time: '17h00 - 17h30',
    date: RECEPTION_DAY,
    highlights: [
      { label: { vi: 'Đón khách' }, time: '17h00' },
      { label: { vi: 'Khai tiệc' }, time: '17h30' },
    ],
    /** Mốc đếm ngược (ISO, có timezone). */
    countdownTo: '2027-01-19T16:30:00+07:00',
  },

  calendar: {
    year: 2027,
    month: 1, // 1-12
    highlightDay: 19,
    event: {
      title: 'Tiệc cưới Phạm Long Hải & Hoàng Thu Hà',
      start: '2027-01-19T16:30:00+07:00',
      end: '2027-01-19T20:00:00+07:00',
      location: 'Nhà văn hoá thôn 2 Kim Lan, Bát Tràng, Hà Nội',
    },
  },

  venue: {
    title: { vi: 'Tiệc cưới sẽ tổ chức tại' },
    address: VENUE_ADDRESS,
    mapQuery: 'Nhà văn hóa thôn 3 Kim Lan xã Bát Tràng, Đoàn Kết, Bát Tràng, Hà Nội',
    /** Link cho nút "Chỉ đường" — ftid ghim đúng địa điểm trên Google Maps. */
    mapLink:
      'https://www.google.com/maps?q=XW54%2BW7G+Nh%C3%A0+v%C4%83n+h%C3%B3a+th%C3%B4n+3+Kim+Lan+x%C3%A3+B%C3%A1t+Tr%C3%A0ng,+%C4%90o%C3%A0n+K%E1%BA%BFt,+B%C3%A1t+Tr%C3%A0ng,+H%C3%A0+N%E1%BB%99i&ftid=0x3135af0050350d67:0x270847af9d54f686',
    /** Link embed Google Maps (lấy từ "Chia sẻ → Nhúng bản đồ"). */
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.818391191593!2d105.90570629999999!3d20.959807100000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135af0050350d67%3A0x270847af9d54f686!2zTmjDoCB2xINuIGjDs2EgdGjDtG4gMyBLaW0gTGFuIHjDoyBCw6F0IFRyw6BuZw!5e0!3m2!1svi!2s!4v1797517410815!5m2!1svi!2s',
  },

  guestbook: {
    title: { vi: 'Sổ lưu bút' },
    /** Lời chúc có sẵn (snapshot từ thiệp gốc). Lời chúc mới được lưu ở localStorage. */
    seed: [],
    /** Gợi ý cho nút 🪄 — chọn ngẫu nhiên 1 câu. */
    suggestions: [
      'Chúc hai bạn trăm năm hạnh phúc, mãi yêu thương nhau như ngày đầu! 💚',
      'Chúc hai bạn bách niên giai lão, sớm có tin vui! 🥂',
      'Chúc anh chị luôn bình an, hạnh phúc và sớm đón tin vui nhé! 🌸',
    ],
  },

  gift: {
    title: { vi: 'Hộp Quà Mừng' },
    boxImage: `${IMG}/gift/chateau_green.webp`,
    decorations: ['mahal_gold', 'savanna_orange', 'crystal_floral_blue', 'silk_ribbon_green', 'song_hac_red', 'dragon_phoenix_v3', 'hoa_tinh_red']
      .map((n) => `${IMG}/gift/${n}.webp`),
    accounts: [
      {
        label: 'Chú rể - PHẠM LONG HẢI',
        qr: `${IMG}/gift/qr.png`,
        bank: 'Techcombank',
        number: '0966612262',
        holder: 'PHAM LONG HAI',
      },
    ],
  },

  footer: {
    message: { vi: 'Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!' },
  },

  rsvp: {
    button: { vi: 'XÁC NHẬN' },
  },

  /**
   * Gom "Xác nhận tham dự" + "Lưu bút" về Google Sheet — xem google-sheet/README.md.
   * endpoint: URL Web app (…/exec) của Google Apps Script. Để trống = chỉ lưu trên máy khách.
   */
  sheet: {
    endpoint: 'https://script.google.com/macros/s/AKfycbwYaZ43FkyfmtnnvddI_GDkEHnEpbDg11zISwzCesaDRuwqAWBMWyoQG4CwsdyJPUga/exec',
  },

  /** Đường dẫn ảnh trang trí, gom lại để section dùng chung. */
  decor: {
    ornament: `${IMG}/decor/ornament.webp`,
    divider: `${IMG}/decor/divider-arrow.webp`,
    clouds: [1, 2, 3].map((n) => `${IMG}/decor/cloud-${n}.webp`),
    chateau: `${IMG}/decor/chateau.webp`,
    tree1: `${IMG}/decor/cay1-1.webp`,
    tree2: `${IMG}/decor/cay2-1.webp`,
    branch: `${IMG}/decor/cay2-2.webp`,
    flower1: `${IMG}/decor/hoanho2-1.webp`,
    flower2: `${IMG}/decor/hoanho3-1.webp`,
    brick: `${IMG}/decor/brick.webp`,
    calendarFrame: `${IMG}/decor/frame-lich.webp`,
    barrier: `${IMG}/decor/barrier.webp`,
    fountain: `${IMG}/decor/fountain.webp`,
  },
};
