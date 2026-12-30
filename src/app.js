'use strict';
/* ==========================================================================
   Экраны и действия. Данные и формат лежат в format.js, хранение в store.js.
   ========================================================================== */
var MONTHS = ['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'];
var ACCENTS = [['blue','Синий','#2B4BDB'],['plum','Сливовый','#8A35A8'],['amber','Янтарный','#B06A0A'],['graphite','Графитовый','#59617A']];
var SAMPLE_TR = 'Утро над горами\n\nКуплет 1\n[#1]\nУтро встаёт над горами,\nСвет разливается вновь.\n[#2:eng]\nMorning rises over the mountains,\nLight is pouring out again.\n\nПрипев\n[#1]\nПой, моё сердце, пой,\nПусть этот день придёт с тобой.\n[#2:eng]\nSing, my heart, sing,\nLet this day arrive with you.\n';
var SAMPLE = 'Весенний рассвет\n\nКуплет 1\nAm        F\nТает снег на склонах гор,\nC         G\nРучьи бегут во двор.\n\nПрипев:\nВесна, весна идёт,\nИ сердце вновь поёт.\n\nКуплет 2\nПтицы вернулись домой,\nНебо звенит синевой.\n\nПрипев';

function I(n){
  var p = {
    search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    select:'<rect x="3.5" y="4" width="7" height="7" rx="2"/><path d="M14.5 7.5H21M14.5 16.5H21"/><path d="M4 16.5l2.3 2.3L10.5 14.5"/>',
    more:'<circle cx="12" cy="5.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="18.5" r="1.2"/>',
    back:'<path d="M14.5 5.5L8 12l6.5 6.5"/>',
    edit:'<path d="M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19z"/><path d="M14 6.5l3.5 3.5"/>',
    trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5"/>',
    share:'<path d="M12 15V4M8 7.5L12 3.5l4 4"/><path d="M6 11.5H5v8.5h14v-8.5h-1"/>',
    down:'<path d="M12 4v11M8 11.5l4 4 4-4"/><path d="M5 19.5h14"/>',
    imp:'<path d="M12 14V3.5M8 10l4 4 4-4"/><path d="M4.5 14.5v5h15v-5"/>',
    x:'<path d="M6 6l12 12M18 6L6 18"/>',
    up:'<path d="M6.5 14.5L12 9l5.5 5.5"/>',
    dn:'<path d="M6.5 9.5L12 15l5.5-5.5"/>',
    copy:'<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5v-3a1 1 0 00-1-1h-9a1 1 0 00-1 1v9a1 1 0 001 1h3"/>',
    box:'<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
    folder:'<path d="M3.5 7a1.5 1.5 0 011.5-1.5h4l2 2.5h8A1.5 1.5 0 0120.5 9.5v8A1.5 1.5 0 0119 19H5a1.5 1.5 0 01-1.5-1.5z"/>',
    undo:'<path d="M9 6.5L4.5 11 9 15.5"/><path d="M5 11h9.5a4.5 4.5 0 010 9H11"/>',
    redo:'<path d="M15 6.5l4.5 4.5-4.5 4.5"/><path d="M19 11H9.5a4.5 4.5 0 000 9H13"/>',
    note:'<path d="M9 18V5.5l10-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    list:'<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.5" cy="6.5" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="17.5" r="1"/>',
    link:'<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    moon:'<path d="M19.5 14.2A8 8 0 019.8 4.5a8 8 0 109.7 9.7z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v1.8M12 19.2V21M3 12h1.8M19.2 12H21M5.6 5.6l1.3 1.3M17.1 17.1l1.3 1.3M18.4 5.6l-1.3 1.3M6.9 17.1l-1.3 1.3"/>',
    lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/>',
    paste:'<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3.5h6V5M9 11h6M9 15h4"/>'
  };
  return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p[n] + '</svg>';
}
function esc(s){return String(s == null ? '' : s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function fmt(ts){var d = new Date(ts);return d.getDate() + ' ' + MONTHS[d.getMonth()] + (d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : '') + ', ' + String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');}
function plural(n,a,b,c){var m = n % 100, k = n % 10;return n + ' ' + (m > 10 && m < 20 ? c : k === 1 ? a : k > 1 && k < 5 ? b : c);}
function safeName(t){return String(t || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim();}

/* ---------- состояние ---------- */
var S = {screen:'list',songs:[],lists:[],q:'',mode:'blocks',sort:'name',sel:null,cur:null,curList:null,from:'list',reorder:false,accent:'blue',per:2,store:'mem',draft:null,sheet:null,dialog:null,lastExport:0,shared:null,trash:null};
var app = document.getElementById('app'), toastEl = document.getElementById('toast');
var lastSheet = '', toastT = 0, lpT = 0, lpFired = false, ready = false, guard = false;
var IN_FRAME = (function(){try{return window.top !== window.self;}catch(e){return true;}})();

function song(id){for(var i = 0;i < S.songs.length;i++) if(S.songs[i].id === id) return S.songs[i];return null;}
function listOf(id){for(var i = 0;i < S.lists.length;i++) if(S.lists[i].id === id) return S.lists[i];return null;}
function listSongs(l){return l.ids.map(song).filter(Boolean);}
function labels(s){
  var tot = {}, cnt = {}, out = {};
  s.parts.forEach(function(p){tot[p.g] = (tot[p.g] || 0) + 1;});
  s.parts.forEach(function(p){cnt[p.g] = (cnt[p.g] || 0) + 1;out[p.id] = gOf(p.g).n + (tot[p.g] > 1 ? ' (' + cnt[p.g] + ')' : '');});
  return out;
}
function firstLine(s){for(var i = 0;i < s.parts.length;i++){if(s.parts[i].g !== 'intro' && s.parts[i].text.trim()) return s.parts[i].text.trim().split('\n')[0];}return s.parts[0] ? s.parts[0].text.split('\n')[0] : '';}
/* После любой правки песня перечитывается из своего файла: на экране то же, что уйдёт во FreeShow. */
function settle(s){
  withRaw(s);
  var r = fromShow(s.id,s.raw,''), keepEmpty = s.parts.filter(function(p){return !String(p.text || '').trim() && !r.parts.some(function(x){return x.id === p.id;});});
  s.parts = r.parts.concat(keepEmpty);s.order = r.order;
  if(r.trLang) s.trLang = r.trLang;else delete s.trLang;
  return s;
}

/* ---------- запись в браузер ---------- */
var saved = {songs:new Map(),kv:{}}, persistT = 0;
function draftForSave(){
  var d = S.draft;
  if(!d) return null;
  var o = {};
  Object.keys(d).forEach(function(k){if(k !== 'hist' && k !== 'redo' && k !== 'raw') o[k] = d[k];});
  return o;
}
function persist(){
  clearTimeout(persistT);persistT = 0;
  if(!ready) return;
  var puts = [], dels = [], seen = {}, kv = {};
  S.songs.forEach(function(s){seen[s.id] = 1;if(saved.songs.get(s.id) !== s) puts.push(s);});
  saved.songs.forEach(function(_,id){if(!seen[id]) dels.push(id);});
  var cur = {lists:S.lists,prefs:{mode:S.mode,sort:S.sort,accent:S.accent,per:S.per,lastExport:S.lastExport},draft:draftForSave()};
  if(DISK.st.on) cur.disk = DISK.save();
  Object.keys(cur).forEach(function(k){var j = JSON.stringify(cur[k]);if(saved.kv[k] !== j){kv[k] = JSON.parse(j);saved.kv[k] = j;}});
  if(!puts.length && !dels.length && !Object.keys(kv).length) return;
  puts.forEach(function(s){saved.songs.set(s.id,s);});
  dels.forEach(function(id){saved.songs.delete(id);});
  DB.save(puts,dels,kv).catch(function(){
    puts.forEach(function(s){saved.songs.delete(s.id);});
    Object.keys(kv).forEach(function(k){delete saved.kv[k];});
    toast('Не получилось записать в память браузера. Сделайте экспорт, чтобы не потерять правки.');
  });
}
function persistSoon(){if(!persistT) persistT = setTimeout(persist,700);}

/* ---------- экраны ---------- */
function hl(text,q){
  var t = esc(text);
  if(!q) return t;
  var i = text.toLowerCase().indexOf(q);
  if(i < 0) return t;
  return esc(text.slice(0,i)) + '<mark>' + esc(text.slice(i,i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
}
function visible(){
  var q = S.q.trim().toLowerCase();
  var list = S.songs.filter(function(s){
    if(!q) return true;
    return (s.name + '\n' + s.parts.map(function(p){return p.text + (p.tr ? '\n' + p.tr.join('\n') : '');}).join('\n')).toLowerCase().indexOf(q) >= 0;
  });
  list.sort(S.sort === 'new' ? function(a,b){return b.modified - a.modified;} : function(a,b){return a.name.localeCompare(b.name,'ru');});
  return list;
}
function rowsHTML(){
  var q = S.q.trim().toLowerCase(), list = visible(), sel = S.sel;
  if(!list.length) return '<p class="none">' + (S.songs.length ? 'Ничего не нашлось. Проверьте слово или сотрите поиск.' : DISK.st.on ? (DISK.st.s === 'load' ? 'Песни появятся здесь.' : DISK.st.s === 'err' ? 'Песни ещё не загружены.' : 'В папке на Диске песен пока нет.') : 'Песен пока нет.') + '</p>';
  var let0 = '';
  return list.map(function(s){
    var line = firstLine(s), ch = s.name.trim().charAt(0).toLocaleUpperCase('ru'), top = '';
    /* буквы только в полном списке по алфавиту */
    if(!q && S.sort === 'name' && list.length > 12){
      if(!/[^\s\d!-\/:-@«»„“”]/.test(ch)) ch = '0–9';
      if(ch !== let0){let0 = ch;top = '<h3 class="let">' + esc(ch) + '</h3>';}
    }
    if(q && s.name.toLowerCase().indexOf(q) < 0){
      s.parts.some(function(p){return (p.text + (p.tr ? '\n' + p.tr.join('\n') : '')).split('\n').some(function(l){if(l.toLowerCase().indexOf(q) >= 0){line = l;return true;}return false;});});
    }
    var on = sel && sel.indexOf(s.id) >= 0;
    return top + '<button type="button" class="row" data-act="' + (sel ? 'toggle' : 'open') + '" data-id="' + esc(s.id) + '"' + (sel ? ' aria-pressed="' + (on ? 'true' : 'false') + '"' : '') + '>' +
      (sel ? '<span class="cb">' + I('check') + '</span>' : '') +
      '<span class="row-main"><span class="row-t">' + hl(s.name,q) + '</span><span class="row-l">' + hl(line,q) + '</span></span></button>';
  }).join('');
}
/* строка о Диске над списком; когда всё сверено, её нет */
function diskLine(){
  var d = DISK.st, w = S.songs.filter(function(s){return s.wait;}).length;
  if(!d.on) return '';
  if(d.s === 'load') return '<p class="dline">' + (d.total ? 'Загружаю с Google Диска: ' + d.done + ' из ' + d.total : 'Сверяю с Google Диском…') + '</p>';
  if(d.s === 'err') return '<p class="dline bad"><span>' + (d.net ? 'Google Диск не ответил как надо.' : 'Нет связи с Google Диском.') + (w ? ' Не отправлено правок: ' + w + '.' : '') + '</span><button type="button" class="tbtn" data-act="disk-go">Повторить</button></p>';
  return w ? '<p class="dline">Сохраняю на Диск: ' + w + '</p>' : '';
}
/* обновить список, не трогая поле поиска и открытые окна */
function refresh(){
  if(!ready || shut() || S.screen !== 'list' || S.dialog) return;
  var rows = document.getElementById('rows'), line = document.getElementById('dstat'), n = app.querySelector('.bar h2 small');
  if(!rows || !line){if(!S.sheet) render();return;}
  rows.innerHTML = rowsHTML();line.innerHTML = diskLine();if(n) n.textContent = S.songs.length;
}
function listHTML(){
  var sel = S.sel, n = sel ? sel.length : 0, vis = visible();
  var allOn = sel && vis.length && vis.every(function(s){return sel.indexOf(s.id) >= 0;});
  var bar = sel
    ? '<header class="bar back"><button type="button" class="ib" data-act="sel-off" aria-label="Закончить выбор">' + I('x') + '</button><h2>Выбрано: ' + n + '</h2><button type="button" class="tbtn" data-act="sel-all">' + (allOn ? 'Снять все' : 'Выбрать все') + '</button></header>'
    : '<header class="bar"><h2>Песни<small>' + S.songs.length + '</small></h2>' + themeBtn() + '<button type="button" class="ib" data-act="sel-on" aria-label="Выбрать несколько песен">' + I('select') + '</button><button type="button" class="ib" data-act="menu" aria-label="Импорт, экспорт и хранение">' + I('more') + '</button></header>';
  return bar +
    '<div class="body"><div class="tools"><label class="search">' + I('search') + '<span class="sr">Поиск по песням</span><input id="q" type="search" autocomplete="off" placeholder="Название или строка из песни" value="' + esc(S.q) + '"></label>' +
    '<div class="seg" role="group" aria-label="Порядок списка"><button type="button" data-act="sort" data-v="name" aria-pressed="' + (S.sort === 'name') + '">По алфавиту</button><button type="button" data-act="sort" data-v="new" aria-pressed="' + (S.sort === 'new') + '">Недавно изменённые</button></div></div>' +
    '<div id="dstat">' + diskLine() + '</div><div class="rows" id="rows">' + rowsHTML() + '</div></div>' +
    (sel
      ? '<footer class="selbar"><button type="button" class="btn grow" data-act="addto"' + (n ? '' : ' disabled') + '>' + I('list') + 'В список</button><button type="button" class="btn pri grow" data-act="export"' + (n ? '' : ' disabled') + '>' + I('share') + 'Экспорт</button><button type="button" class="btn dng" data-act="del-ask" aria-label="Удалить выбранные"' + (n ? '' : ' disabled') + '>' + I('trash') + '</button></footer>'
      : '<button type="button" class="fab up" data-act="add">' + I('plus') + 'Песня</button>' + tabsHTML('list'));
}
function tabsHTML(a){
  return '<nav class="tabs" aria-label="Разделы"><button type="button" data-act="tab" data-v="list"' + (a === 'list' ? ' aria-current="page"' : '') + '>' + I('note') + 'Песни</button><button type="button" data-act="tab" data-v="sets"' + (a === 'sets' ? ' aria-current="page"' : '') + '>' + I('list') + 'Списки</button></nav>';
}
function setsHTML(){
  return '<header class="bar"><h2>Списки<small>' + S.lists.length + '</small></h2>' + themeBtn() + '</header><div class="body"><div class="rows">' +
    (S.lists.length ? S.lists.map(function(l){var n = listSongs(l).length;return '<button type="button" class="row" data-act="set-open" data-id="' + esc(l.id) + '"><span class="row-main"><span class="row-t">' + esc(l.name || 'Без названия') + '</span><span class="row-s">' + plural(n,'песня','песни','песен') + ', изменён ' + fmt(l.modified) + '</span></span></button>';}).join('')
      : '<p class="none">Списков пока нет. Соберите песни для службы или встречи и отправьте их одной ссылкой.</p>') +
    '</div></div><button type="button" class="fab up" data-act="set-new">' + I('plus') + 'Список</button>' + tabsHTML('sets');
}
function setHTML(){
  var l = listOf(S.curList);
  if(!l) return setsHTML();
  var songs = listSongs(l), n = songs.length;
  return '<header class="bar back"><button type="button" class="ib" data-act="to-sets" aria-label="Назад к спискам">' + I('back') + '</button><span style="flex:1"></span><button type="button" class="ib" data-act="set-menu" aria-label="Файл списка и удаление">' + I('more') + '</button></header>' +
    '<div class="body"><div class="setbox"><label class="sr" for="set-name">Название списка</label><input id="set-name" class="setname" value="' + esc(l.name) + '" autocomplete="off" placeholder="Название списка"><p class="sub">' + plural(n,'песня','песни','песен') + ', идут в этом порядке</p></div>' +
    (n ? songs.map(function(s,i){
      return '<div class="rowwrap"><button type="button" class="row" data-act="open-in-set" data-id="' + esc(s.id) + '"><span class="num">' + (i + 1) + '</span><span class="row-main"><span class="row-t">' + esc(s.name) + '</span>' + (firstLine(s) ? '<span class="row-s">' + esc(firstLine(s)) + '</span>' : '') + '</span></button>' +
        (S.reorder ? '<button type="button" class="ib" data-act="s-up" data-i="' + i + '" aria-label="Поднять выше"' + (i ? '' : ' disabled') + '>' + I('up') + '</button><button type="button" class="ib" data-act="s-dn" data-i="' + i + '" aria-label="Опустить ниже"' + (i < n - 1 ? '' : ' disabled') + '>' + I('dn') + '</button><button type="button" class="ib" data-act="s-del" data-i="' + i + '" aria-label="Убрать из списка">' + I('x') + '</button>' : '') + '</div>';
    }).join('') : '<p class="none">В списке пока пусто.</p>') +
    '<div class="pad"><button type="button" class="btn wide" data-act="set-pick">' + I('plus') + 'Добавить песни</button></div></div>' +
    '<footer class="selbar"><button type="button" class="btn pri grow" data-act="set-link"' + (n ? '' : ' disabled') + '>' + I('link') + 'Поделиться ссылкой</button><button type="button" class="btn line" data-act="set-reorder"' + (n ? '' : ' disabled') + '>' + (S.reorder ? 'Готово' : 'Порядок') + '</button></footer>';
}
/* страница для того, кто открыл ссылку на список */
function sharedHTML(){
  var sh = S.shared;
  if(!sh) return listHTML();
  var songs = sh.songs;
  return '<header class="bar"><h2>Список песен</h2><button type="button" class="tbtn" data-act="shared-x">' + (LOCK.locked() ? 'Войти' : S.songs.length ? 'К моим песням' : 'Закрыть') + '</button></header>' +
    '<div class="body"><div class="shared"><div><h3>' + esc(sh.name || 'Без названия') + '</h3><p class="sub">' + plural(songs.length,'песня','песни','песен') + '</p></div>' +
    '<ol class="slist">' + songs.map(function(s,i){return '<li><span class="num">' + (i + 1) + '</span><span><b>' + esc(s.name) + '</b><span>' + esc(firstLine(s)) + '</span></span></li>';}).join('') + '</ol>' +
    '<div class="stack"><button type="button" class="btn pri wide" data-act="shared-dl" data-v="project">' + I('down') + 'Скачать для FreeShow</button><button type="button" class="btn line wide" data-act="shared-dl" data-v="show">Скачать песни по одной</button>' + (LOCK.locked() ? '' : '<button type="button" class="btn wide" data-act="shared-add">' + I('plus') + 'Добавить в мои песни</button>') + '</div>' +
    '<p class="hint">«Скачать для FreeShow» даёт один файл .project со всеми песнями в этом порядке. В FreeShow его открывают через импорт. В ссылке едут только слова и перевод, оформление слайдов FreeShow поставит своё.</p></div></div>';
}
function pickButtons(){
  return '<div class="stack"><button type="button" class="btn pri wide" data-act="pick-files">' + I('imp') + 'Выбрать файлы .show</button>' +
    '<button type="button" class="btn line wide" data-act="pick-folder">' + I('folder') + 'Выбрать папку целиком</button></div>' +
    '<p class="hint">Если телефон не даёт выбрать папку, откройте её и отметьте в ней все файлы. Подойдут файлы .show, .project и песни OpenSong.</p>';
}
function firstHTML(){
  return '<header class="bar"><h2>Песни</h2>' + themeBtn() + '<button type="button" class="ib" data-act="menu" aria-label="Импорт, цвет и хранение">' + I('more') + '</button></header><div class="body"><div class="first">' +
    '<div class="pile" aria-hidden="true"><i></i><i></i><i></i></div>' +
    '<h3>Здесь будут ваши песни</h3><p>Возьмите файлы из папки Shows в FreeShow и добавьте их сюда. Потом их можно править и отправлять обратно.</p>' +
    pickButtons() + '<div class="stack"><button type="button" class="btn wide" data-act="paste">' + I('paste') + 'Вставить текст песни</button><button type="button" class="btn line wide" data-act="new">' + I('plus') + 'Написать песню с нуля</button></div>' +
    '<p class="hint">Файлы никуда не отправляются. Песни хранятся в этом браузере, на этом устройстве.</p></div></div>';
}
function songHTML(){
  var s = song(S.cur);
  if(!s) return listHTML();
  var lab = labels(s), byId = {};
  s.parts.forEach(function(p){byId[p.id] = p;});
  return '<header class="bar back"><button type="button" class="ib" data-act="to-list" aria-label="Назад к списку">' + I('back') + '</button><span style="flex:1"></span>' +
    '<button type="button" class="ib" data-act="edit" aria-label="Править песню">' + I('edit') + '</button><button type="button" class="ib" data-act="song-menu" aria-label="Экспорт, копия, удаление">' + I('more') + '</button></header>' +
    '<div class="body"><article class="song"><div><h3>' + esc(s.name) + '</h3>' + (s.trLang && s.parts.some(function(p){return p.tr;}) ? '<p class="sub">С переводом: ' + esc(langName(s.trLang).toLowerCase()) + '</p>' : '') + '</div>' +
    '<div><p class="cap">Порядок показа</p><div class="order">' + s.order.map(function(id){var p = byId[id];return p ? '<span class="chip" style="--g:' + gOf(p.g).c + '"><i class="dot"></i>' + esc(lab[id]) + '</span>' : '';}).join('') + '</div></div>' +
    '<div class="parts">' + s.parts.filter(function(p){return p.text.trim();}).map(function(p){return '<section class="part" style="--g:' + gOf(p.g).c + '"><h4><i class="dot"></i>' + esc(lab[p.id]) + '</h4><div class="sls">' + slidesOf(p).map(function(t,i){return '<div class="sl"><p class="slide">' + esc(t) + '</p>' + (p.tr && p.tr[i] ? '<p class="slide tr">' + esc(p.tr[i]) + '</p>' : '') + '</div>';}).join('') + '</div></section>';}).join('') + '</div>' +
    '<p class="filefoot">Файл: ' + esc(fileName(s)) + '<br>Изменена ' + fmt(s.modified) + '</p></article></div>';
}

/* ---------- правка блоками ---------- */
function partsFromBlocks(d){
  var np = [], used = {}, order = d.order.slice();
  d.bl.forEach(function(b){if(!b.t.trim()) return;if(b.g === 'cont' && np.length){np[np.length - 1].text += '\n\n' + b.t;np[np.length - 1].tr.push(b.tr || '');}else np.push({g:b.g === 'cont' ? 'verse' : b.g,text:b.t,tr:[b.tr || '']});});
  np.forEach(function(p){if(!p.tr.some(Boolean)) delete p.tr;});
  var old = d.parts.filter(function(p){return p.text.trim();}), empty = d.isNew ? [] : d.parts.filter(function(p){return !p.text.trim();});
  np.forEach(function(p){for(var q = 0;q < old.length;q++) if(!used[q] && old[q].text === p.text && old[q].g === p.g){used[q] = 1;p.id = old[q].id;break;}});
  var free = old.filter(function(_,q){return !used[q];}), f = 0;
  np.forEach(function(p,i){
    if(p.id) return;
    if(f < free.length){p.id = free[f++].id;return;}
    p.id = uid();
    var prev = i ? np[i - 1].id : null, o2 = [], hit = false;
    if(prev === null){order.unshift(p.id);return;}
    order.forEach(function(id){o2.push(id);if(id === prev){o2.push(p.id);hit = true;}});
    order = hit ? o2 : order.concat([p.id]);
  });
  var gone = free.slice(f).map(function(p){return p.id;});
  d.order = order.filter(function(id){return gone.indexOf(id) < 0;});
  d.parts = np.concat(empty);
}
function textFromParts(d){
  d.bl = [];
  d.parts.forEach(function(p){if(p.text.trim()) slidesOf(p).forEach(function(t,i){d.bl.push({t:t,g:i ? 'cont' : p.g,tr:(p.tr && p.tr[i]) || ''});});});
  if(!d.bl.length) d.bl = [{t:'',g:'verse'}];
}
/* Одинаковые новые блоки склеиваются в одну часть с повтором в порядке показа.
   Части, которые уже были в файле, не трогаются: файл остаётся каким был. */
function dedupe(d){
  var seen = {}, map = {}, orig = d.origIds || [];
  d.parts = d.parts.filter(function(p){
    var k = p.g + '\u0001' + p.text + '\u0001' + (p.tr || []).join('\u0002');
    if(p.text.trim() && seen[k] && orig.indexOf(p.id) < 0){map[p.id] = seen[k];return false;}
    if(!seen[k]) seen[k] = p.id;
    return true;
  });
  d.order = d.order.map(function(id){return map[id] || id;});
}
var TAGS = ['verse','Verse 2','Verse 3','chorus','pre_chorus','bridge','End','intro','outro','tag','break'];
/* правится один блок: у него пунктир, кнопки частей и поля; остальные стоят готовым текстом */
function actOf(d){return d.bl.length === 1 && !d.bl[0].t.trim() ? 0 : d.act >= 0 && d.act < d.bl.length ? d.act : -1;}
function setAct(i){
  var d = S.draft, box = document.getElementById('blk-list'), body = app.querySelector('.body');
  if(!d || !box || actOf(d) === i) return;
  var el = box.children[i], top = el && el.getBoundingClientRect().top;
  d.act = i;
  [].forEach.call(box.children,function(b,k){b.classList.toggle('on',k === actOf(d));});
  fitAll();
  /* блок выше сложился: держим нажатый на том же месте */
  if(el && body) body.scrollTop += el.getBoundingClientRect().top - top;
}
/* поле всегда по высоте текста, и длинные строки видны целиком */
function fit(t){t.style.height = 'auto';if(t.scrollHeight) t.style.height = t.scrollHeight + t.offsetHeight - t.clientHeight + 'px';}
function fitAll(){if(S.screen === 'edit') [].forEach.call(app.querySelectorAll('.blk-text,.blk-tr,.tx'),fit);}
function blkEditHTML(d){
  var tot = {}, cnt = {}, head = 'verse', act = actOf(d), num = 1;
  d.bl.forEach(function(b,i){if(!(b.g === 'cont' && i > 0)) tot[b.g] = (tot[b.g] || 0) + 1;});
  return d.bl.map(function(b,i){
    var cont = b.g === 'cont' && i > 0, name;
    if(!cont){head = b.g;cnt[head] = (cnt[head] || 0) + 1;num = 1;}
    else num++;
    name = gOf(head).n + (tot[head] > 1 ? ' (' + cnt[head] + ')' : '') + (cont ? ', слайд ' + num : '');
    var list = (i ? ['cont'] : []).concat(TAGS), cur = cont ? 'cont' : b.g;
    if(list.indexOf(cur) < 0) list.unshift(cur);
    return '<div class="blk' + (cont ? ' cont' : '') + (i === act ? ' on' : '') + '" data-act="blk-on" data-i="' + i + '" style="--g:' + gOf(head).c + '">' +
      '<div class="blk-top"><span class="blk-name"><i class="dot"></i>' + esc(name) + '</span><button type="button" class="ib b-edit" data-act="blk-on" data-i="' + i + '" aria-label="Править блок ' + (i + 1) + '">' + I('edit') + '</button><button type="button" class="ib b-del" data-act="blk-del" data-i="' + i + '" aria-label="Удалить блок ' + (i + 1) + '">' + I('trash') + '</button><button type="button" class="tbtn b-done" data-act="blk-off">Готово</button></div>' +
      '<div class="gchips" role="group" aria-label="Что это за блок">' + list.map(function(x){return '<button type="button" class="gchip" data-act="blk-g" data-i="' + i + '" data-v="' + esc(x) + '" aria-pressed="' + (x === cur) + '">' + esc(x === 'cont' ? 'Без тега' : gOf(x).n) + '</button>';}).join('') + '</div>' +
      '<label class="sr" for="bt-' + i + '">Слова, блок ' + (i + 1) + '</label><textarea id="bt-' + i + '" class="blk-text" data-bt="' + i + '" rows="' + b.t.split('\n').length + '" placeholder="Слова">' + esc(b.t) + '</textarea>' +
      (d.trOn ? '<label class="sr" for="tt-' + i + '">Перевод, блок ' + (i + 1) + '</label><textarea id="tt-' + i + '" class="blk-tr" data-tt="' + i + '" rows="' + (b.tr || '').split('\n').length + '" placeholder="Перевод: ' + esc(langName(d.trLang).toLowerCase()) + '">' + esc(b.tr || '') + '</textarea>' : '') + '</div>';
  }).join('');
}
/* ---------- правка одним текстом ----------
   base: части до начала правки текста. Каждый раз разбираем от них, чтобы слайды файла узнавались
   и после того, как весь текст вырезали и вставили обратно. */
function retext(d){if(d.mode !== 'text') return;d.tx = toTagged(d.bl,d.trLang);d.base = {parts:clone(d.parts),order:d.order.slice()};}
function setMode(d,m){d.mode = m;S.mode = m;d.act = -1;if(m === 'text'){partsFromBlocks(d);textFromParts(d);retext(d);}else{delete d.tx;delete d.base;}}
function applyText(d,v){
  var b = d.base || {parts:[],order:[]}, r = parseTagged(v,{noTitle:true}), had = {}, same = false, any = false;
  d.tx = v;d.parts = clone(b.parts);d.order = b.order.slice();
  d.parts.forEach(function(p){if(p.text.trim()){had[p.g + '\u0001' + slidesOf(p).map(normText).join('\u0002')] = 1;any = true;}});
  d.bl = r.bl.filter(function(b){return !b.ref;});
  if(!d.bl.length) d.bl = [{t:'',g:'verse'}];
  if(r.lang) d.trLang = r.lang;
  if(r.tr) d.trOn = true;
  partsFromBlocks(d);
  d.parts.forEach(function(p){if(had[p.g + '\u0001' + slidesOf(p).map(normText).join('\u0002')]) same = true;});
  /* вставили другую песню: прежний порядок показа к ней не относится */
  if(any && !same) d.order = [];
  /* части идут в тексте в том же порядке, что d.parts; тег без слов ставит в показ повтор */
  var k = -1, lastId = null, heads = [];
  r.bl.forEach(function(b){
    if(b.g === 'cont' && k >= 0) return;
    if(!b.ref && !b.t.trim()) return;
    var id;
    if(b.ref) heads.forEach(function(h){if(h.g === b.g) id = h.id;});
    else{id = d.parts[++k].id;heads.push({g:b.g,id:id});}
    if(any && !same) d.order.push(id);
    else if(b.ref) d.order.splice(d.order.lastIndexOf(lastId) + 1,0,id);
    lastId = id;
  });
  d.dirty = true;
}
function txHTML(d){
  if(d.tx == null) retext(d);
  return '<div class="gchips tags" role="group" aria-label="Вставить тег">' + TAGS.map(function(x){return '<button type="button" class="gchip" data-act="tag-ins" data-v="' + esc(gOf(x).en) + '"><i class="dot" style="--g:' + gOf(x).c + '"></i>' + esc(gOf(x).n) + '</button>';}).join('') + '</div>' +
    '<label class="sr" for="tx">Текст песни с тегами</label><textarea id="tx" class="tx" spellcheck="false" placeholder="[Verse]\nСлова первого слайда\n\nСлова второго слайда\n\n[Chorus]\nСлова…">' + esc(d.tx) + '</textarea>' +
    '<p class="hint" style="margin-top:8px">[Verse], [Chorus] начинают часть. Пустая строка начинает следующий слайд. Перевод: [#1] над словами, [#2:' + esc(d.trLang) + '] над переводом.</p>';
}
function ordHTML(d){
  var lab = labels(d), byId = {}, withText = d.parts.filter(function(p){return p.text.trim();});
  d.parts.forEach(function(p){byId[p.id] = p;});
  return '<div class="order">' + (d.order.length ? d.order.map(function(id,i){var p = byId[id];return p ? '<button type="button" class="chip" style="--g:' + gOf(p.g).c + '" data-act="o-del" data-i="' + i + '" aria-label="Убрать из порядка: ' + esc(lab[id]) + '"><i class="dot"></i>' + esc(lab[id]) + '<b aria-hidden="true">×</b></button>' : '';}).join('') : '<span class="hint">Порядок пуст. Добавьте части кнопками ниже.</span>') + '</div>' +
    (withText.length ? '<p class="hint" style="margin:10px 0 8px">Добавить в конец. Одну часть можно ставить несколько раз.</p><div class="order">' + withText.map(function(p){return '<button type="button" class="chip add" style="--g:' + gOf(p.g).c + '" data-act="o-add" data-id="' + esc(p.id) + '"><b aria-hidden="true">+</b>' + esc(lab[p.id]) + '</button>';}).join('') + '</div>' : '');
}
function editHTML(){
  var d = S.draft;
  return '<header class="bar back"><button type="button" class="ib" data-act="edit-x" aria-label="Закрыть без сохранения">' + I('x') + '</button><h2>' + (d.isNew ? 'Новая песня' : 'Правка песни') + '</h2><button type="button" class="ib" id="btn-undo" data-act="undo" aria-label="Отменить последнее действие"' + (d.hist && d.hist.length ? '' : ' disabled') + '>' + I('undo') + '</button><button type="button" class="ib" id="btn-redo" data-act="redo" aria-label="Вернуть отменённое"' + (d.redo && d.redo.length ? '' : ' disabled') + '>' + I('redo') + '</button><button type="button" class="tbtn" data-act="save">Сохранить</button></header>' +
    '<div class="body"><form class="edit" id="edit-form" novalidate>' +
    '<div class="field"><label for="f-name">Название</label><input id="f-name" data-f="name" value="' + esc(d.name) + '" autocomplete="off"' + (d.err ? ' aria-invalid="true" aria-describedby="f-name-err"' : '') + '>' + (d.err ? '<span class="err" id="f-name-err">Напишите название песни</span>' : '') + '</div>' +
    '<div><div class="caprow"><p class="cap">Слова</p><button type="button" class="tbtn" data-act="tx-copy">Скопировать всё</button></div>' +
      '<div class="seg two-seg" role="group" aria-label="Как править слова"><button type="button" data-act="mode" data-v="blocks" aria-pressed="' + (d.mode !== 'text') + '">По блокам</button><button type="button" data-act="mode" data-v="text" aria-pressed="' + (d.mode === 'text') + '">Текст с тегами</button></div>' +
      (d.mode === 'text' ? txHTML(d) :
      '<div class="trrow"><button type="button" class="tgl" data-act="tr-toggle" aria-pressed="' + !!d.trOn + '"><i></i>Перевод</button>' +
      (d.trOn ? '<label class="sr" for="tr-lang">Язык перевода</label><select id="tr-lang">' + LANGS.concat(LANGS.some(function(l){return l[0] === d.trLang;}) ? [] : [[d.trLang,d.trLang]]).map(function(l){return '<option value="' + esc(l[0]) + '"' + (l[0] === d.trLang ? ' selected' : '') + '>' + esc(l[1]) + '</option>';}).join('') + '</select>' : '') + '</div>' +
      (d.trOn ? '<p class="hint" id="tr-note" style="margin:-4px 0 10px">Перевод вписывается и правится руками, под словами каждого блока.</p>' : '') +
      '<div class="blks" id="blk-list">' + blkEditHTML(d) + '</div>' +
      '<p class="hint" style="margin-top:8px">Нажмите на блок, чтобы его править. Два раза Enter начинают новый блок. Чтобы склеить блок с верхним, сотрите в самом его начале.</p>') +
      '<div class="splitrow"><span class="hint">Разбить на слайды по</span><div class="seg" role="group" aria-label="Строк на слайд">' + [2,3,4].map(function(n){return '<button type="button" data-act="split-all" data-v="' + n + '" aria-label="По ' + n + ' строки">' + n + '</button>';}).join('') + '</div><span class="hint">строки</span></div></div>' +
    '<div><p class="cap">Порядок показа</p><div id="ord-box">' + ordHTML(d) + '</div></div>' +
    '<p class="hint">Шрифты, цвета, фон и другие сведения из файла остаются как были. Здесь меняются только название, слова, перевод и порядок.</p>' +
    '</form></div>';
}

/* ---------- вход по коду ---------- */
var gate = {v:'',note:'',busy:false,mode:'',first:''}, gateT = 0;
/* код принят скриптом: ключ и отпечаток кода остаются на устройстве, чтобы входить и без интернета */
function enter(code,t){return LOCK.make(code).then(function(k){DISK.setKey(t);LOCK.setOwn(k);LOCK.open();});}
function askDisk(){
  gate.mode = 'ask';
  DISK.call({a:'info'}).then(function(r){gate.mode = r.kod === true ? 'in' : r.kod === false ? 'set' : 'net';},function(){gate.mode = 'net';}).then(render);
}
function padHTML(v,off){
  var d = off ? ' disabled' : '';
  return '<div class="dots" role="status" aria-label="Введено цифр: ' + v.length + ' из 4">' + [0,1,2,3].map(function(i){return '<i' + (i < v.length ? ' class="on"' : '') + '></i>';}).join('') + '</div>' +
    '<div class="keys">' + [1,2,3,4,5,6,7,8,9].map(function(n){return '<button type="button" data-act="key" data-v="' + n + '"' + d + '>' + n + '</button>';}).join('') +
    '<span></span><button type="button" data-act="key" data-v="0"' + d + '>0</button><button type="button" class="soft" data-act="key" data-v="del" aria-label="Стереть цифру"' + d + '>' + I('back') + '</button></div>';
}
function gateHTML(){
  var w = LOCK.wait(), far = DISK.st.on && !(LOCK.active() && DISK.key());
  if(far && !gate.mode) askDisk();
  if(far && (gate.mode === 'ask' || gate.mode === 'net')) return '<div class="body"><div class="gate"><span class="gate-i">' + I('lock') + '</span>' +
    (gate.mode === 'ask' ? '<p class="hint" role="status">Открываю…</p>' : '<h2>Нет связи</h2><p class="hint" role="status">Google Диск не отвечает. Проверьте интернет.</p><button type="button" class="btn pri" data-act="gate-go">Повторить</button>') + '</div></div>';
  var set = far && gate.mode === 'set';
  clearTimeout(gateT);
  if(w) gateT = setTimeout(render,1000);
  return '<div class="body"><div class="gate">' + themeBtn() + '<span class="gate-i">' + I('lock') + '</span><h2>' + (set ? (gate.first ? 'Повторите код' : 'Придумайте код') : 'Введите код') + '</h2><p class="hint" role="status">' +
    (w ? 'Пять ошибок подряд. Подождите ' + w + ' с.' : esc(gate.note || (gate.busy ? 'Проверяю…' : set ? (gate.first ? 'Те же четыре цифры ещё раз.' : 'Четыре цифры. Их будут вводить все, кто открывает сайт.') : 'Четыре цифры, чтобы открыть песни.'))) + '</p>' + padHTML(gate.v,gate.busy || w > 0) + '</div></div>';
}
function press(k){
  var sh = S.sheet, onGate = shut(), o = onGate ? gate : sh;
  if(!o || o.busy || (onGate && LOCK.wait())) return;
  o.note = '';
  if(k === 'del') o.v = (o.v || '').slice(0,-1);
  else if((o.v || '').length < 4) o.v = (o.v || '') + k;
  if(o.v.length < 4) return;
  var code = o.v;
  if(onGate && DISK.st.on && !(LOCK.active() && DISK.key())){
    if(gate.mode === 'set' && !gate.first){gate.first = code;gate.v = '';return;}
    if(gate.mode === 'set' && gate.first !== code){gate.first = '';gate.v = '';gate.note = 'Коды не совпали. Придумайте код заново.';return;}
    if(gate.mode !== 'set' && gate.mode !== 'in') return;
    gate.busy = true;
    DISK.call({a:gate.mode,k:code}).then(function(a){
      if(a.t) return enter(code,a.t).then(function(){gate.mode = '';});
      if(a.e === 'wait') gate.note = 'Слишком много ошибок. Попробуйте через ' + a.s + ' мин.';
      else if(a.e === 'kod'){LOCK.miss();gate.note = 'Код не подошёл. Попробуйте ещё раз.';}
      else gate.mode = '';
    }).catch(function(){gate.note = 'Нет связи с Google Диском. Попробуйте ещё раз.';}).then(function(){gate.busy = false;gate.v = '';gate.first = '';render();if(!LOCK.locked()) DISK.sync();});
    return;
  }
  if(onGate){
    gate.busy = true;
    LOCK.check(code).then(function(ok){
      gate.busy = false;gate.v = '';
      if(ok){LOCK.open();DISK.sync();}else{LOCK.miss();gate.note = 'Код не подошёл. Попробуйте ещё раз.';}
      render();
    },function(){gate.busy = false;gate.v = '';gate.note = 'Проверить код не получилось. Обновите страницу.';render();});
    return;
  }
  if(!sh.first){sh.first = code;sh.v = '';return;}
  if(sh.first !== code){sh.first = '';sh.v = '';sh.note = 'Коды не совпали. Придумайте код заново.';return;}
  sh.busy = true;
  LOCK.make(code).then(function(key){
    if(!LOCK.shared()) LOCK.setOwn(key);
    if(S.sheet === sh){S.sheet = {type:'kod',step:'done',key:key};render();}
  },function(){if(S.sheet === sh) S.sheet = null;render();toast('Задать код не получилось');});
}
function shut(){return S.screen !== 'shared' && LOCK.locked();}

/* ---------- окна снизу ---------- */
function sheetWrap(title,body,foot){
  var key = S.sheet.type + (S.sheet.step || ''), cls = key === lastSheet ? '' : ' in';
  lastSheet = key;
  return '<button type="button" class="scrim" data-act="sheet-x" aria-label="Закрыть окно" tabindex="-1"></button><section class="sheet' + cls + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="grab"></div>' +
    '<header class="sh-h"><h3>' + esc(title) + '</h3><button type="button" class="ib" data-act="sheet-x" aria-label="Закрыть">' + I('x') + '</button></header><div class="sh-b">' + body + '</div>' + (foot ? '<footer class="sh-f">' + foot + '</footer>' : '') + '</section>';
}
function exportFiles(sh){
  var list = sh.ids.map(song).filter(Boolean);
  if(sh.songs) list = sh.songs;
  var day = new Date().getDate() + ' ' + MONTHS[new Date().getMonth()];
  if(sh.fmt === 'project') return [{name:(safeName(sh.name) || 'Песни, ' + day) + '.project',data:JSON.stringify(toProject(list,sh.name || 'Песни, ' + day))}];
  var files = list.map(function(s){return {name:fileName(s),text:JSON.stringify(exportShow(s))};});
  if(files.length === 1) return [{name:files[0].name,data:files[0].text}];
  return [{name:(safeName(sh.name) || 'Песни, ' + day) + '.zip',data:makeZip(files)}];
}
function sheetHTML(){
  var sh = S.sheet;
  if(!sh){lastSheet = '';return '';}
  if(sh.type === 'menu') return sheetWrap('Песни',
    '<div><button type="button" class="mi" data-act="import">' + I('imp') + 'Импорт песен</button>' + (S.songs.length ? '<button type="button" class="mi" data-act="export-all">' + I('share') + 'Экспорт всех песен</button>' : '') + '<button type="button" class="mi" data-act="storage">' + I('box') + 'Где хранятся песни</button><button type="button" class="mi" data-act="kod">' + I('lock') + '<span>Код входа<small>' + (LOCK.active() ? (LOCK.shared() || DISK.st.on ? 'Спрашивается у всех, кто открывает сайт' : 'Спрашивается на этом устройстве') : 'Не задан') + '</small></span></button>' + (DISK.st.on ? '<button type="button" class="mi" data-act="pas-open">' + I('trash') + '<span>Пароль для удаления<small>' + (DISK.st.pas ? 'Задан. Спрашивается при каждом удалении' : DISK.st.pas === false ? 'Не задан. Удалять песни пока нельзя' : 'Нужен, чтобы удалить песню') + '</small></span></button>' : '') + (LOCK.active() ? '<button type="button" class="mi" data-act="kod-close">' + I('x') + 'Выйти и закрыть на код</button>' : '') + '</div>' +
    '<div><p class="hint" style="margin-bottom:8px">Тема</p><div class="seg three" role="group" aria-label="Тема">' + THEMES.map(function(a){return '<button type="button" data-act="theme" data-v="' + a[0] + '" aria-pressed="' + (themeGet() === a[0]) + '">' + a[1] + '</button>';}).join('') + '</div></div>' +
    '<div><p class="hint" style="margin-bottom:8px">Цвет</p><div class="sw" role="group" aria-label="Цвет приложения">' + ACCENTS.map(function(a){return '<button type="button" data-act="accent" data-v="' + a[0] + '" style="--c:' + a[2] + '" aria-label="' + a[1] + '" aria-pressed="' + (S.accent === a[0]) + '"></button>';}).join('') + '</div></div>');
  if(sh.type === 'kod'){
    if(sh.step === 'done') return sheetWrap('Код входа',
      '<div class="okline"><i>' + I('check') + '</i><span>' + (LOCK.shared() ? 'Новый код готов' : 'Код задан на этом устройстве') + '</span></div>' +
      '<p>' + (LOCK.shared() ? 'Пока действует прежний код. Чтобы сменить его для всех, скопируйте строку ниже и пришлите тому, кто ведёт сайт.' : 'Чтобы сайт спрашивал его у всех, скопируйте строку ниже и пришлите тому, кто ведёт сайт.') + ' Это не сам код, а его отпечаток.</p>' +
      '<div class="linkbox" id="kod-text" tabindex="0">' + esc(sh.key) + '</div>' +
      '<p class="hint">Запомните код. Подсмотреть его на сайте негде.</p>',
      '<button type="button" class="btn line" data-act="sheet-x">Готово</button><button type="button" class="btn pri grow" data-act="kod-copy">' + I('copy') + 'Скопировать строку</button>');
    if(sh.step === 'info') return sheetWrap('Код входа',
      '<p>' + (DISK.st.on ? 'Код спрашивается у всех, кто открывает сайт. Сменить его может только владелец папки, из своего аккаунта Google.' : LOCK.shared() ? 'Код спрашивается у всех, кто открывает сайт. Если сменить его, остальным придётся ввести новый.' : 'Код спрашивается на этом устройстве, когда сайт открывают заново.') + '</p><p class="hint">Страница по ссылке на список открывается без кода, чтобы получатель мог скачать песни.</p>',
      DISK.st.on ? '<button type="button" class="btn pri grow" data-act="sheet-x">Понятно</button>' : (LOCK.shared() ? '' : '<button type="button" class="btn line" data-act="kod-off">Убрать код</button>') + '<button type="button" class="btn pri grow" data-act="kod-new">Сменить код</button>');
    return sheetWrap(sh.first ? 'Повторите код' : 'Придумайте код',
      '<p class="hint kodnote">' + (sh.note ? esc(sh.note) : sh.first ? 'Те же четыре цифры ещё раз.' : 'Четыре цифры. Их будут вводить при входе на сайт.') + '</p>' + padHTML(sh.v || '',sh.busy));
  }
  if(sh.type === 'pas'){
    if(DISK.st.pas !== false) return sheetWrap('Пароль для удаления',
      '<p>Песню можно удалить только с этим паролем. Сайт спрашивает его при каждом удалении и нигде не хранит.</p><p class="hint">Сменить пароль может только владелец папки, из своего аккаунта Google.</p>',
      '<button type="button" class="btn pri grow" data-act="sheet-x">Понятно</button>');
    return sheetWrap('Придумайте пароль для удаления',
      '<p>Без этого пароля никто не сможет удалить песню с сайта. Задаётся он один раз. Потом сменить его сможет только владелец папки, из своего аккаунта Google.</p>' +
      '<div class="field"><label for="pas-1">Пароль, от 4 знаков</label><input id="pas-1" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" value="' + esc(sh.p1 || '') + '"' + (sh.busy ? ' disabled' : '') + '></div>' +
      '<div class="field"><label for="pas-2">Ещё раз</label><input id="pas-2" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" value="' + esc(sh.p2 || '') + '"' + (sh.busy ? ' disabled' : '') + '></div>' +
      (sh.err ? '<p class="err" role="alert">' + esc(sh.err) + '</p>' : '') + '<p class="hint">Запомните пароль. Подсмотреть его на сайте негде.</p>',
      '<button type="button" class="btn line" data-act="sheet-x">Отмена</button><button type="button" class="btn pri grow" data-act="pas-set"' + (sh.busy ? ' disabled' : '') + '>' + (sh.busy ? 'Сохраняю…' : 'Задать пароль') + '</button>');
  }
  if(sh.type === 'new') return sheetWrap('Новая песня',
    '<div><button type="button" class="mi" data-act="paste">' + I('paste') + '<span>Вставить готовый текст<small>Разложу на куплеты и припев</small></span></button><button type="button" class="mi" data-act="new">' + I('edit') + '<span>Написать с нуля</span></button><button type="button" class="mi" data-act="import">' + I('imp') + '<span>Импорт файлов .show</span></button></div>');
  if(sh.type === 'paste') return sheetWrap('Вставить текст песни',
    '<p class="hint">Вставьте слова целиком. Текст с тегами [Verse], [Chorus], [#1], [#2] из FreeShow встанет как есть. В обычном тексте строки «Куплет», «Припев», «Бридж» станут частями песни, аккорды уберу, длинные части разделю на слайды.</p><label class="sr" for="paste-text">Текст песни</label><textarea id="paste-text" class="paste" placeholder="Название\n\nКуплет 1\nСлова…\n\nПрипев\nСлова…">' + esc(sh.text || '') + '</textarea>' +
    '<div><p class="hint" style="margin-bottom:6px">Строк на одном слайде</p><div class="seg" role="group" aria-label="Строк на одном слайде">' + [2,3,4,0].map(function(n){return '<button type="button" data-act="paste-per" data-v="' + n + '" aria-pressed="' + ((sh.per | 0) === n) + '">' + (n || 'Не делить') + '</button>';}).join('') + '</div></div>' +
    '<div class="tip"><span>Посмотреть, как это работает: пример с аккордами или пример с переводом из FreeShow, с пометками [#1] и [#2:eng].</span><span><button type="button" class="tbtn" data-act="paste-demo">Пример с аккордами</button> <button type="button" class="tbtn" data-act="paste-demo-tr">Пример с переводом</button></span></div>',
    '<button type="button" class="btn line" data-act="sheet-x">Отмена</button><button type="button" class="btn pri grow" data-act="paste-go">Разобрать текст</button>');
  if(sh.type === 'addto') return sheetWrap('В какой список добавить',
    '<div>' + S.lists.map(function(l){return '<button type="button" class="mi" data-act="addto-go" data-id="' + esc(l.id) + '">' + I('list') + '<span>' + esc(l.name || 'Без названия') + '<small>' + plural(listSongs(l).length,'песня','песни','песен') + '</small></span></button>';}).join('') +
    '<button type="button" class="mi" data-act="addto-new">' + I('plus') + '<span>Новый список</span></button></div>');
  if(sh.type === 'pick'){
    var cl = listOf(S.curList), rest = S.songs.filter(function(s){return cl.ids.indexOf(s.id) < 0;}).sort(function(a,b){return a.name.localeCompare(b.name,'ru');});
    return sheetWrap('Добавить песни',
      rest.length ? '<div style="margin:0 -20px">' + rest.map(function(s){var on = sh.sel.indexOf(s.id) >= 0;return '<button type="button" class="row" data-act="pick-toggle" data-id="' + esc(s.id) + '" aria-pressed="' + on + '"><span class="cb">' + I('check') + '</span><span class="row-main"><span class="row-t">' + esc(s.name) + '</span>' + (firstLine(s) ? '<span class="row-s">' + esc(firstLine(s)) + '</span>' : '') + '</span></button>';}).join('') + '</div>' : '<p class="hint">' + (S.songs.length ? 'Все песни уже в этом списке.' : 'Песен пока нет. Сначала добавьте их на вкладке «Песни».') + '</p>',
      '<button type="button" class="btn line" data-act="sheet-x">Отмена</button><button type="button" class="btn pri grow" data-act="pick-go"' + (sh.sel.length ? '' : ' disabled') + '>Добавить ' + sh.sel.length + '</button>');
  }
  if(sh.type === 'link'){
    var ll = listOf(S.curList), long = sh.url && sh.url.length > 3500;
    return sheetWrap('Ссылка на список',
      '<p>По ссылке откроется страница со списком «' + esc(ll.name || 'Без названия') + '». Там можно скачать все песни одним файлом и открыть его в FreeShow.</p>' +
      (sh.url ? '<div class="linkbox" id="link-text" tabindex="0">' + esc(sh.url) + '</div>' : '<p class="hint">Собираю ссылку…</p>') +
      (long ? '<p class="warnbox">Ссылка длинная: ' + sh.url.length + ' знаков. Telegram и некоторые другие мессенджеры такую обрежут. Надёжнее отправить список файлом.</p>' : '') +
      '<p class="hint">Слова песен лежат прямо в ссылке, поэтому она длинная. Ссылка показывает список таким, какой он сейчас. Если поменяете песни, отправьте её заново.</p>' +
      (IN_FRAME ? '<p class="warnbox">Это пробная страница. Такая ссылка откроется только на настоящем сайте.</p>' : '') +
      '<button type="button" class="mi" data-act="set-export">' + I('down') + '<span>Отправить файлом .project<small>С оформлением слайдов, как в ваших файлах</small></span></button>',
      '<button type="button" class="btn ' + (navigator.share ? 'line' : 'pri grow') + '" data-act="link-copy"' + (sh.url ? '' : ' disabled') + '>' + I('copy') + 'Скопировать</button>' + (navigator.share ? '<button type="button" class="btn pri grow" data-act="link-share"' + (sh.url ? '' : ' disabled') + '>' + I('share') + 'Поделиться</button>' : ''));
  }
  if(sh.type === 'setmenu') return sheetWrap(listOf(S.curList).name || 'Список',
    '<div><button type="button" class="mi" data-act="set-export">' + I('down') + '<span>Скачать список файлом .project</span></button><button type="button" class="mi dng" data-act="set-del">' + I('trash') + '<span>Удалить список</span></button></div>');
  if(sh.type === 'songmenu') return sheetWrap(song(S.cur).name,
    '<div><button type="button" class="mi" data-act="export-one">' + I('share') + 'Экспорт этой песни</button><button type="button" class="mi" data-act="song-copy">' + I('paste') + 'Скопировать текст с тегами</button><button type="button" class="mi" data-act="dup">' + I('copy') + 'Сделать копию</button><button type="button" class="mi dng" data-act="del-one">' + I('trash') + 'Удалить песню</button></div>');
  if(sh.type === 'storage'){
    if(DISK.st.on) return sheetWrap('Где хранятся песни',
      '<p>Песни лежат в папке на Google Диске. Правки с сайта сохраняются в те же файлы, прежний вид песни остаётся в папке «Копии с сайта».</p>' +
      '<dl class="kv"><dt>Песен</dt><dd>' + S.songs.length + '</dd><dt>Сверено с Диском</dt><dd>' + (DISK.st.at ? fmt(DISK.st.at) : 'ещё нет') + '</dd></dl>' +
      '<p class="hint">Копия песен лежит и в этом браузере, поэтому список открывается без интернета. Списки песен хранятся только на этом устройстве.</p>',
      '<button type="button" class="btn pri grow" data-act="disk-go">Сверить сейчас</button>');
    return sheetWrap('Где хранятся песни',
      '<p>Песни и списки хранятся в этом браузере, на этом устройстве. На другом телефоне их не будет, пока вы не перенесёте их файлом.</p>' +
      (S.store === 'mem' ? '<p class="warnbox">Этот браузер не даёт сайту ничего запоминать. Песни пропадут, когда вы закроете страницу. Перед уходом сделайте экспорт.</p>' : '') +
      '<dl class="kv"><dt>Песен</dt><dd>' + S.songs.length + '</dd><dt>Списков</dt><dd>' + S.lists.length + '</dd><dt>Запасная копия</dt><dd>' + (S.lastExport ? fmt(S.lastExport) : 'ещё не делали') + '</dd></dl>' +
      '<p class="hint">Если очистить данные браузера, песни пропадут. Запасная копия делается кнопкой ниже: один файл .project со всеми песнями. Его же читает импорт.</p>' +
      '<p class="hint">Общей базы на Google Диске здесь пока нет.</p>',
      '<button type="button" class="btn pri grow" data-act="export-all"' + (S.songs.length ? '' : ' disabled') + '>' + I('share') + 'Экспорт всех песен</button>');
  }
  if(sh.type === 'export'){
    var list = sh.songs || sh.ids.map(song).filter(Boolean), n = list.length;
    if(sh.step === 'done'){
      return sheetWrap('Экспорт',
        '<div class="okline"><i>' + I('check') + '</i><span>' + (sh.how === 'shared' ? 'Отправлено' : 'Файл скачан') + '</span></div>' +
        '<ul class="files">' + sh.names.map(function(f){return '<li>' + esc(f) + '</li>';}).join('') + '</ul>' +
        '<p class="hint">' + (sh.how === 'shared' ? '' : 'Ищите его в «Загрузках» или «Файлах». ') + (/\.zip$/i.test(sh.names[0]) ? 'В архиве лежат файлы .show, по одному на песню. Распакуйте его в папку Shows.' : /\.project/i.test(sh.names[0]) ? 'В FreeShow файл .project открывают через импорт.' : 'Файл .show кладут в папку Shows или открывают в FreeShow через импорт.') + '</p>',
        '<button type="button" class="btn pri grow" data-act="export-fin">Готово</button>');
    }
    var share = canShareFiles();
    return sheetWrap('Экспорт: ' + plural(n,'песня','песни','песен'),
      '<ul class="names">' + list.slice(0,4).map(function(s){return '<li>' + esc(s.name) + '</li>';}).join('') + (n > 4 ? '<li>и ещё ' + (n - 4) + '</li>' : '') + '</ul>' +
      '<fieldset><legend>В каком виде</legend>' +
      '<label class="opt" for="fmt-show"><input type="radio" name="fmt" id="fmt-show" value="show"' + (sh.fmt === 'show' ? ' checked' : '') + '><span><b>' + (n > 1 ? 'Отдельные файлы .show в архиве' : 'Файл .show') + '</b><span>' + (n > 1 ? 'Одна песня, один файл, все вместе в одном .zip. Распаковывается в папку Shows.' : 'Как в папке Shows.') + '</span></span></label>' +
      '<label class="opt" for="fmt-project"><input type="radio" name="fmt" id="fmt-project" value="project"' + (sh.fmt === 'project' ? ' checked' : '') + '><span><b>Один файл .project</b><span>Все выбранные песни внутри одного файла. Удобно переслать в мессенджере.</span></span></label></fieldset>' +
      '<p class="hint">Оформление слайдов из ваших файлов сохраняется: меняются только слова, которые вы правили.</p>',
      '<button type="button" class="btn ' + (share ? 'line' : 'pri grow') + '" data-act="export-go" data-v="dl"' + (sh.busy ? ' disabled' : '') + '>' + I('down') + 'Скачать</button>' + (share ? '<button type="button" class="btn pri grow" data-act="export-go" data-v="share"' + (sh.busy ? ' disabled' : '') + '>' + I('share') + 'Поделиться</button>' : ''));
  }
  if(sh.type === 'import'){
    if(sh.step === 'pick') return sheetWrap('Импорт песен','<p>Выберите файлы песен. Перед добавлением покажу, какие из них новые, а какие уже есть в списке.</p>' + pickButtons());
    if(sh.step === 'review'){
      var add = sh.items.filter(function(it){return it.st === 'new' || (it.st === 'dup' && it.choice !== 'skip');}).length;
      var cnt = {new:0,dup:0,bad:0};
      sh.items.forEach(function(it){cnt[it.st]++;});
      var shown = sh.items.slice().sort(function(a,b){var o = {dup:0,bad:1,new:2};return o[a.st] - o[b.st];});
      var hid = Math.max(0,shown.length - 40);
      var bulk = (cnt.dup > 1 ? '<div><p class="hint" style="margin-bottom:6px">Для всех повторов сразу</p><div class="seg wrap">' + [['replace','Заменить'],['skip','Пропустить'],['both','Оставить обе']].map(function(o){return '<button type="button" data-act="dup-all" data-v="' + o[0] + '">' + o[1] + '</button>';}).join('') + '</div></div>' : '') +
        (cnt.new + cnt.dup ? '<div class="field"><label for="imp-per">Длинные части делить на слайды</label><select id="imp-per">' + [[0,'Как в файле'],[2,'По 2 строки'],[3,'По 3 строки'],[4,'По 4 строки']].map(function(o){return '<option value="' + o[0] + '"' + ((sh.per | 0) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';}).join('') + '</select></div>' : '');
      return sheetWrap('Найдено: ' + plural(sh.items.length,'файл','файла','файлов'),
        '<p class="hint">' + [cnt.new ? 'новых: ' + cnt.new : '',cnt.dup ? 'уже есть: ' + cnt.dup : '',cnt.bad ? 'пропущу: ' + cnt.bad : ''].filter(Boolean).join(', ') + '</p>' + bulk + '<div class="imp">' +
        shown.slice(0,40).map(function(it){
          var i = sh.items.indexOf(it);
          if(it.st === 'bad') return '<div class="icard"><div class="top"><div><div class="nm">' + esc(it.name || it.file) + '</div><div class="fl">' + esc(it.bad) + '. Файл будет пропущен.</div></div><span class="badge ' + (it.nowords ? 'dup' : 'bad') + '">' + (it.nowords ? 'Без слов' : 'Не читается') + '</span></div></div>';
          var head = '<div class="top"><div><div class="nm">' + esc(it.song.name) + '</div><div class="fl">' + esc(it.file) + ' · ' + plural(it.song.parts.length,'часть','части','частей') + '</div></div><span class="badge' + (it.st === 'dup' ? ' dup' : '') + '">' + (it.st === 'dup' ? 'Уже есть' : 'Новая') + '</span></div>';
          if(it.st === 'new') return '<div class="icard">' + head + '</div>';
          return '<div class="icard">' + head + '<p class="hint">' + (it.newer ? 'В файле версия новее, от ' + fmt(it.song.modified) + '.' : 'В списке версия не старее, чем в файле.') + '</p>' +
            '<div class="tri" role="radiogroup" aria-label="Что сделать с песней ' + esc(it.song.name) + '">' + [['replace','Заменить'],['skip','Пропустить'],['both','Оставить обе']].map(function(o){return '<label><input type="radio" name="dup-' + i + '" id="dup-' + i + '-' + o[0] + '" data-dup="' + i + '" value="' + o[0] + '"' + (it.choice === o[0] ? ' checked' : '') + '>' + o[1] + '</label>';}).join('') + '</div></div>';
        }).join('') + (hid ? '<p class="hint">И ещё ' + plural(hid,'новая песня','новые песни','новых песен') + '.</p>' : '') + '</div>',
        '<button type="button" class="btn line" data-act="sheet-x">Отмена</button><button type="button" class="btn pri grow" data-act="imp-go"' + (add ? '' : ' disabled') + '>Добавить ' + add + '</button>');
    }
    var r = sh.result;
    return sheetWrap('Импорт',
      '<div class="okline"><i>' + I('check') + '</i><span>Готово</span></div><dl class="kv">' +
      '<dt>Добавлено новых</dt><dd>' + r.added + '</dd>' + (r.replaced ? '<dt>Заменено</dt><dd>' + r.replaced + '</dd>' : '') + (r.both ? '<dt>Добавлено копией</dt><dd>' + r.both + '</dd>' : '') + (r.skipped ? '<dt>Пропущено</dt><dd>' + r.skipped + '</dd>' : '') + (r.bad ? '<dt>Не прочитано</dt><dd>' + r.bad + '</dd>' : '') + '</dl>' +
      (r.list ? '<p class="hint">Список «' + esc(r.list) + '» добавлен на вкладку «Списки».</p>' : ''),
      '<button type="button" class="btn pri grow" data-act="imp-fin">К списку песен</button>');
  }
  return '';
}
function dialogHTML(){
  var d = S.dialog;
  if(!d) return '';
  /* d.pas: окно спрашивает пароль для удаления; он живёт только в этом окне и уходит в скрипт Диска */
  var field = d.pas ? '<div class="field"><label for="dlg-p">Пароль для удаления</label><input id="dlg-p" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" value="' + esc(d.p || '') + '"' + (d.busy ? ' disabled' : '') + '></div>' : '';
  return '<button type="button" class="scrim top" data-act="dlg-x" aria-label="Закрыть" tabindex="-1"></button><div class="dlg" role="alertdialog" aria-modal="true" aria-labelledby="dlg-t"><h3 id="dlg-t">' + esc(d.title) + '</h3><p>' + esc(d.text) + '</p>' + field + (d.err ? '<p class="err" role="alert">' + esc(d.err) + '</p>' : '') +
    '<div class="act"><button type="button" class="btn line" data-act="dlg-x">' + esc(d.no) + '</button><button type="button" class="btn ' + (d.danger ? 'dng fill' : 'pri') + '" data-act="' + d.act + '"' + (d.busy ? ' disabled' : '') + '>' + esc(d.busy ? 'Удаляю…' : d.ok) + '</button></div></div>';
}
function atRoot(){return !S.sheet && !S.dialog && !S.sel && (S.screen === 'list' || S.screen === 'sets' || S.screen === 'first');}
function render(){
  if(!ready) return;
  if(shut()){app.innerHTML = gateHTML();app.setAttribute('data-screen','gate');return;}
  if(S.screen === 'list' && !S.songs.length && !S.sel && !DISK.st.on) S.screen = 'first';
  if(S.screen === 'first' && (S.songs.length || DISK.st.on)) S.screen = 'list';
  var keep = app.querySelector('.body'), top = keep ? keep.scrollTop : 0, scr = app.getAttribute('data-screen');
  var H = {first:firstHTML,song:songHTML,edit:editHTML,sets:setsHTML,set:setHTML,shared:sharedHTML};
  app.innerHTML = (H[S.screen] || listHTML)() + sheetHTML() + dialogHTML();
  app.setAttribute('data-screen',S.screen);
  var b = app.querySelector('.body');
  fitAll();
  if(b && scr === S.screen) b.scrollTop = top;
  if(!atRoot() && !guard){try{history.pushState({g:1},'');guard = true;}catch(e){}}
}
function toast(t,back){
  /* то, что можно вернуть, живёт только пока видна кнопка «Вернуть»: вместе с ним забывается и пароль */
  if(!back) S.trash = null;
  toastEl.innerHTML = '<span>' + esc(t) + (back ? '<button type="button" data-back="1">Вернуть</button>' : '') + '</span>';
  clearTimeout(toastT);
  toastT = setTimeout(function(){toastEl.innerHTML = '';if(back) S.trash = null;},back ? 7000 : Math.max(2600,t.length * 55));
}
toastEl.addEventListener('click',function(e){
  var t = S.trash;
  if(!e.target.closest('[data-back]') || !t) return;
  S.trash = null;
  if(!t.files){
    S.songs = t.songs;S.lists = t.lists;S.cur = t.cur;S.curList = t.curList;
    render();persist();toast('Вернул на место');
    return;
  }
  /* песни с Диска: сначала скрипт достаёт файлы из корзины, потом они возвращаются в список */
  toast('Возвращаю…');
  DISK.del(t.files,t.p,true).then(function(r){
    if(!r.ok) throw new Error('srv');
    var ids = t.gone.map(function(s){return s.id;});
    t.gone.forEach(function(s){if(!song(s.id)) S.songs.push(s);});
    S.lists.forEach(function(l){
      var o = t.lists.filter(function(x){return x.id === l.id;})[0];
      if(o && o.ids.filter(function(id){return ids.indexOf(id) < 0;}).join('\u0001') === l.ids.join('\u0001')) l.ids = o.ids;
    });
    render();persist();toast('Вернул на место');
  }).catch(function(){toast('Вернуть не получилось. Файл лежит в корзине Google Диска, оттуда его вернёт владелец папки.');});
});
function keepTrash(){S.trash = {songs:S.songs.slice(),lists:JSON.parse(JSON.stringify(S.lists)),cur:S.cur,curList:S.curList};}

/* ---------- действия ---------- */
function startEdit(s){
  snapKey = '';
  if(s){S.draft = JSON.parse(JSON.stringify({id:s.id,name:s.name,meta:s.meta || {},parts:s.parts,order:s.order,created:s.created,modified:s.modified,trLang:s.trLang}));S.draft.origIds = s.parts.map(function(p){return p.id;});}
  else S.draft = {id:uid(),name:'',meta:{},parts:[],order:[],created:Date.now(),modified:Date.now(),isNew:true,origIds:[]};
  S.draft.trOn = S.draft.parts.some(function(p){return p.tr && p.tr.some(Boolean);});
  S.draft.trLang = S.draft.trLang || 'en';
  S.draft.dirty = false;
  textFromParts(S.draft);
  if(S.mode === 'text') setMode(S.draft,'text');
  S.screen = 'edit';S.sheet = null;S.sel = null;
}
function openExport(ids,more){
  S.sheet = {type:'export',step:'opts',ids:ids.slice(),fmt:ids.length > 1 ? 'project' : 'show'};
  if(more) Object.keys(more).forEach(function(k){S.sheet[k] = more[k];});
}
function runExport(sh,share){
  var files;
  try{files = exportFiles(sh);}catch(e){toast('Не получилось собрать файл');return;}
  sh.busy = true;
  sendFiles(files,share,sh.name || 'Песни').then(function(how){
    sh.busy = false;
    if(how === 'cancel'){if(S.sheet === sh) render();return;}
    if(how === 'fail'){toast('Скачать не получилось. Попробуйте ещё раз или откройте сайт в другом браузере.');if(S.sheet === sh) render();return;}
    if(sh.all) S.lastExport = Date.now();
    var names = files.map(function(f){return CAP.dl && !/\.(zip|json)$/i.test(f.name) ? f.name + '.json' : f.name;});
    if(S.sheet === sh || !S.sheet){S.sheet = {type:'export',step:'done',ids:sh.ids,songs:sh.songs,names:names,how:how,fromSel:sh.fromSel};render();}
    persist();
    if(CAP.dl && names.some(function(x){return /\.json$/.test(x);})) toast('На пробной странице к имени файла добавляется .json. Уберите это окончание, и файл готов для FreeShow.');
  });
}
var snapKey = '', snapAt = 0;
function curSnap(){var d = S.draft;return JSON.stringify({name:d.name,bl:d.bl,parts:d.parts,order:d.order});}
function syncUndo(){
  var d = S.draft, u = document.getElementById('btn-undo'), r = document.getElementById('btn-redo');
  if(u) u.disabled = !(d && d.hist && d.hist.length);
  if(r) r.disabled = !(d && d.redo && d.redo.length);
}
function snap(key){
  var d = S.draft, now = Date.now();
  if(!d) return;
  if(key && key === snapKey && now - snapAt < 1500){snapAt = now;return;}
  snapKey = key || '';snapAt = now;
  d.hist = d.hist || [];d.hist.push(curSnap());
  if(d.hist.length > 60) d.hist.shift();
  d.redo = [];
  syncUndo();
}
function stepBack(from,to){
  var d = S.draft;
  if(!d || !d[from] || !d[from].length) return false;
  d[to] = d[to] || [];d[to].push(curSnap());
  var o = JSON.parse(d[from].pop());
  d.name = o.name;d.bl = o.bl;d.parts = o.parts;d.order = o.order;d.dirty = true;d.err = false;
  retext(d);
  snapKey = '';
  return true;
}
var UNDOABLE = {'tag-ins':1,'blk-g':1,'blk-del':1,'split-all':1,'o-del':1,'o-add':1};
function leaveEdit(){var d = S.draft;S.draft = null;S.dialog = null;S.screen = d && !d.isNew && song(d.id) ? 'song' : 'list';}
function removeSongs(ids){
  S.songs = S.songs.filter(function(s){return ids.indexOf(s.id) < 0;});
  S.lists.forEach(function(l){l.ids = l.ids.filter(function(id){return ids.indexOf(id) < 0;});});
}
function touch(l){l.modified = Date.now();}
/* удаление песен. С Диском: только с паролем, который проверяет скрипт владельца папки */
function noPas(){return {title:'Пароль для удаления не задан',text:'Удалить песню можно только с паролем. Сначала придумайте его.',no:'Отмена',ok:'Задать пароль',act:'pas-open'};}
function askDel(ids){
  var list = ids.map(song).filter(Boolean), one = list.length === 1;
  if(!list.length) return false;
  var title = one ? 'Удалить песню?' : 'Удалить ' + plural(list.length,'песню','песни','песен') + '?';
  if(!DISK.st.on){
    S.dialog = {title:title,text:one ? '«' + list[0].name + '» пропадёт из списка. Сразу после удаления её можно вернуть кнопкой внизу, потом только из файла.' : 'Они пропадут из списка. Сразу после удаления их можно вернуть кнопкой внизу, потом только из файлов.',no:'Отмена',ok:'Удалить',act:'del-go',danger:true,ids:ids};
    return;
  }
  if(list.some(function(s){return !s.file || s.wait;})){toast((one ? 'Эта песня' : 'Часть песен') + ' ещё не сохранена на Диске. Удалить можно после сохранения.');return;}
  if(list.length > 50){toast('За один раз можно удалить не больше 50 песен. Сейчас выбрано: ' + list.length + '.');return;}
  if(DISK.st.pas === false){S.dialog = noPas();return;}
  S.dialog = {title:title,text:(one ? '«' + list[0].name + '» пропадёт из списка у всех, а её файл уйдёт' : 'Они пропадут из списка у всех, а их файлы уйдут') + ' в корзину Google Диска.',no:'Отмена',ok:'Удалить',act:'del-go',danger:true,ids:ids,pas:true,p:''};
  return 'focus:dlg-p';
}
function review(items){
  var batch = {};
  items.forEach(function(it){
    if(it.bad){it.st = 'bad';return;}
    if(batch[it.song.id]){it.st = 'bad';it.bad = 'Эта песня выбрана дважды';it.name = it.song.name;return;}
    batch[it.song.id] = 1;
    var old = song(it.song.id) || S.songs.filter(function(s){return s.name.toLowerCase() === it.song.name.toLowerCase();})[0];
    if(old){it.st = 'dup';it.old = old.id;it.newer = it.song.modified > old.modified;it.choice = it.newer ? 'replace' : 'skip';}
    else it.st = 'new';
  });
  return items;
}
/* тема: auto берёт её у телефона или компьютера; выбор хранится отдельно, чтобы экран кода открывался уже в ней */
var THEMES = [['light','Светлая'],['dark','Тёмная'],['auto','Как в системе']], themeMem = '';
function themeGet(){var v;try{v = localStorage.getItem('pesni-show:theme');}catch(e){}v = v || themeMem;return v === 'light' || v === 'dark' ? v : 'auto';}
function themeNow(){
  var v = themeGet();
  return v !== 'auto' ? v : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function paintTheme(){
  var v = themeNow(), m = document.querySelector('meta[name="theme-color"]');
  document.documentElement.setAttribute('data-theme',v);
  if(m) m.setAttribute('content',v === 'dark' ? '#111522' : '#FFFFFF');
}
function setTheme(v){themeMem = v;try{localStorage.setItem('pesni-show:theme',v);}catch(e){}paintTheme();}
function themeBtn(){return '<button type="button" class="ib" data-act="theme-flip" aria-label="' + (themeNow() === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему') + '"><span class="ic-moon">' + I('moon') + '</span><span class="ic-sun">' + I('sun') + '</span></button>';}
paintTheme();
try{window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(themeGet() === 'auto') paintTheme();});}catch(e){}
function setAccent(a){
  S.accent = ACCENTS.some(function(x){return x[0] === a;}) ? a : 'blue';
  if(S.accent !== 'blue') document.documentElement.setAttribute('data-accent',S.accent);else document.documentElement.removeAttribute('data-accent');
}
function copyText(t,ok){
  function old(){
    try{
      var ta = document.createElement('textarea');
      ta.value = t;ta.setAttribute('readonly','');ta.style.position = 'fixed';ta.style.opacity = '0';
      document.body.appendChild(ta);ta.select();
      var r = document.execCommand('copy');
      ta.remove();
      toast(r ? ok : 'Скопировать не получилось. Выделите ссылку и скопируйте её сами.');
    }catch(e){toast('Скопировать не получилось. Выделите ссылку и скопируйте её сами.');}
  }
  try{navigator.clipboard.writeText(t).then(function(){toast(ok);},old);}catch(e){old();}
}
function closeShared(){
  S.shared = null;S.screen = 'list';
  try{history.replaceState(null,'',location.pathname + location.search);}catch(e){}
}
var A = {
  open:function(d){S.cur = d.id;S.from = 'list';S.screen = 'song';},
  'open-in-set':function(d){S.cur = d.id;S.from = 'set';S.screen = 'song';},
  'to-list':function(){S.screen = S.from === 'set' && listOf(S.curList) ? 'set' : 'list';},
  tab:function(d){S.screen = d.v;S.sel = null;S.reorder = false;},
  add:function(){S.sheet = {type:'new'};},
  accent:function(d){setAccent(d.v);},
  theme:function(d){setTheme(d.v);},
  'theme-flip':function(){setTheme(themeNow() === 'dark' ? 'light' : 'dark');},
  paste:function(){S.sheet = {type:'paste',text:'',per:S.per};},
  'paste-per':function(d){S.per = S.sheet.per = +d.v;},
  'paste-demo':function(){S.sheet.text = SAMPLE;},
  'paste-demo-tr':function(){S.sheet.text = SAMPLE_TR;},
  'paste-go':function(){
    var raw = S.sheet.text || '';
    if(hasTags(raw)){
      /* текст уже размечен, как в FreeShow: берём части и слайды как есть */
      var tg = parseTagged(raw.split(/\r\n?|\n/).filter(function(l){return headOf(l) || !isChords(l);}).join('\n'));
      if(tg.bl.some(function(b){return b.t.trim();})){
        startEdit(null);
        var dt = S.draft;
        dt.name = tg.name;dt.bl = tg.bl;dt.dirty = true;
        if(tg.tr){dt.trOn = true;dt.trLang = tg.lang || 'en';}
        partsFromBlocks(dt);dedupe(dt);textFromParts(dt);retext(dt);
        toast('Нашлось частей: ' + dt.parts.length + (tg.tr ? ', с переводом' : '') + '. Проверьте и сохраните.');
        return;
      }
    }
    var tk = takeTr(S.sheet.text || ''), r = parseLyrics(tk.text);
    if(tk.chunks.length) putTr(r.parts,tk.chunks);
    if(!r.parts.length){toast((S.sheet.text || '').trim() ? 'В тексте не нашлось слов песни' : 'Сначала вставьте текст');return false;}
    var per = S.sheet.per | 0;
    startEdit(null);
    if(per) r.parts.forEach(function(p){splitPart(p,per);});
    S.draft.name = r.name;S.draft.parts = r.parts;S.draft.order = r.order;S.draft.dirty = true;
    if(tk.chunks.length){S.draft.trOn = true;S.draft.trLang = tk.lang || 'en';}
    textFromParts(S.draft);retext(S.draft);
    toast('Нашлось частей: ' + r.parts.length + (tk.chunks.length ? ', с переводом' : '') + '. Проверьте и сохраните.');
  },
  'set-open':function(d){S.curList = d.id;S.screen = 'set';S.reorder = false;},
  'to-sets':function(){S.screen = 'sets';S.reorder = false;},
  'set-new':function(){var l = {id:uid(),name:'Новый список',ids:[],modified:Date.now()};S.lists.unshift(l);S.curList = l.id;S.screen = 'set';S.reorder = false;return 'focus:set-name';},
  'set-reorder':function(){S.reorder = !S.reorder;},
  's-up':function(d){var l = listOf(S.curList), a = listSongs(l).map(function(s){return s.id;}), i = +d.i;if(i > 0){a.splice(i - 1,0,a.splice(i,1)[0]);l.ids = a;touch(l);}},
  's-dn':function(d){var l = listOf(S.curList), a = listSongs(l).map(function(s){return s.id;}), i = +d.i;if(i < a.length - 1){a.splice(i + 1,0,a.splice(i,1)[0]);l.ids = a;touch(l);}},
  's-del':function(d){var l = listOf(S.curList), a = listSongs(l).map(function(s){return s.id;});a.splice(+d.i,1);l.ids = a;touch(l);if(!a.length) S.reorder = false;},
  'set-pick':function(){S.sheet = {type:'pick',sel:[]};},
  'pick-toggle':function(d){var i = S.sheet.sel.indexOf(d.id);if(i >= 0) S.sheet.sel.splice(i,1);else S.sheet.sel.push(d.id);},
  'pick-go':function(){var l = listOf(S.curList), n = S.sheet.sel.length;l.ids = l.ids.concat(S.sheet.sel);touch(l);S.sheet = null;toast('Добавлено: ' + n);},
  'set-link':function(){
    var l = listOf(S.curList), sh = {type:'link',url:''};
    S.sheet = sh;S.reorder = false;
    encodeLink(packList(l.name,listSongs(l))).then(function(code){
      sh.url = location.href.split('#')[0] + '#s=' + code;
      if(S.sheet === sh) render();
    },function(){if(S.sheet === sh){S.sheet = null;render();}toast('Ссылку собрать не получилось. Отправьте список файлом.');});
  },
  'link-copy':function(){copyText(S.sheet.url,'Ссылка скопирована');return false;},
  'link-share':function(){
    var l = listOf(S.curList);
    try{navigator.share({title:l.name || 'Список песен',url:S.sheet.url}).catch(function(){});}catch(e){copyText(S.sheet.url,'Ссылка скопирована');}
    return false;
  },
  'shared-x':function(){closeShared();},
  'shared-dl':function(d){var sh = S.shared;runExport({type:'export',ids:[],songs:sh.songs,fmt:d.v,name:sh.name || 'Список песен'},false);return false;},
  'shared-add':function(){
    var sh = S.shared;
    S.sheet = {type:'import',step:'review',items:review(sh.songs.map(function(s){return {file:'из ссылки',song:JSON.parse(JSON.stringify(s))};})),listName:sh.name || 'Список из ссылки'};
  },
  'set-menu':function(){S.sheet = {type:'setmenu'};},
  'set-export':function(){
    var l = listOf(S.curList);
    if(!listSongs(l).length){S.sheet = null;toast('В списке пока нет песен');return;}
    openExport(listSongs(l).map(function(s){return s.id;}),{fmt:'project',name:l.name});
  },
  'set-del':function(){var l = listOf(S.curList);S.sheet = null;S.dialog = {title:'Удалить список?',text:'«' + (l.name || 'Без названия') + '» пропадёт. Сами песни останутся.',no:'Отмена',ok:'Удалить',act:'set-del-go',danger:true};},
  'set-del-go':function(){keepTrash();S.lists = S.lists.filter(function(l){return l.id !== S.curList;});S.dialog = null;S.screen = 'sets';toast('Список удалён',true);},
  addto:function(){if(!S.sel || !S.sel.length) return false;if(!S.lists.length) return A['addto-new']();S.sheet = {type:'addto'};},
  'addto-go':function(d){var l = listOf(d.id), n = 0;S.sel.forEach(function(id){if(l.ids.indexOf(id) < 0){l.ids.push(id);n++;}});touch(l);S.sheet = null;S.sel = null;toast(n ? 'Добавлено в «' + l.name + '»: ' + n : 'Эти песни уже в списке');},
  'addto-new':function(){var l = {id:uid(),name:'Новый список',ids:S.sel.slice(),modified:Date.now()};S.lists.unshift(l);S.curList = l.id;S.sheet = null;S.sel = null;S.screen = 'set';return 'focus:set-name';},
  sort:function(d){S.sort = d.v;},
  'sel-on':function(){S.sel = [];},
  'sel-off':function(){S.sel = null;},
  'sel-all':function(){var v = visible().map(function(s){return s.id;});S.sel = v.length && v.every(function(id){return S.sel.indexOf(id) >= 0;}) ? [] : v;},
  toggle:function(d){var i = S.sel.indexOf(d.id);if(i >= 0) S.sel.splice(i,1);else S.sel.push(d.id);},
  menu:function(){S.sheet = {type:'menu'};},
  key:function(d){press(d.v);},
  'disk-go':function(){S.sheet = null;DISK.sync();},
  'gate-go':function(){gate.mode = '';gate.note = '';},
  kod:function(){
    if(!LOCK.can()){S.sheet = null;toast('Этот браузер не умеет задавать код. Откройте сайт в другом.');return;}
    S.sheet = {type:'kod',step:LOCK.active() ? 'info' : 'set',v:''};
  },
  'kod-new':function(){if(DISK.st.on) return;S.sheet = {type:'kod',step:'set',v:''};},
  'kod-off':function(){LOCK.setOwn('');S.sheet = null;toast('Код убран');},
  'kod-copy':function(){copyText(S.sheet.key,'Строка скопирована');return false;},
  'kod-close':function(){S.sheet = null;LOCK.close();gate.v = '';gate.note = '';},
  'song-menu':function(){S.sheet = {type:'songmenu'};},
  storage:function(){S.sheet = {type:'storage'};},
  'sheet-x':function(){S.sheet = null;},
  'new':function(){startEdit(null);},
  edit:function(){startEdit(song(S.cur));},
  'edit-x':function(){if(S.draft.dirty) S.dialog = {title:'Закрыть без сохранения?',text:'Правки в этой песне пропадут.',no:'Вернуться к правке',ok:'Не сохранять',act:'edit-drop',danger:true};else leaveEdit();},
  'edit-drop':function(){leaveEdit();},
  save:function(){
    var d = S.draft;
    if(!d.name.trim()){d.err = true;render();var el = document.getElementById('f-name');if(el) el.focus();return false;}
    partsFromBlocks(d);dedupe(d);
    var prev = song(d.id);
    var s = {id:d.id,name:d.name.trim(),meta:(prev && prev.meta) || d.meta || {},parts:d.parts.map(function(p){var o = {id:p.id,g:p.g,text:p.text.replace(/\s+$/,'')};if(p.tr && p.tr.some(Boolean)) o.tr = p.tr.slice();return o;}),order:d.order.slice(),created:d.created,modified:Date.now()};
    if(s.parts.some(function(p){return p.tr;})) s.trLang = d.trLang;
    if(prev && prev.raw) s.raw = prev.raw;
    if(prev && prev.file){s.file = prev.file;s.fm = prev.fm;s.src = prev.src;}
    if(prev && prev.sid) s.sid = prev.sid;
    learnGroups(S.songs);
    try{settle(s);}catch(e){toast('Сохранить не получилось: файл песни не удалось обновить');return false;}
    var i = S.songs.findIndex(function(x){return x.id === s.id;});
    if(DISK.st.on && !(s.src && JSON.stringify(exportShow(s)) === s.src && fileName(s) === fileName(prev))) s.wait = 1;
    if(i >= 0) S.songs[i] = s;else S.songs.push(s);
    S.cur = s.id;S.draft = null;S.screen = 'song';
    toast('Сохранено');DISK.pushSoon();
  },
  undo:function(){if(!stepBack('hist','redo')) return false;},
  redo:function(){if(!stepBack('redo','hist')) return false;},
  mode:function(d){if((S.draft.mode === 'text') === (d.v === 'text')) return false;setMode(S.draft,d.v);},
  'tx-copy':function(){
    var d = S.draft, t = d.mode === 'text' && d.tx != null ? d.tx : toTagged(d.bl,d.trLang);
    if(!t.trim()){toast('Копировать пока нечего');return false;}
    copyText(t,'Текст с тегами скопирован');return false;
  },
  'song-copy':function(){
    var s = song(S.cur), d = {parts:s.parts};textFromParts(d);
    S.sheet = null;copyText(toTagged(d.bl,s.trLang),'Текст с тегами скопирован');
  },
  'tag-ins':function(d){
    var t = document.getElementById('tx'), v = t.value, at = t.selectionStart, end = v.indexOf('\n',at);
    /* тег встаёт отдельной строкой над строкой с курсором */
    at = v.lastIndexOf('\n',at - 1) + 1;
    var a = v.slice(0,at), ins = (a.trim() && !/\n\n$/.test(a) ? '\n' : '') + '[' + d.v + ']\n', top = app.querySelector('.body').scrollTop;
    applyText(S.draft,a + ins + v.slice(at));
    render();persist();
    t = document.getElementById('tx');t.focus();try{t.setSelectionRange((a + ins).length,(a + ins).length);}catch(e){}
    app.querySelector('.body').scrollTop = top;syncUndo();
    return false;
  },
  'tr-toggle':function(){S.draft.trOn = !S.draft.trOn;},
  'blk-on':function(d){
    var i = +d.i, t = document.getElementById('bt-' + i);
    if(actOf(S.draft) === i) return false;
    setAct(i);
    if(t && !(document.activeElement && document.activeElement.closest('.blk') === t.closest('.blk') && document.activeElement.tagName === 'TEXTAREA')){t.focus();try{t.setSelectionRange(t.value.length,t.value.length);}catch(e){}}
    return false;
  },
  'blk-off':function(){if(document.activeElement && document.activeElement.blur) document.activeElement.blur();setAct(-1);return false;},
  'blk-g':function(d){S.draft.act = +d.i;S.draft.bl[+d.i].g = d.v;partsFromBlocks(S.draft);S.draft.dirty = true;},
  'blk-del':function(d){
    var bl = S.draft.bl, i = +d.i, b = bl[i];
    if(bl[i + 1] && bl[i + 1].g === 'cont' && !(b.g === 'cont' && i > 0)) bl[i + 1].g = b.g;
    bl.splice(i,1);S.draft.act = -1;
    if(!bl.length) bl.push({t:'',g:'verse'});
    partsFromBlocks(S.draft);S.draft.dirty = true;
  },
  'split-all':function(d){S.draft.parts.forEach(function(p){if(p.text.trim()) splitPart(p,+d.v);});textFromParts(S.draft);retext(S.draft);S.draft.act = -1;S.draft.dirty = true;toast('Разбито по ' + d.v + ' строки на слайд');},
  'o-del':function(d){S.draft.order.splice(+d.i,1);if(S.draft.base) S.draft.base = {parts:clone(S.draft.parts),order:S.draft.order.slice()};S.draft.dirty = true;},
  'o-add':function(d){S.draft.order.push(d.id);if(S.draft.base) S.draft.base = {parts:clone(S.draft.parts),order:S.draft.order.slice()};S.draft.dirty = true;},
  'export':function(){if(S.sel && S.sel.length) openExport(S.sel,{fromSel:true});},
  'export-all':function(){if(!S.songs.length) return false;openExport(S.songs.map(function(s){return s.id;}),{all:true,fmt:'project',name:'Все песни, ' + new Date().getDate() + ' ' + MONTHS[new Date().getMonth()]});},
  'export-one':function(){openExport([S.cur]);},
  'export-go':function(d){if(S.sheet.busy) return false;runExport(S.sheet,d.v === 'share');},
  'export-fin':function(){if(S.sheet.fromSel) S.sel = null;S.sheet = null;},
  dup:function(){
    var o = song(S.cur), s = JSON.parse(JSON.stringify(o));
    s.id = uid();s.name += ' (копия)';s.modified = Date.now();
    delete s.sid;delete s.file;delete s.fm;delete s.src;if(DISK.st.on){s.wait = 1;DISK.pushSoon();}
    settle(s);S.songs.push(s);S.cur = s.id;S.sheet = null;toast('Копия создана');
  },
  'del-one':function(){S.sheet = null;return askDel([S.cur]);},
  'del-ask':function(){if(!S.sel.length) return false;return askDel(S.sel.slice());},
  'del-go':function(){
    var d = S.dialog, ids = d.ids, n = ids.length;
    if(!d.pas){
      keepTrash();removeSongs(ids);S.dialog = null;S.sel = null;S.screen = 'list';toast(n === 1 ? 'Песня удалена' : 'Удалено: ' + n,true);
      return;
    }
    if(d.busy) return false;
    if(!d.p){d.err = 'Введите пароль для удаления.';return 'focus:dlg-p';}
    var gone = S.songs.filter(function(s){return ids.indexOf(s.id) >= 0;}), files = gone.map(function(s){return s.file;}), p = d.p;
    function stop(msg){
      d.busy = false;d.p = '';
      if(S.dialog !== d){toast(msg);return;}
      d.err = msg;render();
      var f = document.getElementById('dlg-p');if(f) f.focus();
    }
    d.busy = true;d.err = '';
    DISK.del(files,p).then(function(r){
      if(r.ok){
        S.trash = {gone:gone,lists:JSON.parse(JSON.stringify(S.lists)),files:files,p:p};
        removeSongs(ids);
        if(S.dialog === d){S.dialog = null;S.sel = null;S.screen = 'list';}
        else{if(S.sel) S.sel = S.sel.filter(function(id){return !!song(id);});if(S.screen === 'song' && !song(S.cur)) S.screen = 'list';}
        toast(n === 1 ? 'Песня удалена' : 'Удалено: ' + n,true);
        render();persist();
      }
      else if(r.e === 'nopas'){if(S.dialog === d){S.dialog = noPas();render();}}
      else stop(r.e === 'pas' ? 'Пароль не подошёл.' : r.e === 'wait' ? 'Слишком много ошибок. Попробуйте через ' + r.s + ' мин.' : 'Удалить не получилось. Попробуйте ещё раз.');
    },function(e){
      if(e && e.message === 'key'){S.dialog = null;gate.mode = '';toast('Код сменили. Введите новый.');render();return;}
      stop('Нет связи с Google Диском. Ничего не удалено.');
    });
  },
  'pas-open':function(){S.dialog = null;S.sheet = {type:'pas',p1:'',p2:''};if(DISK.st.pas === false) return 'focus:pas-1';},
  'pas-set':function(){
    var sh = S.sheet;
    if(sh.busy) return false;
    if(sh.p1.length < 4){sh.err = 'Пароль слишком короткий: нужно от 4 знаков.';return 'focus:pas-1';}
    if(sh.p1 !== sh.p2){sh.err = 'Пароли не совпали. Введите второй ещё раз.';sh.p2 = '';return 'focus:pas-2';}
    sh.busy = true;sh.err = '';
    DISK.setPas(sh.p1).then(function(r){
      if(r.ok || r.e === 'have'){
        if(S.sheet === sh) S.sheet = null;
        toast(r.ok ? 'Пароль для удаления задан' : 'Пароль уже задан. Сменить его может только владелец папки.');
      }else{sh.busy = false;sh.err = 'Задать пароль не получилось. Попробуйте ещё раз.';}
      render();
    },function(e){
      if(e && e.message === 'key'){S.sheet = null;gate.mode = '';toast('Код сменили. Введите новый.');}
      else{sh.busy = false;sh.err = 'Нет связи с Google Диском. Пароль не задан.';}
      render();
    });
  },
  'dlg-x':function(){S.dialog = null;},
  'import':function(){S.sheet = {type:'import',step:'pick'};},
  'dup-all':function(d){S.sheet.items.forEach(function(it){if(it.st === 'dup') it.choice = d.v;});},
  'pick-files':function(){document.getElementById('pick-files').click();return false;},
  'pick-folder':function(){document.getElementById('pick-folder').click();return false;},
  'imp-go':function(){
    var sh = S.sheet, r = {added:0,replaced:0,both:0,skipped:0,bad:0}, per = sh.per | 0, ids = [];
    sh.items.forEach(function(it){
      if(it.st === 'bad'){r.bad++;return;}
      if(it.st === 'dup' && it.choice === 'skip'){r.skipped++;ids.push(it.old);return;}
      if(per) it.song.parts.forEach(function(p){if(p.text.trim()) splitPart(p,per);});
      if(it.st === 'dup' && it.choice === 'both'){it.song.id = uid();it.song.name += ' (из файла)';}
      try{settle(it.song);}catch(e){r.bad++;return;}
      ids.push(it.song.id);
      if(it.st === 'dup' && it.choice === 'replace'){
        var i = S.songs.findIndex(function(s){return s.id === it.old;});
        if(it.song.id !== it.old) S.lists.forEach(function(l){l.ids = l.ids.map(function(id){return id === it.old ? it.song.id : id;});});
        if(i >= 0 && S.songs[i].file){it.song.file = S.songs[i].file;it.song.fm = S.songs[i].fm;it.song.src = S.songs[i].src;}
        if(DISK.st.on) it.song.wait = 1;
        if(i >= 0) S.songs[i] = it.song;else S.songs.push(it.song);
        r.replaced++;return;
      }
      if(DISK.st.on) it.song.wait = 1;
      S.songs.push(it.song);
      if(it.st === 'new') r.added++;else r.both++;
    });
    if(sh.listName && ids.length){
      S.lists.unshift({id:uid(),name:sh.listName,ids:ids.filter(function(id,i){return ids.indexOf(id) === i;}),modified:Date.now()});
      r.list = sh.listName;
    }
    S.sheet = {type:'import',step:'done',result:r,fromShared:!!sh.listName};DISK.pushSoon();
    try{if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function(){});}catch(e){}
  },
  'imp-fin':function(){if(S.sheet.fromShared) closeShared();S.sheet = null;S.screen = 'list';S.sort = 'new';S.q = '';}
};

/* ---------- события ---------- */
app.addEventListener('click',function(e){
  if(lpFired){lpFired = false;return;}
  var el = e.target.closest('[data-act]');
  if(!el || el.disabled || !ready) return;
  var act = A[el.getAttribute('data-act')];
  if(!act) return;
  if(S.draft && S.screen === 'edit' && UNDOABLE[el.getAttribute('data-act')]) snap();
  var res = act(el.dataset,el);
  if(res === false) return;
  render();persist();
  if(typeof res === 'string' && res.indexOf('focus:') === 0){var f = document.getElementById(res.slice(6));if(f){f.focus();if(f.select && f.id === 'set-name') f.select();}}
});
app.addEventListener('input',function(e){
  var t = e.target;
  if(t.id === 'q'){S.q = t.value;document.getElementById('rows').innerHTML = rowsHTML();return;}
  if(t.id === 'paste-text' && S.sheet){S.sheet.text = t.value;return;}
  if(t.id === 'dlg-p' && S.dialog){S.dialog.p = t.value;return;}
  if((t.id === 'pas-1' || t.id === 'pas-2') && S.sheet){S.sheet[t.id === 'pas-1' ? 'p1' : 'p2'] = t.value;return;}
  if(t.id === 'set-name'){var cl = listOf(S.curList);if(cl){cl.name = t.value;touch(cl);persistSoon();}return;}
  if(!S.draft) return;
  persistSoon();
  if(t.dataset.tt){
    snap('tt' + t.dataset.tt);
    S.draft.bl[+t.dataset.tt].tr = t.value;partsFromBlocks(S.draft);S.draft.dirty = true;
    fit(t);
    return;
  }
  if(t.id === 'tx'){
    snap('tx');applyText(S.draft,t.value);
    document.getElementById('ord-box').innerHTML = ordHTML(S.draft);
    fit(t);
    return;
  }
  if(t.dataset.bt){
    var dd = S.draft, bi = +t.dataset.bt, v = t.value.replace(/\r\n?/g,'\n');
    if(hasTags(v)){
      /* в блок вставили текст с тегами: он сразу расходится по частям */
      var tg = parseTagged(v,{noTitle:true,first:dd.bl[bi].g});
      if(tg.bl.length > 1 || (tg.bl.length && tg.bl[0].g !== dd.bl[bi].g)){
        snap();
        if(!tg.bl[0].tr) tg.bl[0].tr = dd.bl[bi].tr || '';
        Array.prototype.splice.apply(dd.bl,[bi,1].concat(tg.bl));
        if(tg.lang) dd.trLang = tg.lang;
        if(tg.tr) dd.trOn = true;
        dd.act = -1;dd.dirty = true;partsFromBlocks(dd);render();
        toast('Текст разошёлся по частям');
        return;
      }
    }
    snap(/\n[ \t]*\n/.test(v) ? '' : 'bt' + bi);
    dd.dirty = true;
    if(/\n[ \t]*\n/.test(v)){
      var atEnd = /\n[ \t]*\n\s*$/.test(v), pasted = e.inputType === 'insertFromPaste';
      var ch = v.split(/\n[ \t]*\n/).map(function(c){return c.split('\n').map(function(l){return l.replace(/\s+$/,'');}).join('\n').replace(/^\n+|\n+$/g,'');}).filter(function(c){return c.trim();});
      var nb = ch.map(function(c,q){return {t:c,g:q ? (pasted ? 'verse' : 'cont') : dd.bl[bi].g,tr:q ? '' : (dd.bl[bi].tr || '')};});
      if(!nb.length) nb = [{t:'',g:dd.bl[bi].g}];
      if(atEnd && !pasted) nb.push({t:'',g:'verse'});
      Array.prototype.splice.apply(dd.bl,[bi,1].concat(nb));
      dd.act = pasted ? bi + nb.length - 1 : Math.min(bi + 1,bi + nb.length - 1);
      partsFromBlocks(dd);render();
      var nf = document.getElementById('bt-' + dd.act);
      if(nf){nf.focus();var pos = pasted ? nf.value.length : 0;try{nf.setSelectionRange(pos,pos);}catch(err){}}
      return;
    }
    dd.bl[bi].t = v;partsFromBlocks(dd);
    document.getElementById('ord-box').innerHTML = ordHTML(dd);
    fit(t);
    return;
  }
  if(t.dataset.f === 'name'){
    snap('f' + t.id);
    S.draft.name = t.value;S.draft.dirty = true;
    if(S.draft.err && t.value.trim()) S.draft.err = false;
  }
});
app.addEventListener('change',function(e){
  var t = e.target;
  if(t.name === 'fmt' && S.sheet){S.sheet.fmt = t.value;return;}
  if(t.id === 'tr-lang' && S.draft){S.draft.trLang = t.value;S.draft.dirty = true;render();persistSoon();var tl = document.getElementById('tr-lang');if(tl) tl.focus();return;}
  if(t.id === 'imp-per' && S.sheet){S.sheet.per = +t.value;return;}
  if(t.dataset.dup && S.sheet){S.sheet.items[+t.dataset.dup].choice = t.value;var id = t.id;render();var f2 = document.getElementById(id);if(f2) f2.focus();}
});
app.addEventListener('focusin',function(e){
  var t = e.target, i = t.dataset && (t.dataset.bt || t.dataset.tt);
  if(!S.draft || S.screen !== 'edit') return;
  if(i) setAct(+i);else if(t.id === 'f-name') setAct(-1);
});
window.addEventListener('resize',fitAll);
if(document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
app.addEventListener('submit',function(e){e.preventDefault();});
document.addEventListener('keydown',function(e){
  if(!ready || e.ctrlKey || e.metaKey || e.altKey) return;
  var pad = shut() || (S.sheet && S.sheet.type === 'kod' && S.sheet.step === 'set');
  if(!pad || !(/^[0-9]$/.test(e.key) || e.key === 'Backspace')) return;
  e.preventDefault();press(e.key === 'Backspace' ? 'del' : e.key);render();
});
document.addEventListener('keydown',function(e){
  if(shut()) return;
  if(!(e.ctrlKey || e.metaKey) || e.altKey || e.code !== 'KeyZ' || S.screen !== 'edit' || !S.draft || S.sheet || S.dialog) return;
  e.preventDefault();
  if(stepBack(e.shiftKey ? 'redo' : 'hist',e.shiftKey ? 'hist' : 'redo')){render();persistSoon();}
});
app.addEventListener('keydown',function(e){
  var kt = e.target;
  if(e.key === 'Enter' && (kt.id === 'dlg-p' || kt.id === 'pas-2')){
    e.preventDefault();
    var go = app.querySelector(kt.id === 'dlg-p' ? '.dlg .act [data-act="del-go"]' : '[data-act="pas-set"]');
    if(go) go.click();
    return;
  }
  if(e.key === 'Backspace' && kt.dataset && kt.dataset.bt && S.draft && +kt.dataset.bt > 0 && kt.selectionStart === 0 && kt.selectionEnd === 0){
    var bl = S.draft.bl, i = +kt.dataset.bt, a = bl[i - 1], b = bl[i], pos = a.t.length + (a.t && b.t ? 1 : 0);
    e.preventDefault();
    snap();
    a.t = a.t + (a.t && b.t ? '\n' : '') + b.t;
    a.tr = [a.tr,b.tr].filter(Boolean).join('\n');
    bl.splice(i,1);S.draft.act = i - 1;partsFromBlocks(S.draft);S.draft.dirty = true;render();persistSoon();
    var mf = document.getElementById('bt-' + (i - 1));
    if(mf){mf.focus();try{mf.setSelectionRange(pos,pos);}catch(err){}}
    return;
  }
});
document.addEventListener('keydown',function(e){
  if(e.key !== 'Escape' || !ready || shut()) return;
  if(S.dialog){S.dialog = null;render();}
  else if(S.sheet){S.sheet = null;render();}
});
/* долгое нажатие на песню включает выбор */
app.addEventListener('pointerdown',function(e){
  lpFired = false;
  var row = e.target.closest('.row[data-act="open"]');
  if(!row) return;
  var id = row.getAttribute('data-id');
  clearTimeout(lpT);
  lpT = setTimeout(function(){lpFired = true;S.sel = [id];render();},520);
});
['pointerup','pointercancel','pointerleave','pointermove','scroll'].forEach(function(ev){
  app.addEventListener(ev,function(e){if(ev === 'pointermove' && Math.abs(e.movementX || 0) + Math.abs(e.movementY || 0) < 4) return;clearTimeout(lpT);},true);
});
app.addEventListener('contextmenu',function(e){if(e.target.closest('.row')) e.preventDefault();});

/* кнопка «Назад» телефона закрывает окно или возвращает на шаг, а не уводит с сайта */
window.addEventListener('popstate',function(){
  guard = false;
  if(!ready || shut() || atRoot()) return;
  if(S.dialog) S.dialog = null;
  else if(S.sheet) S.sheet = null;
  else if(S.sel) S.sel = null;
  else if(S.screen === 'edit') A['edit-x']();
  else if(S.screen === 'song') A['to-list']();
  else if(S.screen === 'set') A['to-sets']();
  else if(S.screen === 'shared'){S.shared = null;S.screen = 'list';}
  render();persist();
});
document.addEventListener('visibilitychange',function(){if(document.visibilityState === 'hidden') persist();});
window.addEventListener('pagehide',persist);

function readFiles(input){
  var files = Array.prototype.slice.call(input.files || []).filter(function(f){return f.name.charAt(0) !== '.' && !/\.(png|jpe?g|gif|webp|mp3|wav|m4a|mp4|mov|pdf|docx?|xlsx?|db|ini|txt)$/i.test(f.name);});
  var total = (input.files || []).length;
  input.value = '';
  if(!files.length){toast(total ? 'Среди выбранного нет файлов с песнями' : 'Файлы не выбраны');return;}
  Promise.all(files.map(function(f){
    if(f.size > 25 * 1024 * 1024) return Promise.resolve([{file:f.name,bad:'Файл больше 25 МБ'}]);
    return f.text().then(function(t){return parseFile(f.name,t);},function(){return [{file:f.name,bad:'Файл не удалось прочитать'}];});
  })).then(function(lists){
    var items = [];
    lists.forEach(function(l){items = items.concat(l);});
    S.sheet = {type:'import',step:'review',items:review(items)};
    render();
  });
}
document.getElementById('pick-files').addEventListener('change',function(){readFiles(this);});
document.getElementById('pick-folder').addEventListener('change',function(){readFiles(this);});

/* ---------- ссылка на список в адресе ---------- */
function openSharedFromHash(){
  var m = String(location.hash || '').match(/^#s=([A-Za-z0-9_-]+)$/);
  if(!m) return Promise.resolve(false);
  return decodeLink(m[1]).then(function(l){
    if(!l.songs.length) throw new Error('empty');
    S.shared = l;S.screen = 'shared';S.sheet = null;S.dialog = null;S.sel = null;
    return true;
  },function(e){
    toast(e && e.message === 'nozip' ? 'Этот браузер не умеет открывать такие ссылки. Обновите его или попросите прислать список файлом.' : 'Ссылка повреждена или обрезана. Попросите прислать её заново или файлом.');
    return false;
  });
}
window.addEventListener('hashchange',function(){if(ready && !S.draft) openSharedFromHash().then(function(ok){if(ok) render();});});

/* ---------- запуск ---------- */
function okSong(s){return s && typeof s === 'object' && typeof s.id === 'string' && typeof s.name === 'string' && Array.isArray(s.parts) && Array.isArray(s.order);}
DB.open().then(function(kind){S.store = kind;return DB.all();}).then(function(d){
  S.songs = d.songs.filter(okSong);
  S.songs.forEach(function(s){saved.songs.set(s.id,s);if(!s.meta) s.meta = {};
    /* части названы по файлу песни */
    if(s.raw && s.raw.slides) s.parts.forEach(function(p){var sl = s.raw.slides[p.id];if(sl) p.g = groupOf(sl);});
  });
  if(Array.isArray(d.kv.lists)) S.lists = d.kv.lists.filter(function(l){return l && typeof l.id === 'string' && Array.isArray(l.ids);});
  var p = d.kv.prefs || {};
  if(p.mode === 'text') S.mode = 'text';
  if(p.sort === 'new' || p.sort === 'name') S.sort = p.sort;
  if([0,2,3,4].indexOf(p.per) >= 0) S.per = p.per;
  if(p.lastExport) S.lastExport = +p.lastExport || 0;
  setAccent(p.accent);
  Object.keys(d.kv).forEach(function(k){saved.kv[k] = JSON.stringify(d.kv[k]);});
  if(DISK.st.on) DISK.load(d.kv.disk);
  var dr = d.kv.draft;
  if(dr && typeof dr === 'object' && Array.isArray(dr.parts) && Array.isArray(dr.order) && Array.isArray(dr.bl) && typeof dr.name === 'string'){
    S.draft = dr;S.screen = 'edit';
    setTimeout(function(){if(!shut()) toast('Открыл правку, которую вы не закончили');},300);
    return false;
  }
  return openSharedFromHash();
},function(){S.store = 'mem';}).then(function(){
  ready = true;
  render();
  DISK.sync();
});
/* вернулись на вкладку или появился интернет: сверяемся */
document.addEventListener('visibilitychange',function(){if(ready && document.visibilityState === 'visible' && Date.now() - DISK.st.at > 60000) DISK.sync();});
window.addEventListener('online',function(){if(ready) DISK.sync();});
