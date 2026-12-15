// ===== 歲時圖鑑拼圖：16 族歲時祭典組成一幅「四季歲時圖」 =====
const DexArt = (() => {
 const N = 4,
  C = 200,
  W = N * C,
  INK = "#4a3a2a";
 // ---- 拼圖邊緣（同一條邊兩側共用同一組點，所以一定拼得起來）----
 const TAB = [[0, 0], [0.34, 0], [0.4, 0.02], [0.38, 0.1], [0.34, 0.2], [0.4, 0.29], [0.5, 0.31], [0.6, 0.29], [0.66, 0.2], [0.62, 0.1], [0.6, 0.02], [0.66, 0], [1, 0]];
 function smooth(pts, n) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
   const p0 = pts[Math.max(0, i - 1)],
    p1 = pts[i],
    p2 = pts[i + 1],
    p3 = pts[Math.min(pts.length - 1, i + 2)];
   for (let k = 0; k < n; k++) {
    const t = k / n,
     t2 = t * t,
     t3 = t2 * t;
    out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
   }
  }
  return (out.push(pts[pts.length - 1]), out);
 }
 const SHAPE = smooth(TAB, 6).map(([u, v]) => [u, v * 0.78]);
 function edge(x0, y0, x1, y1, s) {
  // s=0 平邊；±1 凸出方向
  if (!s) return [[x0, y0], [x1, y1]];
  const dx = x1 - x0,
   dy = y1 - y0,
   L = Math.hypot(dx, dy),
   nx = (-dy / L) * s,
   ny = (dx / L) * s;
  return SHAPE.map(([u, v]) => [x0 + dx * u + nx * v * L, y0 + dy * u + ny * v * L]);
 }
 const hs = (r, c) => ((r * 7 + c * 3) % 2 ? 1 : -1),
  vs = (r, c) => ((r * 5 + c * 11) % 2 ? -1 : 1);
 const H = (r, c) => (r <= 0 || r >= N ? 0 : hs(r, c)),
  V = (r, c) => (c <= 0 || c >= N ? 0 : vs(r, c));
 const pathCache = {};
 function piecePath(i) {
  if (pathCache[i]) return pathCache[i];
  const r = Math.floor(i / N),
   c = i % N,
   x = c * C,
   y = r * C;
  const top = edge(x, y, x + C, y, H(r, c)),
   right = edge(x + C, y, x + C, y + C, V(r, c + 1)),
   bottom = edge(x, y + C, x + C, y + C, H(r + 1, c)).reverse(),
   left = edge(x, y, x, y + C, V(r, c)).reverse();
  const pts = top.concat(right.slice(1), bottom.slice(1), left.slice(1));
  return (pathCache[i] = "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L") + "Z");
 }
 // ---- 共用小筆觸 ----
 const sun = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c || "#f6c45a"}" opacity=".9"/>`;
 const hill = (y, c, amp, ph) => {
  let d = `M0 ${y}`;
  for (let x = 0; x <= 200; x += 20) d += ` Q${x + 10} ${y - amp * Math.sin((x + ph) / 30)} ${x + 20} ${y}`;
  return `<path d="${d} V200 H0Z" fill="${c}"/>`;
 };
 const grass = (y) => hill(y, "#8fbf6a", 6, 10) + hill(y + 14, "#77a957", 5, 40);
 const sea = (y) => `<rect x="0" y="${y}" width="200" height="${200 - y}" fill="#6fa9c9"/>${[0, 1, 2].map((k) => `<path d="M0 ${y + 14 + k * 18} q25 -8 50 0 t50 0 t50 0 t50 0" stroke="#e8f4f8" stroke-width="3" fill="none" opacity=".7"/>`).join("")}`;
 const person = (x, y, s, body, head) =>
  `<g transform="translate(${x} ${y}) scale(${s || 1})"><circle cx="0" cy="-30" r="8" fill="${head || "#f2c9a0"}" stroke="${INK}" stroke-width="1.5"/><path d="M-9 -20 Q0 -24 9 -20 L12 6 H-12Z" fill="${body || "#c0392b"}" stroke="${INK}" stroke-width="1.5"/><path d="M-6 6v12M6 6v12" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`;
 const millet = (x, y, s) =>
  `<g transform="translate(${x} ${y}) scale(${s || 1})" stroke="#7a5a1a" stroke-width="2" fill="none"><path d="M0 0 Q2 -30 12 -48"/><path d="M0 0 Q-3 -26 -14 -44"/><path d="M0 0 V-50"/></g><g transform="translate(${x} ${y}) scale(${s || 1})" fill="#e9b949">${[[12, -50], [-14, -46], [0, -54]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="5" ry="12" transform="rotate(${a} ${a} ${b})"/>`).join("")}</g>`;
 const diamonds = (x, y, n, c) => Array.from({ length: n }, (_, k) => `<path d="M${x + k * 16} ${y} l7 -7 l7 7 l-7 7z" fill="${c || "#c0392b"}" stroke="${INK}" stroke-width="1"/>`).join("");
 // ---- 16 幅小畫（各 200×200）----
 const ART = {
  atayal: () =>
   `${hill(120, "#a9c7a0", 18, 0)}${hill(140, "#7fae7a", 14, 50)}${["#e5675a", "#f0a24e", "#f2d35b", "#8cc66d", "#5aa6d6", "#8a74c9"].map((c, k) => `<path d="M${30 + k * 6} 150 A${70 - k * 6} ${80 - k * 6} 0 0 1 ${170 - k * 6} 150" stroke="${c}" stroke-width="6" fill="none" opacity=".85"/>`).join("")}${person(100, 168, 0.8, "#fdf6e3")}${diamonds(70, 186, 4)}`,
  paiwan: () =>
   `${grass(150)}<g stroke="#8a6a2a" stroke-width="5" stroke-linecap="round"><path d="M50 190 L80 40"/><path d="M100 190 V30"/><path d="M150 190 L120 40"/></g><circle cx="100" cy="24" r="12" fill="#d9a35b" stroke="${INK}" stroke-width="2"/><path d="M90 18l20 12M90 30l20 -12M88 24h24" stroke="${INK}" stroke-width="1.5"/>${person(40, 190, 0.7, "#2c3e50")}${person(160, 190, 0.7, "#2c3e50")}`,
  tsou: () =>
   `${grass(160)}<path d="M40 110 L100 50 L160 110Z" fill="#c9a76a" stroke="${INK}" stroke-width="2"/><path d="M48 104 L100 58 L152 104" stroke="#a88648" stroke-width="3" fill="none"/><rect x="56" y="110" width="88" height="34" fill="#a2783c" stroke="${INK}" stroke-width="2"/>${[60, 80, 100, 120, 140].map((x) => `<path d="M${x} 144 v22" stroke="${INK}" stroke-width="3"/>`).join("")}<g fill="#d9473a"><circle cx="100" cy="46" r="6"/><circle cx="92" cy="40" r="4"/><circle cx="108" cy="40" r="4"/></g>`,
  tao: () =>
   `${sun(160, 40, 18)}${sea(110)}<path d="M30 112 Q100 150 170 112 L160 96 Q100 126 40 96Z" fill="#f4ecd8" stroke="${INK}" stroke-width="2"/><path d="M40 96 L28 76 M160 96 L172 76" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${[60, 100, 140].map((x) => `<circle cx="${x}" cy="114" r="6" fill="none" stroke="#c0392b" stroke-width="3"/><circle cx="${x}" cy="114" r="2" fill="${INK}"/>`).join("")}<g fill="#5b7fa8" stroke="${INK}" stroke-width="1"><path d="M40 60 q14 -8 28 0 q-14 6 -28 0z M52 58 l10 -12 l2 10z"/><path d="M110 72 q14 -8 28 0 q-14 6 -28 0z M122 70 l10 -12 l2 10z"/></g>`,
  bunun: () =>
   `<rect x="0" y="0" width="200" height="200" fill="#efe1c0"/><rect x="34" y="30" width="132" height="140" rx="8" fill="#b98a52" stroke="${INK}" stroke-width="3"/>${[0, 1, 2, 3, 4].map((k) => `<path d="M44 ${54 + k * 24} h112" stroke="#8a5f2c" stroke-width="2"/>`).join("")}<g stroke="${INK}" stroke-width="2.5" fill="none"><path d="M56 46 l8 -8 l8 8"/><circle cx="96" cy="42" r="6"/><path d="M120 38 v10 M116 43 h8"/><path d="M58 70 q8 -10 16 0"/><path d="M92 62 l8 14 l8 -14"/><path d="M128 64 h14 M135 64 v12"/><path d="M60 92 h12 v8 h-12z"/><path d="M100 88 q6 10 0 16"/><path d="M130 86 l8 8 l8 -8"/></g>${millet(170, 190, 0.6)}`,
  rukai: () =>
   `<rect x="0" y="0" width="200" height="200" fill="#dfe6ee"/>${sun(150, 40, 16, "#fdfaf0")}${hill(130, "#f4f7fb", 22, 0)}${hill(155, "#e3eaf2", 14, 60)}${Array.from({ length: 14 }, (_, k) => `<circle cx="${(k * 53) % 200}" cy="${(k * 37) % 120 + 10}" r="2.5" fill="#fff"/>`).join("")}<g transform="translate(70 120)"><path d="M0 50 V0" stroke="#5f8a46" stroke-width="3"/><path d="M0 0 q-16 -10 -22 -30 q14 6 22 20 q8 -14 22 -20 q-6 20 -22 30z" fill="#fff" stroke="${INK}" stroke-width="1.5"/></g><path d="M120 170 q20 -60 40 0" stroke="#8a5a2a" stroke-width="4" fill="none"/><path d="M120 170 h40" stroke="${INK}" stroke-width="1.5"/>`,
  thao: () =>
   `${hill(90, "#9cc28a", 16, 20)}<rect x="0" y="100" width="200" height="40" fill="#79b3c9"/>${grass(140)}<ellipse cx="100" cy="176" rx="40" ry="10" fill="#9a9a8a" stroke="${INK}" stroke-width="2"/>${[70, 100, 130].map((x, k) => `<rect x="${x - 5}" y="${110 + (k % 2) * 16}" width="10" height="56" rx="4" fill="#b98a52" stroke="${INK}" stroke-width="2"/>`).join("")}<g stroke="#f6c45a" stroke-width="2"><path d="M60 160 l-10 -6M140 160 l10 -6M100 150 v-8"/></g>`,
  amis: () =>
   `${grass(150)}${sun(100, 46, 22)}${[30, 60, 90, 120, 150, 175].map((x, k) => person(x, 176 - (k % 2) * 6, 0.8, "#d63b2f")).join("")}<path d="M30 160 Q100 150 175 160" stroke="#f2d35b" stroke-width="3" fill="none"/>`,
  truku: () =>
   `${hill(140, "#86b46c", 20, 30)}${sun(50, 46, 18)}${millet(80, 180, 1.1)}${millet(120, 182, 0.9)}<path d="M140 120 h40 l-6 50 h-28z" fill="#d7b98a" stroke="${INK}" stroke-width="2"/>${diamonds(144, 140, 2, "#a8322a")}`,
  puyuma: () =>
   `<rect x="0" y="0" width="200" height="200" fill="#f3e6c9"/>${[0, 1, 2].map((k) => `<ellipse cx="100" cy="${80 + k * 26}" rx="${62 - k * 10}" ry="${20 - k * 3}" fill="none" stroke="#6b9a4a" stroke-width="8"/>${Array.from({ length: 9 }, (_, j) => { const a = (j / 9) * Math.PI * 2; return `<circle cx="${100 + Math.cos(a) * (62 - k * 10)}" cy="${80 + k * 26 + Math.sin(a) * (20 - k * 3)}" r="5" fill="${["#e5675a", "#f2d35b", "#f6a6c1"][(j + k) % 3]}"/>`; }).join("")}`).join("")}`,
  saisiyat: () =>
   `${grass(160)}<path d="M100 186 V20" stroke="#7a5a2a" stroke-width="4"/><path d="M100 24 h44 l-8 20 l8 20 h-44z" fill="#f2f0e8" stroke="${INK}" stroke-width="2"/>${diamonds(106, 44, 2, "#c0392b")}<path d="M40 150 q20 -20 40 0" fill="#e9dcc0" stroke="${INK}" stroke-width="2"/>${[44, 52, 60, 68, 76].map((x) => `<path d="M${x} 146 v14" stroke="#8a6a2a" stroke-width="3"/><circle cx="${x}" cy="162" r="3" fill="#d9a35b"/>`).join("")}${person(150, 184, 0.8, "#c0392b")}`,
  kavalan: () =>
   `${sun(150, 40, 16)}${sea(90)}<path d="M40 100 h120 l-10 14 h-100z" fill="#c9a76a" stroke="${INK}" stroke-width="2"/>${[50, 70, 90, 110, 130, 150].map((x) => `<path d="M${x} 100 v14" stroke="#8a6a2a" stroke-width="2"/>`).join("")}<circle cx="100" cy="92" r="8" fill="#f2d35b" stroke="${INK}" stroke-width="1.5"/><path d="M80 94 h-14 M120 94 h14" stroke="${INK}" stroke-width="2"/>`,
  sakizaya: () =>
   `<rect x="0" y="0" width="200" height="200" fill="#2d3550"/>${Array.from({ length: 10 }, (_, k) => `<circle cx="${(k * 61) % 200}" cy="${(k * 29) % 90}" r="1.6" fill="#fff6d0"/>`).join("")}${hill(170, "#3c4a3a", 8, 0)}<path d="M100 170 V120" stroke="#6b4a2a" stroke-width="8"/><path d="M100 60 q-26 30 -10 56 q10 10 20 0 q16 -26 -10 -56z" fill="#f08a3c"/><path d="M100 82 q-12 16 -4 30 q4 6 8 0 q8 -14 -4 -30z" fill="#f6d35b"/>${person(50, 186, 0.7, "#a8322a")}${person(150, 186, 0.7, "#a8322a")}`,
  seediq: () =>
   `${hill(120, "#a9c7a0", 16, 40)}${grass(160)}<rect x="56" y="70" width="88" height="70" fill="#f6f0e0" stroke="${INK}" stroke-width="2"/>${[0, 1, 2].map((k) => diamonds(64, 86 + k * 20, 5, k % 2 ? "#2c3e50" : "#c0392b")).join("")}<path d="M50 140 h100" stroke="#8a6a2a" stroke-width="5"/>${sun(160, 40, 14)}`,
  hla: () =>
   `<rect x="0" y="0" width="200" height="200" fill="#efe1c0"/><rect x="30" y="70" width="140" height="90" rx="10" fill="#c9533f" stroke="${INK}" stroke-width="2"/>${[[70, 100], [100, 120], [130, 100], [85, 140], [115, 140]].map(([x, y]) => `<path d="M${x} ${y} q-12 -2 -12 -12 q0 -10 12 -14 q12 4 12 14 q0 10 -12 12z" fill="#fbf2e2" stroke="${INK}" stroke-width="1.5"/><path d="M${x} ${y} v-24" stroke="#c9a37a" stroke-width="1"/>`).join("")}${millet(40, 190, 0.6)}`,
  kana: () =>
   `${grass(150)}${sun(150, 44, 18)}${millet(70, 186, 1.2)}${millet(100, 188, 1)}${[140, 158].map((x) => person(x, 186, 0.45, "#7a5a3a")).join("")}<path d="M120 170 q20 -14 50 0" stroke="#f2d35b" stroke-width="2" fill="none" stroke-dasharray="3 4"/>`,
 };
 // ---- 整幅：四季底色 + 四時鐘大環 + 16 幅小畫 ----
 let full = null;
 function fullArt() {
  if (full) return full;
  const cells = DEX.map((d, i) => {
   const x = (i % N) * C,
    y = Math.floor(i / N) * C,
    f = ART[d.k];
   return `<g transform="translate(${x} ${y})"><g opacity=".93">${f ? f() : ""}</g><rect x="6" y="52" width="188" height="28" rx="14" fill="rgba(255,250,236,.86)"/><text x="100" y="72" font-size="16" font-weight="700" text-anchor="middle" fill="${INK}">${esc(d.g.replace(/（.*）/, ""))}・${esc(d.c)}</text></g>`;
  }).join("");
  const ring = Array.from({ length: 12 }, (_, k) => {
   const a = (k / 12) * Math.PI * 2 - Math.PI / 2;
   return `<text x="${400 + Math.cos(a) * 372}" y="${406 + Math.sin(a) * 372}" font-size="20" text-anchor="middle" fill="#7a5a2a" opacity=".55">${["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"][k]}月</text>`;
  }).join("");
  full = `<defs><linearGradient id="dxS1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9ecc4"/><stop offset=".5" stop-color="#f6e7c4"/><stop offset="1" stop-color="#d9d4ec"/></linearGradient><filter id="dxPaper"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .4  0 0 0 0 .3  0 0 0 0 .2  0 0 0 .07 0"/><feComposite in2="SourceGraphic" operator="in"/><feBlend in="SourceGraphic" mode="multiply"/></filter></defs><g id="dxFull"><rect width="${W}" height="${W}" fill="url(#dxS1)"/>${cells}<circle cx="400" cy="400" r="372" fill="none" stroke="#b98a52" stroke-width="10" opacity=".35"/>${ring}</g>`;
  return full;
 }
 // 拼圖板：on(i) 已取得；hide 指定不畫的格（動畫用）
 function board(onFn, opt) {
  opt = opt || {};
  const clips = DEX.map((_, i) => `<clipPath id="dxc${i}"><path d="${piecePath(i)}"/></clipPath>`).join("");
  const pieces = DEX.map((d, i) => {
   if (opt.hide === i) return `<path d="${piecePath(i)}" fill="#eadcc0" stroke="#b9a37f" stroke-width="2" stroke-dasharray="6 5"/>`;
   return onFn(d.k)
    ? `<g clip-path="url(#dxc${i})"><use href="#dxArt"/></g><path d="${piecePath(i)}" fill="none" stroke="rgba(74,58,42,.55)" stroke-width="2"/>`
    : `<path d="${piecePath(i)}" fill="#e9dcc2" stroke="#b9a37f" stroke-width="2"/><text x="${(i % N) * C + 100}" y="${Math.floor(i / N) * C + 118}" font-size="56" text-anchor="middle" fill="#c9b48e">？</text>`;
  }).join("");
  return `<svg class="dexBoard" viewBox="-20 -20 ${W + 40} ${W + 40}" xmlns="http://www.w3.org/2000/svg"><defs>${clips}<g id="dxArt">${fullArt()}</g></defs><rect x="-20" y="-20" width="${W + 40}" height="${W + 40}" rx="18" fill="#a77b4c"/><rect x="-8" y="-8" width="${W + 16}" height="${W + 16}" rx="10" fill="#d8c29a"/>${pieces}</svg>`;
 }
 function single(i) {
  return `<svg class="dexPiece" viewBox="-20 -20 ${W + 40} ${W + 40}" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="dxcp${i}"><path d="${piecePath(i)}"/></clipPath><g id="dxArtP">${fullArt().replace(/id="dx/g, 'id="dxP').replace(/url\(#dx/g, "url(#dxP")}</g></defs><g style="filter:drop-shadow(0 8px 10px rgba(0,0,0,.45))"><g clip-path="url(#dxcp${i})"><use href="#dxArtP"/></g><path d="${piecePath(i)}" fill="none" stroke="#fff8e0" stroke-width="4"/></g></svg>`;
 }
 // ---- 找到碎片的特寫動畫 ----
 function reveal(k, onFn) {
  const i = DEX.findIndex((d) => d.k === k);
  if (i < 0 || G.fastText) return Promise.resolve();
  const d = DEX[i],
   n = DEX.filter((x) => onFn(x.k)).length;
  return new Promise((res) => {
   const ov = document.createElement("div");
   ov.id = "dexFx";
   ov.innerHTML = `<div class="dxTitle">📖 找到歲時圖鑑的拼圖碎片！</div><div class="dxStage"><div class="dxZoom">${board(onFn, { hide: i })}<div class="dxFly">${single(i)}</div></div></div><div class="dxCap"><b>${esc(d.g)}・${esc(d.c)}</b><span>歲時圖鑑 ${n} / 16</span></div><div class="dxTap">點一下繼續</div>`;
   document.body.appendChild(ov);
   Music.sfx("magic");
   const zoom = ov.querySelector(".dxZoom"),
    fly = ov.querySelector(".dxFly"),
    cap = ov.querySelector(".dxCap"),
    tap = ov.querySelector(".dxTap");
   // 格子中心（以拼圖板 0~1 比例）
   const cx = ((i % N) * C + 100 + 20) / (W + 40),
    cy = (Math.floor(i / N) * C + 100 + 20) / (W + 40);
   const A = (el, kf, o) => (el.animate ? el.animate(kf, Object.assign({ fill: "forwards", easing: "cubic-bezier(.2,.8,.2,1)" }, o)).finished : Promise.resolve());
   let done = !1;
   const finish = () => {
    if (done) return;
    done = !0;
    A(ov, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).then(() => (ov.remove(), res()));
   };
   (async () => {
    await A(ov, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    // 1) 碎片從下方旋轉飛入、落到正確位置
    await A(fly, [
     { transform: "translate(0,70%) rotate(-28deg) scale(1.5)", opacity: 0 },
     { transform: "translate(0,20%) rotate(10deg) scale(1.25)", opacity: 1, offset: 0.55 },
     { transform: "translate(0,0) rotate(0) scale(1)", opacity: 1 },
    ], { duration: 1100 });
    Music.sfx("right");
    fly.classList.add("snap");
    // 2) 鏡頭推近這一片
    zoom.style.transformOrigin = `${cx * 100}% ${cy * 100}%`;
    await A(zoom, [{ transform: "scale(1)" }, { transform: "scale(2.3)" }], { duration: 900, delay: 250 });
    cap.classList.add("on");
    await new Promise((r) => setTimeout(r, 1500));
    // 3) 拉遠看整幅圖鑑目前的樣子
    await A(zoom, [{ transform: "scale(2.3)" }, { transform: "scale(1)" }], { duration: 800 });
    tap.classList.add("on");
    setTimeout(finish, 2600);
   })();
   ov.onclick = () => tap.classList.contains("on") && finish();
  });
 }
 return { board: board, reveal: reveal, piecePath: piecePath };
})();
