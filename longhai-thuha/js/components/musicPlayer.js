/**
 * Nhạc nền + nút bật/tắt nổi.
 * Trình duyệt chặn autoplay khi chưa có tương tác, nên nhạc được bật khi:
 *   - khách nhấn mở phong bì (gọi player.play() từ click handler), hoặc
 *   - lần tương tác đầu tiên với trang (khi tắt màn hình phong bì).
 *
 * start (giây): bỏ qua đoạn đầu bài — phát từ giây này, hết bài lặp lại cũng quay về đây.
 *
 * Trả về { play, pause } để nơi khác điều khiển.
 */
export function mountMusicPlayer({ src, start = 0 }) {
  if (!src) return { play() {}, pause() {} };

  // #t=start: trình duyệt tải/phát luôn từ mốc này (không phát lọt đoạn đầu)
  const audio = new Audio(start > 0 ? `${src}#t=${start}` : src);
  audio.preload = 'auto';

  const seekToStart = () => {
    if (audio.currentTime < start) audio.currentTime = start;
  };
  audio.addEventListener('loadedmetadata', seekToStart);
  // Tự lặp thay cho audio.loop (loop gốc luôn quay về giây 0)
  audio.addEventListener('ended', () => {
    audio.currentTime = start;
    audio.play().catch(() => {});
  });

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'music-toggle';
  document.body.append(button);

  const sync = () => {
    const playing = !audio.paused;
    button.classList.toggle('is-playing', playing);
    button.setAttribute('aria-label', playing ? 'Tắt nhạc' : 'Bật nhạc');
    button.textContent = playing ? '♫' : '♪';
  };
  audio.addEventListener('play', sync);
  audio.addEventListener('pause', sync);

  const play = () => {
    seekToStart();
    return audio.play().catch(() => {});
  };
  const pause = () => audio.pause();

  button.addEventListener('click', (e) => {
    e.stopPropagation();
    if (audio.paused) play();
    else pause();
  });

  const EVENTS = ['pointerdown', 'keydown'];
  const startOnFirstInteraction = () => {
    play();
    EVENTS.forEach((ev) => window.removeEventListener(ev, startOnFirstInteraction));
  };
  EVENTS.forEach((ev) => window.addEventListener(ev, startOnFirstInteraction));

  // Rời tab / ẩn trình duyệt / khoá màn hình điện thoại -> tắt nhạc; quay lại thì phát tiếp
  // (chỉ phát tiếp nếu lúc rời đi nhạc đang phát — khách đã tự tắt thì giữ nguyên tắt).
  let resumeOnReturn = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resumeOnReturn = !audio.paused;
      pause();
    } else if (resumeOnReturn) {
      resumeOnReturn = false;
      play();
    }
  });

  sync();
  return { play, pause };
}
