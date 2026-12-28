/* 디시 갤러리 목록 편집칸 */
(function(){
var $=function(i){return document.getElementById(i)},STORE='editsoceur-dcinside-list-v1',S;
function P(t,h,n,ip,d,v,r,c,img,nt){return{t:t,h:h,n:n,ip:ip,d:d,v:v,r:r,c:c,img:img?1:0,nt:nt?1:0}}
var DEF={r:'9:16',gal:'고양이 갤러리',hs:'일반, 사진, 질문, 하소연',star:true,p:[P('아픈 고양이는 글 쓰지 말고 병원부터','','갤러리지기','','12.04','2658','152','0',0,1),P('재택근무하는데 상사가 바뀜','사진','냥집사2호','','15:58','7324','29','5',1),P('8만 원짜리 캣타워 샀는데 상자에서 잠','하소연','ㅇㅇ','118.235','15:41','311','11','2'),P('새벽 4시마다 깨우는데 왜 이러냐','질문','새벽반','39.7','15:26','188','4','3'),P('오늘의 골골송','사진','월급루팡','211.36','15:02','240','6','1',1),P('츄르 하나로 여기까지 옴','일반','눈팅만','223.38','14:47','96','1','0'),P('형들 숨숨집 추천 좀','질문','초보','106.101','14:20','134','2','4'),P('택배 상자가 제일 낫다','일반','도각도각','','13:55','2210','41','8'),P('꾹꾹이 왜 이제 알았지','일반','지나가던갤러','175.223','13:31','87','0','0'),P('캣타워 근황','사진','밥돌이','','13:08','402','9','2',1),P('새벽 우다다 때문에 하루 다 감','하소연','갤러1','58.29','12:40','119','3','1'),P('츄르 vs 캔 뭐가 더 중요함?','질문','배고픈갤러','14.52','12:12','76','1','2')]};
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
function render(){$('cap').innerHTML='<div class="gh'+(S.star?'':' nostar')+'" data-hs="'+esc(S.hs==null?DEF.hs:S.hs)+'"><div class="g">'+esc(S.gal)+'</div></div><ul id="dlist">'+S.p.map(function(x){return '<li'+['t','h','n','ip','d','v','r','c','img','nt'].map(function(k){return ' data-'+k+'="'+esc(x[k])+'"'}).join('')+'>'+esc(x.t)+'</li>'}).join('')+'</ul>'}
function list(){$('pList').innerHTML=S.p.map(function(x,i){function f(k,l){return '<label>'+l+'<input data-f="'+k+'" value="'+esc(x[k])+'"></label>'}
 function sw(k,l){return '<label class="xk"><input type="checkbox" data-f="'+k+'"'+(x[k]?' checked':'')+'> '+l+'</label>'}
 return '<div class="xc" data-i="'+i+'">'+f('t','제목')+(x.nt?f('c','댓글'):f('h','말머리')+'<div class="dcr c2">'+f('n','닉네임')+f('ip','아이피')+'</div>'+f('d','시간')+'<div class="dcr c3">'+f('v','조회수')+f('c','댓글')+f('r','추천')+'</div>')+
 '<div class="xks">'+sw('nt','공지')+sw('img','사진 글')+'</div><div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'}).join('')}
function set(){$('ratio').value=S.r;$('gal').value=S.gal;$('hs').value=S.hs==null?DEF.hs:S.hs;$('star').checked=!!S.star}
function load(reset){if(reset)try{localStorage.removeItem(STORE)}catch(e){}try{var s=!reset&&localStorage.getItem(STORE);S=s?JSON.parse(s):JSON.parse(JSON.stringify(DEF));if(!Array.isArray(S.p))throw 0}catch(e){S=JSON.parse(JSON.stringify(DEF))}set();list();render()}
$('ratio').onchange=function(){S.r=this.value;persist();render()};$('hs').oninput=function(){S.hs=this.value;persist();render()};$('gal').oninput=function(){S.gal=this.value;persist();render()};$('star').onchange=function(){S.star=this.checked;persist();render()};
var L=$('pList'),ix=function(e){return +e.target.closest('.xc').dataset.i};
L.addEventListener('input',function(e){var f=e.target.dataset.f;if(!f||e.target.type==='checkbox')return;S.p[ix(e)][f]=e.target.value;persist();render()});
L.addEventListener('change',function(e){var t=e.target;if(t.type!=='checkbox')return;S.p[ix(e)][t.dataset.f]=t.checked?1:0;persist();list();render()});
L.addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=ix(e),m=S.p,j=a==='u'?i-1:i+1;if(a==='x')m.splice(i,1);else{if(j<0||j>=m.length)return;var t=m[i];m[i]=m[j];m[j]=t}persist();list();render()});
$('addP').onclick=function(){S.p.push(P('새 게시글','일반','ㅇㅇ','123.45','13:00','0','0','0'));persist();list();render()};
$('reset').onclick=function(){load(true)};
load(false);
})();
