/**
 * Cánh hoa, lá và trái tim bay nhẹ trên toàn trang.
 * Chuyển động nằm hoàn toàn trong CSS (.petal); file này chỉ tạo phần tử với thông số ngẫu nhiên.
 */
(function () {
  const COUNT = window.innerWidth < 600 ? 16 : 28;

  const KINDS = [
    {
      name: "petal",
      path: "M12 2C17 5 20 10 18 15c-1 4-4 7-6 7s-5-3-6-7C4 10 7 5 12 2z",
      colors: ["#f4b6c2", "#f8cdd5", "#e98fa3"],
      size: [13, 20],
    },
    {
      name: "leaf",
      path: "M12 1C18 7 18 15 12.5 20V23h-1V20C6 15 6 7 12 1z",
      colors: ["#8fae83", "#a9c09a"],
      size: [13, 19],
    },
    {
      name: "heart",
      path: "M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z",
      colors: ["#e0566f", "#ef8a9b"],
      size: [10, 17],
    },
  ];

  const rand = (min, max) => min + Math.random() * (max - min);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const html = Array.from({ length: COUNT }, (_, i) => {
    const kind = KINDS[i % KINDS.length];
    const fall = rand(13, 22);
    const style = {
      "--x": `${(((i + Math.random()) / COUNT) * 100).toFixed(1)}%`,
      "--size": `${rand(...kind.size).toFixed(1)}px`,
      "--color": pick(kind.colors),
      "--alpha": rand(0.55, 0.85).toFixed(2),
      "--drift": `${rand(-70, 70).toFixed(0)}px`,
      "--fall": `${fall.toFixed(1)}s`,
      "--sway": `${rand(2.8, 4.8).toFixed(1)}s`,
      "--delay": `${(-Math.random() * fall).toFixed(1)}s`, // âm: có sẵn hoa bay ngay khi mở
    };
    const css = Object.entries(style).map(([k, v]) => `${k}:${v}`).join(";");
    return `<span class="petal petal--${kind.name}" style="${css}"><svg viewBox="0 0 24 24"><path d="${kind.path}"/></svg></span>`;
  });

  document.getElementById("petals").innerHTML = html.join("");
})();
