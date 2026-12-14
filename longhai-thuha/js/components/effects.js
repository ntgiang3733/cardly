/**
 * Hiệu ứng trang trí, khai báo bằng data-attribute trong HTML:
 *
 *   data-parallax-x="0.2"   -> dịch ngang theo scroll (hệ số, có thể âm)
 *   data-parallax-y="0.1"   -> dịch dọc theo scroll
 *   data-rotate="15"        -> giữ góc xoay cố định khi parallax
 *   class="reveal"          -> mờ dần hiện ra khi cuộn tới
 */

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function mountParallax(root = document) {
  if (prefersReducedMotion()) return;
  const items = [...root.querySelectorAll('[data-parallax-x],[data-parallax-y]')];
  if (!items.length) return;

  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    for (const el of items) {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > vh + 200) continue;
      // progress: 0 khi phần tử ở giữa màn hình
      const progress = rect.top + rect.height / 2 - vh / 2;
      const x = (Number(el.dataset.parallaxX) || 0) * progress;
      const y = (Number(el.dataset.parallaxY) || 0) * progress;
      const rotate = Number(el.dataset.rotate) || 0;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rotate}deg)`;
    }
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  window.addEventListener('resize', update);
  update();
}

export function mountReveal(root = document) {
  const items = root.querySelectorAll('.reveal');
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => io.observe(el));
}
