/* Песни .show: сайт берёт и сохраняет песни в этой папке Google Диска.
   Код из четырёх цифр задаётся на самом сайте при первом входе.
   Забыли код: выберите вверху функцию sbrosKoda и нажмите «Выполнить». */
var PAPKA = 'ВПИШИТЕ_КОД_ПАПКИ';

function sbrosKoda() { P().deleteProperty('KOD'); P().deleteProperty('KEY'); P().deleteProperty('MISS'); shows().getName(); }
function P() { return PropertiesService.getScriptProperties(); }
function shows() {
  var f = DriveApp.getFolderById(PAPKA), s = f.getFoldersByName('Shows');
  return s.hasNext() ? s.next() : f;
}
function doGet() { return ContentService.createTextOutput('ok'); }
function doPost(e) {
  var r;
  try { r = run(JSON.parse(e.postData.contents)); } catch (x) { r = { e: 'err', m: String(x).slice(0, 200) }; }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}
function newKey(k) {
  var t = Utilities.getUuid() + Utilities.getUuid();
  P().setProperties({ KOD: k, KEY: t }); P().deleteProperty('MISS');
  return { t: t };
}
/* десять ошибок подряд закрывают ввод кода на час */
function tryKod(k) {
  var m = JSON.parse(P().getProperty('MISS') || '{"n":0,"t":0}'), now = Date.now();
  if (m.n >= 10 && now - m.t < 3600000) return { e: 'wait', s: Math.ceil((m.t + 3600000 - now) / 60000) };
  if (k === P().getProperty('KOD')) { P().deleteProperty('MISS'); return null; }
  P().setProperty('MISS', JSON.stringify({ n: m.n >= 10 ? 1 : m.n + 1, t: now }));
  return { e: 'kod' };
}
function run(q) {
  var good = /^\d{4}$/, kod = P().getProperty('KOD'), bad;
  if (q.a === 'info') return { kod: !!kod };
  if (q.a === 'set' || q.a === 'in' || q.a === 'new-kod') {
    var lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      kod = P().getProperty('KOD');
      if (q.a === 'set') return kod ? { e: 'have' } : good.test(q.k) ? newKey(q.k) : { e: 'kod' };
      if (!kod) return { e: 'none' };
      if ((bad = tryKod(q.k))) return bad;
      if (q.a === 'in') return { t: P().getProperty('KEY') };
      return good.test(q.n) ? newKey(q.n) : { e: 'kod' };
    } finally { lock.releaseLock(); }
  }
  if (!kod || !q.t || q.t !== P().getProperty('KEY')) return { e: 'key' };
  var dir = shows(), id = dir.getId();
  function mine(i) {
    var f = DriveApp.getFileById(i), p = f.getParents();
    while (p.hasNext()) if (p.next().getId() === id) return f;
    throw new Error('Файл не из папки песен');
  }
  function text(f) { return f.getBlob().getDataAsString('UTF-8'); }
  if (q.a === 'list') {
    var out = [], it = dir.getFiles(), f;
    while (it.hasNext()) { f = it.next(); if (/^[^.].*\.show$/i.test(f.getName())) out.push({ i: f.getId(), n: f.getName(), m: f.getLastUpdated().getTime() }); }
    return { l: out };
  }
  if (q.a === 'get') return { l: q.i.slice(0, 30).map(function (i) { try { return { i: i, x: text(mine(i)) }; } catch (x) { return { i: i, e: 1 }; } }) };
  var l2 = LockService.getScriptLock(); l2.waitLock(20000);
  try {
    if (q.a === 'del') { mine(q.i).setTrashed(true); return { ok: 1 }; }
    if (q.a === 'put' || q.a === 'add') {
      var s = JSON.parse(q.x), name = String(q.n).replace(/[\\\/:*?"<>|]/g, ' ').slice(0, 150);
      if (!Array.isArray(s) || s.length !== 2 || !s[1].slides || !s[1].layouts || !/\.show$/.test(name)) return { e: 'bad' };
      var g;
      if (q.a === 'put') {
        try { g = mine(q.i); } catch (x) { return { e: 'gone' }; }
        if (g.isTrashed()) return { e: 'gone' };
        if (text(g) !== q.o) return { e: 'old' };
        copy(g);
        g.setContent(q.x);
      }
      if (!g || g.getName() !== name) {
        var base = name, k = 2, same;
        while ((same = dir.getFilesByName(name)).hasNext()) { if (g && same.next().getId() === g.getId()) break; name = base.replace(/\.show$/, ' (' + (k++) + ').show'); }
        if (g) g.setName(name); else g = dir.createFile(name, q.x, 'application/json');
      }
      return { i: g.getId(), n: name, m: DriveApp.getFileById(g.getId()).getLastUpdated().getTime() };
    }
  } finally { l2.releaseLock(); }
  return { e: 'what' };
}
/* прежний вид песни остаётся в папке «Копии с сайта» */
function copy(f) {
  var top = DriveApp.getFolderById(PAPKA), c = top.getFoldersByName('Копии с сайта'), to = c.hasNext() ? c.next() : top.createFolder('Копии с сайта');
  f.makeCopy(f.getName().replace(/\.show$/, '') + ', ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH-mm-ss') + '.show', to);
}
