/**
 * 守鐘人：喚醒四時鐘 — 資料後端（Google Apps Script + 試算表）
 * 只存師生資料：班級、學生名冊、存檔、答題紀錄、設定。遊戲畫面與素材放在 GitHub Pages。
 * 部署：擴充功能 → Apps Script，貼上本檔 → 部署 → 網頁應用程式
 *       執行身分：我；存取權：所有人。第一次執行 setup() 建立工作表。
 *       把 /exec 網址填進 GitHub 上的 config.js。
 * 預設管理者帳號 admin、密碼 1234（登入老師後台後請立刻修改）。
 */
const SS = () => SpreadsheetApp.getActiveSpreadsheet();
const SHEETS = {
  Classes: ['id', 'name', 'status', 'maxCh', 'broadcast'],
  Students: ['id', 'classId', 'seat', 'nick', 'password', 'token', 'updated', 'summary'],
  Saves: ['id', 'updated', 'part1', 'part2', 'part3', 'part4', 'part5'],
  Answers: ['time', 'studentId', 'classId', 'qid', 'concept', 'ok', 'ctx'],
  Config: ['key', 'value'],
};
function setup() {
  Object.keys(SHEETS).forEach((n) => {
    let sh = SS().getSheetByName(n);
    if (!sh) sh = SS().insertSheet(n);
    if (sh.getLastRow() === 0) sh.appendRow(SHEETS[n]);
  });
  if (!cfg('adminPass')) setCfg('adminPass', '1234');
}
function sheet(n) {
  let sh = SS().getSheetByName(n);
  if (!sh) { setup(); sh = SS().getSheetByName(n); }
  return sh;
}
function rows(n) {
  const v = sheet(n).getDataRange().getValues();
  const h = v.shift();
  return v.map((r, i) => { const o = { _row: i + 2 }; h.forEach((k, j) => (o[k] = r[j])); return o; });
}
function writeRow(n, o) {
  const h = SHEETS[n], sh = sheet(n), vals = [h.map((k) => (o[k] == null ? '' : o[k]))];
  if (o._row) sh.getRange(o._row, 1, 1, h.length).setValues(vals); else sh.appendRow(vals[0]);
}
function cfg(k) { const r = rows('Config').find((x) => x.key === k); return r ? String(r.value) : ''; }
function setCfg(k, v) { const r = rows('Config').find((x) => x.key === k) || { key: k }; r.value = v; writeRow('Config', r); }
const tok = () => Utilities.getUuid().replace(/-/g, '');
const pw4 = () => String(Math.floor(1000 + Math.random() * 9000));
const clsOf = (id) => { const c = rows('Classes').find((x) => String(x.id) === String(id)); return c ? { id: c.id, name: c.name, status: c.status || 'OPEN', maxCh: c.maxCh === '' ? 5 : Number(c.maxCh), broadcast: c.broadcast || '' } : null; };

function loadSave(id) {
  const r = rows('Saves').find((x) => String(x.id) === String(id));
  if (!r) return null;
  return [r.part1, r.part2, r.part3, r.part4, r.part5].join('') || null;
}
function storeSave(id, json) {
  const r = rows('Saves').find((x) => String(x.id) === String(id)) || { id: id };
  const N = 45000;
  for (let i = 0; i < 5; i++) r['part' + (i + 1)] = json.slice(i * N, (i + 1) * N);
  r.updated = new Date();
  writeRow('Saves', r);
}
function studentByToken(t) {
  const s = rows('Students').find((x) => x.token && x.token === t);
  if (!s) throw new Error('登入已過期，請重新登入');
  return s;
}
function teacherCheck(t) {
  if (!t || t !== CacheService.getScriptCache().get('teacher')) throw new Error('老師登入已過期，請重新登入');
}

