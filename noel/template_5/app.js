/* Mẫu 5 — Hộp quà bất ngờ */
Kit.fill();
Kit.snow(document.getElementById('snow'), { max: 70, color: '255,255,255', shadow: 'rgba(180,80,90,.5)', minR: 1.5, maxR: 4 });
Kit.music({ song: 'jingle' });
Kit.composer();
const invBtn = Kit.invite.button();          // chỉ có khi người gửi điền lời mời
if (invBtn) document.getElementById('again').before(invBtn);

const app = document.getElementById('app');
const gift = document.getElementById('gift');
const hint = document.getElementById('hint');
const again = document.getElementById('again');

let taps = 0, opened = false;

function replay(cls) {
  gift.classList.remove('shake-s', 'shake-l');
  void gift.offsetWidth;            // khởi động lại animation
  gift.classList.add(cls);
}

function boxTop() {
  const r = gift.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height * .3 };
}

gift.addEventListener('click', () => {
  if (opened) return;
  taps++;
  Kit.music.start();
  if (taps === 1) {
    replay('shake-s');
    Kit.chime('G5', .12);
    hint.textContent = 'Có gì đó bên trong… chạm tiếp nào!';
  } else if (taps === 2) {
    replay('shake-l');
    Kit.chime('C6', .14);
    const p = boxTop();
    Kit.confetti({ ...p, count: 14, power: 6, size: .6, colors: ['#f5c542', '#fff1b8'] });
    hint.textContent = 'Sắp mở rồi! Thêm 1 lần nữa 🎁';
  } else {
    openGift();
  }
});

function openGift() {
  opened = true;
  gift.classList.remove('shake-s', 'shake-l');
  app.classList.add('open');
  hint.textContent = '🎉 Tada!';
  ['C6', 'E6', 'G6', 'C7'].forEach((n, i) => Kit.chime(n, .12, i * .1));
  const p = boxTop();
  setTimeout(() => {
    Kit.confetti({ ...p, count: 160, power: 15, spread: Math.PI * .9 });
  }, 250);
  setTimeout(() => app.classList.add('show'), 1700);
}

again.addEventListener('click', e => {
  e.stopPropagation();
  app.classList.remove('show', 'open');
  taps = 0; opened = false;
  hint.textContent = 'Chạm vào hộp quà để mở 🎁';
});
