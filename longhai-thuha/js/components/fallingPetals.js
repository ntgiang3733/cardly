/**
 * Hiệu ứng hoa rơi. Thuần CSS animation; JS chỉ rải ngẫu nhiên vị trí / tốc độ.
 *
 *   const stop = mountFallingPetals(container, { count: 20 });
 *   stop(); // gỡ hiệu ứng
 */

const SHAPES = ['✻', '✿', '❀', '✽', '❁'];
const COLORS = ['rgb(255 255 255 / 0.75)', 'rgb(200 230 190 / 0.8)', 'rgb(150 200 140 / 0.7)', 'rgb(255 230 236 / 0.75)'];

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function mountFallingPetals(container, { count = 20 } = {}) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const layer = document.createElement('div');
  layer.className = 'petals';
  layer.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < count; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.textContent = pick(SHAPES);
    const duration = rand(9, 18);
    petal.style.cssText = [
      `--x:${rand(0, 100).toFixed(1)}vw`,
      `--size:${rand(12, 24).toFixed(0)}px`,
      `--color:${pick(COLORS)}`,
      `--duration:${duration.toFixed(1)}s`,
      // delay âm để lúc mở trang hoa đã rải khắp màn hình, không rơi cùng lúc
      `--delay:${(-rand(0, duration)).toFixed(1)}s`,
      `--sway:${rand(20, 70).toFixed(0)}px`,
      `--spin:${(rand(180, 540) * (Math.random() < 0.5 ? -1 : 1)).toFixed(0)}deg`,
    ].join(';');
    layer.append(petal);
  }

  container.append(layer);
  return () => layer.remove();
}