const API = {
  getClassList() {
    return { classes: rows('Classes').map((c) => ({ id: c.id, name: c.name })) };
  },
  login(p) {
    const s = rows('Students').find((x) => String(x.classId) === String(p.classId) && Number(x.seat) === Number(p.seat));
    if (!s) throw new Error('找不到這個座號');
    if (String(s.password) !== String(p.password)) throw new Error('密碼不對');
    s.token = tok();
    writeRow('Students', s);
    return { token: s.token, student: { id: s.id, nick: s.nick }, cls: clsOf(s.classId), save: loadSave(s.id) };
  },
  resume(p) {
    const s = studentByToken(p.token);
    return { token: s.token, student: { id: s.id, nick: s.nick }, cls: clsOf(s.classId), save: loadSave(s.id) };
  },
  saveGame(p) {
    let s;
    try { s = studentByToken(p.token); } catch (e) { return { kicked: 1 }; }
    storeSave(s.id, p.save || '');
    s.updated = new Date();
    s.summary = JSON.stringify(p.summary || {});
    writeRow('Students', s);
    const ans = (p.answers || []).map((a) => [new Date(a.t || Date.now()), s.id, s.classId, a.qid, a.concept, a.ok, a.ctx]);
    if (ans.length) sheet('Answers').getRange(sheet('Answers').getLastRow() + 1, 1, ans.length, 7).setValues(ans);
    return { ok: 1, cls: clsOf(s.classId) };
  },
  teacherLogin(p) {
    if (p.user !== 'admin' || String(p.pass) !== cfg('adminPass')) throw new Error('帳號或密碼不對');
    const t = tok();
    CacheService.getScriptCache().put('teacher', t, 21600);
    return { token: t };
  },
  teacherSetPass(p) { teacherCheck(p.token); if (!p.pass || String(p.pass).length < 4) throw new Error('密碼至少 4 個字'); setCfg('adminPass', p.pass); return { ok: 1 }; },
  teacherData(p) {
    teacherCheck(p.token);
    const classes = rows('Classes').map((c) => clsOf(c.id));
    const classId = p.classId || (classes[0] && classes[0].id) || '';
    const students = rows('Students').filter((s) => String(s.classId) === String(classId)).map((s) => {
      let sm = {};
      try { sm = JSON.parse(s.summary || '{}'); } catch (e) {}
      return Object.assign({ id: s.id, seat: s.seat, nick: s.nick, updated: s.updated ? Utilities.formatDate(new Date(s.updated), 'Asia/Taipei', 'MM/dd HH:mm') : '' }, sm);
    }).sort((a, b) => Number(a.seat) - Number(b.seat));
    const ans = rows('Answers').filter((a) => String(a.classId) === String(classId));
    const wrong = {}, concepts = {};
    ans.forEach((a) => {
      concepts[a.concept] = concepts[a.concept] || [0, 0];
      concepts[a.concept][Number(a.ok) ? 0 : 1]++;
      if (!Number(a.ok)) { const k = a.qid; wrong[k] = wrong[k] || { qid: a.qid, c: a.concept, n: 0 }; wrong[k].n++; }
    });
    const wrongTop = Object.values(wrong).sort((a, b) => b.n - a.n).slice(0, 20);
    return { classId: classId, classes: classes, students: students, wrongTop: wrongTop, concepts: concepts };
  },
  teacherSaveClass(p) {
    teacherCheck(p.token);
    const c = p.cls || {};
    if (!c.id) throw new Error('請填班級代碼');
    const r = rows('Classes').find((x) => String(x.id) === String(c.id)) || {};
    Object.assign(r, { id: c.id, name: c.name || c.id, status: c.status || 'OPEN', maxCh: c.maxCh == null ? 5 : c.maxCh, broadcast: c.broadcast || '' });
    writeRow('Classes', r);
    return { ok: 1 };
  },
  teacherImport(p) {
    teacherCheck(p.token);
    const classId = String(p.classId || '').trim();
    if (!classId) throw new Error('請填班級代碼');
    if (!clsOf(classId)) writeRow('Classes', { id: classId, name: classId, status: 'OPEN', maxCh: 5, broadcast: '' });
    const all = rows('Students');
    const out = [];
    (p.rows || []).forEach(([seat, nick]) => {
      let s = all.find((x) => String(x.classId) === classId && Number(x.seat) === Number(seat));
      if (!s) s = { id: classId + '-' + String(seat).padStart(2, '0'), classId: classId, seat: Number(seat) };
      s.nick = nick;
      if (!s.password || p.reset) s.password = pw4();
      writeRow('Students', s);
      out.push({ classId: classId, seat: s.seat, nick: s.nick, password: s.password });
    });
    return { accounts: out };
  },
  teacherResetPw(p) {
    teacherCheck(p.token);
    const s = rows('Students').find((x) => String(x.id) === String(p.studentId));
    if (!s) throw new Error('找不到學生');
    s.password = pw4(); s.token = '';
    writeRow('Students', s);
    return { password: s.password };
  },
  teacherResetSave(p) {
    teacherCheck(p.token);
    storeSave(p.studentId, '');
    const s = rows('Students').find((x) => String(x.id) === String(p.studentId));
    if (s) { s.summary = ''; writeRow('Students', s); }
    return { ok: 1 };
  },
};

function handle(body) {
  const p = typeof body === 'string' ? JSON.parse(body) : body;
  const f = API[p.action];
  if (!f) return { error: '未知的動作：' + p.action };
  const lock = LockService.getScriptLock();
  const write = /^(login|saveGame|teacher)/.test(p.action);
  if (write && !lock.tryLock(8000)) return { busy: 1 };
  try { return f(p); } catch (e) { return { error: e.message }; } finally { if (write) lock.releaseLock(); }
}
function doPost(e) {
  return ContentService.createTextOutput(JSON.stringify(handle(e.postData.contents))).setMimeType(ContentService.MimeType.JSON);
}
// 遊戲畫面放在 GitHub Pages；這裡只當資料後端（Google 試算表）。
// 直接用瀏覽器打開 /exec 網址，會看到後端狀態，可確認部署成功。
function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, app: '守鐘人：喚醒四時鐘 資料後端', sheets: Object.keys(SHEETS) }))
    .setMimeType(ContentService.MimeType.JSON);
}
