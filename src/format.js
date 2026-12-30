'use strict';
/* ==========================================================================
   Формат .show (FreeShow), разбор вставленного текста, ссылка на список.
   Здесь нет работы с экраном: только данные. Проверяется в test/format.test.mjs.
   ========================================================================== */

/* Части названы как в FreeShow: эти же слова стоят в тегах [Verse], [Chorus] и в файле .show */
var GROUPS = {
  verse:{n:'Verse',en:'Verse',c:'#69C9CB'},
  chorus:{n:'Chorus',en:'Chorus',c:'#F9DD4A'},
  pre_chorus:{n:'Pre-Chorus',en:'Pre-Chorus',c:'#3172D2'},
  bridge:{n:'Bridge',en:'Bridge',c:'#EF8B3B'},
  intro:{n:'Intro',en:'Intro',c:'#D525F5'},
  outro:{n:'Outro',en:'Outro',c:'#A525F5'},
  tag:{n:'Tag',en:'Tag',c:'#7525F5'},
  break:{n:'Break',en:'Break',c:'#F5255E'},
  other:{n:'Слайд',en:'',c:'#6B7772'}
};
/* части, заведённые владельцем в своём FreeShow: в файле их узнаём по названию */
var NAMED = {'Verse 2':'#69C9CB','Verse 3':'#DC34B9','End':'#75FB81'};
/* номер и цвет части, как они записаны в других песнях владельца */
var GROUP_REF = {};
function learnGroups(list){
  list.forEach(function(s){
    var sl = s.raw && s.raw.slides;
    if(sl) Object.keys(sl).forEach(function(k){var x = sl[k], g;if(!x || !x.globalGroup || !x.group) return;g = groupOf(x);if(!GROUP_REF[g]) GROUP_REF[g] = {id:x.globalGroup,color:x.color || ''};});
  });
}
var META = ['author','artist','key','number','CCLI','year','copyright'];
var LANGS = [['en','Английский'],['ky','Кыргызский'],['ru','Русский'],['kk','Казахский'],['uz','Узбекский'],['tr','Турецкий']];
var LANG3 = {eng:'en',rus:'ru',kir:'ky',kyr:'ky',kaz:'kk',uzb:'uz',tur:'tr'};
var DEF_STYLE = 'top:120px;left:50px;height:840px;width:1820px;';

