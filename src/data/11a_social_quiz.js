// 社會科題目元件（填空、配合、排序、問答）與題目插圖，沿用《守鐘人》原本的元件
// 題目用圖（重新繪製的示意圖，取代題本照片）
const FIG = (() => {
  const S = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="fig" font-family="sans-serif">${body}</svg>`;
  const lab = (x, y, t, c = '#c0392b') => `<g><circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${c}" stroke-width="2.5"/><text x="${x}" y="${y + 5}" font-size="15" text-anchor="middle" fill="${c}" font-weight="bold">${t}</text></g>`;
  const WK = ['日', '一', '二', '三', '四', '五', '六'];
  function cal(title, y, m, marks = {}, opt = {}) {
    const first = new Date(y, m - 1, 1).getDay(), days = new Date(y, m, 0).getDate();
    const cw = 52, ch = 40, ox = 6, oy = 52;
    let b = `<rect x="2" y="2" width="${cw * 7 + 8}" height="${oy + ch * 6 + 8}" rx="8" fill="#fffdf6" stroke="#8a6d3b" stroke-width="2"/>`;
    b += `<text x="${(cw * 7 + 12) / 2}" y="26" font-size="18" text-anchor="middle" font-weight="bold" fill="#5a3e1b">${title}</text>`;
    WK.forEach((w, i) => b += `<text x="${ox + i * cw + cw / 2}" y="46" font-size="13" text-anchor="middle" fill="${i == 0 || i == 6 ? '#c0392b' : '#555'}">${w}</text>`);
    for (let d = 1; d <= days; d++) {
      const idx = first + d - 1, cx = ox + (idx % 7) * cw, cy = oy + Math.floor(idx / 7) * ch;
      const wk = idx % 7, mk = marks[d] || (opt.weekly && opt.weekly[wk]);
      b += `<rect x="${cx + 1}" y="${cy + 1}" width="${cw - 2}" height="${ch - 2}" rx="4" fill="${mk ? '#fff1c9' : (wk == 0 || wk == 6) ? '#fdecea' : '#fff'}" stroke="#ddd"/>`;
      b += `<text x="${cx + 5}" y="${cy + 14}" font-size="12" fill="${wk == 0 || wk == 6 ? '#c0392b' : '#333'}">${d}</text>`;
      if (mk) mk.split('\n').forEach((l, k) => b += `<text x="${cx + cw / 2}" y="${cy + 26 + k * 11}" font-size="${l.length > 4 ? 8.5 : 10}" text-anchor="middle" fill="#7a4a00">${l}</text>`);
    }
    return S(cw * 7 + 12, oy + ch * 6 + 12, b);
  }
  const house = (x, y, w, h, c = '#b5651d') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#5b3a1a"/>`;
  const arcadeRow = (x, y, n, w = 46, h = 50) => {
    let b = '';
    for (let i = 0; i < n; i++) b += `<path d="M${x + i * w} ${y + h} v-${h - 14} q${w / 2} -18 ${w} 0 v${h - 14}" fill="#f3e6d0" stroke="#7a4b2a" stroke-width="2"/>`;
    return b;
  };
  return {
    oldstreet: () => S(340, 210, `<rect width="340" height="210" fill="#dff1ff"/>` +
      `<rect x="0" y="150" width="340" height="60" fill="#c9c2b6"/>` +
      `<path d="M20 70 L80 40 L140 70 Z" fill="#c0392b"/><rect x="34" y="70" width="92" height="60" fill="#e8a33d"/><rect x="66" y="94" width="28" height="36" fill="#7a2e12"/>` +
      house(170, 50, 160, 80, '#d38c5b') + `<rect x="170" y="44" width="160" height="10" fill="#7a4b2a"/>` + arcadeRow(170, 100, 4, 40, 50) +
      lab(80, 28, '甲') + lab(150, 182, '乙') + lab(250, 140, '丙')),
    shophouse: () => S(260, 230, `<rect width="260" height="230" fill="#eef7ff"/>` +
      house(40, 30, 180, 80, '#d9a066') + `<rect x="70" y="50" width="30" height="34" fill="#9fd3ff" stroke="#5b3a1a"/><rect x="150" y="50" width="30" height="34" fill="#9fd3ff" stroke="#5b3a1a"/>` +
      house(40, 110, 180, 80, '#c98c52') + `<rect x="80" y="130" width="100" height="60" fill="#8a5a2b"/><text x="130" y="165" font-size="14" fill="#fff" text-anchor="middle">店面</text>` +
      `<rect x="20" y="104" width="220" height="10" fill="#7a4b2a"/>` + `<rect x="24" y="114" width="10" height="86" fill="#b0563a"/><rect x="226" y="114" width="10" height="86" fill="#b0563a"/>` +
      `<rect x="20" y="198" width="220" height="16" fill="#e2d6c3"/>` +
      lab(130, 22, '甲') + lab(60, 150, '乙') + lab(130, 214, '丙')),
    arcade: () => S(320, 180, `<rect width="320" height="180" fill="#fff"/>` +
      `<g fill="none" stroke="#333" stroke-width="2"><path d="M10 40 H310"/><path d="M10 30 H310"/>${[20, 90, 160, 230, 300].map(x => `<path d="M${x} 40 V160"/><path d="M${x - 6} 160 h12"/>`).join('')}` +
      `${[20, 90, 160, 230].map(x => `<path d="M${x} 70 q35 -28 70 0"/>`).join('')}<path d="M10 160 H310"/><path d="M40 160 L80 110 L240 110 L280 160" stroke-dasharray="4 4"/></g>` +
      `<text x="160" y="176" font-size="11" text-anchor="middle" fill="#666">（青維的素描）</text>`),
    woodcal: () => {
      let b = `<rect x="10" y="20" width="300" height="130" rx="10" fill="#c79a5b" stroke="#6b4a1f" stroke-width="3"/>`;
      const ic = ['M40 60 a12 12 0 1 0 18 0', 'M90 80 v-30 m-8 10 l8 -10 l8 10', 'M140 50 a6 6 0 1 0 0.1 0 M140 62 v20 m-10 -12 h20', 'M180 70 q12 -16 24 0 q12 16 24 0', 'M250 55 l10 -10 l10 10 l-10 30 z'];
      ic.forEach(d => b += `<path d="${d}" fill="none" stroke="#3b2510" stroke-width="3"/>`);
      for (let i = 0; i < 14; i++) b += `<path d="M${30 + i * 19} 135 l7 -14 l7 14 z" fill="#3b2510"/>`;
      return S(320, 170, b + `<text x="160" y="166" font-size="11" text-anchor="middle" fill="#555">木板上刻著符號，下方一排三角形</text>`);
    },
    mooncard: () => S(240, 220, `<rect x="10" y="10" width="220" height="200" rx="14" fill="#1d2b53" stroke="#e8c26a" stroke-width="4"/>` +
      `<circle cx="160" cy="70" r="36" fill="#fff3b0"/><circle cx="70" cy="160" r="26" fill="#d58a3a" stroke="#8a5220" stroke-width="3"/><path d="M58 160 h24 M70 148 v24" stroke="#8a5220" stroke-width="2"/>` +
      `<circle cx="150" cy="165" r="24" fill="#b7d65a"/><path d="M150 141 l4 -8" stroke="#4a7a1a" stroke-width="3"/>`),
    zongzi: () => S(260, 170, `<ellipse cx="130" cy="140" rx="110" ry="20" fill="#e6e6e6" stroke="#999"/>` +
      [[80, 120], [150, 120], [115, 95]].map(([x, y]) => `<path d="M${x - 30} ${y + 15} L${x} ${y - 30} L${x + 30} ${y + 15} Z" fill="#5c9e3a" stroke="#2f5e1a" stroke-width="2"/><path d="M${x - 22} ${y} h44" stroke="#c9a46a" stroke-width="3"/>`).join('') +
      `<path d="M120 40 q5 -14 0 -26 M135 40 q5 -14 0 -26" stroke="#bbb" fill="none" stroke-width="2"/>`),
    splash: () => S(300, 180, `<rect width="300" height="180" fill="#e8f6ff"/>` +
      [[70, 110, '#e67e22'], [150, 100, '#8e44ad'], [230, 110, '#16a085']].map(([x, y, c]) => `<circle cx="${x}" cy="${y - 38}" r="14" fill="#f1c27d"/><rect x="${x - 14}" y="${y - 24}" width="28" height="44" rx="8" fill="${c}"/><rect x="${x - 6}" y="${y + 20}" width="12" height="30" fill="#555"/>`).join('') +
      `<path d="M95 80 q25 -30 45 -5 M175 75 q25 -30 40 5" fill="none" stroke="#3498db" stroke-width="4" stroke-dasharray="6 5"/>` +
      `<circle cx="120" cy="60" r="4" fill="#3498db"/><circle cx="200" cy="58" r="4" fill="#3498db"/><circle cx="110" cy="72" r="3" fill="#3498db"/>`),
    almanac1: () => S(300, 230, `<rect x="5" y="5" width="290" height="220" rx="6" fill="#fff8e6" stroke="#b03a2e" stroke-width="3"/>` +
      `<rect x="15" y="15" width="120" height="90" fill="#fff" stroke="#b03a2e"/><text x="75" y="55" font-size="26" text-anchor="middle" fill="#b03a2e" font-weight="bold">12月</text><text x="75" y="88" font-size="30" text-anchor="middle" fill="#b03a2e">3日</text>` +
      `<rect x="145" y="15" width="140" height="40" fill="#fff" stroke="#b03a2e"/><text x="215" y="41" font-size="16" text-anchor="middle">大雪　小雪</text>` +
      `<rect x="145" y="62" width="140" height="80" fill="#fff" stroke="#b03a2e"/><text x="160" y="85" font-size="14" fill="#b03a2e">宜</text><text x="180" y="85" font-size="12">嫁娶 祭祀 開市</text><text x="160" y="120" font-size="14">忌</text><text x="180" y="120" font-size="12">動土 安葬</text>` +
      `<rect x="15" y="150" width="270" height="65" fill="#fff" stroke="#b03a2e"/><text x="25" y="175" font-size="12">本月宜種：高麗菜、蘿蔔、茼蒿</text><text x="25" y="200" font-size="12">漁獲：烏魚、白帶魚</text>` +
      lab(28, 30, '甲') + lab(278, 22, '乙') + lab(278, 72, '丙') + lab(270, 162, '丁')),
    almanac2: () => S(330, 250, `<rect x="5" y="5" width="320" height="240" rx="6" fill="#fff8e6" stroke="#b03a2e" stroke-width="3"/>` +
      [['12月3日 星期六', '農曆十一月初十', '宜：嫁娶 納采 祭祀 祈福 會親友 出行', '忌：動土 破土'], ['12月4日 星期日', '農曆十一月十一', '宜：裁衣 納財 掃舍', '忌：嫁娶 開市']].map((d, i) => {
        const x = 15 + i * 155;
        return `<rect x="${x}" y="15" width="145" height="150" fill="#fff" stroke="#b03a2e"/><text x="${x + 72}" y="40" font-size="15" text-anchor="middle" fill="#b03a2e" font-weight="bold">${d[0]}</text><text x="${x + 72}" y="62" font-size="12" text-anchor="middle">${d[1]}</text>` +
          `<foreignObject x="${x + 6}" y="74" width="134" height="88"><div xmlns="http://www.w3.org/1999/xhtml" style="font-size:12px;line-height:1.5">${d[2]}<br/>${d[3]}</div></foreignObject>`;
      }).join('') +
      `<rect x="15" y="172" width="300" height="64" fill="#fff" stroke="#b03a2e"/><text x="25" y="194" font-size="12">（臺灣北部）適宜栽培作物：甘藍、芥菜、蘿蔔</text><text x="25" y="220" font-size="12">（臺灣南部）適宜栽培作物：番茄、洋蔥</text>` +
      lab(28, 30, '1') + lab(70, 120, '2') + lab(300, 30, '3') + lab(300, 186, '4')),
    dehua: () => cal('德華的十二月行事曆', 2025, 12, { 19: '戶外\n教育', 27: '回爺爺家' }, { weekly: { 2: '畫畫課' } }),
    junxi: () => cal('俊熙的一月行事曆', 2026, 1, { 10: '社區\n打掃', 11: '全家\n爬山', 17: '學校\n運動會', 18: '外婆家', 23: '寒假\n開始', 24: '參訪臺中\n科博館', 25: '全家\n看電影' }),
    junhan: () => S(380, 150, `<rect x="2" y="2" width="376" height="146" rx="8" fill="#fffdf6" stroke="#8a6d3b" stroke-width="2"/><text x="190" y="24" font-size="16" text-anchor="middle" font-weight="bold">君漢的一週行事曆（國曆11月）</text>` +
      [['一 11/10', '上學'], ['二 11/11', '上學\n游泳課'], ['三 11/12', '上學'], ['四 11/13', '上學\n圖書館'], ['五 11/14', '上學'], ['六 11/15', '買文具\n看電影'], ['日 11/16', '幫忙顧\n家裡的店']].map((d, i) => {
        const x = 8 + i * 52, we = i >= 5;
        return `<rect x="${x}" y="34" width="50" height="108" rx="4" fill="${we ? '#fdecea' : '#fff'}" stroke="#ddd"/><text x="${x + 25}" y="52" font-size="11" text-anchor="middle" fill="${we ? '#c0392b' : '#333'}">${d[0]}</text>` + d[1].split('\n').map((l, k) => `<text x="${x + 25}" y="${78 + k * 16}" font-size="11" text-anchor="middle">${l}</text>`).join('');
      }).join('')),
    oct: () => cal('十月行事曆', 2025, 10, { 10: '甲', 25: '運動會' }),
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

