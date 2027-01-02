/* 인스타 홈·검색·DM 목록 편집칸. 값은 셋이 같이 쓰고(내 사진·안읽은 DM), 그림은 view/p/insta-main.js 가 window.IGM 을 보고 그림 */
(function(){
var $=function(i){return document.getElementById(i)},PF=/[?&]pf=1/.test(location.search),S,DB=null,V='../view/img/';
function im(n){return V+n+'.jpg'}
var DEF={me:im('a1'),bd:'2',hd:1,
 st:[['a5','haru_log'],['a2','minjae.kim'],['a3','seoyeon__'],['a7','cafe.onda'],['a4','jiho_02'],['a6','studio.mori']].map(function(x,i){return{img:im(x[0]),n:x[1],seen:i>3?1:0}}),
 po:[{av:im('a7'),n:'cafe.onda',vb:1,ring:0,rec:0,img:im('v2'),r:'4:5',mute:0,lk:'963',cm:'1,058',rp:'26',sh:'97',lav:im('a2'),ln:'minjae.kim',tx:'새해 첫 브런치 메뉴가 나왔어요 🍳\n\n아보카도 토스트와 반숙 계란을 한 접시에 담았습니다.\n이번 주 토요일부터 만나요!\n\n#브런치 #신메뉴 #카페온다',op:1,dt:'1일 전'},
  {av:im('a5'),n:'haru_log',vb:1,ring:1,rec:1,img:im('v7'),r:'4:5',mute:1,lk:'482',cm:'450',rp:'22',sh:'26',lav:'',ln:'',tx:'🎉 새해 첫 일출 보고 왔어요! 올해도 잘 부탁드려요\n다들 새해 복 많이 받으세요',op:0,dt:'16시간 전'},
  {av:im('a6'),n:'studio.mori',vb:0,ring:0,rec:0,img:im('v6'),r:'4:5',mute:0,lk:'1,204',cm:'88',rp:'9',sh:'41',lav:'',ln:'',tx:'겨울 캠핑의 밤',op:0,dt:'2일 전'}],
 q:'검색',gr:[['v1','9,716'],['s3','172만'],['v4','305만'],['x12',''],['v5','522만'],['s5','87.2만'],['v8','33.2만'],['x15','574만'],['s2','12.4만'],['v3','8,201'],['x1','45.1만'],['s7','61만'],['v6','3.3만'],['x11','2,940'],['s4','19만']].map(function(x){return{img:im(x[0]),v:x[1]}}),
 id:'haneul.01',note:'노래를 공유해보세요...',loc:1,map:1,
 ls:[['a5','haru_log','새해 복 많이 받아!! 😊','12시간',0,1,1],['a7','cafe.onda','회원님에게 메시지를 보냈습니다','2일',1,0,0],['a2','minjae.kim','사진을 보냈습니다','5일',0,0,0],['a3','seoyeon__','토요일에 시간 괜찮아? 전시 보러 가자고 했던 거 이번 주까지래','6일',0,0,0],['a6','studio.mori','회원님에게 메시지를 보냈습니다','1주',1,0,0],['a4','jiho_02','ㅋㅋㅋㅋㅋ 알겠어','1주',0,0,0],['x12','flower.lab','회원님에게 메시지를 보냈습니다','1주',1,0,0]].map(function(x){return{img:im(x[0]),n:x[1],t:x[2],tm:x[3],vb:x[4],ring:x[5],un:x[6]}})};
var MINE={home:['me','bd','hd','st','po'],search:['me','bd','q','gr'],dmlist:['me','id','note','loc','map','ls']}[document.body.dataset.p];
function copy(v){return JSON.parse(JSON.stringify(v))}
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
/* 사진을 많이 넣어도 남도록 IndexedDB 에 저장 */
function open(cb){try{var r=indexedDB.open('editsoceur-insta-main',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){DB=r.result;var g=DB.transaction('kv').objectStore('kv').get('v');g.onsuccess=function(){cb(g.result)};g.onerror=function(){cb()}};r.onerror=function(){cb()}}catch(e){cb()}}
function save(){if(!DB||PF)return;var t=DB.transaction('kv','readwrite'),s=t.objectStore('kv');/* 다른 화면에서 고친 값은 그대로 두고 이 화면 것만 */s.get('v').onsuccess=function(e){var o=e.target.result||{};MINE.forEach(function(k){o[k]=S[k]});s.put(o,'v')}}
var stamp=0;function render(){window.IGM=S;$('cap').dataset.v=++stamp;save()}
function f(x,k,l,a){return '<label>'+l+'<input data-f="'+k+'" value="'+esc(x[k])+'"'+(a||'')+'></label>'}
function sw(x,k,l){return '<div class="ps-tg"><span>'+l+'</span><label class="sw"><input type="checkbox" data-f="'+k+'"'+(x[k]?' checked':'')+'><i></i></label></div>'}
function pic(v,l,k,a){return '<div class="upl" data-keep><div class="upl-th"><img alt=""'+(v?' src="'+v+'"':'')+'><span'+(v?' hidden':'')+'>없음</span></div><div class="upl-body"><span class="upl-label">'+l+'</span><b class="upl-name">'+(v?'넣은 사진':'선택된 파일 없음')+'</b><div class="upl-acts"><label class="upl-btn">변경<input type="file" accept="image/*" '+a+'="'+k+'"></label><button type="button" class="upl-del" data-clear="'+k+'">삭제</button></div></div></div>'}
var L={
 st:{add:{img:'',n:'새 친구',seen:0},card:function(x){return f(x,'n','아이디')+pic(x.img,'사진','img','data-f')+sw(x,'seen','본 스토리')}},
 po:{add:{av:'',n:'아이디',vb:0,ring:0,rec:0,img:'',r:'4:5',mute:0,lk:'0',cm:'0',rp:'0',sh:'0',lav:'',ln:'',tx:'',op:0,dt:'1시간 전'},card:function(x){return f(x,'n','아이디')+pic(x.av,'프로필 사진','av','data-f')+sw(x,'vb','인증 배지')+sw(x,'ring','스토리 링')+sw(x,'rec','추천 글')+
   pic(x.img,'게시물 사진','img','data-f')+'<label>사진 비율<select data-f="r">'+['4:5','3:4','1:1','16:9'].map(function(r){return '<option'+(r===x.r?' selected':'')+'>'+r+'</option>'}).join('')+'</select></label>'+sw(x,'mute','음소거 표시')+
   f(x,'lk','좋아요')+f(x,'cm','댓글')+f(x,'rp','리포스트')+f(x,'sh','공유')+f(x,'ln','좋아한 사람')+pic(x.lav,'좋아한 사람 사진','lav','data-f')+'<label>글<textarea data-f="tx" rows="3">'+esc(x.tx)+'</textarea></label>'+sw(x,'op','글 펼치기')+f(x,'dt','올린 시간')}},
 gr:{add:{img:'',v:'1만'},card:function(x){return pic(x.img,'사진','img','data-f')+f(x,'v','조회수')}},
 ls:{add:{img:'',n:'아이디',t:'안녕하세요',tm:'1시간',vb:0,ring:0,un:0},card:function(x){return f(x,'n','이름')+pic(x.img,'사진','img','data-f')+f(x,'t','내용')+f(x,'tm','시간')+sw(x,'vb','인증 배지')+sw(x,'ring','스토리 링')+sw(x,'un','안읽음')}}};
function cards(n){$('l-'+n).innerHTML=S[n].map(function(x,i){return '<div class="xc" data-i="'+i+'">'+L[n].card(x)+'<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'}).join('')}
var K=[].slice.call(document.querySelectorAll('[data-k]')),PC=document.querySelector('[data-pic]');
function mine(){if(PC)PC.innerHTML=pic(S.me,'내 프로필 사진','me','data-me')}
function set(){K.forEach(function(e){if(e.type==='checkbox')e.checked=!!S[e.dataset.k];else e.value=S[e.dataset.k]});mine();Object.keys(L).forEach(function(n){$('l-'+n)&&cards(n)})}
function shrink(file){return new Promise(function(ok){var u=URL.createObjectURL(file),m=new Image();m.onload=function(){var k=Math.min(1,1180/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=Math.round(m.width*k);c.height=Math.round(m.height*k);var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.88))};m.onerror=function(){alert('사진을 열지 못했어요.');ok('')};m.src=u})}
K.forEach(function(e){e.addEventListener('input',function(){S[e.dataset.k]=e.type==='checkbox'?+e.checked:e.value;render()})});
if(PC){PC.addEventListener('change',function(e){var t=e.target;if(t.files&&t.files[0])shrink(t.files[0]).then(function(u){if(u){S.me=u;mine();render()}})});PC.addEventListener('click',function(e){if(e.target.dataset.clear){S.me='';mine();render()}})}
Object.keys(L).forEach(function(n){var box=$('l-'+n);if(!box)return;var at=function(t){return S[n][+t.closest('.xc').dataset.i]};
 box.addEventListener('input',function(e){var t=e.target,k=t.dataset.f;if(!k||t.type==='file')return;at(t)[k]=t.type==='checkbox'?+t.checked:t.value;render()});
 box.addEventListener('change',function(e){var t=e.target,k=t.dataset.f;if(t.type!=='file'||!t.files[0])return;var x=at(t);shrink(t.files[0]).then(function(u){if(u){x[k]=u;cards(n);render()}})});
 box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.dataset.a,m=S[n];if(b.dataset.clear){at(b)[b.dataset.clear]='';cards(n);render();return}if(!a)return;
  var i=+b.closest('.xc').dataset.i,j=a==='u'?i-1:i+1;if(a==='x')m.splice(i,1);else{if(j<0||j>=m.length)return;var q=m[i];m[i]=m[j];m[j]=q}cards(n);render()});
 $('a-'+n).onclick=function(){S[n].push(copy(L[n].add));cards(n);render()}});
/* 탭 */
var pn=[].slice.call(document.querySelectorAll('.ps-pn')),bar=document.querySelector('.ps-seg');
pn.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.dataset.t;if(!i)b.className='on';b.onclick=function(){pn.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});
$('reset').onclick=function(){var d=copy(DEF);MINE.forEach(function(k){S[k]=d[k]});set();render()};
S=copy(DEF);window.IGM=S;open(function(v){if(v)Object.keys(DEF).forEach(function(k){if(k in v)S[k]=v[k]});set();render();window.IGM_OK=1});
})();
