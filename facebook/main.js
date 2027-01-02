/* 페이스북 홈·메신저 목록·대화방·스토리·프로필 편집칸. 화면별 칸은 SPEC, 그림은 view/p/fb-main.js 가 window.FBM 을 보고 그림.
   SPEC[화면] = [[탭, [칸…]]…]. 칸: ['t'글 'a'긴 글 's'켜고 끄기 'p'사진 'o'고르기, 값 이름, 이름표, 고를 것] / ['l', 목록 값, 더하기 단추, 새 것, [칸…]] */
(function(){
var $=function(i){return document.getElementById(i)},PF=/[?&]pf=1/.test(location.search),PAGE=document.body.dataset.p,S,DB=null,V='../view/img/';
function im(n){return V+n+'.jpg'}
function copy(v){return JSON.parse(JSON.stringify(v))}
var POST={av:'',n:'이름',vb:0,fo:0,tm:'1시간',tx:'',img:'',lk:'0',cm:'0',sh:'0',on:0};
function post(o){return Object.assign(copy(POST),o)}
var DEF={
 home:{me:im('a1'),mb:'2',bd:'3',
  st:[['v5','a3','김서연'],['s2','a2','김민재'],['v7','a5','이하루'],['x12','a7','온다 카페'],['v6','a6','모리 스튜디오']].map(function(x){return{img:im(x[0]),av:im(x[1]),n:x[2]}}),
  po:[post({av:im('a7'),n:'온다 카페',vb:1,tm:'5시간',tx:'새해 첫 브런치 메뉴가 나왔어요 🍳 이번 주 토요일부터 만나요! #브런치',img:im('v2'),lk:'1,284',cm:'45',sh:'12'}),
   post({av:im('a5'),n:'이하루',tm:'8시간',tx:'새해 첫 일출 보고 왔어요. 올해도 잘 부탁드려요 🎉',img:im('v7'),lk:'342',cm:'58',sh:'7',on:1}),
   post({av:im('a6'),n:'모리 스튜디오',fo:1,tm:'어제',tx:'겨울 캠핑의 밤',img:im('v6'),lk:'2,310',cm:'87',sh:'54'})]},
 dmlist:{me:im('a1'),memo:'메모를 게시하세요',
  on:[['a3','김서연','지금 카페!'],['a2','김민재',''],['a5','이하루','새해 복 많이 받아'],['a4','박지호','']].map(function(x){return{img:im(x[0]),n:x[1],memo:x[2],on:1}}),
  ls:[['a5','이하루','새해 복 많이 받아!! 😊','오후 1:47',0,1,1],['a7','온다 카페','예약이 확정되었습니다','오전 9:41',1,0,1],['a2','김민재','회원님: 응 그때 보자','오전 8:50',0,1,0],['a3','김서연','사진을 보냈습니다.','금',0,1,0],['a6','모리 스튜디오','회원님: 감사합니다!','목',1,0,0],['a4','박지호','ㅋㅋㅋㅋㅋ 알겠어','수',0,0,0]].map(function(x){return{img:im(x[0]),n:x[1],t:x[2],tm:x[3],vb:x[4],on:x[5],un:x[6]}})},
 dm:{n:'이하루',av:im('a5'),on:1,
  m:[['d','오늘 오후 1:40'],['y','새해 복 많이 받아!!'],['m','너도 복 많이 받아 😊'],['m','일출 잘 봤어?'],['y','','v7'],['y','구름 좀 있었는데 예뻤어'],['m','우와 다음엔 같이 가자'],['y','좋아!']].map(function(x){return{w:x[0],t:x[1],img:x[2]?im(x[2]):''}})},
 story:{n:'이하루',av:im('a5'),tm:'4시간',ph:[{img:im('v7'),s:'5'},{img:im('v6'),s:'5'}]},
 profile:{who:'내 프로필',n:'한하늘',vb:0,av:im('a1'),cv:im('v1'),memo:'메모...',fr:'508',bio:'',
  dt:[['학교','서촌대학교에서 공부함'],['직장','동네 책방에서 일함'],['집','서울 거주'],['위치','제주 출신']].map(function(x){return{k:x[0],t:x[1]}}),
  po:[post({tm:'2시간',tx:'주말에 다녀온 산책길. 바람은 셌지만 올라가 보니 다 잊었다.',img:im('v4'),lk:'128',cm:'31',sh:'4'})]}
}[PAGE];
function PO(own){return ['l','po','+ 게시물 추가',POST,(own?[]:[['t','n','이름'],['p','av','프로필 사진'],['s','vb','인증 배지'],['s','fo','팔로우']]).concat([['t','tm','올린 시간'],['a','tx','글'],['p','img','게시물 사진'],['t','lk','좋아요'],['t','cm','댓글'],['t','sh','공유'],['s','on','좋아요 누름']])]}
var SPEC={
 home:[['기본',[['p','me','내 프로필 사진'],['t','mb','안읽은 메시지'],['t','bd','알림']]],['스토리',[['l','st','+ 스토리 추가',{img:'',av:'',n:'이름'},[['t','n','이름'],['p','av','프로필 사진'],['p','img','스토리 사진']]]]],['게시물',[PO()]]],
 dmlist:[['기본',[['p','me','내 프로필 사진'],['t','memo','내 메모']]],['친구',[['l','on','+ 친구 추가',{img:'',n:'이름',memo:'',on:1},[['t','n','이름'],['p','img','사진'],['t','memo','메모'],['s','on','접속 중']]]]],['목록',[['l','ls','+ 대화 추가',{img:'',n:'이름',t:'안녕하세요',tm:'오전 9:41',vb:0,on:0,un:0},[['t','n','이름'],['p','img','사진'],['t','t','내용'],['t','tm','시간'],['s','vb','인증 배지'],['s','on','접속 중'],['s','un','안읽음']]]]]],
 dm:[['기본',[['t','n','상대 이름'],['p','av','상대 사진'],['s','on','활동 중']]],['채팅',[['l','m','+ 말풍선 추가',{w:'y',t:'',img:''},[['o','w','보낸 사람',[['y','상대'],['m','나'],['d','날짜']]],['a','t','내용'],['p','img','사진']]]]]],
 story:[['기본',[['t','n','이름'],['p','av','프로필 사진'],['t','tm','시간']]],['사진',[['l','ph','+ 사진 추가',{img:'',s:'5'},[['p','img','사진'],['t','s','머무는 시간(초)']]]]]],
 profile:[['기본',[['o','who','종류',['내 프로필','다른 사람']],['t','n','이름'],['s','vb','인증 배지'],['p','av','프로필 사진'],['p','cv','커버 사진'],['t','memo','메모'],['t','fr','친구 수'],['a','bio','소개']]],['상세 정보',[['l','dt','+ 상세 정보 추가',{k:'위치',t:''},[['o','k','그림',['학교','직장','집','위치','생일']],['t','t','내용']]]]],['게시물',[PO(1)]]]
}[PAGE];
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
/* 사진을 많이 넣어도 남도록 IndexedDB 에 화면마다 저장 */
function open(cb){try{var r=indexedDB.open('editsoceur-fb-main',1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){DB=r.result;var g=DB.transaction('kv').objectStore('kv').get(PAGE);g.onsuccess=function(){cb(g.result)};g.onerror=function(){cb()}};r.onerror=function(){cb()}}catch(e){cb()}}
var stamp=0;function render(){window.FBM=S;$('cap').dataset.v=++stamp;if(DB&&!PF)DB.transaction('kv','readwrite').objectStore('kv').put(S,PAGE)}
function field(f,x){var k=f[1],v=x[k],l=f[2];
  if(f[0]==='t')return '<label>'+l+'<input data-f="'+k+'" value="'+esc(v)+'" autocomplete="off"></label>';
  if(f[0]==='a')return '<label>'+l+'<textarea data-f="'+k+'" rows="2">'+esc(v)+'</textarea></label>';
  if(f[0]==='s')return '<div class="ps-tg"><span>'+l+'</span><label class="sw"><input type="checkbox" data-f="'+k+'"'+(v?' checked':'')+'><i></i></label></div>';
  if(f[0]==='o')return '<label>'+l+'<select data-f="'+k+'">'+f[3].map(function(o){var a=Array.isArray(o)?o:[o,o];return '<option value="'+a[0]+'"'+(a[0]===v?' selected':'')+'>'+a[1]+'</option>'}).join('')+'</select></label>';
  return '<div class="upl" data-keep><div class="upl-th"><img alt=""'+(v?' src="'+v+'"':'')+'><span'+(v?' hidden':'')+'>없음</span></div><div class="upl-body"><span class="upl-label">'+l+'</span><b class="upl-name">'+(v?'넣은 사진':'선택된 파일 없음')+'</b><div class="upl-acts"><label class="upl-btn">변경<input type="file" accept="image/*" data-f="'+k+'"></label><button type="button" class="upl-del" data-clear="'+k+'">삭제</button></div></div></div>'}
function block(f){if(f[0]!=='l')return '<div data-one="'+f[1]+'">'+field(f,S)+'</div>';
  return '<div data-list="'+f[1]+'">'+S[f[1]].map(function(x,i){return '<div class="xc" data-i="'+i+'">'+f[4].map(function(q){return field(q,x)}).join('')+'<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'}).join('')+'</div><button type="button" class="addc" data-add="'+f[1]+'">'+f[2]+'</button>'}
var ed=document.querySelector('.editor'),bar=document.querySelector('.ps-seg');
function fill(){[].forEach.call(ed.children,function(p,i){p.innerHTML=SPEC[i][1].map(block).join('')})}
SPEC.forEach(function(t,i){var p=document.createElement('div');p.className='ps-pn';p.dataset.t=t[0];p.hidden=!!i;ed.append(p);
  var b=document.createElement('button');b.type='button';b.textContent=t[0];if(!i)b.className='on';b.onclick=function(){[].forEach.call(ed.children,function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c){c.classList.toggle('on',c===b)})};bar.append(b)});
function shrink(file){return new Promise(function(ok){var u=URL.createObjectURL(file),m=new Image();m.onload=function(){var k=Math.min(1,1180/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=Math.round(m.width*k);c.height=Math.round(m.height*k);var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.88))};m.onerror=function(){URL.revokeObjectURL(u);alert('사진을 열지 못했어요.');ok('')};m.src=u})}
function at(t){var c=t.closest('.xc');return c?S[c.parentNode.dataset.list][+c.dataset.i]:S}
ed.addEventListener('input',function(e){var t=e.target,k=t.dataset.f;if(!k||t.type==='file')return;at(t)[k]=t.type==='checkbox'?+t.checked:t.value;render()});
ed.addEventListener('change',function(e){var t=e.target,k=t.dataset.f;if(t.type!=='file'||!t.files[0])return;var x=at(t);shrink(t.files[0]).then(function(u){if(u){x[k]=u;fill();render()}})});
ed.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var D=b.dataset;
  if(D.clear)at(b)[D.clear]='';else if(D.add){var f;SPEC.forEach(function(t){t[1].forEach(function(q){if(q[0]==='l'&&q[1]===D.add)f=q})});S[D.add].push(copy(f[3]))}
  else if(D.a){var c=b.closest('.xc'),m=S[c.parentNode.dataset.list],i=+c.dataset.i,j=D.a==='u'?i-1:i+1;if(D.a==='x')m.splice(i,1);else{if(j<0||j>=m.length)return;var q=m[i];m[i]=m[j];m[j]=q}}else return;
  fill();render()});
$('reset').onclick=function(){S=copy(DEF);fill();render()};
S=copy(DEF);window.FBM=S;
/* 저장해 둔 값을 읽은 뒤에 그림(pagefilm.js 가 기다림) */
window.PREADY=new Promise(function(ok){open(function(v){if(v)Object.keys(DEF).forEach(function(k){if(k in v)S[k]=v[k]});fill();render();ok()})});
})();