function langName(c){for(var i = 0;i < LANGS.length;i++) if(LANGS[i][0] === c) return LANGS[i][1];return c || '';}
function gOf(g){
  if(GROUPS[g]) return GROUPS[g];
  var m = String(g || '').match(/^(.+?)\s+\d+$/), c = NAMED[g];
  if(!c && m) Object.keys(GROUPS).forEach(function(k){if(GROUPS[k].en === m[1]) c = GROUPS[k].c;});
  return {n:g || 'Слайд',en:g,c:c || '#6B7772'};
}
function uid(){var s = '';while(s.length < 11) s += Math.random().toString(16).slice(2);return s.slice(0,11);}
function clone(o){return JSON.parse(JSON.stringify(o));}
function slidesOf(p){var a = String(p.text || '').split(/\n[ \t]*\n/).map(function(t){return t.trim();}).filter(Boolean);return a.length ? a : [''];}
function normText(t){return String(t == null ? '' : t).split('\n').map(function(l){return l.trim();}).filter(Boolean).join('\n');}
function fileName(s){return (String(s.name || s.id).replace(/[\\/:*?"<>|\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim() || 'Песня') + '.show';}

/* ---------- чтение .show ---------- */
function isTextItem(it){return !!it && typeof it === 'object' && Array.isArray(it.lines);}
function lineVal(l){return ((l && Array.isArray(l.text)) ? l.text : []).map(function(t){return (t && typeof t.value === 'string') ? t.value : '';}).join('').trim();}
function itemLines(it){return it.lines.map(lineVal).filter(Boolean);}
/* слова слайда: tr = false даёт оригинал (тексты без language), tr = true даёт перевод */
function itemsText(sl,tr){
  return ((sl && Array.isArray(sl.items)) ? sl.items : []).filter(function(it){return isTextItem(it) && !!it.language === !!tr;})
    .map(function(it){return itemLines(it).join('\n');}).filter(Boolean).join('\n');
}
function groupOf(sl){
  if(typeof sl.group === 'string' && NAMED[sl.group.trim()]) return sl.group.trim();
  return sl.globalGroup && GROUPS[sl.globalGroup] ? sl.globalGroup : (typeof sl.group === 'string' && sl.group.trim() ? sl.group.trim() : 'other');
}
function activeLayout(sh){return sh.settings && sh.layouts[sh.settings.activeLayout] ? sh.settings.activeLayout : Object.keys(sh.layouts)[0];}
function isShow(sh){return !!sh && typeof sh === 'object' && !Array.isArray(sh) && !!sh.slides && typeof sh.slides === 'object' && !!sh.layouts && typeof sh.layouts === 'object';}

/* Часть песни = слайд из порядка показа вместе с его children.
   ids = слайды части, в которых есть слова; по ним потом идёт правка файла. */
function readShow(sh){
  var lid = activeLayout(sh), lay = (sh.layouts[lid] && Array.isArray(sh.layouts[lid].slides)) ? sh.layouts[lid].slides : [];
  var parts = [], order = [], seen = {}, lang = '';
  lay.forEach(function(ref){
    var sl = ref && sh.slides[ref.id];
    if(!sl || typeof sl !== 'object') return;
    var id = String(ref.id);
    if(!seen[id]){
      seen[id] = 1;
      var chain = [id].concat((Array.isArray(sl.children) ? sl.children : []).map(String).filter(function(k){return k !== id && sh.slides[k] && typeof sh.slides[k] === 'object';}));
      var ids = chain.filter(function(k){return itemsText(sh.slides[k],false);});
      var part = {id:id,g:groupOf(sl),text:ids.map(function(k){return itemsText(sh.slides[k],false);}).join('\n\n'),ids:ids};
      var trs = ids.map(function(k){return itemsText(sh.slides[k],true);});
      if(trs.some(Boolean)){
        part.tr = trs;
        ids.forEach(function(k){sh.slides[k].items.forEach(function(it){if(isTextItem(it) && it.language && !lang) lang = String(it.language);});});
      }
      parts.push(part);
    }
    order.push(id);
  });
  return {lid:lid,parts:parts,order:order,lang:lang};
}
function fromShow(id,sh,file){
  if(!isShow(sh)) throw new Error('bad');
  var r = readShow(sh), m = (sh.meta && typeof sh.meta === 'object') ? sh.meta : {}, meta = {};
  META.forEach(function(k){if(m[k] != null && String(m[k]).trim()) meta[k] = String(m[k]);});
  var ts = sh.timestamps || {};
  function ms(t){t = Number(t) || 0;return t && t < 1e11 ? t * 1000 : t;}
  var name = String(sh.name || m.title || String(file || '').replace(/\.(show|json)$/i,'') || 'Без названия');
  var res = {id:String(id || uid()),name:name,meta:meta,
    parts:r.parts.map(function(p){var o = {id:p.id,g:p.g,text:p.text};if(p.tr) o.tr = p.tr;return o;}),
    order:r.order,created:ms(ts.created) || Date.now(),modified:ms(ts.modified) || ms(ts.created) || Date.now()};
  if(r.lang) res.trLang = r.lang;
  return res;
}
function hasWords(song){return song.parts.some(function(p){return String(p.text || '').trim();});}

/* ---------- новая песня: файл собирается с нуля ---------- */
function mkLines(text,style){return normText(text).split('\n').map(function(l){return {align:'',text:[{value:l,style:style}]};});}
function toShow(s){
  var slides = {}, lid = 'main';
  s.parts.forEach(function(p){
    if(!String(p.text || '').trim()) return;
    var ch = slidesOf(p), ids = ch.map(function(_,i){return i ? uid() : p.id;});
    ch.forEach(function(t,i){
      var tr = p.tr && p.tr[i];
      var sl = {group:null,color:'',settings:{},notes:'',
        items:[{type:'text',lines:mkLines(t,'font-size:100px;'),style:tr ? 'top:120px;left:50px;height:420px;width:1820px;' : DEF_STYLE}]};
      if(tr) sl.items.push({type:'text',lines:mkLines(tr,'font-size:70px;'),style:'top:540px;left:50px;height:420px;width:1820px;',language:s.trLang || 'en'});
      if(!i){setGroup(sl,p.g,{slides:{}});sl.children = ids.slice(1);}
      slides[ids[i]] = sl;
    });
  });
  var meta = {title:s.name};
  META.forEach(function(k){if(s.meta && s.meta[k]) meta[k] = s.meta[k];});
  return [s.id,{name:s.name,private:false,category:'song',settings:{activeLayout:lid,template:null},
    timestamps:{created:s.created,modified:s.modified,used:null},meta:meta,slides:slides,
    layouts:(function(){var l = {};l[lid] = {name:'Default',notes:'',slides:s.order.filter(function(id){return slides[id];}).map(function(id){return {id:id};})};return l;})(),media:{}}];
}

/* ---------- правка файла на месте ----------
   Меняются только слова, перевод, группа части, набор слайдов, порядок показа и название.
   Шрифты, цвета, расположение, фон, media, template и всё остальное остаётся как в файле. */
function setLines(item,text){
  var want = normText(text).split('\n').filter(Boolean);
  var old = Array.isArray(item.lines) ? item.lines : [];
  var full = old.filter(function(l){return lineVal(l);});
  var base = full.length ? full : old;
  function make(j,v){
    var t = clone(base[j] || base[base.length - 1] || {align:'',text:[{value:'',style:''}]});
    var first = (Array.isArray(t.text) && t.text[0] && typeof t.text[0] === 'object') ? t.text[0] : {style:''};
    first.value = v;t.text = [first];
    return t;
  }
  if(!want.length){item.lines = [make(0,'')];return;}
  item.lines = want.map(function(v,j){var src = full[j];return src && lineVal(src) === v ? src : make(j,v);});
}
function writeText(sl,isTr,text,ctx){
  if(!Array.isArray(sl.items)) sl.items = [];
  var want = normText(text);
  if(itemsText(sl,isTr) === want) return false;
  var list = sl.items.filter(function(it){return isTextItem(it) && !!it.language === isTr;});
  if(!list.length){
    if(!want) return false;
    var it;
    if(!isTr) it = {type:'text',lines:[],style:DEF_STYLE};
    else if(ctx.trTpl){it = clone(ctx.trTpl);it.language = ctx.lang || it.language;}
    else it = {type:'text',lines:[{align:'',text:[{value:'',style:'font-size:70px;'}]}],style:'top:540px;left:50px;height:420px;width:1820px;',language:ctx.lang || 'en'};
    setLines(it,want);
    if(isTr && ctx.trFirst) sl.items.unshift(it);else sl.items.push(it);
    return true;
  }
  var target = list.filter(function(it){return itemLines(it).length;})[0] || list[0];
  list.forEach(function(it){if(it === target) setLines(it,want);else if(itemLines(it).length) setLines(it,'');});
  return true;
}
function writeBoth(sl,text,tr,ctx){
  var a = writeText(sl,false,text,ctx), b = writeText(sl,true,tr || '',ctx);
  return a || b;
}
function childFrom(tpl){
  var s = clone(tpl);
  s.group = null;s.color = '';s.notes = '';
  delete s.globalGroup;delete s.children;
  if(!Array.isArray(s.items)) s.items = [];
  return s;
}
function setGroup(sl,g,sh){
  var like = null, ref = GROUP_REF[g] || {}, std = GROUPS[g] && g !== 'other';
  Object.keys(sh.slides).some(function(k){var x = sh.slides[k];if(x && x !== sl && x.group && groupOf(x) === g){like = x;return true;}return false;});
  if(g === 'other'){
    delete sl.globalGroup;sl.group = '';
    if(typeof sl.color !== 'string') sl.color = '';
    return;
  }
  var id = std ? g : (like && like.globalGroup) || ref.id;
  if(id) sl.globalGroup = id;else delete sl.globalGroup;
  sl.group = std ? (like ? like.group : GROUPS[g].en) : g;
  sl.color = (like && like.color) || ref.color || gOf(g).c;
}
/* Сопоставление старых и новых слайдов части по словам (самая длинная общая цепочка).
   map[j] = номер старого слайда для нового j или -1, gone = старые, которым пары нет. */
function alignTexts(a,b){
  var n = a.length, m = b.length, L = [], i, j, map = [], gone = [], pairs = [];
  for(i = 0;i <= n;i++){L.push([]);for(j = 0;j <= m;j++) L[i].push(0);}
  for(i = n - 1;i >= 0;i--) for(j = m - 1;j >= 0;j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j],L[i][j + 1]);
  i = 0;j = 0;
  while(i < n && j < m){if(a[i] === b[j]){pairs.push([i,j]);i++;j++;}else if(L[i + 1][j] >= L[i][j + 1]) i++;else j++;}
  for(j = 0;j < m;j++) map.push(-1);
  pairs.push([n,m]);
  var pi = 0, pj = 0;
  pairs.forEach(function(pr){
    var k = 0;
    while(pi + k < pr[0] && pj + k < pr[1]){map[pj + k] = pi + k;k++;}
    for(var x = pi + k;x < pr[0];x++) gone.push(x);
    if(pr[1] < m) map[pr[1]] = pr[0];
    pi = pr[0] + 1;pj = pr[1] + 1;
  });
  return {map:map,gone:gone};
}
function freshId(sh){var id = uid();while(sh.slides[id]) id = uid();return id;}

function patchShow(raw,song){
  var sh = clone(raw), before = readShow(sh), byId = {}, changed = false, removed = {}, keep = {};
  before.parts.forEach(function(p){byId[p.id] = p;});
  var ctx = {lang:song.trLang || before.lang || 'en',trTpl:null,trFirst:false};
  Object.keys(sh.slides).some(function(k){
    var items = (sh.slides[k] && Array.isArray(sh.slides[k].items)) ? sh.slides[k].items : [];
    for(var i = 0;i < items.length;i++) if(isTextItem(items[i]) && items[i].language){ctx.trTpl = clone(items[i]);ctx.trFirst = i === 0 && items.length > 1;return true;}
    return false;
  });
  var DEF_SLIDE = {group:null,color:'',settings:{},notes:'',items:[{type:'text',lines:[{align:'',text:[{value:'',style:'font-size:100px;'}]}],style:DEF_STYLE}]};
  var lastTpl = null;
  before.parts.some(function(p){if(p.ids.length){lastTpl = p.ids[0];return true;}return false;});

  song.parts.forEach(function(p){
    keep[p.id] = 1;
    var texts = String(p.text || '').trim() ? slidesOf(p) : [], trs = p.tr || [], old = byId[p.id], parent = sh.slides[p.id];
    if(!old || !parent){
      /* новая часть: слайд по образцу соседнего */
      if(!texts.length || parent) return;
      var tpl = lastTpl && sh.slides[lastTpl] ? sh.slides[lastTpl] : DEF_SLIDE;
      parent = childFrom(tpl);setGroup(parent,p.g,sh);parent.children = [];
      sh.slides[p.id] = parent;writeBoth(parent,texts[0],trs[0],ctx);
      for(var i = 1;i < texts.length;i++){var nid = freshId(sh), c = childFrom(tpl);writeBoth(c,texts[i],trs[i],ctx);sh.slides[nid] = c;parent.children.push(nid);}
      changed = true;lastTpl = p.id;
      return;
    }
    if(groupOf(parent) !== p.g){setGroup(parent,p.g,sh);changed = true;}
    if(!texts.length) return;
    /* слайды части сопоставляются по словам: нетронутые остаются как есть,
       изменённые правятся на месте, лишние убираются, новые встают по образцу соседа */
    var ids = old.ids.slice(), plan, gone = [], prev = null;
    if(!ids.length){if(writeBoth(parent,texts[0],trs[0],ctx)) changed = true;ids = [p.id];}
    var oldT = ids.map(function(k){return itemsText(sh.slides[k],false);}), pin = ids[0] === p.id ? 1 : 0;
    var al = alignTexts(oldT.slice(pin),texts.slice(pin).map(normText));
    plan = (pin ? [0] : []).concat(al.map.map(function(o){return o < 0 ? -1 : o + pin;}));
    gone = al.gone.map(function(o){return o + pin;});
    texts.forEach(function(t,j){
      var o = plan[j], id;
      if(o >= 0){id = ids[o];if(writeBoth(sh.slides[id],t,trs[j],ctx)) changed = true;}
      else{
        id = freshId(sh);
        var c = childFrom(sh.slides[prev || ids[0]] || parent);
        writeBoth(c,t,trs[j],ctx);sh.slides[id] = c;
        if(!Array.isArray(parent.children)) parent.children = [];
        parent.children.splice(prev && prev !== p.id ? parent.children.map(String).indexOf(prev) + 1 : 0,0,id);
        changed = true;
      }
      prev = id;
    });
    gone.forEach(function(o){
      var rid = ids[o];
      delete sh.slides[rid];removed[rid] = 1;changed = true;
      parent.children = (Array.isArray(parent.children) ? parent.children : []).filter(function(x){return String(x) !== rid;});
    });
    lastTpl = prev || lastTpl;
  });
  /* части, которых в песне больше нет */
  before.parts.forEach(function(p){
    if(keep[p.id] || !sh.slides[p.id]) return;
    (Array.isArray(sh.slides[p.id].children) ? sh.slides[p.id].children : []).forEach(function(k){k = String(k);if(sh.slides[k] && !keep[k]){delete sh.slides[k];removed[k] = 1;}});
    delete sh.slides[p.id];removed[p.id] = 1;changed = true;
  });
  /* язык перевода */
  if(song.trLang && before.lang && song.trLang !== before.lang){
    Object.keys(sh.slides).forEach(function(k){(Array.isArray(sh.slides[k].items) ? sh.slides[k].items : []).forEach(function(it){if(isTextItem(it) && it.language === before.lang){it.language = song.trLang;changed = true;}});});
  }
  /* порядок показа */
  Object.keys(sh.layouts).forEach(function(l){
    var lay = sh.layouts[l];
    if(!lay || !Array.isArray(lay.slides)) return;
    lay.slides.forEach(function(ref){if(ref && ref.children && typeof ref.children === 'object' && !Array.isArray(ref.children)) Object.keys(ref.children).forEach(function(k){if(removed[k]) delete ref.children[k];});});
    if(l !== before.lid) lay.slides = lay.slides.filter(function(ref){return !(ref && removed[String(ref.id)]);});
  });
  var order = song.order.map(String).filter(function(id){return sh.slides[id];});
  if(order.join('\u0001') !== before.order.join('\u0001')){
    var act = sh.layouts[before.lid], pool = {};
    if(!act){act = {name:'Default',notes:'',slides:[]};sh.layouts[before.lid || 'main'] = act;}
    (Array.isArray(act.slides) ? act.slides : []).forEach(function(ref){if(ref && sh.slides[ref.id]){var k = String(ref.id);(pool[k] = pool[k] || []).push(ref);}});
    act.slides = order.map(function(id){return pool[id] && pool[id].length ? pool[id].shift() : {id:id};});
    changed = true;
  }
  /* название */
  var name = String(song.name || '').trim();
  if(name && sh.name !== name){
    if(sh.meta && typeof sh.meta === 'object' && sh.meta.title === sh.name) sh.meta.title = name;
    sh.name = name;changed = true;
  }
  if(!changed) return {show:raw,changed:false};
  if(!sh.timestamps || typeof sh.timestamps !== 'object') sh.timestamps = {};
  var m = song.modified || Date.now(), c0 = Number(sh.timestamps.created) || 0;
  sh.timestamps.modified = c0 && c0 < 1e11 ? Math.round(m / 1000) : m;
  return {show:sh,changed:true};
}
/* У каждой песни в списке хранится её файл целиком (raw). Правка идёт по нему. */
function withRaw(song){
  song.raw = song.raw && isShow(song.raw) ? patchShow(song.raw,song).show : toShow(song)[1];
  return song;
}
function exportShow(s){return [s.sid || s.id,s.raw && isShow(s.raw) ? s.raw : toShow(s)[1]];}
function toProject(list,name){
  var shows = {}, now = Date.now();
  list.forEach(function(s){shows[s.id] = exportShow(s)[1];});
  return {project:{name:name || 'Песни',created:now,modified:now,parent:'/',shows:list.map(function(s){return {id:s.id};})},shows:shows};
}

/* ---------- разбор вставленного текста ---------- */
var MARK = [
  ['verse',/^(куплет|стих|строфа|verse|v)$/i],
  ['chorus',/^(припев|хор|кайырма|кайырмасы|қайырмасы|chorus|refrain|c)$/i],
  ['pre_chorus',/^(предприпев|пред-припев|pre-?chorus|p)$/i],
  ['bridge',/^(бридж|мост|bridge|b)$/i],
  ['intro',/^(вступление|интро|intro|i)$/i],
  ['outro',/^(концовка|кода|окончание|outro|ending|end|e)$/i],
  ['tag',/^(метка|тэг|тег|tag|t)$/i],
  ['break',/^(проигрыш|инструментал|interlude|instrumental|break)$/i]
];
function markOf(line){
  var t = line.trim();
  if(!t) return null;
  var br = /^[\[(]/.test(t);
  var m = t.match(/^[\[(]?\s*([A-Za-z\u0400-\u04FF-]+)\s*(\d{0,2})\s*[\])]?\s*([:.])?\s*(.*)$/);
  if(m && (m[1].length > 1 || br)){
    for(var i = 0;i < MARK.length;i++) if(MARK[i][1].test(m[1])){
      if(m[4] && !m[3] && !br) return null;
      return {g:MARK[i][0],n:m[2],rest:m[4]};
    }
  }
  var n = t.match(/^(\d{1,2})[.)]\s*(.*)$/);
  return n ? {g:'verse',n:n[1],rest:n[2]} : null;
}
function isChords(line){
  var t = line.trim();
  if(!t) return false;
  if(line.charAt(0) === '.') return true;
  var k = t.split(/\s+/);
  return k.every(function(x){return /^[A-H][#b]?(m|maj|min|dim|aug|sus|add|M)?\d{0,2}(\/[A-H][#b]?)?$/.test(x) || /^[|x\d()-]+$/.test(x);}) && k.some(function(x){return /^[A-H]/.test(x);});
}
function splitLines(text,n){
  var lines = String(text).split('\n').map(function(l){return l.trim();}).filter(Boolean), out = [];
  if(!n || lines.length <= n) return n ? lines.join('\n') : String(text);
  for(var i = 0;i < lines.length;i += n) out.push(lines.slice(i,i + n));
  if(out.length > 1 && out[out.length - 1].length === 1) out[out.length - 2] = out[out.length - 2].concat(out.pop());
  return out.map(function(c){return c.join('\n');}).join('\n\n');
}
function splitPart(p,n){
  var clean = function(x){return String(x).split('\n').map(function(l){return l.trim();}).filter(Boolean);};
  var tl = clean((p.tr || []).join('\n')), lines = clean(p.text);
  p.text = splitLines(p.text,n);
  if(!tl.length){delete p.tr;return;}
  var sl = slidesOf(p), k = 0;
  if(tl.length === lines.length) p.tr = sl.map(function(x){var c = x.split('\n').length, r = tl.slice(k,k + c).join('\n');k += c;return r;});
  else p.tr = sl.map(function(_,i){return i ? '' : tl.join('\n');});
}
var TRMARK = /^\s*\[#(\d+)(?::\s*([A-Za-z-]{2,12}))?\]\s*$/;
function takeTr(text){
  var out = [], chunks = [], cur = {o:[],t:[]}, ch = 'o', lang = '', any = false;
  function flush(){if(cur.o.length || cur.t.length) chunks.push({o:cur.o.filter(function(l){var m = markOf(l);return !(m && !m.rest);}).join('\n'),t:cur.t.join('\n')});cur = {o:[],t:[]};}
  String(text).replace(/\r\n?/g,'\n').split('\n').forEach(function(l){
    var m = l.match(TRMARK);
    if(m){
      any = true;
      if(m[2] || +m[1] > 1){ch = 't';if(!lang && m[2]) lang = m[2].toLowerCase();}
      else{if(cur.t.length){flush();out.push('');}ch = 'o';}
      return;
    }
    if(!l.trim()){flush();ch = 'o';out.push('');return;}
    if(ch === 't') cur.t.push(l.trim());else{cur.o.push(l.trim());out.push(l);}
  });
  flush();
  return {text:out.join('\n'),chunks:chunks.filter(function(c){return c.t;}),lang:LANG3[lang] || lang,any:any};
}
function putTr(parts,chunks){
  parts.forEach(function(p){
    var tr = slidesOf(p).map(function(sl){
      for(var i = 0;i < chunks.length;i++) if(chunks[i].o === sl || chunks[i].o.slice(-sl.length - 1) === '\n' + sl) return chunks[i].t;
      return '';
    });
    if(tr.some(Boolean)) p.tr = tr;
  });
}
/* ---------- текст с тегами, как в текстовом редакторе FreeShow ----------
   [Verse] начинает часть, пустая строка начинает новый слайд той же части,
   [#1] слова, [#2:en] перевод. Тег без слов повторяет такую же часть, что была выше. */
function groupKey(name){
  var n = String(name).trim().replace(/\s+/g,' '), low = n.toLowerCase(), hit = '';
  if(!n || n === '—' || n === '-') return 'other';
  Object.keys(NAMED).forEach(function(k){if(k.toLowerCase() === low) hit = k;});
  if(!hit) Object.keys(GROUPS).forEach(function(k){if(GROUPS[k].en && GROUPS[k].en.toLowerCase() === low) hit = k;});
  if(hit) return hit;
  var m = n.match(/^([A-Za-z\u0400-\u04FF-]+)\s*(\d{0,2})$/);
  if(m) for(var i = 0;i < MARK.length;i++) if(MARK[i][1].test(m[1])) return +m[2] > 1 ? GROUPS[MARK[i][0]].en + ' ' + (+m[2]) : MARK[i][0];
  return n;
}
function headOf(line){
  var m = String(line).match(/^\s*\[([^\[\]#][^\[\]]*)\]\s*$/);
  return m && !(m[1].trim().length > 1 && isChords(m[1])) ? groupKey(m[1]) : '';
}
function hasTags(text){return String(text).split(/\r\n?|\n/).some(headOf);}
function parseTagged(text,opt){
  opt = opt || {};
  var bl = [], cur = {o:[],t:[]}, ch = 'o', gap = false, head = null, open = false, lang = '', name = '', any = false;
  function flush(){
    if(cur.o.length || cur.t.length){
      bl.push({t:cur.o.join('\n'),g:head === null ? (bl.length ? 'cont' : opt.first || 'verse') : head,tr:cur.t.join('\n')});
      head = null;open = false;
    }
    cur = {o:[],t:[]};ch = 'o';gap = false;
  }
  /* тег без слов: повтор части, которая уже была */
  function repeat(){
    var from = -1, i, end;
    if(open) for(i = 0;i < bl.length;i++) if(bl[i].g === head) from = i;
    if(from >= 0){end = from + 1;while(end < bl.length && bl[end].g === 'cont') end++;bl = bl.concat(bl.slice(from,end).map(function(b){return {t:b.t,g:b.g,tr:b.tr,ref:1};}));}
    if(open){open = false;head = null;}
  }
  var lines = String(text).replace(/\r\n?/g,'\n').split('\n');
  if(!opt.noTitle){
    var fi = lines.findIndex(function(l){return !!headOf(l);}), pre = lines.slice(0,Math.max(0,fi)).filter(function(l){return l.trim();});
    if(pre.length === 1 && pre[0].trim().length <= 80 && !TRMARK.test(pre[0])){name = pre[0].trim();lines = lines.slice(fi);}
  }
  lines.forEach(function(l){
    var m = l.match(TRMARK), h = m ? '' : headOf(l);
    if(h){flush();repeat();head = h;open = true;}
    else if(m && (m[2] || +m[1] > 1)){
      any = true;
      if(m[2] && !lang) lang = m[2].toLowerCase();
      if(gap && cur.t.length) flush();
      ch = 't';gap = false;
    }
    else if(m) flush();
    else if(!l.trim()) gap = gap || cur[ch].length > 0;
    else{if(gap) flush();cur[ch].push(l.trim());}
  });
  flush();repeat();
  return {name:name,bl:bl,lang:LANG3[lang] || lang,tr:any};
}
function toTagged(bl,lang){
  return bl.filter(function(b){return b.t.trim();}).map(function(b,i){
    var head = b.g === 'cont' && i ? '' : '[' + (b.g === 'other' ? '—' : gOf(b.g === 'cont' ? 'verse' : b.g).en || '—') + ']\n';
    return head + (b.tr && b.tr.trim() ? '[#1]\n' + b.t.trim() + '\n[#2:' + (lang || 'en') + ']\n' + b.tr.trim() : b.t.trim());
  }).join('\n\n');
}
function parseLyrics(text,opt){
  opt = opt || {};
  var lines = String(text).replace(/\r\n?/g,'\n').split('\n').filter(function(l){return !isChords(l) && l.charAt(0) !== ';';});
  var blocks = [], cur = null, name = '';
  function push(){if(cur){cur.text = cur.lines.join('\n').replace(/\n{3,}/g,'\n\n').trim();blocks.push(cur);}cur = null;}
  if(lines.some(function(l){return markOf(l);})){
    lines.forEach(function(l){
      var m = markOf(l);
      if(m){push();cur = {g:m.g,n:m.n,lines:m.rest ? [m.rest] : []};}
      else{if(!cur){if(!l.trim()) return;cur = {g:null,lines:[]};}cur.lines.push(l.trim());}
    });
    push();
    if(blocks.length && blocks[0].g === null){
      if(!opt.noTitle && blocks[0].text.indexOf('\n') < 0 && blocks[0].text.length <= 80) name = blocks.shift().text;else blocks[0].g = 'verse';
    }
  }else{
    lines.join('\n').split(/\n[ \t]*\n/).forEach(function(b){b = b.split('\n').map(function(x){return x.trim();}).filter(Boolean).join('\n');if(b) blocks.push({g:'verse',text:b});});
    if(!opt.noTitle && blocks.length > 2 && blocks[0].text.indexOf('\n') < 0 && blocks[0].text.length <= 80) name = blocks.shift().text;
    var seen = {};
    blocks.forEach(function(b){seen[b.text] = (seen[b.text] || 0) + 1;});
    blocks.forEach(function(b){if(seen[b.text] > 1) b.g = 'chorus';});
  }
  var parts = [], order = [], by = {}, last = {};
  blocks.forEach(function(b){
    if(!b.text){var ref = by[b.g + '#' + (b.n || '')] || last[b.g];if(ref) order.push(ref);return;}
    var key = 't:' + b.g + ':' + b.text;
    if(by[key]){order.push(by[key]);return;}
    var p = {id:uid(),g:b.g,text:b.text};
    parts.push(p);order.push(p.id);by[key] = p.id;last[b.g] = p.id;
    if(!by[b.g + '#' + (b.n || '')]) by[b.g + '#' + (b.n || '')] = p.id;
  });
  return {name:name,parts:parts,order:order,refs:by};
}
function parseOpenSong(name,text){
  var doc, root;
  try{doc = new DOMParser().parseFromString(text,'application/xml');root = doc.documentElement;}catch(e){root = null;}
  if(!root || root.nodeName !== 'song' || !root.getElementsByTagName('lyrics').length) return [{file:name,bad:'Не похоже на песню OpenSong'}];
  function tag(t){var e = root.getElementsByTagName(t)[0];return e ? e.textContent.trim() : '';}
  var lyr = root.getElementsByTagName('lyrics')[0].textContent.replace(/\|\|/g,'\n\n').replace(/\|/g,'\n').replace(/_/g,'');
  var r = parseLyrics(lyr,{noTitle:true});
  if(!r.parts.length) return [{file:name,bad:'В файле нет слов песни'}];
  var L = {V:'verse',C:'chorus',B:'bridge',P:'pre_chorus',T:'tag',I:'intro',E:'outro'}, pres = tag('presentation').split(/\s+/).filter(Boolean);
  var ord = pres.map(function(t){var m = t.match(/^([A-Za-z])(\d*)$/);return m && L[m[1].toUpperCase()] ? r.refs[L[m[1].toUpperCase()] + '#' + m[2]] : null;});
  var meta = {}, map = {author:'author',copyright:'copyright',ccli:'CCLI',key:'key',hymn_number:'number'};
  Object.keys(map).forEach(function(k){if(tag(k)) meta[map[k]] = tag(k);});
  return [{file:name,song:{id:uid(),name:tag('title') || name.replace(/\.[a-z0-9]{1,5}$/i,''),meta:meta,parts:r.parts,order:pres.length && ord.every(Boolean) ? ord : r.order,created:Date.now(),modified:Date.now()}}];
}
/* Файл с телефона или компьютера: .show, .project или песня OpenSong. */
function parseFile(name,text){
  var out = [], j, head = text.slice(0,6);
  function one(id,sh){
    var s = fromShow(id,sh,name);
    if(!hasWords(s)) return {file:name,name:s.name,bad:'В файле нет слов. Это не песня, а другой показ FreeShow',nowords:true};
    s.raw = sh;
    return {file:name,song:s};
  }
  if(head.indexOf('PK') === 0 || head.indexOf('7z') === 0 || head.indexOf('Rar!') === 0) return [{file:name,bad:'Это архив. Распакуйте его и выберите файлы изнутри'}];
  if(/^\uFEFF?\s*</.test(text.slice(0,200))) return parseOpenSong(name,text);
  try{j = JSON.parse(text.replace(/^\uFEFF/,''));}catch(e){return [{file:name,bad:'Файл не читается как JSON'}];}
  try{
    if(Array.isArray(j) && j.length === 2 && isShow(j[1])) out.push(one(j[0],j[1]));
    else if(j && j.shows && typeof j.shows === 'object' && !j.slides) Object.keys(j.shows).forEach(function(id){try{out.push(one(id,j.shows[id]));}catch(e){out.push({file:name,bad:'В проекте есть запись без слайдов'});}});
    else if(isShow(j)) out.push(one(j.id,j));
    else out.push({file:name,bad:'Не похоже на песню FreeShow'});
  }catch(e){out.push({file:name,bad:'Не похоже на песню FreeShow'});}
  if(!out.length) out.push({file:name,bad:'В файле нет песен'});
  return out;
}

/* ---------- ссылка на список: слова песен лежат в самой ссылке ---------- */
function packList(name,songs){
  return {v:1,n:String(name || ''),s:songs.map(function(s){
    var idx = {}, parts = s.parts.filter(function(p){return String(p.text || '').trim();});
    parts.forEach(function(p,i){idx[p.id] = i;});
    var o = {n:s.name,p:parts.map(function(p){return p.tr && p.tr.some(Boolean) ? [p.g,p.text,p.tr] : [p.g,p.text];}),o:s.order.map(function(id){return idx[id];}).filter(function(i){return i != null;})};
    if(s.trLang && parts.some(function(p){return p.tr;})) o.l = s.trLang;
    return o;
  })};
}
function unpackList(o){
  if(!o || typeof o !== 'object' || !Array.isArray(o.s) || o.s.length > 300) throw new Error('bad');
  var now = Date.now();
  function str(x,max){return typeof x === 'string' ? x.slice(0,max) : '';}
  return {name:str(o.n,200),songs:o.s.map(function(s){
    if(!s || typeof s !== 'object' || !Array.isArray(s.p)) throw new Error('bad');
    var parts = s.p.slice(0,200).map(function(p){
      if(!Array.isArray(p)) throw new Error('bad');
      var part = {id:uid(),g:str(p[0],40) || 'verse',text:str(p[1],20000)};
      if(Array.isArray(p[2])) part.tr = p[2].slice(0,200).map(function(t){return str(t,20000);});
      return part;
    }).filter(function(p){return p.text.trim();});
    var song = {id:uid(),name:str(s.n,200) || 'Без названия',meta:{},parts:parts,
      order:(Array.isArray(s.o) ? s.o : []).slice(0,500).map(function(i){return parts[i] ? parts[i].id : null;}).filter(Boolean),created:now,modified:now};
    if(!song.order.length) song.order = parts.map(function(p){return p.id;});
    if(str(s.l,12) && parts.some(function(p){return p.tr;})) song.trLang = str(s.l,12);
    return song;
  }).filter(function(s){return s.parts.length;})};
}
function b64u(bytes){
  var s = '', i;
  for(i = 0;i < bytes.length;i += 0x8000) s += String.fromCharCode.apply(null,bytes.subarray(i,i + 0x8000));
  return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function unb64u(str){
  var b = atob(str.replace(/-/g,'+').replace(/_/g,'/')), out = new Uint8Array(b.length);
  for(var i = 0;i < b.length;i++) out[i] = b.charCodeAt(i);
  return out;
}
function pipe(bytes,stream){
  var w = stream.writable.getWriter();
  function quiet(){}
  w.write(bytes).catch(quiet);w.close().catch(quiet);
  return new Response(stream.readable).arrayBuffer().then(function(b){return new Uint8Array(b);});
}
/* 'z' = сжато, 'u' = как есть (браузер без сжатия) */
function encodeLink(obj){
  var bytes = new TextEncoder().encode(JSON.stringify(obj));
  if(typeof CompressionStream !== 'function' || typeof Response !== 'function') return Promise.resolve('u' + b64u(bytes));
  var cs;
  try{cs = new CompressionStream('deflate-raw');}catch(e){return Promise.resolve('u' + b64u(bytes));}
  return pipe(bytes,cs).then(function(z){return 'z' + b64u(z);},function(){return 'u' + b64u(bytes);});
}
function decodeLink(str){
  return Promise.resolve().then(function(){
    str = String(str || '');
    if(str.length > 400000) throw new Error('long');
    var kind = str.charAt(0), bytes = unb64u(str.slice(1));
    if(kind === 'u') return bytes;
    if(kind !== 'z' || typeof DecompressionStream !== 'function') throw new Error(kind === 'z' ? 'nozip' : 'bad');
    var ds;
    try{ds = new DecompressionStream('deflate-raw');}catch(e){throw new Error('nozip');}
    return pipe(bytes,ds);
  }).then(function(bytes){
    if(bytes.length > 3000000) throw new Error('long');
    return unpackList(JSON.parse(new TextDecoder().decode(bytes)));
  });
}
