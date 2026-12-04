/* Mẫu 2 — Lá thư niêm phong */
Kit.fill();
Kit.snow(document.getElementById('snow'), { max: 120 });
Kit.music({ song: 'wewish' });
Kit.composer();
const invBtn = Kit.invite.button('🎟️ Còn một lời mời nữa nè!');   // chỉ có khi người gửi điền lời mời
if (invBtn) document.getElementById('again').before(invBtn);

const app = document.getElementById('app');
const envelope = document.getElementById('envelope');
const hint = document.getElementById('hint');
const paper = document.getElementById('paper');
const msgEl = document.getElementById('msg');
const again = document.getElementById('again');

let state = 'closed';   // closed → opening → typing → done
let typer = 0;

function openLetter() {
  if (state !== 'closed') return;
  state = 'opening';
  Kit.music.start();
  Kit.chime('E6', .12);
  hint.textContent = '';
  app.classList.add('open');
  setTimeout(() => {
    app.classList.add('read');
    setTimeout(typeMessage, 900);
  }, 2000);
}

function typeMessage() {
  const text = Kit.data.msg;
  let i = 0;
  state = 'typing';
  msgEl.textContent = '';
  msgEl.classList.add('typing');
  typer = setInterval(() => {
    i++;
    msgEl.textContent = text.slice(0, i);
    if (i >= text.length) finish();
  }, 40);
}

function finish() {
  clearInterval(typer);
  msgEl.textContent = Kit.data.msg;
  msgEl.classList.remove('typing');
  app.classList.add('done');
  state = 'done';
}

function reset() {
  clearInterval(typer);
  app.classList.remove('open', 'read', 'done');
  msgEl.textContent = '';
  hint.textContent = 'Chạm vào con dấu sáp để mở thư';
  state = 'closed';
}

envelope.addEventListener('click', openLetter);
paper.addEventListener('click', () => { if (state === 'typing') finish(); }); // chạm để hiện hết chữ
again.addEventListener('click', e => { e.stopPropagation(); reset(); });
