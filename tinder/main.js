/* 틴더 편집칸. 화면 탭에서 고른 화면(S.k)에 맞는 칸만 보이고, 그림·영상은 view/p/tinder-main.js 가 window.TDM 을 보고 그림.
   S.ps 사람들(id 로 가리킴) · S.w 지금 고른 사람 · S.one 화면마다 혼자 저장할 때의 영상 설정 · S.fm 이어붙일 화면들 · S.on 'film' 이면 이어붙인 영상 */
(function(){
var $=function(i){return document.getElementById(i)},V='../view/img/',S,DB=null,tab='화면';
function copy(v){return JSON.parse(JSON.stringify(v))}
function uid(){return'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
var SC=[['swipe','스와이프'],['detail','프로필 상세'],['match','매치'],['likes','LIKE'],['explore','둘러보기'],['list','채팅 목록'],['room','대화방'],['me','내 프로필']],NM={};SC.forEach(function(e){NM[e[0]]=e[1]});
var GOAL=['진지한 연애','장기적인 관계','진지한 관계를 원하지만 가벼운 만남도 괜찮음','가벼운 만남을 원하지만 진지한 관계도 괜찮음','가벼운 만남','새로운 친구','아직 잘 모르겠음'];
var NEW={name:'이름',age:'25',img:'',img2:'',img3:'',pos:20,posX:50,zoom:100,vb:0,badge:1,goal:GOAL[0],bio:'',job:'',sch:'',km:'',tags:'',lst:'msg',last:'안녕하세요',tm:'1분',un:0,day:'',chat:[]};
function P(id,a,o){return Object.assign(copy(NEW),{id:id,name:a[0],age:a[1],img:V+a[2]+'.jpg',img2:a[3]?V+a[3]+'.jpg':'',goal:GOAL[a[4]],job:a[5],km:a[6],bio:a[7],tags:a[8],lst:a[9],last:a[10],tm:a[11]},o||{})}
var ONE={swipe:{k:'swipe',w:'',hold:2,pre:'',act:'like',how:'swipe'},detail:{k:'detail',w:'',hold:3,sc:1},match:{k:'match',w:'',hold:3},likes:{k:'likes',hold:3,sc:1},explore:{k:'explore',hold:2,sc:0},list:{k:'list',hold:2,sc:0},room:{k:'room',w:'',type:1},me:{k:'me',hold:2,sc:0}};
function one(k,w){var o=copy(ONE[k]);if('w' in o)o.w=w;return o}
function DEF(){var ps=[
 P('a',['떵','28','a3','v7',0,'바리스타','2','맛있는 커피 내려 드릴게요. 주말엔 한강에서 자전거 타요.','커피, 자전거, 인디 음악, 한강','new','','방금'],{vb:1,chat:[{me:0,t:'반가워요! 사진 분위기 너무 좋아요'},{me:1,t:'안녕하세요 :) 고마워요'},{me:0,t:'이번 주말에 커피 어때요?'},{me:1,t:'좋아요!'}]}),
 P('b',['서아','26','a5','v5',5,'북 디자이너','1','책방 데이트 환영! 추천해 줄 책이 많아요.','독서, 전시, 필름 카메라','msg','추천해 준 책 다 읽었어요!','38분'],{vb:1,un:1}),
 P('c',['도윤','28','a2','v6',1,'건축 디자이너','4','오래된 골목과 새 건물을 둘 다 좋아합니다.','건축, 여행, 러닝','msg','이번 주말에 그 전시 같이 볼래요?','2분'],{un:1}),
 P('d',['유나','24','a7','v2',4,'플로리스트','3','꽃 이름 물어보면 다 알려 드려요.','꽃, 베이킹, 요가','msg','플레이리스트 보냈어요 🎧','어제']),
 P('e',['이안','27','a4','v4',6,'요리사','6','쉬는 날엔 캠핑 가서 요리해요.','요리, 캠핑, 등산','new','','3시간'])];
 var o={};SC.forEach(function(e){o[e[0]]=one(e[0],'a')});
 return{k:'swipe',w:'a',on:'',cnt:'99+',blur:1,ps:ps,me:{name:'하루',age:'26',img:V+'a1.jpg',vb:1,pc:'80',sup:'5',boost:'1'},
  ex:[['진지한 연애','1.2만','💍'],['장기 연애','1.1만','🌹'],['더블 데이트','9.8천','🍒'],['가벼운 만남','2.4천','🍭'],['새로운 친구','7.6천','👋'],['음악 모드','5.1천','🎧']].map(function(x){return{n:x[0],c:x[1],e:x[2]}}),
  one:o,fm:[Object.assign(one('swipe','b'),{act:'nope'}),one('swipe','a'),one('match','a'),one('room','a')]}}
/* ── 칸 ── */
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function txt(k,l,x,a){return'<label>'+l+'<input data-f="'+k+'" value="'+esc(x[k])+'" autocomplete="off"'+(a||'')+'></label>'}
function area(k,l,x){return'<label>'+l+'<textarea data-f="'+k+'" rows="2">'+esc(x[k])+'</textarea></label>'}
function sw(k,l,x){return'<div class="ps-tg"><span>'+l+'</span><label class="sw"><input type="checkbox" data-f="'+k+'"'+(+x[k]?' checked':'')+'><i></i></label></div>'}
function sel(k,l,x,o){return'<label>'+l+'<select data-f="'+k+'">'+o.map(function(e){e=Array.isArray(e)?e:[e,e];return'<option value="'+esc(e[0])+'"'+(String(e[0])===String(x[k])?' selected':'')+'>'+esc(e[1])+'</option>'}).join('')+'</select></label>'}
function rng(k,l,x,a,b){return'<label>'+l+'<input type="range" data-f="'+k+'" min="'+a+'" max="'+b+'" value="'+x[k]+'"></label>'}
function pic(k,l,x){var v=x[k];return'<div class="upl" data-keep><div class="upl-th"><img alt=""'+(v?' src="'+v+'"':'')+'><span'+(v?' hidden':'')+'>없음</span></div><div class="upl-body"><span class="upl-label">'+l+'</span><b class="upl-name">'+(v?'넣은 사진':'선택된 파일 없음')+'</b><div class="upl-acts"><label class="upl-btn">변경<input type="file" accept="image/*" data-f="'+k+'"></label><button type="button" class="upl-del" data-clear="'+k+'">삭제</button></div></div></div>'}
var OPS='<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
function box(o,h){return'<div data-o="'+o+'">'+h+'</div>'}
function names(){return S.ps.map(function(p,i){return[p.id,(p.name||'이름 없음')+(S.ps.some(function(q,j){return j!==i&&q.name===p.name})?' '+(i+1):'')]})}
function person(){return S.ps.filter(function(p){return p.id===S.w})[0]||S.ps[0]}
/* 영상에서 할 일: 화면마다 고를 수 있는 것 */
function steps(x,who){var h=who&&'w' in x?sel('w','누구',x,names()):'';
 if(x.k==='swipe')h+=sel('pre','먼저',x,[['','바로'],['photos','사진 넘겨 보기'],['detail','프로필 자세히 보기']])+sel('act','반응',x,[['like','라이크'],['nope','패스'],['super','슈퍼 라이크'],['undo','패스하고 되돌리기'],['stay','그대로 두기']])+(x.act==='stay'?'':sel('how','넘기는 방법',x,[['swipe','밀어서 넘기기'],['button','단추 누르기']]));
 if(x.k==='room')h+=sel('type','내 글',x,[['1','직접 치고 보내기'],['0','바로 올라옴']]);else h+=txt('hold','머무는 초',x,' inputmode="decimal"');
 if('sc' in x)h+=sel('sc','스크롤',x,[['0','그대로'],['1','내려 보기']]);return h}
function grid(a,on){return'<div class="td-grid">'+SC.map(function(e){return'<button type="button" data-'+a+'="'+e[0]+'"'+(e[0]===on?' class="on"':'')+'><img alt="" src="../thumbs/tinder-'+e[0]+'.webp">'+e[1]+'</button>'}).join('')+'</div>'}
var HAS={swipe:1,detail:1,match:1,likes:1,list:1,room:1};
var PANE={
 '화면':function(){return grid('scr',S.k)},
 '기본':function(){var k=S.k,o=S.one[k],h='';
  if('w' in o)h+=box('S',sel('w','누구',S,names()));
  if(/swipe|likes|explore|list|me/.test(k))h+=box('S',txt('cnt','받은 LIKE 수',S));
  if(k==='likes')h+=box('S',sw('blur','사진 흐리게',S));
  if(k==='match')h+=box('me',pic('img','내 사진',S.me));
  if(k==='room')h+=box('p',txt('day','매치된 날',person(),' placeholder="오늘"'));
  if(k==='me')h+=box('me',txt('name','이름',S.me)+txt('age','나이',S.me)+pic('img','사진',S.me)+sw('vb','인증 배지',S.me)+txt('pc','완성도 %',S.me,' inputmode="numeric"')+txt('sup','슈퍼 라이크',S.me,' inputmode="numeric"')+txt('boost','부스트',S.me,' inputmode="numeric"'));
  if(k==='explore')h+=S.ex.map(function(e,i){return'<div class="xc" data-o="ex:'+i+'">'+txt('n','이름',e)+txt('c','사람 수',e)+txt('e','이모지',e)+OPS+'</div>'}).join('')+'<button type="button" class="addc" data-add="ex">+ 항목 추가</button>';
  return h+'<h4 class="td-h">영상</h4><div class="xc" data-o="one">'+steps(o)+'</div>'},
 '프로필':function(){var p=person();if(!p)return'<button type="button" class="addc" data-add="ps">+ 프로필 추가</button>';
  return box('S',sel('w','누구',S,names()))+'<div class="xc" data-o="p" data-p="1">'+txt('name','이름',p)+txt('age','나이',p)+pic('img','사진 1',p)+pic('img2','사진 2',p)+pic('img3','사진 3',p)+rng('pos','세로 위치',p,0,100)+rng('posX','가로 위치',p,0,100)+rng('zoom','확대',p,100,250)+
   sel('goal','관계 목표',p,GOAL)+sw('badge','나를 LIKE함',p)+sw('vb','인증 배지',p)+area('bio','자기소개',p)+txt('job','직업',p)+txt('sch','학교',p)+txt('km','거리 km',p,' inputmode="numeric"')+txt('tags','관심사',p)+
   sel('lst','채팅 목록',p,[['new','새로운 매치'],['msg','메시지'],['','안 보이기']])+(p.lst==='msg'?txt('last','내용',p)+txt('tm','시간',p):'')+(p.lst?sw('un','안읽음',p):'')+OPS+'</div><button type="button" class="addc" data-add="ps">+ 프로필 추가</button>'},
 '채팅':function(){var p=person();if(!p)return'';return box('S',sel('w','누구',S,names()))+p.chat.map(function(m,i){return'<div class="xc" data-o="chat:'+i+'">'+sel('me','보낸 사람',m,[['0','상대'],['1','나']])+area('t','내용',m)+OPS+'</div>'}).join('')+'<button type="button" class="addc" data-add="chat">+ 말풍선 추가</button>'},
 '영상':function(){return'<h4 class="td-h">화면 담기</h4>'+grid('put')+'<h4 class="td-h">순서</h4>'+S.fm.map(function(x,i){return'<div class="xc" data-o="fm:'+i+'"><b class="td-t" data-i="'+i+'">'+(i+1)+'. '+NM[x.k]+'</b>'+steps(x,1)+OPS+'</div>'}).join('')+'<p class="td-sum"></p>'}};
function shown(t){return t==='프로필'?HAS[S.k]:t==='채팅'?S.k==='room':true}
var ed=document.querySelector('.editor'),bar=document.querySelector('.ps-seg'),pane={},btn={};
Object.keys(PANE).forEach(function(t){var p=pane[t]=document.createElement('div');p.className='ps-pn';p.dataset.t=t;ed.append(p);var b=btn[t]=document.createElement('button');b.type='button';b.textContent=t;b.onclick=function(){go(t)};bar.append(b)});
function go(t){tab=t;S.on=t==='영상'?'film':'';Object.keys(pane).forEach(function(k){pane[k].hidden=k!==t;btn[k].className=k===t?'on':'';btn[k].hidden=!shown(k);btn[k].style.display=shown(k)?'':'none'});secs()}
/* 터치 표시 칸(touch.js 가 붙인 것)은 그대로 두고 다시 채움 */
function fill(t){(t?[t]:Object.keys(PANE)).forEach(function(k){var p=pane[k],b=p.querySelector(':scope>.td-in');if(!b){b=document.createElement('div');b.className='td-in';p.prepend(b)}b.innerHTML=shown(k)?PANE[k]():''});secs()}
function secs(){if(!window.TDSEC||tab!=='영상')return;try{var a=TDSEC(S.fm),n=0;[].forEach.call(pane['영상'].querySelectorAll('.td-t'),function(e){var i=+e.dataset.i;e.textContent=(i+1)+'. '+NM[S.fm[i].k]+' · 기본 '+a[i].toFixed(1)+'초';n+=a[i]});var q=pane['영상'].querySelector('.td-sum');if(q)q.textContent=a.length?'전체 약 '+n.toFixed(1)+'초':''}catch(e){console.error(e)}}
/* ── 저장 ── */
function db(name,ver,cb){try{var r=indexedDB.open(name,ver);r.onupgradeneeded=function(){r.result.createObjectStore(name==='es_tinder_list'?'a':'kv')};r.onsuccess=function(){cb(r.result)};r.onerror=function(){cb(null)}}catch(e){cb(null)}}
function get(b,s,k,cb){if(!b)return cb();try{var g=b.transaction(s).objectStore(s).get(k);g.onsuccess=function(){cb(g.result)};g.onerror=function(){cb()}}catch(e){cb()}}
var stamp=0,wt=0;function render(){window.TDM=S;$('cap').dataset.v=++stamp;clearTimeout(wt);wt=setTimeout(keep,250)}
function keep(){if(DB)DB.transaction('kv','readwrite').objectStore('kv').put(S,'v')}
addEventListener('pagehide',keep);
/* 예전 편집기에서 담아 둔 프로필을 새 모양으로 옮김 */
function old(v){if(!v||!v.list||!v.list.length)return;S.fm=[];var add=v.list.map(function(c,i){var p=Object.assign(copy(NEW),{id:'o'+i,name:c.name,age:c.age,goal:c.goal,badge:c.badge?1:0,img:c.img||'',pos:c.pos,posX:c.posX,zoom:c.zoom,lst:'new',chat:(c.chat||[]).map(function(m){return{me:m.me?1:0,t:m.t}})});
  S.fm.push(Object.assign(one('swipe',p.id),{hold:c.hold,act:c.act,how:c.how}));if(c.match&&c.act!=='nope'){S.fm.push(one('match',p.id));if(p.chat.length)S.fm.push(Object.assign(one('room',p.id),{type:0}))}return p});
  S.ps=add.concat(S.ps);S.w='o0';if(v.me)S.me.img=v.me}
function shrink(file){return new Promise(function(ok){var u=URL.createObjectURL(file),m=new Image();m.onload=function(){var k=Math.min(1,1600/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=Math.round(m.width*k);c.height=Math.round(m.height*k);var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.9))};m.onerror=function(){URL.revokeObjectURL(u);alert('사진을 열지 못했어요.');ok('')};m.src=u})}
/* 칸이 가리키는 값 */
function arr(n){return n==='chat'?person().chat:S[n]}
function at(t){var q=t.closest('[data-o]').dataset.o.split(':');return q[0]==='S'?S:q[0]==='me'?S.me:q[0]==='p'?person():q[0]==='one'?S.one[S.k]:arr(q[0])[+q[1]]}
function sync(){Object.keys(S.one).forEach(function(k){if('w' in S.one[k])S.one[k].w=S.w})}
ed.addEventListener('input',function(e){var t=e.target,k=t.dataset.f;if(!k||t.type==='file')return;var x=at(t);x[k]=t.type==='checkbox'?+t.checked:/^(type|sc|me)$/.test(k)?+t.value:t.type==='range'?+t.value:t.value;
  if(x===S&&k==='w'){sync();fill()}else if(t.tagName==='SELECT'&&/^(act|lst)$/.test(k))fill(tab);else if(tab==='영상')secs();render()});
ed.addEventListener('change',function(e){var t=e.target,k=t.dataset.f;if(t.type==='file'){if(!t.files[0])return;var x=at(t);shrink(t.files[0]).then(function(u){if(u){x[k]=u;fill(tab);render()}})}else if(tab==='프로필'&&k==='name')fill()});
ed.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var D=b.dataset;
  if(D.scr){S.k=D.scr;fill();go('화면')}
  else if(D.put){S.fm.push(one(D.put,S.fm.length&&S.fm[S.fm.length-1].w||S.w));fill('영상')}
  else if(D.clear){at(b)[D.clear]='';fill(tab)}
  else if(D.add==='ps'){var p=copy(NEW);p.id=uid();S.ps.push(p);S.w=p.id;sync();fill()}
  else if(D.add==='ex'){S.ex.push({n:'이름',c:'1천',e:'🙂'});fill(tab)}
  else if(D.add==='chat'){var c=person().chat;c.push({me:c.length&&!+c[c.length-1].me?1:0,t:''});fill(tab)}
  else if(D.a){var o=b.closest('[data-o]'),q=o.dataset.o.split(':'),m=o.dataset.p?S.ps:arr(q[0]),i=o.dataset.p?S.ps.indexOf(person()):+q[1],j=D.a==='u'?i-1:i+1;
    if(D.a==='x'){if(m===S.ps){if(m.length<2){alert('프로필은 하나는 있어야 해요.');return}var id=m[i].id;m.splice(i,1);S.w=m[Math.min(i,m.length-1)].id;S.fm=S.fm.filter(function(x){return x.w!==id});sync()}else m.splice(i,1)}else{if(j<0||j>=m.length)return;var z=m[i];m[i]=m[j];m[j]=z}if(m===S.ps)fill();else fill(tab)}
  else return;render()});
$('reset').onclick=function(){var k=S.k;S=DEF();S.k=k;fill();go(shown(tab)?tab:'화면');render()};
S=DEF();window.TDM=S;
db('es_tinder_main',1,function(b){DB=b;get(b,'kv','v',function(v){function end(){fill();go('화면');render();var n=0,w=setInterval(function(){if(window.TDSEC||++n>100){clearInterval(w);secs()}},100)}
  if(v){Object.keys(S).forEach(function(k){if(k in v)S[k]=v[k]});S.on='';end()}else db('es_tinder_list',1,function(o){get(o,'a','v',function(q){old(q);sync();end()})})})});
})();
