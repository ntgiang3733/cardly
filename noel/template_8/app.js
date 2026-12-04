/* Mẫu 8 — Đấu trường Noel (quiz) */
Kit.setDefaults({ q: '', a: '' });       // câu hỏi bí mật do người gửi đặt (tuỳ chọn)
Kit.fill();
Kit.music({ song: 'deck' });
Kit.composer({
  extra: [
    { name: 'q', label: 'Câu hỏi bí mật (tuỳ chọn)', placeholder: 'Vd: Tụi mình quen nhau ở đâu?' },
    { name: 'a', label: 'Đáp án câu hỏi bí mật', placeholder: 'Vd: Đà Lạt (được mã hoá trong link)', secret: true }
  ]
});

const QUIZ = [
  { q: 'Ông già Noel đi giao quà bằng gì?',
    a: ['Grab Bike', 'Xe trượt tuyết tuần lộc', 'Đi bộ cho khoẻ', 'Ship COD'], ok: 1,
    right: 'Chuẩn! 9 con tuần lộc, không tốn xăng 🦌',
    wrong: ['Grab Bike chở không nổi 8 tỷ món quà đâu 😅', '', 'Đi bộ thì tới năm 3025 mới giao xong 🥲', 'Ship COD thì ai trả tiền? 🤨'] },
  { q: 'Chú tuần lộc mũi đỏ nổi tiếng tên là gì?',
    a: ['Tuần Văn Lộc', 'Đỏ Mũi Vương', 'Rudolph', 'Bò Húc'], ok: 2,
    right: 'Giỏi! Rudolph, ngọn đèn pha di động của Ông già Noel 🔴',
    wrong: ['Nghe như tên bạn cùng lớp cấp 2 😂', 'Nghe như phim kiếm hiệp ⚔️', '', 'Bò Húc là nước tăng lực, không phải tuần lộc 🐂'] },
  { q: 'Nhà không có ống khói thì Ông già Noel vào bằng đường nào?',
    a: ['Nhờ bảo vệ chung cư mở cửa', 'Quét mã QR', 'Phép thuật Giáng sinh ✨', 'Leo cửa sổ'], ok: 2,
    right: 'Đúng! Phép thuật giải quyết mọi thứ, trừ kẹt xe 🪄',
    wrong: ['Bảo vệ ngủ say, gọi không dậy 😴', 'Mã QR hết hạn rồi 📵', '', 'Leo cửa sổ là trộm đó bạn ơi 🚨'] },
  { q: 'Món nào KHÔNG nên để lại cho Ông già Noel?',
    a: ['Bánh quy và sữa', 'Cà rốt cho tuần lộc', 'Bún mắm tôm', 'Thư cảm ơn'], ok: 2,
    right: 'Chuẩn! Tuần lộc ngửi thấy là bay ngược về Bắc Cực 🤢',
    wrong: ['Bánh quy + sữa là combo huyền thoại mà! 🍪', 'Tuần lộc mê cà rốt lắm đó 🥕', '', 'Thư cảm ơn thì ai mà không thích 💌'] },
  { q: 'Ông già Noel làm việc mấy ngày một năm?',
    a: ['365 ngày', 'Chỉ 1 đêm', 'Khi nào có lương', 'Làm remote'], ok: 1,
    right: 'Đúng! 1 đêm làm, 364 ngày nghỉ. Ước mơ của dân văn phòng 😌',
    wrong: ['Ổng đâu có chăm như bạn 😅', '', 'Ổng làm vì đam mê, không lương đâu 🥲', 'Remote thì giao quà qua email à? 📧'] }
];

const $ = id => document.getElementById(id);
let idx = 0, lives = 3, wrongTotal = 0, sWrong = 0;
const hasSecret = Kit.data.q && Kit.data.a;
const total = QUIZ.length + (hasSecret ? 1 : 0);

