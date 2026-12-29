/* 음악 화면들이 같이 쓰는 조각: MU.ctl 의 시간 글자를 러닝타임에 맞게 다시 씀 */
(function(){var d=VW.d,K=d.K,W6='rgba(255,255,255,.6)';
function secs(s){return String(s||'').split(':').reduce(function(a,b){return a*60+(+b||0)},0)}
function tm(s){s=Math.max(0,Math.floor(s));var h=Math.floor(s/3600),m=Math.floor(s%3600/60),q=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+q:m+':'+q}
d.mu={secs:secs,
 /* 앨범 커버: 넣은 사진이 표지와 배경 색에 함께 쓰임 */
 art:function(u){var p=u?d.pic(u):null;if(p)K.O.img.album=p;else delete K.O.img.album},
 /* 재생바 t초 / len초, 음량 vol(0~100). 원래 시간 글자 줄만 비워 두고 다시 씀 */
 ctl:function(t,len,vol,o){len=len||1;var p=Math.max(0,Math.min(1,t/len)),a=Object.assign({},o,{pos:p,vol:Math.max(0,Math.min(100,+vol||0))/100});
  K.clip(0,0,393,575,0,function(){MU.ctl(a)});K.clip(0,594,393,260,0,function(){MU.ctl(a)});
  K.txt(tm(p*len),32,586,11.5,600,W6);d.right('-'+tm(len-Math.floor(p*len)),361,586,11.5,600,W6)}};
})();
