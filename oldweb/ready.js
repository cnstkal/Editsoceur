/* 하두리·다모임·옛 네이버·블라인드: 그리기 파일 다음, ios26/shell.js 앞에 불러온다.
   기본 그림을 다 받은 뒤 shell.js 가 다시 그리게(PREADY) 하고, 고정 문구(K.fixed)에는 칸을 만들지 않는다. */
(function(){
var scan=K.scan;K.scan=function(c,t){var r=scan(c,t);if(K.fixed)Object.keys(r.t).forEach(function(k){if(K.fixed.has(k)||!k.trim())delete r.t[k]});return r};
var L=window.OLDIMG||[];window.PREADY=Promise.race([Promise.all(L.map(function(i){return i.complete?0:new Promise(function(r){i.addEventListener('load',r);i.addEventListener('error',r)})})),new Promise(function(r){setTimeout(r,15000)})]);
})();
