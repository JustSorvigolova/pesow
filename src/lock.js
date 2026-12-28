'use strict';
/* ==========================================================================
   Вход по коду из четырёх цифр.
   SITE_KOD: '' = общего кода нет, 'off' = сбросить коды на всех устройствах,
   иначе строка вида k1.соль.отпечаток, её выдаёт сам сайт: меню, «Код входа».
   Самого кода здесь нет. Это замок от случайных гостей, а не защита: сайт открытый,
   и знающий человек четыре цифры подберёт. Песен в коде сайта нет.
   ========================================================================== */
var SITE_KOD = '';
var LOCK = (function(){
  var LS = 'pesni-show:kod', SS = 'pesni-show:open', TRY = 'pesni-show:try', mem = {};
  function store(n){try{return window[n];}catch(e){return null;}}
  function get(n,k){try{var v = store(n).getItem(k);return v == null ? (mem[k] || '') : v;}catch(e){return mem[k] || '';}}
  function put(n,k,v){mem[k] = v;try{if(v) store(n).setItem(k,v);else store(n).removeItem(k);}catch(e){}}
  function ok(k){return /^k1\.[A-Za-z0-9_-]{16,40}\.[A-Za-z0-9_-]{43}$/.test(k || '');}
  function shared(){return ok(SITE_KOD);}
  function active(){
    if(shared()) return SITE_KOD;
    var own = SITE_KOD === 'off' ? '' : get('localStorage',LS);
    return ok(own) ? own : '';
  }
  function can(){return !!(window.crypto && window.crypto.subtle && window.crypto.getRandomValues);}
  function mark(code,salt){
    return window.crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveBits']).then(function(key){
      return window.crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:unb64u(salt),iterations:250000},key,256);
    }).then(function(b){return b64u(new Uint8Array(b));});
  }
  function make(code){
    var s = b64u(window.crypto.getRandomValues(new Uint8Array(16)));
    return mark(code,s).then(function(h){return 'k1.' + s + '.' + h;});
  }
  function check(code){
    var k = active().split('.');
    return mark(code,k[1]).then(function(h){return h === k[2];});
  }
  /* после пяти ошибок подряд пауза 30 секунд */
  function tries(){try{return JSON.parse(get('localStorage',TRY)) || {n:0,t:0};}catch(e){return {n:0,t:0};}}
  function wait(){var t = tries();return t.n >= 5 ? Math.max(0,Math.ceil((t.t + 30000 - Date.now()) / 1000)) : 0;}
  function miss(){var t = tries(), n = t.n >= 5 ? 1 : t.n + 1;put('localStorage',TRY,JSON.stringify({n:n,t:Date.now()}));}
  return {active:active,shared:shared,can:can,make:make,check:check,wait:wait,miss:miss,
    locked:function(){var a = active();return DISK.st.on && !(a && DISK.key()) || !!a && get('sessionStorage',SS) !== a;},
    open:function(){put('localStorage',TRY,'');put('sessionStorage',SS,active());},
    close:function(){put('sessionStorage',SS,'');},
    setOwn:function(k){put('localStorage',LS,k);put('sessionStorage',SS,k ? active() : '');}};
})();
