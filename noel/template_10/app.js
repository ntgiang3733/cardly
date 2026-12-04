/* Mẫu 10 — Két sắt mật mã */
Kit.setDefaults({ pin: '2412', hint: '' });
Kit.fill();
Kit.snow(document.getElementById('snow'), { max: 60, maxR: 2.4 });
Kit.music({ song: 'wewish' });
Kit.composer({
  extra: [
    { name: 'pin', label: 'Mật mã két (chỉ số, 4–8 số)', placeholder: 'Vd: 1402 (được mã hoá trong link)', secret: true },
    { name: 'hint', label: 'Gợi ý mật mã', placeholder: 'Vd: Ngày tụi mình quen nhau (ngày + tháng)' }
  ]
});

const PIN = (Kit.data.pin.replace(/\D/g, '').slice(0, 8)) || '2412';
const HINT = Kit.data.hint ||
  (Kit.fromUrl.pin ? `Một dãy ${PIN.length} số mà chỉ bạn và ${Kit.data.from} biết 🤫`
                   : 'Ngày lễ Giáng sinh: ngày + tháng (4 số)');
document.getElementById('hint').textContent = HINT;

const $ = id => document.getElementById(id);
const app = $('app'), lcd = $('lcd'), door = $('door'), say = $('say'), led = $('led');
let code = '', fails = 0, open = false, busy = false;

const LINES = [
  () => '❌ Sai rồi! Két sắt đang cười vào mặt bạn 😏',
  () => '❌ Sai tiếp! Có cần gọi thợ khoá không? 🔧',
  () => `❌ Thôi gợi ý nè: số đầu tiên là ${PIN[0]}`,
  () => '🚨 BÁO ĐỘNG! Cảnh sát Bắc Cực đang tới… đùa thôi 😆',
  () => `🥲 Thôi thương quá. Mật mã là ${PIN}. Đừng nói ai nha 🤫`
];

function talk(text) { say.textContent = text; say.classList.remove('pop'); void say.offsetWidth; say.classList.add('pop'); }
function render(err) {
  lcd.classList.toggle('err', !!err);
  lcd.textContent = err ? err : (code + '_'.repeat(PIN.length - code.length));
}
render();

// bàn phím
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✓'];
KEYS.forEach(k => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'key' + (k === '⌫' ? ' fn' : k === '✓' ? ' ok' : '');
  b.textContent = k;
  b.addEventListener('click', () => press(k));
  $('keypad').appendChild(b);
});

function press(k) {
  if (open || busy) return;
  Kit.music.start();
  if (k === '⌫') { code = code.slice(0, -1); Kit.chime('A4', .06); return render(); }
  if (k === '✓') return check();
  if (code.length >= PIN.length) return;
  code += k;
  Kit.chime(['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6', 'D6', 'E6'][+k], .07);
  render();
  if (code.length === PIN.length) setTimeout(check, 250);   // đủ số thì tự kiểm tra
}

function check() {
  if (busy || open) return;
  if (code.length < PIN.length) { talk(`Mật mã có ${PIN.length} số nha 🙂`); return; }
  if (code === PIN) return unlock();

  fails++;
  busy = true;
  render('SAI!');
  door.classList.remove('shake'); void door.offsetWidth; door.classList.add('shake');
  Kit.chime('C4', .2); Kit.chime('B3', .2, .15);
  if (navigator.vibrate) navigator.vibrate(150);
  talk(LINES[Math.min(fails, LINES.length) - 1]());

  if (fails === 4) alarm();
  if (fails >= 5) { setTimeout(autoType, 1400); return; }
  setTimeout(() => { code = ''; render(); busy = false; }, 900);
}

function alarm() {
  const b = document.body;               // lớp phủ còi báo động nằm ngoài .app
  b.classList.remove('alarm'); void b.offsetWidth; b.classList.add('alarm');
  for (let i = 0; i < 6; i++) { Kit.chime('A5', .12, i * .5); Kit.chime('E5', .12, i * .5 + .25); }
  if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 200]);
}

function autoType() {          // két tự nhập mã giùm
  code = ''; render();
  [...PIN].forEach((d, i) => setTimeout(() => {
    code += d; render(); Kit.chime('E6', .06);
    if (code === PIN) setTimeout(unlock, 400);
  }, 300 * (i + 1)));
}

function unlock() {
  open = true; busy = false;
  render('MỞ!');
  led.classList.add('ok');
  app.classList.add('spin');
  ['C6', 'E6', 'G6', 'C7'].forEach((n, i) => Kit.chime(n, .12, i * .1));
  talk(fails === 0 ? 'Đúng ngay lần đầu! Có phải bạn là thợ khoá? 🕵️' : '✅ Mở khoá thành công!');
  setTimeout(() => {
    app.classList.add('opened');
    talk('Bấm vào lá thư bên trong 💌');
    const r = $('safe').getBoundingClientRect();
    Kit.confetti({ x: r.left + r.width / 2, y: r.top + r.height / 2, count: 80, power: 10, colors: ['#ffd25a', '#fff1b8', '#ffffff'] });
  }, 1000);
}

$('letter').addEventListener('click', () => {
  Kit.showCard({
    emoji: '🔐', stamp: fails === 0 ? 'THỢ KHOÁ' : 'ĐÃ MỞ KHOÁ',
    note: fails === 0 ? '🕵️ Đoán đúng ngay lần đầu, đáng ngờ thật đấy!' : `🔧 Nhập sai ${fails} lần trước khi mở được két`,
    onAgain: () => {
      app.classList.remove('opened', 'spin'); document.body.classList.remove('alarm');
      led.classList.remove('ok');
      code = ''; fails = 0; open = false; busy = false; render();
      talk('Nhập mật mã để mở két 🔐');
    }
  });
});
