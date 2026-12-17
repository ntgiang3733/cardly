/**
 * Sticker vẽ tay (SVG inline). Mỗi hàm trả về chuỗi <svg>.
 * Nét đen bo tròn cho cảm giác doodle; màu phẳng như sticker giấy.
 */
window.STICKERS = (() => {
  const ink = 'stroke="#2b2321" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"';
  let uid = 0;

  const starPoints = (cx, cy, R, r, n = 5, rot = -90) => {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const rad = ((rot + (i * 180) / n) * Math.PI) / 180;
      const rr = i % 2 ? r : R;
      pts.push(`${(cx + rr * Math.cos(rad)).toFixed(1)},${(cy + rr * Math.sin(rad)).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const star = (fill = "#ffd93b", { face = false, outline = true, n = 5 } = {}) => `
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="${starPoints(50, 54, 46, 21, n)}" fill="${fill}" ${outline ? 'stroke="#2b2321" stroke-width="2.5" stroke-linejoin="round"' : ""}/>
      ${face ? `<circle cx="41" cy="52" r="3.2" fill="#2b2321"/><circle cx="59" cy="52" r="3.2" fill="#2b2321"/><path d="M42 62 H58" ${ink} fill="none" stroke-width="2.4"/>` : ""}
    </svg>`;

  /** Ngôi sao sọc (nhiều cánh), dùng làm nền cho tên. */
  const stripedStar = (c1 = "#e86a8e", c2 = "#fff3f0", n = 7, angle = 35) => {
    const id = `ss${++uid}`;
    return `
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <pattern id="${id}" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})">
          <rect width="22" height="22" fill="${c2}"/><rect width="11" height="22" fill="${c1}"/>
        </pattern>
      </defs>
      <polygon points="${starPoints(100, 104, 96, 52, n)}" fill="url(#${id})"/>
    </svg>`;
  };

  const sparkle = (fill = "#fff6c9") => `
    <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0 C22 14 26 18 40 20 C26 22 22 26 20 40 C18 26 14 22 0 20 C14 18 18 14 20 0Z" fill="${fill}"/></svg>`;

  const heart = (fill = "#ff6b8b") => `
    <svg viewBox="0 0 40 36" aria-hidden="true"><path d="M20 34 C6 24 1 16 3 9 C5 2 15 0 20 8 C25 0 35 2 37 9 C39 16 34 24 20 34Z" fill="${fill}" stroke="#2b2321" stroke-width="2.4" stroke-linejoin="round"/></svg>`;

  const catLollipop = () => `
    <svg viewBox="0 0 210 170" aria-hidden="true">
      <path d="M40 150 L52 70" ${ink} fill="none"/>
      <circle cx="44" cy="44" r="34" fill="#ff4d6d" ${ink}/>
      <circle cx="44" cy="44" r="27" fill="#ff9f1c"/>
      <circle cx="44" cy="44" r="20" fill="#ffe14d"/>
      <circle cx="44" cy="44" r="13" fill="#5ed07a"/>
      <circle cx="44" cy="44" r="7" fill="#4aa3ff"/>
      <path d="M44 44 m0 -30 a30 30 0 1 1 -24 12" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>
      <path d="M70 92 L80 48 L102 74 Q125 68 148 74 L170 46 L178 94 Q196 122 182 146 Q130 166 82 150 Q58 132 70 92Z" fill="#fff" ${ink}/>
      <path d="M100 70 V52 M88 54 Q100 40 112 54" ${ink} fill="#ff4d4d"/>
      <path d="M96 104 Q100 98 104 104 M136 104 Q140 98 144 104" ${ink} fill="none"/>
      <path d="M108 118 Q120 128 132 118" ${ink} fill="none"/>
      <path d="M110 122 q-2 14 4 18 q6 -4 2 -16" fill="#7fd3ff" stroke="#2b2321" stroke-width="2"/>
      <path d="M58 108 Q70 112 76 104" ${ink} fill="#fff"/>
      <circle cx="90" cy="116" r="6" fill="#ffb3c6" opacity=".8"/><circle cx="152" cy="116" r="6" fill="#ffb3c6" opacity=".8"/>
    </svg>`;

  const bunny = () => `
    <svg viewBox="0 0 170 200" aria-hidden="true">
      <path d="M62 70 Q46 8 62 6 Q80 6 80 66" fill="#fff" ${ink}/>
      <path d="M100 66 Q104 4 122 8 Q136 14 112 72" fill="#fff" ${ink}/>
      <path d="M66 26 Q64 40 70 58 M110 24 Q118 34 110 58" stroke="#c9c2bd" stroke-width="2" fill="none"/>
      <ellipse cx="88" cy="110" rx="56" ry="48" fill="#fff" ${ink}/>
      <ellipse cx="66" cy="108" rx="14" ry="17" fill="#1d1a19"/><ellipse cx="110" cy="108" rx="14" ry="17" fill="#1d1a19"/>
      <circle cx="62" cy="102" r="5" fill="#fff"/><circle cx="106" cy="102" r="5" fill="#fff"/>
      <path d="M84 132 q4 4 8 0" ${ink} fill="none" stroke-width="2.4"/>
      <path d="M58 150 Q50 186 70 194 L110 194 Q128 186 118 150" fill="#fff" ${ink}/>
      <path d="M70 194 q-14 2 -16 -4 M110 194 q16 2 16 -4" ${ink} fill="none"/>
      <path d="M50 120 l-8 -2 M48 130 l-10 2 M126 120 l9 -2 M128 130 l10 3" stroke="#8a827d" stroke-width="2" stroke-linecap="round"/>
      <path d="M140 40 l8 6 m0 -6 l-8 6 M24 150 l6 5 m0 -5 l-6 5" stroke="#2b2321" stroke-width="2" stroke-linecap="round"/>
    </svg>`;

  const frogHeart = () => `
    <svg viewBox="0 0 200 190" aria-hidden="true">
      <path d="M100 52 C82 38 78 22 88 14 C96 8 100 16 100 20 C100 16 104 8 112 14 C122 22 118 38 100 52Z" fill="#f2687a" ${ink}/>
      <path d="M40 182 Q24 120 46 92 L30 60 Q28 48 40 54 L60 78 Q100 62 140 78 L160 54 Q172 48 170 60 L154 92 Q176 120 160 182Z" fill="#7cc56b" ${ink}/>
      <ellipse cx="72" cy="106" rx="20" ry="12" fill="#fff" ${ink}/><ellipse cx="128" cy="106" rx="20" ry="12" fill="#fff" ${ink}/>
      <circle cx="76" cy="107" r="5" fill="#2b2321"/><circle cx="124" cy="107" r="5" fill="#2b2321"/>
      <path d="M78 130 Q100 146 122 130" ${ink} fill="none"/>
      <circle cx="56" cy="136" r="11" fill="#f48aa0"/><circle cx="144" cy="136" r="11" fill="#f48aa0"/>
    </svg>`;

  const wizardMouse = () => `
    <svg viewBox="0 0 190 220" aria-hidden="true">
      <path d="M20 214 Q14 120 64 112 L132 112 Q178 128 176 214Z" fill="#8ec5ff" ${ink}/>
      <circle cx="52" cy="104" r="24" fill="#9a9a9e" ${ink}/><circle cx="52" cy="104" r="12" fill="#f4b8c4"/>
      <circle cx="140" cy="104" r="24" fill="#9a9a9e" ${ink}/><circle cx="140" cy="104" r="12" fill="#f4b8c4"/>
      <ellipse cx="96" cy="138" rx="46" ry="38" fill="#a7a7ab" ${ink}/>
      <circle cx="80" cy="132" r="5" fill="#2b2321"/><circle cx="112" cy="132" r="5" fill="#2b2321"/>
      <ellipse cx="96" cy="150" rx="7" ry="5" fill="#2b2321"/>
      <rect x="88" y="156" width="8" height="10" fill="#fff" stroke="#2b2321" stroke-width="2"/><rect x="96" y="156" width="8" height="10" fill="#fff" stroke="#2b2321" stroke-width="2"/>
      <path d="M50 104 L98 6 L146 102 Q96 116 50 104Z" fill="#7fb6f2" ${ink}/>
      <polygon points="${starPoints(96, 46, 10, 4.5)}" fill="#ffe14d" stroke="#2b2321" stroke-width="1.5"/>
      <polygon points="${starPoints(78, 84, 9, 4)}" fill="#ffe14d" stroke="#2b2321" stroke-width="1.5"/>
      <polygon points="${starPoints(116, 80, 8, 3.6)}" fill="#ffe14d" stroke="#2b2321" stroke-width="1.5"/>
      <path d="M22 70 L46 180" ${ink} stroke="#6b4a2b" fill="none"/>
      <polygon points="${starPoints(20, 62, 15, 6.5)}" fill="#ffe14d" stroke="#2b2321" stroke-width="2"/>
      <polygon points="${starPoints(120, 190, 9, 4)}" fill="#ffe14d"/><polygon points="${starPoints(72, 196, 8, 3.5)}" fill="#ffe14d"/>
    </svg>`;

  const orangeCat = () => `
    <svg viewBox="0 0 200 140" aria-hidden="true">
      <path d="M34 128 Q14 92 34 56 L32 18 L64 40 Q100 28 136 40 L168 18 L166 56 Q186 92 166 128Z" fill="#f5a03a" ${ink}/>
      <path d="M40 30 L58 44 M160 30 L142 44" stroke="#ffcf8a" stroke-width="5" stroke-linecap="round"/>
      <path d="M62 80 Q72 88 82 80 M118 80 Q128 88 138 80" ${ink} fill="none"/>
      <path d="M94 96 L100 102 L106 96Z" fill="#e8607a" stroke="#2b2321" stroke-width="2"/>
      <path d="M86 108 Q100 116 114 108" ${ink} fill="none" stroke-width="2.4"/>
      <path d="M70 52 q6 10 0 18 M100 46 v16 M130 52 q-6 10 0 18" stroke="#d97a1c" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M30 96 h-22 M32 106 l-20 6 M170 96 h22 M168 106 l20 6" stroke="#2b2321" stroke-width="2" stroke-linecap="round"/>
    </svg>`;

  const partyDog = () => `
    <svg viewBox="0 0 200 210" aria-hidden="true">
      <path d="M70 62 L100 4 L130 62Z" fill="#ffd23f" ${ink}/>
      <circle cx="100" cy="6" r="9" fill="#ff5d8f" ${ink}/>
      <circle cx="96" cy="30" r="4" fill="#ff5d8f"/><circle cx="110" cy="46" r="4" fill="#4aa3ff"/><circle cx="88" cy="50" r="4" fill="#5ed07a"/>
      <path d="M48 80 Q20 70 18 120 Q20 150 44 140" fill="#8a5a36" ${ink}/>
      <path d="M152 80 Q180 70 182 120 Q180 150 156 140" fill="#8a5a36" ${ink}/>
      <path d="M44 108 Q42 60 100 60 Q158 60 156 108 Q160 168 100 172 Q40 168 44 108Z" fill="#e2b07a" ${ink}/>
      <ellipse cx="100" cy="136" rx="34" ry="26" fill="#f7e3c8" stroke="#2b2321" stroke-width="2.4"/>
      <circle cx="76" cy="104" r="7" fill="#2b2321"/><circle cx="124" cy="104" r="7" fill="#2b2321"/>
      <circle cx="78" cy="101" r="2.4" fill="#fff"/><circle cx="126" cy="101" r="2.4" fill="#fff"/>
      <ellipse cx="100" cy="126" rx="11" ry="8" fill="#2b2321"/>
      <path d="M100 134 V144 M88 146 Q100 154 112 146" ${ink} fill="none" stroke-width="2.4"/>
      <path d="M96 150 Q100 166 106 150" fill="#f2687a" stroke="#2b2321" stroke-width="2"/>
      <path d="M58 176 Q100 196 142 176 L146 206 H54Z" fill="#e2b07a" ${ink}/>
    </svg>`;

  const phoneGirl = () => `
    <svg viewBox="0 0 190 240" aria-hidden="true">
      <path d="M40 236 Q34 150 96 146 Q160 150 152 236Z" fill="#ffe066" ${ink}/>
      <path d="M30 120 Q18 30 96 26 Q176 30 162 122 Q160 150 140 152 L52 152 Q32 150 30 120Z" fill="#7a5132" ${ink}/>
      <ellipse cx="96" cy="104" rx="56" ry="52" fill="#ffd9c7" ${ink}/>
      <path d="M42 86 Q60 40 96 46 Q136 40 150 86 Q120 64 96 70 Q70 62 42 86Z" fill="#7a5132"/>
      <ellipse cx="74" cy="108" rx="11" ry="14" fill="#1d1a19"/><ellipse cx="118" cy="108" rx="11" ry="14" fill="#1d1a19"/>
      <circle cx="70" cy="102" r="4" fill="#fff"/><circle cx="114" cy="102" r="4" fill="#fff"/>
      <ellipse cx="60" cy="128" rx="9" ry="5" fill="#ff9fb2" opacity=".8"/><ellipse cx="132" cy="128" rx="9" ry="5" fill="#ff9fb2" opacity=".8"/>
      <path d="M90 136 q6 3 12 0" ${ink} fill="none" stroke-width="2.4"/>
      <path d="M148 64 Q176 70 170 110 Q166 128 150 130 L142 112 Q154 102 146 82Z" fill="#43c2b8" ${ink}/>
      <path d="M152 130 Q160 160 136 176 Q110 194 120 224" stroke="#43c2b8" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M138 150 Q146 170 128 180" ${ink} fill="#ffd9c7"/>
    </svg>`;

  const cake = () => `
    <svg viewBox="0 0 120 150" aria-hidden="true">
      <path d="M58 6 Q50 18 58 24 Q66 18 58 6Z" fill="#ff9f1c" stroke="#2b2321" stroke-width="2"/>
      <rect x="54" y="24" width="8" height="26" rx="3" fill="#7fb6f2" stroke="#2b2321" stroke-width="2"/>
      <path d="M22 92 Q10 70 32 62 Q36 44 60 48 Q86 44 90 62 Q112 70 98 92Z" fill="#fff4f8" ${ink}/>
      <circle cx="40" cy="70" r="3" fill="#ff5d8f"/><circle cx="58" cy="62" r="3" fill="#4aa3ff"/><circle cx="76" cy="72" r="3" fill="#ffd23f"/><circle cx="50" cy="82" r="3" fill="#5ed07a"/><circle cx="84" cy="84" r="3" fill="#ff5d8f"/>
      <path d="M24 92 L34 144 H86 L96 92Z" fill="#f7b267" ${ink}/>
      <path d="M40 98 L46 140 M60 98 V140 M80 98 L74 140" stroke="#d98a3f" stroke-width="3"/>
    </svg>`;

  const ribbon = (text = "I DID MY BEST") => `
    <svg viewBox="0 0 300 80" aria-hidden="true">
      <path d="M8 26 L40 26 L40 66 L8 66 L22 46Z" fill="#c2185b"/>
      <path d="M292 26 L260 26 L260 66 L292 66 L278 46Z" fill="#c2185b"/>
      <path d="M40 66 L54 56 L54 66Z M260 66 L246 56 L246 66Z" fill="#7a0e3a"/>
      <path d="M36 12 Q150 -2 264 12 L264 56 Q150 42 36 56Z" fill="#ff4f8b" stroke="#fff" stroke-width="2"/>
      <text x="150" y="40" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-weight="800" font-size="25" fill="#fff" letter-spacing="2">${text}</text>
    </svg>`;

  /** Nơ ren xanh cho phong bì mở đầu. */
  const bow = () => `
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <linearGradient id="bowA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9e7f4"/><stop offset=".55" stop-color="#7fa3c7"/><stop offset="1" stop-color="#4f78a3"/></linearGradient>
        <linearGradient id="bowB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb0d1"/><stop offset="1" stop-color="#c9dbed"/></linearGradient>
        <pattern id="lace" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.6" fill="#fff" opacity=".75"/></pattern>
      </defs>
      <path d="M140 128 Q112 186 92 292 L130 268 L150 292 Q156 200 156 132Z" fill="url(#bowB)" stroke="#5b80a8" stroke-width="2"/>
      <path d="M160 128 Q190 186 214 290 L176 270 L154 292 Q150 200 148 132Z" fill="url(#bowB)" stroke="#5b80a8" stroke-width="2"/>
      <path d="M100 290 Q126 230 140 150 M206 288 Q178 230 160 150" stroke="url(#lace)" stroke-width="10" fill="none"/>
      <path d="M150 112 Q92 34 36 52 Q0 70 18 128 Q40 176 146 136Z" fill="url(#bowA)" stroke="#4f78a3" stroke-width="2.5"/>
      <path d="M150 112 Q208 34 264 52 Q300 70 282 128 Q260 176 154 136Z" fill="url(#bowA)" stroke="#4f78a3" stroke-width="2.5"/>
      <path d="M36 52 Q0 70 18 128 Q40 176 146 136" fill="none" stroke="url(#lace)" stroke-width="12"/>
      <path d="M264 52 Q300 70 282 128 Q260 176 154 136" fill="none" stroke="url(#lace)" stroke-width="12"/>
      <path d="M58 82 Q96 86 132 118 M242 82 Q204 86 168 118" stroke="#fff" stroke-width="3" opacity=".55" fill="none" stroke-linecap="round"/>
      <rect x="128" y="102" width="44" height="46" rx="16" fill="#6f95bd" stroke="#4f78a3" stroke-width="2.5"/>
      <path d="M136 112 Q150 106 164 112" stroke="#fff" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/>
    </svg>`;

  /** Chìa khoá cổ điển cho thẻ thiệp (giống mẫu). */
  const key = () => `
    <svg viewBox="0 0 120 260" aria-hidden="true">
      <defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e7b8"/><stop offset=".5" stop-color="#d4b26a"/><stop offset="1" stop-color="#a8843c"/></linearGradient></defs>
      <circle cx="60" cy="52" r="44" fill="none" stroke="url(#gold)" stroke-width="9"/>
      <circle cx="60" cy="52" r="30" fill="#f4f8fc" stroke="#c9a85a" stroke-width="2"/>
      <path d="M60 30 C74 36 76 54 60 70 C44 54 46 36 60 30Z" fill="#fff" stroke="#9db7d2" stroke-width="2"/>
      <path d="M44 56 Q60 46 76 56" stroke="#9db7d2" stroke-width="2" fill="none"/>
      <rect x="54" y="96" width="12" height="130" rx="5" fill="url(#gold)"/>
      <path d="M54 110 h12 M54 124 h12" stroke="#a8843c" stroke-width="2"/>
      <path d="M66 190 h26 v12 h-10 v10 h14 v14 h-30Z" fill="url(#gold)"/>
      <path d="M60 226 Q44 246 60 256 Q76 246 60 226Z" fill="url(#gold)"/>
    </svg>`;

  const camera = () => `
    <svg viewBox="0 0 140 110" aria-hidden="true">
      <rect x="8" y="26" width="124" height="78" rx="14" fill="#ffd23f" ${ink}/>
      <path d="M44 26 L54 8 H86 L96 26" fill="#ffd23f" ${ink}/>
      <circle cx="70" cy="64" r="26" fill="#8b0000" ${ink}/><circle cx="70" cy="64" r="14" fill="#2b2321"/><circle cx="64" cy="58" r="5" fill="#fff" opacity=".8"/>
      <rect x="104" y="36" width="16" height="10" rx="3" fill="#fff" stroke="#2b2321" stroke-width="2"/>
    </svg>`;

  const arrowLeft = (color = "#ff4f8b") => `
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <path d="M112 34 Q70 30 14 36 M34 12 L10 36 L36 58" stroke="${color}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M112 44 Q70 40 18 46 M38 24 L16 46 L40 66" stroke="#5d5d66" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".55"/>
    </svg>`;

  const envelope = () => `
    <svg viewBox="0 0 240 160" aria-hidden="true">
      <defs>
        <linearGradient id="envG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c6"/><stop offset="1" stop-color="#f7cf7a"/></linearGradient>
        <pattern id="envDots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".9" fill="#e7b85a" opacity=".5"/></pattern>
      </defs>
      <rect x="6" y="6" width="228" height="148" rx="8" fill="url(#envG)" stroke="#e2a63c" stroke-width="3"/>
      <rect x="6" y="6" width="228" height="148" rx="8" fill="url(#envDots)"/>
      <path d="M10 150 L104 80 Q120 70 136 80 L230 150" fill="none" stroke="#e2a63c" stroke-width="3"/>
      <path d="M8 10 L108 92 Q120 100 132 92 L232 10" fill="#fff6d8" stroke="#e2a63c" stroke-width="3" stroke-linejoin="round"/>
      <path d="M8 10 L108 92 Q120 100 132 92 L232 10" fill="url(#envDots)"/>
      <circle cx="120" cy="92" r="13" fill="#e8607a" stroke="#b83a55" stroke-width="2"/>
      <path d="M120 99 C112 93 112 87 116 86 C119 85 120 88 120 89 C120 88 121 85 124 86 C128 87 128 93 120 99Z" fill="#fff"/>
    </svg>`;

  const flags = (colors = ["#ff5d8f", "#ffd23f", "#4aa3ff", "#5ed07a", "#b07cff"], count = 9) => {
    const w = 400 / count;
    let tri = "";
    for (let i = 0; i < count; i++) {
      const x = i * w;
      const y = 10 + Math.sin((i / (count - 1)) * Math.PI) * 18;
      const y2 = 10 + Math.sin(((i + 1) / (count - 1)) * Math.PI) * 18;
      tri += `<path d="M${x + 3} ${y} L${x + w - 3} ${y2} L${x + w / 2} ${Math.max(y, y2) + 42}Z" fill="${colors[i % colors.length]}" stroke="#fff" stroke-width="1.5"/>`;
    }
    return `<svg viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 10 Q200 50 400 10" stroke="#8b6a4f" stroke-width="2.5" fill="none"/>${tri}</svg>`;
  };

  return { star, stripedStar, sparkle, heart, catLollipop, bunny, frogHeart, wizardMouse, orangeCat, partyDog, phoneGirl, cake, ribbon, bow, key, camera, arrowLeft, envelope, flags };
})();
