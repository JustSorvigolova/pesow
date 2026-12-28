'use strict';
/* ==========================================================================
   Хранение в браузере. Сначала IndexedDB (песен может быть много, у каждой
   лежит её файл целиком), если её нет, localStorage, иначе только память.
   ========================================================================== */
var DB = (function(){
  var kind = 'mem', db = null, NAME = 'pesni-show', LS = 'pesni-show:';
  function reqP(rq){return new Promise(function(res,rej){rq.onsuccess = function(){res(rq.result);};rq.onerror = function(){rej(rq.error);};});}
  function idbOpen(){
    return new Promise(function(res,rej){
      var rq = indexedDB.open(NAME,1);
      rq.onupgradeneeded = function(){
        var d = rq.result;
        if(!d.objectStoreNames.contains('songs')) d.createObjectStore('songs',{keyPath:'id'});
        if(!d.objectStoreNames.contains('kv')) d.createObjectStore('kv');
      };
      rq.onsuccess = function(){res(rq.result);};
      rq.onerror = function(){rej(rq.error);};
      rq.onblocked = function(){rej(new Error('blocked'));};
    });
  }
  function open(){
    return Promise.resolve().then(function(){
      if(typeof indexedDB === 'undefined' || !indexedDB) throw new Error('no idb');
      /* если браузер молчит дольше трёх секунд, работаем без IndexedDB */
      return new Promise(function(res,rej){
        var done = false, t = setTimeout(function(){if(!done){done = true;rej(new Error('slow'));}},3000);
        idbOpen().then(function(d){if(done){try{d.close();}catch(e){}return;}done = true;clearTimeout(t);res(d);},function(e){if(!done){done = true;clearTimeout(t);rej(e);}});
      });
    }).then(function(d){db = d;kind = 'idb';},function(){
      try{localStorage.setItem(LS + 'probe','1');localStorage.removeItem(LS + 'probe');kind = 'ls';}catch(e){kind = 'mem';}
    }).then(function(){return kind;});
  }
  function all(){
    if(kind === 'idb'){
      var t = db.transaction(['songs','kv'],'readonly'), kv = t.objectStore('kv');
      return Promise.all([reqP(t.objectStore('songs').getAll()),reqP(kv.getAllKeys()),reqP(kv.getAll())]).then(function(r){
        var o = {};
        r[1].forEach(function(k,i){o[k] = r[2][i];});
        return {songs:r[0],kv:o};
      });
    }
    var out = {songs:[],kv:{}};
    if(kind === 'ls'){
      for(var i = 0;i < localStorage.length;i++){
        var k = localStorage.key(i);
        if(!k || k.indexOf(LS) !== 0) continue;
        try{
          var v = JSON.parse(localStorage.getItem(k));
          if(k.indexOf(LS + 's:') === 0) out.songs.push(v);
          else if(k.indexOf(LS + 'k:') === 0) out.kv[k.slice(LS.length + 2)] = v;
        }catch(e){}
      }
    }
    return Promise.resolve(out);
  }
  /* puts: песни целиком, dels: коды удалённых песен, kv: {ключ: значение} */
  function save(puts,dels,kv){
    if(kind === 'idb') return new Promise(function(res,rej){
      var t = db.transaction(['songs','kv'],'readwrite'), s = t.objectStore('songs'), k = t.objectStore('kv');
      t.oncomplete = function(){res();};
      t.onerror = t.onabort = function(){rej(t.error || new Error('tx'));};
      puts.forEach(function(x){s.put(x);});
      dels.forEach(function(id){s.delete(id);});
      Object.keys(kv).forEach(function(key){k.put(kv[key],key);});
    });
    if(kind === 'ls') return Promise.resolve().then(function(){
      dels.forEach(function(id){localStorage.removeItem(LS + 's:' + id);});
      puts.forEach(function(x){localStorage.setItem(LS + 's:' + x.id,JSON.stringify(x));});
      Object.keys(kv).forEach(function(key){localStorage.setItem(LS + 'k:' + key,JSON.stringify(kv[key]));});
    });
    return Promise.resolve();
  }
  return {open:open,all:all,save:save,kind:function(){return kind;}};
})();