function screen(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id)); }
function talk(el, text) { el.textContent = text; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
function drawLives() { $('lives').textContent = '❤️'.repeat(lives) + '🖤'.repeat(3 - lives); }

$('start').addEventListener('click', () => { Kit.music.start(); screen('quiz'); ask(); });

function ask() {
  const item = QUIZ[idx];
  $('prog').textContent = `Câu ${idx + 1}/${total}`;
  $('qText').textContent = item.q;
  talk($('bubble'), ['Câu này dễ ợt à!', 'Suy nghĩ kỹ nha…', 'Khán giả đang hồi hộp 😬', 'Câu này 50/50 đó', 'Câu cuối rồi, cố lên!'][idx] || 'Chọn đi nào!');
  const box = $('answers');
  box.classList.remove('lock');
  box.innerHTML = '';
  item.a.forEach((txt, i) => {
    const b = document.createElement('button');
    b.className = 'ans'; b.type = 'button';
    b.innerHTML = `<b>${'ABCD'[i]}</b><span></span>`;
    b.querySelector('span').textContent = txt;
    b.addEventListener('click', () => pick(i, b));
    box.appendChild(b);
  });
  drawLives();
}

function pick(i, btn) {
  const item = QUIZ[idx];
  if (i === item.ok) {
    btn.classList.add('right');
    $('answers').classList.add('lock');
    talk($('bubble'), item.right);
    ['C6', 'E6', 'G6'].forEach((n, k) => Kit.chime(n, .1, k * .08));
    setTimeout(next, 1700);
    return;
  }
  btn.classList.add('wrong');
  wrongTotal++; lives--;
  Kit.chime('C4', .2); Kit.chime('B3', .2, .12);
  if (navigator.vibrate) navigator.vibrate(120);
  $('lives').classList.remove('hit'); void $('lives').offsetWidth; $('lives').classList.add('hit');
  if (lives <= 0) {
    lives = 3;
    talk($('bubble'), item.wrong[i] + ' …Hết mạng rồi! Nhưng Noel mà, tặng thêm 3 mạng 🎁');
  } else {
    talk($('bubble'), item.wrong[i]);
  }
  drawLives();
}

function next() {
  idx++;
  if (idx < QUIZ.length) return ask();
  if (hasSecret) {
    $('sq').textContent = Kit.data.q;
    screen('secret');
    return;
  }
  win();
}

/* ---------- câu hỏi bí mật ---------- */
$('sform').addEventListener('submit', e => {
  e.preventDefault();
  const input = $('sinput');
  const guess = Kit.normalize(input.value), ans = Kit.normalize(Kit.data.a);
  if (!guess) return;
  if (guess === ans || (ans.length > 3 && guess.includes(ans))) {
    talk($('sbubble'), `Chính xác! Đúng là người ${Kit.data.from} thương 💖`);
    ['C6', 'E6', 'G6', 'C7'].forEach((n, k) => Kit.chime(n, .1, k * .08));
    input.blur();
    return setTimeout(win, 1500);
  }
  sWrong++; wrongTotal++;
  input.classList.remove('bad'); void input.offsetWidth; input.classList.add('bad');
  Kit.chime('C4', .2);
  const a = Kit.data.a.trim();
  const lines = [
    `Sai rồi! ${Kit.data.from} sẽ buồn lắm đó 😢`,
    `Sai nữa! Có nhớ ${Kit.data.from} là ai không vậy? 🤨`,
    `Gợi ý: bắt đầu bằng “${a[0]}…”, gồm ${a.length} ký tự`,
    `Gợi ý cuối: “${a[0]}${'•'.repeat(Math.max(0, a.length - 2))}${a.length > 1 ? a[a.length - 1] : ''}”`
  ];
  if (sWrong <= lines.length) return talk($('sbubble'), lines[sWrong - 1]);
  talk($('sbubble'), `Thôi cho qua 😤 Đáp án là “${a}”. Nhớ đền ${Kit.data.from} một ly trà sữa nha!`);
  setTimeout(win, 2600);
});

function win() {
  const comment = wrongTotal === 0 ? 'thiên tài! 🧠' : wrongTotal < 4 ? 'cũng tạm 😌' : 'đoán bừa đúng không 😏';
  Kit.showCard({
    emoji: '🏆', stamp: 'QUÁN QUÂN',
    note: `🎤 Thành tích: trả lời sai ${wrongTotal} lần (${comment})`,
    onAgain: () => { idx = 0; lives = 3; wrongTotal = 0; sWrong = 0; $('sinput').value = ''; screen('intro'); }
  });
}
