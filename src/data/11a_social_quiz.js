// 社會科題目元件（填空、配合、排序、問答）與題目插圖，沿用《守鐘人》原本的元件
// 題目用圖（重新繪製的示意圖，取代題本照片）
const FIG = (() => {
  const FF = "'Noto Sans TC','Microsoft JhengHei',sans-serif";
  const S = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="fig" font-family="${FF}">${body}</svg>`;
  const lab = (x, y, t, c = '#c0392b') => `<g><circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="${c}" stroke-width="2.6"/><circle cx="${x}" cy="${y}" r="11" fill="${c}" opacity="0.08"/><text x="${x}" y="${y + 5.5}" font-size="15.5" text-anchor="middle" fill="${c}" font-weight="800">${t}</text></g>`;
  const arrow = (x1, y1, x2, y2, c = '#c0392b') => {
    const a = Math.atan2(y2 - y1, x2 - x1), L = 8;
    const p1 = `${(x2 - L * Math.cos(a - 0.48)).toFixed(1)},${(y2 - L * Math.sin(a - 0.48)).toFixed(1)}`;
    const p2 = `${(x2 - L * Math.cos(a + 0.48)).toFixed(1)},${(y2 - L * Math.sin(a + 0.48)).toFixed(1)}`;
    return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 3 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 3 * Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${c}"/>`;
  };
  const WK = ['日', '一', '二', '三', '四', '五', '六'];
  function cal(title, y, m, marks = {}, opt = {}) {
    const first = new Date(y, m - 1, 1).getDay(), days = new Date(y, m, 0).getDate();
    const numRows = Math.ceil((first + days) / 7);
    const cw = 64, ch = 48, ox = 10, oy = 72;
    const W = cw * 7 + ox * 2, H = oy + ch * numRows + 12;
    let b = `<rect x="3" y="10" width="${W - 6}" height="${H - 13}" rx="12" fill="#fffdf7" stroke="#8a6d3b" stroke-width="2.2"/>`;
    b += `<rect x="3" y="10" width="${W - 6}" height="38" rx="12" fill="#f4e6c8"/><rect x="3" y="34" width="${W - 6}" height="14" fill="#f4e6c8"/>`;
    b += `<line x1="3" y1="48" x2="${W - 3}" y2="48" stroke="#c8ad7f" stroke-width="1.5"/>`;
    for (let i = 0; i < 6; i++) {
      const rx = 56 + i * ((W - 112) / 5);
      b += `<rect x="${rx - 3}" y="3" width="6" height="14" rx="3" fill="#a88b5a" stroke="#6f552d" stroke-width="1.2"/>`;
    }
    b += `<text x="${W / 2}" y="36" font-size="18.5" text-anchor="middle" font-weight="800" fill="#4f3312">${title}</text>`;
    WK.forEach((w, i) => {
      const we = i === 0 || i === 6;
      b += `<rect x="${ox + i * cw + 2}" y="51" width="${cw - 4}" height="18" rx="4" fill="${we ? '#fbe4e2' : '#f3eee3'}"/>`;
      b += `<text x="${ox + i * cw + cw / 2}" y="64" font-size="12.5" font-weight="700" text-anchor="middle" fill="${we ? '#c0392b' : '#4a3d2d'}">${w}</text>`;
    });
    for (let d = 1; d <= days; d++) {
      const idx = first + d - 1, cx = ox + (idx % 7) * cw, cy = oy + Math.floor(idx / 7) * ch;
      const wk = idx % 7, we = wk === 0 || wk === 6;
      const mk = marks[d] || (opt.weekly && opt.weekly[wk]);
      const badge = opt.badges && opt.badges[d];
      b += `<rect x="${cx + 2}" y="${cy + 2}" width="${cw - 4}" height="${ch - 4}" rx="6" fill="${mk || badge ? '#fff3cc' : we ? '#fef1f0' : '#ffffff'}" stroke="${mk || badge ? '#dfb24f' : '#e2dacb'}" stroke-width="${mk || badge ? 1.5 : 1}"/>`;
      b += `<text x="${cx + 7}" y="${cy + 16}" font-size="12.5" font-weight="700" fill="${we ? '#c0392b' : '#3a332b'}">${d}</text>`;
      if (badge) {
        b += `<circle cx="${cx + cw / 2}" cy="${cy + 31}" r="12" fill="#c0392b"/><text x="${cx + cw / 2}" y="${cy + 36}" font-size="13.5" font-weight="800" text-anchor="middle" fill="#fff">${badge}</text>`;
      } else if (mk) {
        const lines = mk.split('\n');
        const startY = lines.length > 1 ? cy + 28 : cy + 33;
        lines.forEach((l, k) => b += `<text x="${cx + cw / 2}" y="${startY + k * 12}" font-size="${l.length > 4 ? 9.5 : 10.8}" font-weight="700" text-anchor="middle" fill="#734100">${l}</text>`);
      }
    }
    return S(W, H, b);
  }
  const person = (x, y, shirt, pants = '#46586e', pose = 'walk') => {
    const head = `<circle cx="${x}" cy="${y - 24}" r="6.2" fill="#f3c69f" stroke="#5a3b22" stroke-width="1.2"/><path d="M${x - 6} ${y - 25} q6 -7 12 0" fill="#2c221e"/>`;
    const body = `<rect x="${x - 6}" y="${y - 17}" width="12" height="14" rx="4" fill="${shirt}" stroke="#443222" stroke-width="1.1"/>`;
    const legs = pose === 'walk'
      ? `<line x1="${x - 2}" y1="${y - 3}" x2="${x - 5}" y2="${y + 8}" stroke="${pants}" stroke-width="3" stroke-linecap="round"/><line x1="${x + 2}" y1="${y - 3}" x2="${x + 6}" y2="${y + 8}" stroke="${pants}" stroke-width="3" stroke-linecap="round"/>`
      : `<line x1="${x - 2.5}" y1="${y - 3}" x2="${x - 2.5}" y2="${y + 8}" stroke="${pants}" stroke-width="3" stroke-linecap="round"/><line x1="${x + 2.5}" y1="${y - 3}" x2="${x + 2.5}" y2="${y + 8}" stroke="${pants}" stroke-width="3" stroke-linecap="round"/>`;
    return legs + body + head;
  };
  return {
    // 街屋立體剖面圖：二樓／後方為住家起居(甲)、一樓屋內為做生意店鋪(乙)、柱內屋簷下走廊為騎樓(丙)
    shophouse: () => S(420, 270,
      `<defs><linearGradient id="skySH" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#cfe9ff"/><stop offset="100%" stop-color="#eef7ff"/></linearGradient></defs>` +
      `<rect width="420" height="270" fill="url(#skySH)"/>` +
      // 太陽與街景天空（屋簷外）
      `<circle cx="44" cy="40" r="16" fill="#ffd966" opacity="0.9"/><path d="M74 44 h18 M30 62 l-6 10 M52 62 l4 10" stroke="#f6c23e" stroke-width="2.2" stroke-linecap="round"/>` +
      // 左側戶外柏油街道 + 緣石
      `<polygon points="0,218 122,218 122,270 0,270" fill="#7d848c"/><line x1="0" y1="244" x2="105" y2="244" stroke="#f5d76e" stroke-width="2.5" stroke-dasharray="10 8"/>` +
      `<rect x="112" y="212" width="12" height="10" fill="#c7bfb0" stroke="#7a7265" stroke-width="1"/>` +
      // 二樓建築外觀 + 剖面起居室（甲）
      `<polygon points="116,58 394,58 380,32 132,32" fill="#a8432a" stroke="#5d2112" stroke-width="2"/>` +
      `<rect x="122" y="58" width="268" height="72" fill="#f7e7c8" stroke="#6b3e1e" stroke-width="2"/>` +
      // 左側二樓臨街立面紅磚牆與窗
      `<rect x="122" y="58" width="90" height="72" fill="#c96b43" stroke="#6b3e1e" stroke-width="2"/>` +
      `<rect x="142" y="74" width="24" height="30" fill="#9fd3ff" stroke="#5b3a1a" stroke-width="1.6"/><line x1="154" y1="74" x2="154" y2="104" stroke="#5b3a1a" stroke-width="1.2"/>` +
      `<rect x="174" y="74" width="24" height="30" fill="#9fd3ff" stroke="#5b3a1a" stroke-width="1.6"/><line x1="186" y1="74" x2="186" y2="104" stroke="#5b3a1a" stroke-width="1.2"/>` +
      // 右側二樓起居室剖面（床鋪、書桌、檯燈）
      `<rect x="218" y="64" width="166" height="60" fill="#fff6df" stroke="#b8986b" stroke-width="1.2"/>` +
      `<rect x="232" y="100" width="58" height="16" rx="2" fill="#7c9ec2" stroke="#455f7a" stroke-width="1.2"/><rect x="235" y="94" width="16" height="8" rx="2" fill="#fff" stroke="#7a7a7a"/><line x1="232" y1="116" x2="232" y2="123" stroke="#5b3a1a" stroke-width="2.5"/><line x1="288" y1="116" x2="288" y2="123" stroke="#5b3a1a" stroke-width="2.5"/>` +
      `<rect x="314" y="96" width="42" height="6" fill="#9c6631"/><line x1="318" y1="102" x2="318" y2="123" stroke="#7a4b20" stroke-width="2.2"/><line x1="352" y1="102" x2="352" y2="123" stroke="#7a4b20" stroke-width="2.2"/>` +
      `<path d="M324 88 L330 78 L340 78 L346 88 Z" fill="#f7c85c" stroke="#8a6210"/><line x1="335" y1="88" x2="335" y2="96" stroke="#5b3a1a" stroke-width="1.8"/>` +
      // 樓板橫樑
      `<rect x="116" y="128" width="278" height="10" fill="#7a4b2a" stroke="#4b2c16" stroke-width="1.5"/>` +
      // 一樓左側：騎樓半開放有頂走廊（紅磚柱 + 拱形 + 遮蔭鋪磚地面 + 行人）
      `<rect x="122" y="138" width="94" height="80" fill="#e9dcc8"/>` +
      `<rect x="122" y="138" width="94" height="14" fill="#d3c2a8"/>` +
      `<polygon points="122,218 216,218 216,204 122,204" fill="#d9a87e" stroke="#8f5d38" stroke-width="1.2"/>` +
      `<line x1="145" y1="204" x2="145" y2="218" stroke="#b37c52"/><line x1="170" y1="204" x2="170" y2="218" stroke="#b37c52"/><line x1="195" y1="204" x2="195" y2="218" stroke="#b37c52"/>` +
      `<rect x="122" y="138" width="14" height="80" fill="#b44f32" stroke="#662717" stroke-width="1.5"/>` +
      `<path d="M136 164 Q166 138 206 164 L206 138 L136 138 Z" fill="#b44f32" stroke="#662717" stroke-width="1.2"/>` +
      `<circle cx="170" cy="156" r="5" fill="#e74c3c" stroke="#8a2318"/>` +
      person(156, 200, '#e67e22', '#34495e', 'walk') +
      person(186, 200, '#3498db', '#2c3e50', 'stand') +
      // 一樓右側：做生意的店鋪（乙）——木貨架、米袋/商品罐、木櫃檯與店員，不直接寫出答案文字
      `<rect x="216" y="138" width="174" height="80" fill="#fff3d6" stroke="#6b3e1e" stroke-width="2"/>` +
      `<rect x="214" y="138" width="6" height="80" fill="#7a4b2a"/>` +
      `<rect x="292" y="148" width="84" height="44" fill="#f7e2b8" stroke="#8f5f2e" stroke-width="1.4"/>` +
      `<line x1="292" y1="163" x2="376" y2="163" stroke="#8f5f2e" stroke-width="1.5"/><line x1="292" y1="178" x2="376" y2="178" stroke="#8f5f2e" stroke-width="1.5"/>` +
      `<rect x="300" y="152" width="10" height="10" rx="2" fill="#d35400"/><rect x="315" y="152" width="10" height="10" rx="2" fill="#27ae60"/><rect x="332" y="151" width="14" height="11" rx="2" fill="#e67e22"/><rect x="352" y="152" width="14" height="10" rx="2" fill="#c0392b"/>` +
      `<ellipse cx="308" cy="172" rx="9" ry="5" fill="#d9c098" stroke="#7a623c"/><ellipse cx="328" cy="172" rx="9" ry="5" fill="#d9c098" stroke="#7a623c"/><rect x="346" y="167" width="22" height="10" fill="#8e44ad" rx="2"/>` +
      person(268, 198, '#d9534f', '#3d3d3d', 'stand') +
      `<rect x="234" y="188" width="54" height="28" fill="#8a5223" stroke="#4d2c10" stroke-width="1.5"/>` +
      `<rect x="231" y="184" width="60" height="6" fill="#a86832" stroke="#4d2c10" stroke-width="1.2"/>` +
      // 地基線
      `<rect x="122" y="218" width="272" height="8" fill="#a99f8f"/>` +
      // 三個指示標籤（甲＝樓上/住家，乙＝一樓屋內店鋪，丙＝屋簷與紅磚柱下的騎樓走廊）
      arrow(382, 26, 342, 74) + lab(394, 24, '甲') +
      arrow(388, 244, 342, 198) + lab(396, 248, '乙') +
      arrow(168, 244, 168, 212) + lab(168, 248, '丙')
    ),
    // 老街全圖：甲＝廟宇，乙＝一般道路，丙＝老街店鋪前遮陽避雨的騎樓
    oldstreet: () => S(440, 240,
      `<defs><linearGradient id="skyOS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#cde9ff"/><stop offset="100%" stop-color="#f2f9ff"/></linearGradient></defs>` +
      `<rect width="440" height="240" fill="url(#skyOS)"/>` +
      // 地面草地/人行磚與道路（乙）
      `<rect x="0" y="154" width="440" height="86" fill="#d5cbb8"/>` +
      `<polygon points="128,154 252,154 268,240 110,240" fill="#6f7780"/>` +
      `<line x1="189" y1="164" x2="189" y2="234" stroke="#f8d866" stroke-width="3" stroke-dasharray="10 8"/>` +
      // 左側：傳統廟宇（甲）— 燕尾飛簷、神龕與香爐
      `<rect x="20" y="96" width="112" height="58" fill="#e59a3a" stroke="#6d3812" stroke-width="1.8"/>` +
      `<rect x="30" y="96" width="8" height="58" fill="#b8291e"/><rect x="114" y="96" width="8" height="58" fill="#b8291e"/>` +
      `<path d="M6 98 Q40 84 76 58 Q112 84 146 98 Q132 104 116 98 L36 98 Q20 104 6 98 Z" fill="#c0392b" stroke="#6c1c14" stroke-width="2"/>` +
      `<path d="M22 86 Q76 44 130 86" fill="none" stroke="#f3c13a" stroke-width="3"/>` +
      `<circle cx="76" cy="54" r="5" fill="#f3c13a" stroke="#7d5307"/>` +
      `<path d="M58 154 V120 a18 18 0 0 1 36 0 V154 Z" fill="#6d2212" stroke="#3c1108" stroke-width="1.5"/>` +
      `<rect x="48" y="154" width="56" height="7" fill="#a89e8c"/>` +
      `<rect x="69" y="142" width="14" height="10" rx="2" fill="#d49b35" stroke="#664509"/>` +
      // 右側：兩層紅磚老街連棟街屋 + 清楚的拱廊騎樓（丙）
      `<rect x="252" y="54" width="176" height="52" fill="#c96b43" stroke="#6b3019" stroke-width="2"/>` +
      `<rect x="248" y="46" width="184" height="10" fill="#7c3f23" stroke="#4a2210" stroke-width="1.5"/>` +
      `<rect x="270" y="68" width="24" height="24" fill="#a7d7ff" stroke="#5a2e16" stroke-width="1.4"/>` +
      `<rect x="314" y="68" width="24" height="24" fill="#a7d7ff" stroke="#5a2e16" stroke-width="1.4"/>` +
      `<rect x="358" y="68" width="24" height="24" fill="#a7d7ff" stroke="#5a2e16" stroke-width="1.4"/>` +
      `<rect x="252" y="106" width="176" height="54" fill="#634028" stroke="#4a2210" stroke-width="1.6"/>` +
      `<rect x="250" y="104" width="180" height="8" fill="#8b4d2a"/>` +
      // 騎樓柱與拱門 + 騎樓下燈籠與行人
      [252, 296, 340, 384].map(x =>
        `<path d="M${x} 160 V126 q20 -18 40 0 V160 h-8 V130 q-12 -12 -24 0 V160 Z" fill="#c96b43" stroke="#6b3019" stroke-width="1.4"/>` +
        `<circle cx="${x + 20}" cy="126" r="4" fill="#f39c12" stroke="#a84300"/>`
      ).join('') +
      `<rect x="250" y="158" width="182" height="8" fill="#d9a87e" stroke="#7a4b2a"/>` +
      person(320, 152, '#27ae60', '#2c3e50', 'walk') +
      person(368, 152, '#e67e22', '#34495e', 'stand') +
      // 指示標籤
      arrow(76, 36, 76, 52) + lab(76, 22, '甲') +
      arrow(189, 200, 189, 182) + lab(189, 214, '乙') +
      arrow(342, 198, 342, 154) + lab(342, 214, '丙')
    ),
    // 青維的戶外寫生素描：單點透視老街騎樓長廊（左側拱柱與陽光街道、上方木樑與燈籠、右側店鋪招牌、走廊下行人）
    arcade: () => S(400, 230,
      `<rect width="400" height="230" fill="#fbf4e3" stroke="#d5c6a5" stroke-width="2"/>` +
      // 走廊透視外框：左外光亮街道、深處走廊、右店面牆、地板
      `<polygon points="22,22 164,96 164,146 22,202" fill="#e9f2f7"/>` +
      `<polygon points="164,96 226,96 226,146 164,146" fill="#e7dcc4"/>` +
      `<polygon points="22,22 378,22 226,96 164,96" fill="#ead8b8"/>` +
      `<polygon points="22,202 164,146 226,146 378,202" fill="#efe4cf"/>` +
      `<polygon points="378,22 226,96 226,146 378,202" fill="#f4ead6"/>` +
      // 透視骨架線
      `<g stroke="#3d352e" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
      `<line x1="22" y1="22" x2="164" y2="96" stroke-width="2"/>` +
      `<line x1="378" y1="22" x2="226" y2="96" stroke-width="2"/>` +
      `<line x1="22" y1="202" x2="164" y2="146" stroke-width="2"/>` +
      `<line x1="378" y1="202" x2="226" y2="146" stroke-width="2"/>` +
      `<rect x="164" y="96" width="62" height="50" stroke-width="1.6"/>` +
      // 左側拱廊騎樓磚柱（從近到遠）
      [[44, 34, 194, 12], [88, 57, 177, 9], [122, 74, 163, 7], [146, 87, 153, 5]].map(([x, y1, y2, w]) =>
        `<rect x="${x}" y="${y1}" width="${w}" height="${y2 - y1}" fill="#dfc4a0" stroke="#3d352e" stroke-width="1.6"/>`
      ).join('') +
      // 柱間拱形屋簷線與天花橫樑
      `<path d="M56 54 Q72 40 88 68 M97 72 Q110 60 122 84 M129 86 Q138 78 146 94" stroke-width="1.6"/>` +
      `<line x1="44" y1="34" x2="352" y2="34" stroke-width="1.4"/><line x1="88" y1="57" x2="306" y2="57" stroke-width="1.3"/><line x1="122" y1="74" x2="269" y2="74" stroke-width="1.1"/>` +
      // 天花板懸掛燈籠
      `<ellipse cx="290" cy="48" rx="9" ry="11" fill="#f2b880" stroke-width="1.4"/><line x1="290" y1="34" x2="290" y2="37"/>` +
      `<ellipse cx="242" cy="68" rx="7" ry="8.5" fill="#f2b880" stroke-width="1.3"/><line x1="242" y1="57" x2="242" y2="59.5"/>` +
      `<ellipse cx="208" cy="83" rx="5" ry="6" fill="#f2b880" stroke-width="1.2"/><line x1="208" y1="74" x2="208" y2="77"/>` +
      // 右側店家門面與木招牌
      `<polygon points="348,60 318,74 318,176 348,190" fill="#e5d4b5" stroke-width="1.5"/>` +
      `<polygon points="300,82 276,93 276,160 300,170" fill="#e5d4b5" stroke-width="1.3"/>` +
      `<rect x="330" y="68" width="16" height="44" fill="#fff8e8" stroke-width="1.4"/><text x="338" y="86" font-size="10" text-anchor="middle" fill="#3d352e" stroke="none">米</text><text x="338" y="100" font-size="10" text-anchor="middle" fill="#3d352e" stroke="none">店</text>` +
      // 地板磚格透視
      `<line x1="96" y1="202" x2="182" y2="146" stroke-width="1" stroke-dasharray="4 3"/>` +
      `<line x1="200" y1="202" x2="196" y2="146" stroke-width="1" stroke-dasharray="4 3"/>` +
      `<line x1="300" y1="202" x2="212" y2="146" stroke-width="1" stroke-dasharray="4 3"/>` +
      `<line x1="90" y1="175" x2="310" y2="175" stroke-width="1" stroke-dasharray="5 3"/>` +
      `<line x1="136" y1="158" x2="256" y2="158" stroke-width="1" stroke-dasharray="5 3"/>` +
      // 屋簷下行走的人（鉛筆素描感）
      `<circle cx="182" cy="126" r="5" fill="#fdf6e7" stroke-width="1.4"/><path d="M175 148 l3 -16 h8 l3 16" fill="#d9cbb3" stroke-width="1.3"/>` +
      `<circle cx="242" cy="144" r="6" fill="#fdf6e7" stroke-width="1.5"/><path d="M234 172 l4 -21 h9 l3 21" fill="#cbb99b" stroke-width="1.4"/>` +
      `</g><text x="200" y="220" font-size="12" text-anchor="middle" fill="#5e5243" font-weight="600">（青維的戶外寫生素描）</text>`
    ),
    // 布農族木刻畫曆：木板刀刻凹槽紋理（上排農事／祭典符號，下排連續刻畫三角形代表每一天）
    woodcal: () => {
      let b = `<defs><linearGradient id="woodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c48a4c"/><stop offset="50%" stop-color="#b57a3e"/><stop offset="100%" stop-color="#9e652e"/></linearGradient></defs>`;
      b += `<rect x="14" y="18" width="392" height="156" rx="10" fill="url(#woodG)" stroke="#5b3614" stroke-width="3.5"/>`;
      b += `<rect x="22" y="26" width="376" height="140" rx="6" fill="none" stroke="#6e431a" stroke-width="1.6"/>`;
      // 木紋線
      b += [46, 78, 108, 146].map(y => `<path d="M24 ${y} Q130 ${y - 4} 220 ${y + 2} T396 ${y - 1}" fill="none" stroke="#8b5523" stroke-width="1" opacity="0.55"/>`).join('');
      // 分區線與分隔水平槽線（刀刻深槽＋淺緣反光）
      [104, 184, 260, 326].forEach(x => b += `<line x1="${x}" y1="30" x2="${x}" y2="112" stroke="#3b200a" stroke-width="2.4"/><line x1="${x + 2}" y1="30" x2="${x + 2}" y2="112" stroke="#dfa86b" stroke-width="1" opacity="0.5"/>`);
      b += `<line x1="26" y1="114" x2="394" y2="114" stroke="#3b200a" stroke-width="2.6"/><line x1="26" y1="116" x2="394" y2="116" stroke="#dfa86b" stroke-width="1" opacity="0.6"/>`;
      // 刀刻符號：1.播種與弦月 2.小米穗 3.狩獵人物 4.野豬/山鹿 5.雙人牽手祭典
      const glyphs = [
        `<path d="M52 50 a14 14 0 1 0 18 16 a10 10 0 1 1 -18 -16 Z" fill="#3b200a"/><path d="M72 86 l8 -14 l8 14 M80 72 v22" fill="none" stroke="#3b200a" stroke-width="2.8" stroke-linecap="round"/>`,
        `<path d="M144 96 V50 M144 52 l-12 -10 M144 62 l12 -10 M144 72 l-12 -10 M144 82 l12 -10" fill="none" stroke="#3b200a" stroke-width="3" stroke-linecap="round"/>`,
        `<circle cx="218" cy="48" r="7" fill="none" stroke="#3b200a" stroke-width="2.8"/><path d="M218 56 v24 l-10 16 M218 80 l10 16 M204 66 h28 M234 52 v36" fill="none" stroke="#3b200a" stroke-width="2.8" stroke-linecap="round"/>`,
        `<path d="M276 80 c0 -16 32 -16 32 0 c0 8 -8 12 -16 12 c-8 0 -16 -4 -16 -12 Z M282 90 v10 M302 90 v10 M292 68 l-5 -12 M298 68 l5 -12" fill="none" stroke="#3b200a" stroke-width="2.8" stroke-linecap="round"/>`,
        `<circle cx="348" cy="50" r="6" fill="none" stroke="#3b200a" stroke-width="2.6"/><circle cx="372" cy="50" r="6" fill="none" stroke="#3b200a" stroke-width="2.6"/><path d="M348 56 v22 l-8 14 M348 78 l7 14 M372 56 v22 l-7 14 M372 78 l8 14 M336 66 h48" fill="none" stroke="#3b200a" stroke-width="2.6" stroke-linecap="round"/>`
      ];
      b += glyphs.join('');
      // 下排連續刀刻三角形（每一天）
      for (let i = 0; i < 16; i++) {
        const tx = 30 + i * 22.5;
        b += `<polygon points="${tx},154 ${tx + 8},131 ${tx + 16},154" fill="#3b200a"/><polyline points="${tx + 16},154 ${tx + 8},131" fill="none" stroke="#dfa86b" stroke-width="1" opacity="0.5"/>`;
      }
      return S(420, 210, b + `<text x="210" y="196" font-size="13" font-weight="700" text-anchor="middle" fill="#4f3923">布農族古文物</text>`);
    },
    // 立體三角竹葉粽子（含竹葉葉脈、棉線、微開糯米與鹹蛋黃餡、熱氣）
    zongzi: () => S(360, 220,
      `<rect width="360" height="220" fill="#fffaf0"/>` +
      `<ellipse cx="180" cy="176" rx="140" ry="26" fill="#d9d2c5"/><ellipse cx="180" cy="170" rx="134" ry="24" fill="#fff" stroke="#4c78a8" stroke-width="3"/><ellipse cx="180" cy="170" rx="112" ry="17" fill="none" stroke="#9bb8d8" stroke-width="1.2"/>` +
      // 後排左粽
      `<g transform="translate(124,132)"><polygon points="-46,24 -4,-34 32,20" fill="#5b8e36" stroke="#2c4f16" stroke-width="2"/><polygon points="-4,-34 46,16 32,20" fill="#416e24" stroke="#2c4f16" stroke-width="2"/><path d="M-24 2 L14 0 M-32 14 L24 11" stroke="#365c1e" stroke-width="1.3"/><path d="M-4 -34 L12 22 M-22 -4 L38 -2" stroke="#d9bc82" stroke-width="2.8" fill="none"/></g>` +
      // 後排右粽
      `<g transform="translate(232,134)"><polygon points="-40,22 0,-36 42,20" fill="#639a3c" stroke="#2c4f16" stroke-width="2"/><polygon points="0,-36 52,14 42,20" fill="#457527" stroke="#2c4f16" stroke-width="2"/><path d="M-20 4 L22 2 M-28 14 L32 13" stroke="#365c1e" stroke-width="1.3"/><path d="M0 -36 L14 21 M-22 -4 L44 -2" stroke="#d9bc82" stroke-width="2.8" fill="none"/></g>` +
      // 前排微開露餡三角粽（明顯呈現糯米與三角形狀）
      `<g transform="translate(178,144)"><polygon points="-50,24 -2,-38 38,24" fill="#6da843" stroke="#2c4f16" stroke-width="2.2"/><polygon points="-2,-38 50,18 38,24" fill="#4b7f29" stroke="#2c4f16" stroke-width="2.2"/><polygon points="-16,-8 4,-26 18,-6 4,8" fill="#fffdf6" stroke="#b5a684" stroke-width="1.2"/><circle cx="3" cy="-9" r="6" fill="#f39c12"/><path d="M-2 -38 C-14 -48 -24 -42 -16 -30" fill="none" stroke="#d9bc82" stroke-width="2.5"/><path d="M-2 -38 L10 24 M-28 2 L42 0" stroke="#d9bc82" stroke-width="3" fill="none"/></g>` +
      // 熱氣
      `<path d="M148 76 q-8 -16 2 -30 M180 68 q10 -16 -2 -32 M214 78 q-8 -16 2 -28" fill="none" stroke="#c7bfb0" stroke-width="2.8" stroke-linecap="round"/>`
    ),
    // 中秋桌遊圖卡：金色畫框內有滿月＋玉兔、切開蛋黃月餅、柚子＋果肉（無燈會提示）
    mooncard: () => S(320, 260,
      `<rect x="12" y="10" width="296" height="240" rx="18" fill="#182756" stroke="#e4b95b" stroke-width="5"/>` +
      `<rect x="22" y="20" width="276" height="220" rx="12" fill="none" stroke="#f6d887" stroke-width="1.5" stroke-dasharray="6 4"/>` +
      // 星星
      [[48, 44], [84, 34], [268, 46], [56, 98], [262, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#ffeaa7"/>`).join('') +
      // 滿月與玉兔剪影
      `<circle cx="192" cy="84" r="46" fill="#ffeaa7" opacity="0.24"/><circle cx="192" cy="84" r="38" fill="#fff1a8" stroke="#f7d36a" stroke-width="2"/>` +
      `<g fill="#d6b458" opacity="0.7"><ellipse cx="196" cy="92" rx="10" ry="12"/><circle cx="188" cy="78" r="6"/><ellipse cx="186" cy="67" rx="2.3" ry="7" transform="rotate(-15 186 67)"/><ellipse cx="191" cy="67" rx="2.3" ry="7" transform="rotate(8 191 67)"/><circle cx="206" cy="96" r="3.5"/></g>` +
      // 月餅（左下：雕花外皮＋切塊見蛋黃）
      `<circle cx="94" cy="176" r="32" fill="#c97a2e" stroke="#7d4312" stroke-width="2.5"/>` +
      `<circle cx="94" cy="176" r="24" fill="#df9143" stroke="#9e5a1b" stroke-width="1.5"/><path d="M78 176 h32 M94 160 v32 M82 164 l24 24 M106 164 l-24 24" stroke="#8a4b12" stroke-width="2" stroke-linecap="round"/>` +
      `<path d="M126 196 L152 178 A22 22 0 0 1 154 206 Z" fill="#9a561d" stroke="#66340c" stroke-width="1.5"/><circle cx="144" cy="193" r="6" fill="#f39c12"/>` +
      // 柚子（右下：梨形綠柚＋葉片＋兩瓣果肉）
      `<path d="M236 138 c-16 12 -24 28 -24 44 c0 16 12 24 26 24 c14 0 26 -8 26 -24 c0 -16 -8 -32 -28 -44 Z" fill="#8dbb43" stroke="#456b16" stroke-width="2.2"/>` +
      `<path d="M236 138 q2 -10 8 -14 M236 134 q14 -12 22 -2 q-10 8 -22 2" fill="#4c8c2b" stroke="#2d5a16" stroke-width="1.5"/>` +
      `<path d="M190 212 q16 -12 30 0 q-14 10 -30 0 Z" fill="#fff4b8" stroke="#c89e3c" stroke-width="1.2"/>` +
      `<path d="M196 222 q16 -10 30 2 q-14 8 -30 -2 Z" fill="#fff4b8" stroke="#c89e3c" stroke-width="1.2"/>`
    ),
    // 潑水節（東南亞新年：彩旗、銀缽與水桶潑水祝福、合十微笑）
    splash: () => S(420, 240,
      `<defs><linearGradient id="skySP" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d7f2ff"/><stop offset="100%" stop-color="#f5fbff"/></linearGradient></defs>` +
      `<rect width="420" height="240" fill="url(#skySP)"/>` +
      `<rect x="0" y="196" width="420" height="44" fill="#d8e9d2"/>` +
      // 節慶彩旗
      `<path d="M10 24 Q210 52 410 24" fill="none" stroke="#7f8c8d" stroke-width="1.8"/>` +
      [42, 92, 142, 192, 242, 292, 342, 378].map((x, i) => `<polygon points="${x},30 ${x + 22},32 ${x + 11},52" fill="${['#e74c3c', '#f1c40f', '#2ecc71', '#3498db'][i % 4]}"/>`).join('') +
      // 左側人物：端銀缽潑水
      `<circle cx="96" cy="110" r="17" fill="#eab88f" stroke="#5a3b22" stroke-width="1.5"/><path d="M80 105 q16 -18 32 0" fill="#1e1b18"/><circle cx="90" cy="110" r="1.8" fill="#2c221e"/><circle cx="102" cy="110" r="1.8" fill="#2c221e"/><path d="M90 118 q6 5 12 0" fill="none" stroke="#8a4b2a" stroke-width="1.8"/>` +
      `<rect x="78" y="128" width="36" height="44" rx="10" fill="#e67e22" stroke="#8c4709" stroke-width="1.5"/><rect x="84" y="172" width="10" height="28" fill="#34495e"/><rect x="98" y="172" width="10" height="28" fill="#34495e"/>` +
      `<path d="M112 138 l20 -10" stroke="#eab88f" stroke-width="6" stroke-linecap="round"/><ellipse cx="136" cy="126" rx="13" ry="7" transform="rotate(-24 136 126)" fill="#cfd8dc" stroke="#607d8b" stroke-width="1.5"/>` +
      // 中間人物：雙手合十接受祝福與潑水
      `<circle cx="210" cy="108" r="17" fill="#eab88f" stroke="#5a3b22" stroke-width="1.5"/><path d="M194 103 q16 -18 32 0" fill="#1e1b18"/><circle cx="204" cy="108" r="1.8" fill="#2c221e"/><circle cx="216" cy="108" r="1.8" fill="#2c221e"/><path d="M204 116 q6 5 12 0" fill="none" stroke="#8a4b2a" stroke-width="1.8"/>` +
      `<rect x="192" y="126" width="36" height="46" rx="10" fill="#8e44ad" stroke="#4d1e61" stroke-width="1.5"/><rect x="198" y="172" width="10" height="28" fill="#2c3e50"/><rect x="212" y="172" width="10" height="28" fill="#2c3e50"/>` +
      `<path d="M195 142 l15 -6 l15 6" fill="none" stroke="#eab88f" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>` +
      // 右側人物：拿水桶潑水
      `<circle cx="324" cy="110" r="17" fill="#eab88f" stroke="#5a3b22" stroke-width="1.5"/><path d="M308 105 q16 -18 32 0" fill="#1e1b18"/><circle cx="318" cy="110" r="1.8" fill="#2c221e"/><circle cx="330" cy="110" r="1.8" fill="#2c221e"/><path d="M318 118 q6 5 12 0" fill="none" stroke="#8a4b2a" stroke-width="1.8"/>` +
      `<rect x="306" y="128" width="36" height="44" rx="10" fill="#16a085" stroke="#0c5c4c" stroke-width="1.5"/><rect x="312" y="172" width="10" height="28" fill="#34495e"/><rect x="326" y="172" width="10" height="28" fill="#34495e"/>` +
      `<path d="M308 138 l-18 -12" stroke="#eab88f" stroke-width="6" stroke-linecap="round"/><polygon points="274,116 292,126 286,142 268,132" fill="#ff7675" stroke="#b33939" stroke-width="1.5"/>` +
      // 潑水弧線與水花水滴
      `<path d="M144 114 Q174 72 204 94" fill="none" stroke="#3498db" stroke-width="4.5" stroke-dasharray="9 6" stroke-linecap="round"/>` +
      `<path d="M270 112 Q242 70 218 94" fill="none" stroke="#3498db" stroke-width="4.5" stroke-dasharray="9 6" stroke-linecap="round"/>` +
      [[154, 92, 5], [168, 78, 4.5], [186, 84, 4], [256, 86, 5], [238, 76, 4.5], [224, 86, 4], [198, 76, 3.5], [218, 74, 3.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5dade2" stroke="#2980b9" stroke-width="1"/>`).join('')
    ),
    // 農民曆１：甲=月分日期、乙=節氣、丙=宜忌活動、丁=適栽作物與漁獲（標籤放角落外緣不遮字）
    almanac1: () => S(400, 290,
      `<rect x="6" y="6" width="388" height="278" rx="10" fill="#fff8e8" stroke="#b03a2e" stroke-width="3.2"/>` +
      // 甲：左上日期欄
      `<rect x="16" y="16" width="166" height="154" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="16" y="16" width="166" height="32" rx="4" fill="#c0392b"/><text x="108" y="38" font-size="16" font-weight="700" text-anchor="middle" fill="#fff">國曆 12月</text>` +
      `<text x="99" y="114" font-size="54" font-weight="800" text-anchor="middle" fill="#b03a2e">3</text>` +
      `<text x="99" y="138" font-size="14" font-weight="700" text-anchor="middle" fill="#444">星期六</text>` +
      `<text x="99" y="159" font-size="13" text-anchor="middle" fill="#7a4a12">農曆 十一月初十</text>` +
      lab(32, 32, '甲') +
      // 乙：右上節氣欄
      `<rect x="192" y="16" width="192" height="52" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="192" y="16" width="192" height="22" rx="4" fill="#fbe8e4"/><text x="276" y="32" font-size="13" font-weight="700" text-anchor="middle" fill="#922b21">節　氣</text>` +
      `<text x="288" y="57" font-size="16" font-weight="700" text-anchor="middle" fill="#333">小雪　・　大雪</text>` +
      lab(368, 32, '乙') +
      // 丙：中右宜忌活動欄
      `<rect x="192" y="76" width="192" height="94" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="202" y="88" width="24" height="24" rx="5" fill="#c0392b"/><text x="214" y="106" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">宜</text>` +
      `<text x="234" y="106" font-size="14" font-weight="700" fill="#2c241d">嫁娶 祭祀 開市</text>` +
      `<rect x="202" y="128" width="24" height="24" rx="5" fill="#4a4a4a"/><text x="214" y="146" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">忌</text>` +
      `<text x="234" y="146" font-size="14" fill="#4a4a4a">動土 安葬</text>` +
      lab(368, 92, '丙') +
      // 丁：底部作物與漁獲欄
      `<rect x="16" y="180" width="368" height="92" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="16" y="180" width="368" height="24" rx="4" fill="#fbe8e4"/><text x="190" y="197" font-size="13" font-weight="700" text-anchor="middle" fill="#922b21">本月適宜作物與漁獲</text>` +
      `<text x="28" y="228" font-size="14" fill="#2b4c24" font-weight="700">本月宜種：高麗菜、蘿蔔、茼蒿</text>` +
      `<text x="28" y="256" font-size="14" fill="#1e5378" font-weight="700">當令漁獲：烏魚、白帶魚</text>` +
      lab(368, 196, '丁')
    ),
    // 農民曆２：純 SVG <text> 排版（編號1=12/3日期, 2=12/3宜忌, 3=12/4日期, 4=南北適宜作物），完全不重疊
    almanac2: () => S(440, 300,
      `<rect x="6" y="6" width="428" height="288" rx="10" fill="#fff8e8" stroke="#b03a2e" stroke-width="3.2"/>` +
      // 左欄 12/3（編號1、2）
      `<rect x="16" y="16" width="198" height="172" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="16" y="16" width="198" height="50" rx="4" fill="#b83227"/>` +
      `<text x="124" y="38" font-size="16" font-weight="800" text-anchor="middle" fill="#fff">12月3日 星期六</text>` +
      `<text x="124" y="58" font-size="13" text-anchor="middle" fill="#ffe9c8">農曆 十一月初十</text>` +
      lab(32, 34, '1') +
      `<rect x="24" y="76" width="22" height="22" rx="4" fill="#c0392b"/><text x="35" y="92" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">宜</text>` +
      `<text x="52" y="92" font-size="13" font-weight="700" fill="#2b241e">嫁娶、納采、祭祀</text>` +
      `<text x="52" y="114" font-size="13" font-weight="700" fill="#2b241e">祈福、會親友、出行</text>` +
      `<rect x="24" y="138" width="22" height="22" rx="4" fill="#555"/><text x="35" y="154" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">忌</text>` +
      `<text x="52" y="154" font-size="13" fill="#444">動土、破土</text>` +
      lab(196, 170, '2') +
      // 右欄 12/4（編號3）
      `<rect x="226" y="16" width="198" height="172" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="226" y="16" width="198" height="50" rx="4" fill="#b83227"/>` +
      `<text x="314" y="38" font-size="16" font-weight="800" text-anchor="middle" fill="#fff">12月4日 星期日</text>` +
      `<text x="314" y="58" font-size="13" text-anchor="middle" fill="#ffe9c8">農曆 十一月十一</text>` +
      lab(406, 34, '3') +
      `<rect x="234" y="76" width="22" height="22" rx="4" fill="#c0392b"/><text x="245" y="92" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">宜</text>` +
      `<text x="262" y="92" font-size="13" font-weight="700" fill="#2b241e">裁衣、納財、掃舍</text>` +
      `<rect x="234" y="138" width="22" height="22" rx="4" fill="#555"/><text x="245" y="154" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">忌</text>` +
      `<text x="262" y="154" font-size="13" fill="#444">嫁娶、開市</text>` +
      // 下方作物欄（編號4）
      `<rect x="16" y="198" width="408" height="86" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="16" y="198" width="408" height="22" rx="4" fill="#fbe8e4"/><text x="208" y="214" font-size="12.5" font-weight="700" text-anchor="middle" fill="#922b21">各區適宜栽培作物</text>` +
      `<text x="28" y="246" font-size="14" font-weight="700" fill="#2b4c24">（臺灣北部）適宜栽培作物：甘藍、芥菜、蘿蔔</text>` +
      `<text x="28" y="271" font-size="14" font-weight="700" fill="#2b4c24">（臺灣南部）適宜栽培作物：番茄、洋蔥</text>` +
      lab(406, 214, '4')
    ),
    dehua: () => cal('德華的十二月行事曆', 2025, 12, { 19: '戶外\n教育', 27: '回爺爺家' }, { weekly: { 2: '畫畫課' } }),
    junxi: () => cal('2026年 俊熙的一月行事曆', 2026, 1, { 10: '社區\n打掃', 11: '全家\n爬山', 17: '學校\n運動會', 18: '外婆家', 23: '寒假\n開始', 24: '參訪臺中\n科博館', 25: '全家\n看電影' }),
    junhan: () => {
      const days = [
        ['一 11/10', ['上學']],
        ['二 11/11', ['上學', '游泳課']],
        ['三 11/12', ['上學']],
        ['四 11/13', ['上學', '圖書館']],
        ['五 11/14', ['上學']],
        ['六 11/15', ['買文具', '看電影']],
        ['日 11/16', ['幫忙顧', '家裡的店']]
      ];
      return S(468, 205,
        `<rect x="3" y="4" width="462" height="197" rx="12" fill="#fffdf7" stroke="#8a6d3b" stroke-width="2.2"/>` +
        `<rect x="3" y="4" width="462" height="36" rx="12" fill="#f4e6c8"/><rect x="3" y="26" width="462" height="14" fill="#f4e6c8"/>` +
        `<text x="234" y="28" font-size="17" text-anchor="middle" font-weight="800" fill="#4f3312">君漢的一週行事曆（11月）</text>` +
        days.map((d, i) => {
          const x = 10 + i * 64, we = i >= 5;
          return `<rect x="${x}" y="46" width="62" height="146" rx="7" fill="${we ? '#fef1f0' : '#fff'}" stroke="${we ? '#e8b6b2' : '#dfd6c7'}" stroke-width="1.4"/>` +
            `<rect x="${x}" y="46" width="62" height="24" rx="7" fill="${we ? '#f9d8d5' : '#efe7d6'}"/><rect x="${x}" y="60" width="62" height="10" fill="${we ? '#f9d8d5' : '#efe7d6'}"/>` +
            `<text x="${x + 31}" y="63" font-size="12" font-weight="800" text-anchor="middle" fill="${we ? '#c0392b' : '#4a3d2d'}">${d[0]}</text>` +
            d[1].map((item, k) => {
              const y = 80 + k * 48;
              return `<rect x="${x + 5}" y="${y}" width="52" height="38" rx="6" fill="${we ? '#fff7e6' : '#f4f8fc'}" stroke="${we ? '#e5c17b' : '#c6d8ea'}" stroke-width="1.2"/>` +
                `<text x="${x + 31}" y="${y + 23}" font-size="${item.length > 3 ? 11.2 : 12.5}" font-weight="700" text-anchor="middle" fill="#2c3e50">${item}</text>`;
            }).join('');
        }).join('')
      );
    },
    oct: () => cal('十月行事曆', 2025, 10, { 25: '運動會' }, { badges: { 10: '甲' } }),
  };
})();

