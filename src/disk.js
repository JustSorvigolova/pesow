'use strict';
/* ==========================================================================
   Песни на Google Диске. Сайт говорит со скриптом владельца папки (disk/Code.gs),
   сам входа в Google не просит. Пусто: сайт работает без Диска, песни только в браузере.
   ========================================================================== */
var DISK_URL = 'https://script.google.com/macros/s/AKfycbxeo1fOppQPGURhnHuawcoUiAmuLpAEASVN_jflWW-62T2S4KwXuZqAezyiO3SGHW939A/exec';
var DISK = (function(){
  var LS = 'pesni-show:key', st = {on:!!DISK_URL,s:'idle',done:0,total:0,at:0,wait:0,net:true,pas:null}, busy = false, again = false, pushT = 0, skip = {}, mem = '';
  function key(){try{return localStorage.getItem(LS) || mem;}catch(e){return mem;}}
  function setKey(k){mem = k;try{if(k) localStorage.setItem(LS,k);else localStorage.removeItem(LS);}catch(e){}}
  /* тело уходит как простой текст: на такой запрос браузер не просит у Google отдельного разрешения */
  function call(q){
    var c = typeof AbortController === 'function' ? new AbortController() : null, t = c && setTimeout(function(){c.abort();},60000);
    return fetch(DISK_URL,{method:'POST',body:JSON.stringify(q),signal:c ? c.signal : undefined}).then(function(r){
      if(!r.ok) throw new Error('net');
      return r.json();
    }).then(function(j){clearTimeout(t);st.net = true;return j;},function(){clearTimeout(t);throw new Error('net');});
  }
  function auth(q){
    q.t = key();
    return call(q).then(function(r){if(r.e === 'key'){st.s = 'idle';setKey('');LOCK.setOwn('');throw new Error('key');}return r;});
  }
  function changed(){refresh();persist();}
  function swap(s){var i = S.songs.findIndex(function(x){return x.id === s.id;});if(i >= 0) S.songs[i] = s;return i >= 0;}
  function copyOf(s,o){var n = {};Object.keys(s).forEach(function(k){n[k] = s[k];});Object.keys(o).forEach(function(k){if(o[k] === undefined) delete n[k];else n[k] = o[k];});return n;}
  function take(f,x){
    var it;
    try{it = parseFile(f.n,x)[0];}catch(e){it = null;}
    if(!it || !it.song){skip[f.i] = f.m;return;}
    delete skip[f.i];
    var n = it.song, old = S.songs.filter(function(s){return s.file === f.i;})[0], twin = song(n.id);
    if(old && old.wait) return;
    if(!old && twin && !twin.file){
      /* та же песня уже есть в браузере: берём с Диска, но свежую правку отсюда не теряем */
      if(twin.modified > n.modified && JSON.stringify(exportShow(twin)) !== x){swap(copyOf(twin,{file:f.i,fm:f.m,src:x,wait:1}));return;}
      old = twin;
    }
    n.sid = n.id;
    if(old) n.id = old.id;
    else if(twin) n.id = n.id + '_' + f.i.slice(-6);
    n.file = f.i;n.fm = f.m;n.src = x;
    if(!swap(n)) S.songs.push(n);
  }
  function sync(){
    if(!st.on || !key() || LOCK.locked()) return Promise.resolve();
    if(busy){again = true;return Promise.resolve();}
    busy = true;st.s = 'load';st.done = st.total = 0;refresh();
    return push().then(function(){return auth({a:'list'});}).then(function(r){
      if(!r.l) throw new Error('srv');
      /* задан ли пароль для удаления: старый скрипт об этом не говорит */
      st.pas = typeof r.pas === 'boolean' ? r.pas : null;
      var live = {}, need = [];
      r.l.forEach(function(f){
        live[f.i] = 1;
        var s = S.songs.filter(function(x){return x.file === f.i;})[0];
        if(s ? s.fm !== f.m && !s.wait : skip[f.i] !== f.m) need.push(f);
      });
      /* на Диске файла больше нет: песня уходит и отсюда, кроме той, что сейчас правят */
      var gone = S.songs.filter(function(s){return s.file && !live[s.file] && !s.wait && !(S.draft && S.draft.id === s.id);}).map(function(s){return s.id;});
      if(gone.length) removeSongs(gone);
      st.total = need.length;changed();
      var packs = [];
      while(need.length) packs.push(need.splice(0,12));
      function worker(){
        var p = packs.shift();
        if(!p) return Promise.resolve();
        return auth({a:'get',i:p.map(function(f){return f.i;})}).then(function(g){
          if(!g.l) throw new Error('srv');
          g.l.forEach(function(x){var f = p.filter(function(y){return y.i === x.i;})[0];if(f && typeof x.x === 'string') take(f,x.x);});
          st.done += p.length;changed();
          return worker();
        });
      }
      return Promise.all([worker(),worker(),worker()]);
    }).then(function(){
      /* песни, которые есть только в этом браузере, тоже уходят в общую папку */
      S.songs.filter(function(s){return !s.file && !s.wait;}).forEach(function(s){swap(copyOf(s,{wait:1}));});
      return push();
    }).then(function(){st.s = 'ok';st.at = Date.now();},function(e){fail(e);}).then(function(){
      busy = false;changed();
      if(again){again = false;return sync();}
    });
  }
  function fail(e){
    if(e && e.message === 'key'){gate.mode = '';toast('Код сменили. Введите новый.');render();return;}
    st.net = !(e && e.message === 'net');st.s = 'err';
  }
  /* отправка правок по одной; не ушедшие остаются в очереди и уходят при следующей сверке */
  function push(){
    var s = S.songs.filter(function(x){return x.wait;})[0];
    st.wait = S.songs.filter(function(x){return x.wait;}).length;
    if(s){
      var x = JSON.stringify(exportShow(s)), q = s.file ? {a:'put',i:s.file,o:s.src,x:x,n:fileName(s)} : {a:'add',x:x,n:fileName(s)};
      return auth(q).then(function(r){
        var cur = song(s.id);
        if(r.i){
          if(cur) swap(copyOf(cur,{file:r.i,fm:r.m,src:x,sid:cur.sid || cur.id,wait:cur === s ? undefined : 1}));
        }else if(r.e === 'old' || r.e === 'gone'){
          /* на Диске песню успели изменить: обе версии остаются */
          if(cur){
            var c = JSON.parse(JSON.stringify(cur));
            c.id = uid();delete c.sid;delete c.file;delete c.fm;delete c.src;c.wait = 1;
            if(r.e === 'old') c.name += ' (правка с сайта)';
            settle(c);S.songs.push(c);
            S.songs = S.songs.filter(function(y){return y.id !== cur.id;});
            S.lists.forEach(function(l){l.ids = l.ids.map(function(id){return id === cur.id ? c.id : id;});});
            if(S.cur === cur.id) S.cur = c.id;
            if(r.e === 'old') toast('Песню «' + cur.name + '» изменили на Диске. Ваша правка сохранена рядом отдельной песней.');
            again = busy || again;
          }
        }else throw new Error('srv');
        changed();
        return push();
      });
    }
    return Promise.resolve();
  }
  function pushSoon(ms){
    if(!st.on || !key()) return;
    clearTimeout(pushT);
    pushT = setTimeout(function(){
      if(busy){again = true;return;}
      busy = true;refresh();
      push().then(function(){if(st.s === 'err') st.s = 'ok';},fail).then(function(){busy = false;changed();if(again){again = false;sync();}});
    },ms || 300);
  }
  return {st:st,call:call,key:key,setKey:setKey,sync:sync,pushSoon:pushSoon,
    /* удаление только с паролем: его проверяет скрипт, сайт пароль не хранит. Файлы уходят в корзину Диска сразу,
       back = вернуть их оттуда. Очереди удалений нет: без ответа скрипта ничего не удаляется. */
    setPas:function(p){return auth({a:'pas',p:p}).then(function(r){if(r.ok || r.e === 'have') st.pas = true;return r;});},
    del:function(files,p,back){return auth({a:back ? 'unrm' : 'rm',i:files,p:p}).then(function(r){if(r.e === 'nopas') st.pas = false;return r;});},
    save:function(){return {skip:skip};},
    load:function(o){if(o && typeof o === 'object' && o.skip && typeof o.skip === 'object') skip = o.skip;}};
})();
