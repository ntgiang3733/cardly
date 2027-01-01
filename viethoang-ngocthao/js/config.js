/**
 * Structured content of the invitation.
 * Plain prose lives in index.html; anything repeated, calculated or used by a script lives here.
 */
window.WEDDING = {
  // Start of the groom's party, Vietnam time. Drives the calendar and the countdown.
  ceremonyAt: '2027-01-17T16:00:00+07:00',

  // Public holidays (day of month) in the ceremony month, shown in red.
  holidays: [1],

  // Path or URL of an audio file. The music button stays hidden while this is empty.
  musicUrl: 'assets/music/You And I.mp3',

  // URL (.../exec) of the Google Apps Script behind the RSVP form and the guestbook, see google-sheet/README.md.
  // TODO: both forms fail until this is filled in.
  sheetEndpoint: 'https://script.google.com/macros/s/AKfycbwuxxbpMhVRP_og6kg9OQvzzHf0xMplNkxdKFdiI3K0VcR_nOc_mQvVfoVTpxG6QWE0Xg/exec',

  // Google Maps searches, used by [data-map-link] and [data-map-embed].
  // A "latitude,longitude" pair also works and is more exact.
  places: {
    hotel: 'Khách sạn DIC Star Vĩnh Phúc, Vĩnh Yên',
    groomHome: 'Xuân Lạn, Tự Lạn, Bắc Ninh',
  },

  gallery: [
    { image: 'assets/images/gallery-1.webp', thumbnail: 'assets/images/gallery-1-thumb.webp' },
    { image: 'assets/images/gallery-2.webp', thumbnail: 'assets/images/gallery-2-thumb.webp' },
    { image: 'assets/images/gallery-3.webp', thumbnail: 'assets/images/gallery-3-thumb.webp' },
    { image: 'assets/images/gallery-4.webp', thumbnail: 'assets/images/gallery-4-thumb.webp' },
    { image: 'assets/images/gallery-5.webp', thumbnail: 'assets/images/gallery-5-thumb.webp' },
    { image: 'assets/images/gallery-6.webp', thumbnail: 'assets/images/gallery-6-thumb.webp' },
    { image: 'assets/images/gallery-7.webp', thumbnail: 'assets/images/gallery-7-thumb.webp' },
    { image: 'assets/images/gallery-8.webp', thumbnail: 'assets/images/gallery-8-thumb.webp' },
    { image: 'assets/images/gallery-9.webp', thumbnail: 'assets/images/gallery-9-thumb.webp' },
    { image: 'assets/images/gallery-10.webp', thumbnail: 'assets/images/gallery-10-thumb.webp' },
  ],
};