// 題目元件：是非、單選、複選、填空、配合、排序、問答
const QZ = (() => {
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const norm = s => String(s).replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 65248)).replace(/[\s，。、！？「」（）()．.,!?:：;；"'～~\-—]/g, '').toLowerCase();
  const TYPE_NAME = { tf: '是非題', single: '選擇題', multi: '複選題', fill: '填空題', match: '配合題', order: '排序題', qa: '問答題' };
  const POWER = { tf: 1, single: 1.1, multi: 1.4, fill: 1.4, order: 1.5, match: 1.7, qa: 1.8 };

  function prep(q, bank) {
    const p = JSON.parse(JSON.stringify(q));
    if ((p.t === 'single' || p.t === 'multi') && !p.noshuf && !p.fixedOpts) {
      const idx = shuffle(p.o.map((_, i) => i));
      const ans = p.t === 'single' ? [p.a] : p.a;
      p.o = idx.map(i => q.o[i]);
      const na = ans.map(a => idx.indexOf(a));
      p.a = p.t === 'single' ? na[0] : na.sort((x, y) => x - y);
    }
    if (p.t === 'match') {
      const li = shuffle(p.left.map((_, i) => i));
      p.left = li.map(i => q.left[i]); p.a = li.map(i => q.a[i]);
      if (!p.right.some(r => /符合|○|╳/.test(r)) && p.right.length > 2) {
        const ri = shuffle(p.right.map((_, i) => i));
        p.right = ri.map(i => q.right[i]); p.a = p.a.map(a => ri.indexOf(a));
      }
    }
    if (p.t === 'order') {
      const si = shuffle(p.o.map((_, i) => i));
      p.o = si.map(i => q.o[i]); p.a = q.a.map(a => si.indexOf(a));
    }
    if (p.t === 'fill') {
      let chips = p.a.slice();
      const extra = (p.bank || []).slice();
      if (extra.length < 3 && bank) {
        const others = shuffle(bank.filter(b => b.t === 'fill' && b.act === q.act && b.id !== q.id).flatMap(b => b.a)).filter(w => !chips.includes(w) && w.length < 12);
        while (extra.length < Math.max(3, 6 - chips.length) && others.length) extra.push(others.pop());
      }
      p.chips = shuffle(chips.concat(extra.filter(w => !chips.includes(w))));
    }
    return p;
  }

  function answerText(p) {
    switch (p.t) {
      case 'tf': return p.a ? '○（正確）' : '╳（錯誤）';
      case 'single': return p.o[p.a];
      case 'multi': return p.a.map(i => p.o[i]).join('、');
      case 'fill': return p.a.join('、');
      case 'match': return p.left.map((l, i) => `${l} → ${p.right[p.a[i]]}`).join('<br>');
      case 'order': return p.a.map(i => p.o[i]).join(' → ');
      case 'qa': return p.ref || '';
    }
  }

  // 呈現題目；api.hint() 給提示；done({ok, ans})
  function render(box, q, done, bank) {
    const p = prep(q, bank);
    box.classList.remove('locked');
    let tries = 0, finished = false;
    const head = `<div class="qtype">${TYPE_NAME[p.t]}${p.lv ? `<span class="lv">${p.lv}</span>` : ''}${p.src === 'gen' ? '<span class="gen">延伸</span>' : ''}</div>`;
    const pass = p.pass ? `<div class="pass">${esc(p.pass)}</div>` : '';
    const fig = p.fig && FIG[p.fig] ? `<div class="figbox">${FIG[p.fig]()}</div>` : '';
    let stem = esc(p.q);
    if (p.t === 'fill') { let k = 0; stem = esc(p.q).replace(/＿＿/g, () => `<span class="blank" data-k="${k++}">　　</span>`); }
    box.innerHTML = `${head}${pass}${fig}<div class="stem">${stem}</div><div class="ans"></div><div class="qfoot"></div>`;
    const A = box.querySelector('.ans'), F = box.querySelector('.qfoot');
    const finish = ok => { if (finished) return; finished = true; box.classList.add('locked'); done({ ok, p }); };
    const submitBtn = (fn, label = '確定') => { F.innerHTML = `<button class="btn primary submit">${label}</button>`; F.querySelector('.submit').onclick = fn; };
    const api = { p, hint: () => false };

    if (p.t === 'tf') {
      A.innerHTML = `<div class="tfrow"><button class="opt tf" data-v="1">○ 對</button><button class="opt tf" data-v="0">╳ 錯</button></div>`;
      A.querySelectorAll('.opt').forEach(b => b.onclick = () => { const v = b.dataset.v === '1'; b.classList.add(v === p.a ? 'right' : 'wrong'); if (v !== p.a) A.querySelector(`[data-v="${p.a ? 1 : 0}"]`).classList.add('right'); finish(v === p.a); });
    }
    if (p.t === 'single') {
      A.innerHTML = p.o.map((o, i) => `<button class="opt" data-i="${i}"><b>${'ABCDEFG'[i]}</b>${esc(o)}</button>`).join('');
      A.querySelectorAll('.opt').forEach(b => b.onclick = () => { const i = +b.dataset.i; b.classList.add(i === p.a ? 'right' : 'wrong'); A.children[p.a].classList.add('right'); finish(i === p.a); });
      api.hint = () => { const wrong = [...A.children].filter((c, i) => i !== p.a && !c.disabled); const n = Math.max(1, Math.floor(wrong.length / 2)); shuffle(wrong).slice(0, n).forEach(c => { c.disabled = true; c.classList.add('gone'); }); return true; };
    }
    if (p.t === 'multi') {
      A.innerHTML = `<div class="tip">可以選很多個</div>` + p.o.map((o, i) => `<button class="opt chk" data-i="${i}"><b>${'ABCDEFGHI'[i]}</b>${esc(o)}</button>`).join('');
      const opts = [...A.querySelectorAll('.opt')];
      opts.forEach(b => b.onclick = () => b.classList.toggle('on'));
      submitBtn(() => {
        const sel = opts.filter(b => b.classList.contains('on')).map(b => +b.dataset.i);
        const ok = sel.length === p.a.length && sel.every(i => p.a.includes(i));
        opts.forEach((b, i) => { if (p.a.includes(i)) b.classList.add('right'); else if (b.classList.contains('on')) b.classList.add('wrong'); });
        F.innerHTML = ''; finish(ok);
      });
      api.hint = () => { const w = opts.filter((b, i) => !p.a.includes(i) && !b.disabled); if (!w.length) { const r = opts.find((b, i) => p.a.includes(i) && !b.classList.contains('on')); if (r) r.classList.add('on'); return !!r; } shuffle(w).slice(0, Math.max(1, Math.ceil(w.length / 2))).forEach(b => { b.disabled = true; b.classList.remove('on'); b.classList.add('gone'); }); return true; };
    }
    if (p.t === 'fill') {
      const blanks = [...box.querySelectorAll('.blank')], val = blanks.map(() => null);
      A.innerHTML = `<div class="tip">點下面的詞語填進空格，點空格可以取消</div><div class="chips">${p.chips.map((c, i) => `<button class="chip" data-i="${i}">${esc(c)}</button>`).join('')}</div>`;
      const chips = [...A.querySelectorAll('.chip')];
      const draw = () => { blanks.forEach((b, k) => { b.textContent = val[k] == null ? '　　' : p.chips[val[k]]; b.classList.toggle('filled', val[k] != null); }); chips.forEach((c, i) => c.disabled = val.includes(i)); };
      chips.forEach(c => c.onclick = () => { const k = val.indexOf(null); if (k < 0) return; val[k] = +c.dataset.i; draw(); });
      blanks.forEach((b, k) => b.onclick = () => { if (finished) return; val[k] = null; draw(); });
      submitBtn(() => {
        if (val.includes(null)) { toast('還有空格沒填喔'); return; }
        const res = val.map((v, k) => norm(p.chips[v]) === norm(p.a[k]));
        blanks.forEach((b, k) => { b.classList.add(res[k] ? 'right' : 'wrong'); if (!res[k]) b.textContent = `${p.chips[val[k]]}→${p.a[k]}`; });
        F.innerHTML = ''; finish(res.every(x => x));
      });
      api.hint = () => { const k = val.findIndex((v, k) => v == null || norm(p.chips[v]) !== norm(p.a[k])); if (k < 0) return false; const ci = p.chips.findIndex((c, i) => norm(c) === norm(p.a[k]) && !val.includes(i)); if (ci < 0) return false; val[k] = ci; draw(); blanks[k].classList.add('hinted'); return true; };
    }
    if (p.t === 'match') {
      const sel = p.left.map(() => null);
      A.innerHTML = `<div class="tip">每一列選一個答案</div>` + p.left.map((l, i) => `<div class="mrow" data-i="${i}"><div class="ml">${esc(l)}</div><div class="mr">${p.right.map((r, j) => `<button class="mchip" data-j="${j}">${esc(r)}</button>`).join('')}</div></div>`).join('');
      const rows = [...A.querySelectorAll('.mrow')];
      rows.forEach((row, i) => row.querySelectorAll('.mchip').forEach(b => b.onclick = () => { if (finished) return; sel[i] = +b.dataset.j; row.querySelectorAll('.mchip').forEach(x => x.classList.toggle('on', x === b)); }));
      submitBtn(() => {
        if (sel.includes(null)) { toast('還有沒配對的喔'); return; }
        let ok = true;
        rows.forEach((row, i) => { const good = sel[i] === p.a[i]; ok = ok && good; row.classList.add(good ? 'right' : 'wrong'); row.querySelectorAll('.mchip').forEach((x, j) => { if (j === p.a[i]) x.classList.add('right'); }); });
        F.innerHTML = ''; finish(ok);
      });
      api.hint = () => { const i = sel.findIndex((s, i) => s !== p.a[i]); if (i < 0) return false; sel[i] = p.a[i]; rows[i].querySelectorAll('.mchip').forEach((x, j) => x.classList.toggle('on', j === p.a[i])); rows[i].classList.add('hinted'); return true; };
    }
    if (p.t === 'order') {
      const seq = [];
      A.innerHTML = `<div class="tip">依照順序點選，點「重來」可以重排</div><div class="olist">${p.o.map((o, i) => `<button class="opt ord" data-i="${i}"><span class="num"></span>${esc(o)}</button>`).join('')}</div>`;
      const items = [...A.querySelectorAll('.ord')];
      const draw = () => items.forEach((b, i) => { const k = seq.indexOf(i); b.querySelector('.num').textContent = k < 0 ? '' : k + 1; b.classList.toggle('on', k >= 0); });
      items.forEach(b => b.onclick = () => { const i = +b.dataset.i; if (finished || seq.includes(i)) return; seq.push(i); draw(); });
      F.innerHTML = `<button class="btn reset">重來</button><button class="btn primary submit">確定</button>`;
      F.querySelector('.reset').onclick = () => { seq.length = 0; draw(); };
      F.querySelector('.submit').onclick = () => {
        if (seq.length < p.o.length) { toast('還沒排完喔'); return; }
        const ok = seq.every((v, k) => v === p.a[k]);
        items.forEach((b, i) => b.classList.add(seq.indexOf(i) === p.a.indexOf(i) ? 'right' : 'wrong'));
        F.innerHTML = ''; finish(ok);
      };
      api.hint = () => { let k = 0; while (k < seq.length && seq[k] === p.a[k]) k++; seq.length = k; if (k >= p.a.length) return false; seq.push(p.a[k]); draw(); return true; };
    }
    if (p.t === 'qa') {
      A.innerHTML = `<div class="tip">${p.open ? '說說你的想法，寫完按送出' : `用自己的話回答${p.need > 1 ? `，要寫出 ${p.need} 個重點` : ''}`}</div><textarea class="qa" rows="3" placeholder="在這裡輸入答案"></textarea><div class="qamsg"></div>`;
      const ta = A.querySelector('textarea'), msg = A.querySelector('.qamsg');
      const grade = s => { const n = norm(s); return p.keys.filter(g => g.some(k => n.includes(norm(k)))).length; };
      submitBtn(() => {
        const v = ta.value.trim();
        if (!v) { toast('先寫一點答案喔'); return; }
        if (p.open) { msg.innerHTML = `<div class="good">謝謝你的想法！</div><div class="ref">參考答案：${esc(p.ref)}</div>`; F.innerHTML = ''; ta.disabled = true; finish(v.length >= 2); return; }
        const hit = grade(v);
        if (hit >= p.need) { msg.innerHTML = `<div class="good">寫得好！</div><div class="ref">參考答案：${esc(p.ref)}</div>`; F.innerHTML = ''; ta.disabled = true; finish(true); return; }
        tries++;
        if (tries < 2) {
          const miss = p.keys.filter(g => !g.some(k => norm(v).includes(norm(k))));
          msg.innerHTML = `<div class="warn">還差一點${p.need > 1 ? `（寫到 ${hit} 個重點，要 ${p.need} 個）` : ''}。提示：可以想想「${esc(miss[0][0].slice(0, 1))}…」開頭的詞。再試一次！</div>`;
        } else { msg.innerHTML = `<div class="bad">參考答案：${esc(p.ref)}</div>`; F.innerHTML = ''; ta.disabled = true; finish(false); }
      }, '送出');
      api.hint = () => { const n = norm(ta.value); const miss = p.keys.find(g => !g.some(k => n.includes(norm(k)))); if (!miss) return false; msg.innerHTML = `<div class="warn">提示：其中一個重點是「${esc(miss[0])}」</div>`; return true; };
    }
    return api;
  }
  return { render, prep, answerText, shuffle, esc, POWER, TYPE_NAME, norm };
})();