/* ---------- файлы: архив .zip без сжатия, скачивание, «Поделиться» ---------- */
var CRC = (function(){var t = [], n, c, k;for(n = 0;n < 256;n++){c = n;for(k = 0;k < 8;k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;t[n] = c >>> 0;}return t;})();
function crc32(b){var c = 0xFFFFFFFF;for(var i = 0;i < b.length;i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8);return (c ^ 0xFFFFFFFF) >>> 0;}
/* files: [{name, text}] -> Uint8Array архива */
function makeZip(files){
  var enc = new TextEncoder(), chunks = [], central = [], off = 0, seen = {};
  function u16(n){return [n & 255,(n >>> 8) & 255];}
  function u32(n){return [n & 255,(n >>> 8) & 255,(n >>> 16) & 255,(n >>> 24) & 255];}
  var d = new Date(), time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  files.forEach(function(f){
    var nm = f.name, i = 2;
    while(seen[nm.toLowerCase()]) nm = f.name.replace(/(\.[^.]+)?$/,' (' + (i++) + ')$1');
    seen[nm.toLowerCase()] = 1;
    var name = enc.encode(nm), data = enc.encode(f.text), crc = crc32(data);
    var head = [].concat(u16(20),u16(0x800),u16(0),u16(time),u16(date),u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0));
    chunks.push(new Uint8Array([0x50,0x4B,3,4].concat(head)),name,data);
    central.push({head:head,name:name,off:off});
    off += 30 + name.length + data.length;
  });
  var cstart = off;
  central.forEach(function(c){
    chunks.push(new Uint8Array([0x50,0x4B,1,2].concat(u16(20),c.head,u16(0),u16(0),u16(0),u32(0),u32(c.off))),c.name);
    off += 46 + c.name.length;
  });
  chunks.push(new Uint8Array([0x50,0x4B,5,6].concat(u16(0),u16(0),u16(central.length),u16(central.length),u32(off - cstart),u32(cstart),u16(0))));
  var total = 0, out, p = 0;
  chunks.forEach(function(c){total += c.length;});
  out = new Uint8Array(total);
  chunks.forEach(function(c){out.set(c,p);p += c.length;});
  return out;
}
var CAP = {dl:null};
try{if(window.claude && typeof window.claude.use === 'function') window.claude.use('downloads').then(function(d){CAP.dl = d || null;},function(){});}catch(e){}
function canShareFiles(){
  try{return !!(navigator.share && navigator.canShare && typeof File === 'function' && navigator.canShare({files:[new File(['{}'],'x.show',{type:'application/json'})]}));}catch(e){return false;}
}
/* files: [{name, data(строка или Uint8Array)}]. Ответ: 'shared', 'saved', 'cancel' или 'fail'. */
function sendFiles(files,share,title){
  if(share && canShareFiles()){
    var list = files.map(function(f){return new File([f.data],f.name,{type:/\.zip$/i.test(f.name) ? 'application/zip' : 'application/json'});});
    try{if(navigator.canShare({files:list})) return navigator.share({files:list,title:title || ''}).then(function(){return 'shared';},function(e){return e && e.name === 'AbortError' ? 'cancel' : downloadFiles(files);});}catch(e){}
  }
  return downloadFiles(files);
}
function downloadFiles(files){
  if(CAP.dl){
    /* страница-проба внутри Claude: туда отдаются только файлы с привычным окончанием */
    return files.reduce(function(p,f){
      return p.then(function(r){
        if(r === 'cancel' || r === 'fail') return r;
        return CAP.dl.save({filename:/\.(zip|json)$/i.test(f.name) ? f.name : f.name + '.json',data:f.data}).then(function(){return 'saved';},function(e){return e && e.code === 'declined' ? 'cancel' : 'fail';});
      });
    },Promise.resolve('saved'));
  }
  return new Promise(function(res){
    var i = 0;
    (function next(){
      if(i >= files.length) return res('saved');
      var f = files[i++];
      try{
        var url = URL.createObjectURL(new Blob([f.data],{type:'application/octet-stream'})), a = document.createElement('a');
        a.href = url;a.download = f.name;a.style.display = 'none';
        document.body.appendChild(a);a.click();
        setTimeout(function(){a.remove();URL.revokeObjectURL(url);},4000);
      }catch(e){return res('fail');}
      setTimeout(next,files.length > 1 ? 400 : 0);
    })();
  });
}
