/* 통화·알림·오픈채팅·검색·홈 화면: 에딧소스 편집칸(기본/이미지) + Edit_video 그림. window.PAGE={kind} */
(function(){
var KIND=PAGE.kind,STORE='kakao_'+KIND+'_v1',$=function(i){return document.getElementById(i)};
var US=['하루','민지','준호','서연','엄마','지우','도윤','유나','현우','다은'],S;
function load(reset){if(reset)try{localStorage.removeItem(STORE)}catch(e){}try{S=JSON.parse(localStorage.getItem(STORE))}catch(e){S=null}S=S||{v:{},im:{}}}
function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){alert('저장 공간이 부족해요. 더 작은 사진을 넣어 주세요.')}}
var v=function(k,d){return S.v[k]!=null?S.v[k]:d};
/* 화면에 적힌 글을 통째로 바꿈: 원래 글 → 내 글 */
function sw(k,d){var x=v(k,d);if(x!==d)K.O.edit[d]=x||' ';else delete K.O.edit[d]}
var OPEN,SEARCH=[['q','검색어','파스타'],['r1','채팅방 검색 결과 1','파스타 맛집'],['m1','메시지 1','역 앞에 새로 생긴 파스타집 가자'],['m2','메시지 2','어제 먹은 파스타 진짜 맛있었어'],['m3','메시지 3','저녁은 파스타 해 줄게'],['o1','오픈채팅','집에서 파스타 만들기']];
var P={
 call:{
  tabs:['기본','보이스톡','페이스톡'],
  text:function(){var n=+v('n',2),who=[['n','인원','2',[2,3,4,5,6,7,8,9,10].map(function(i){return[String(i),i+'명']})],[n>2?'ti':'name',n>2?'방 이름':'상대 이름',n>2?'대학교 친구들':'민지']];
   for(var i=1;i<n&&n>2;i++)who.push(['p'+i,'참가자 '+i+' 이름',US[i]]);
   var one=function(k){var l=[['st'+k,'화면','talk',[['talk','통화 중'],['ing','거는 중'],['ring','걸려 온 전화']]]];
     if(v('st'+k,'talk')==='ring')l.push(['btn'+k,'누르는 버튼 (MP4)','yes',[['yes','수신'],['no','거절']]]);
     l.push(['time'+k,'통화 시간 (MP4 길이)','00:12']);return l};
   return[[],who.concat(one('')),who.concat(one('f'))]},
  pics:function(){var n=+v('n',2),who=[['kcall','통화 배경 사진']],fc=[];for(var i=n>2?0:1;i<n;i++)who.push(['kav'+i,i?(n>2?'참가자 '+i+' 프로필 사진':'상대 프로필 사진'):'내 프로필 사진']);
   if(n>2)for(var j=0;j<n;j++)fc.push(['kgv'+j,j?'참가자 '+j+' 페이스톡 화면':'내 페이스톡 화면']);else fc.push(['kyou','상대 화면'],['kme','내 화면']);
   return[[],who,who.concat(fc)]},
  draw:function(){var n=+v('n',2),face=S.v.mode==='f',k=face?'f':'',st=v('st'+k,'talk'),an=KV.anim,time=an?an.time:v('time'+k,'00:12'),t=an?an.t:3,A=KK,o={u:1};
   if(n>2){for(var i=1;i<n;i++)sw('p'+i,US[i]);o.ti=v('ti','대학교 친구들');o.face=[1,2,3];o.ppl=[];for(var j=0;j<n;j++)o.ppl.push(j)}else sw('name','민지');
   if(st!=='talk')o.mid=1;
   var yes=v('btn'+k,'yes')!=='no',at=an?Math.max(.6,an.len-1):0,press=an&&st==='ring'?K.press(an.u,at,.22):0;
   if(st==='ring'){o.ring=[1,yes?0:1.6*press,yes?1.6*press:0];o.vt=face;o.st='';o.ppl=null}
   else if(st==='ing'){o.st='연결 중';o.dots=1;o.ppl=null;if(face)o.fc=1}
   else{o.st=time;o.go=1;if(face){o.v=1;o.go=n>2?1:0;o.fc=n>2?1:0}}
   A.call(t,o);if(face&&st==='talk'&&n===2)A.self(t,1);
   /* 걸려 온 전화 영상: 고른 버튼이 눌림(어두워지고 물결이 퍼짐) */
   if(st==='ring'&&an){var q=A.CP[yes?'yes':'no'],w=(an.u-at)/.55;if(press>.01)K.cir(q[0],q[1],39*(1-.11*press),'rgba(0,0,0,'+.26*press+')');if(w>0&&w<1)K.cir(q[0],q[1],39+30*w,null,'rgba(110,110,118,'+.55*(1-w)+')',4)}}},
 noti:{text:function(){return[['name','보낸 사람','민지'],['body','메시지','7시 어때?']]},
  pics:function(){return[['kav1','프로필 사진'],['kicon','앱 아이콘']]},
  draw:function(){KK.notif.home();KK.notif.card(64,[1,v('name','민지'),v('body','7시 어때?')],{op:1})}},
 open:{text:function(){OPEN=KK.OL().slice(0,7);var l=[];OPEN.forEach(function(e,i){l.push(['n'+i,(i+1)+'번째 방 이름',e[1]],['m'+i,(i+1)+'번째 마지막 메시지',e[2]],['t'+i,(i+1)+'번째 시각',e[3]])});return l},
  pics:function(){return KK.OL().slice(0,7).map(function(e,i){return['kav'+(e[0]%20),(i+1)+'번째 방 사진']})},
  draw:function(){var A=KK;A.bg();OPEN.forEach(function(e,i){var q=e.slice();q[1]=v('n'+i,e[1]);q[2]=v('m'+i,e[2]);q[3]=v('t'+i,e[3]);A.crow(q,157+i*A.CH,{})});A.oh(0,{});A.nav(2,{})}},
 search:{text:function(){return SEARCH},pics:function(){return[['kav1','민지 프로필 사진'],['kav2','준호 프로필 사진'],['kav4','엄마 프로필 사진'],['kav12','오픈채팅 사진']]},
  draw:function(){SEARCH.forEach(function(q){sw(q[0],q[2])});var c=K.clips.find(function(c){return c.id==='ka-search'});delete K.O.opt.jn_sc;c.draw(c.dur-.01,393,852)}},
 home:{tabs:['기본','이미지'],text:function(){return[[],[]]},pics:function(){return[[],[['kicon','카카오톡 아이콘']]]},
  draw:function(){KK.notif.home()}}
}[KIND];
var ed=document.querySelector('.ps-edwrap .editor');
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function paint(){Object.keys(S.im).forEach(function(k){KV.img(k,S.im[k])});P.draw()}
/* 탭: 기본은 모서리·상단바만(view.js). 보통은 내용(글)·이미지(사진), 통화는 보이스톡·페이스톡(페이스톡은 화면 사진이 더 있음) */
var TABS=P.tabs||['기본','내용','이미지'];
function fields(){
 var panes=ed.querySelectorAll('.ps-pn'),text=P.text(),pics=P.pics();if(!P.tabs){text=[[],text,[]];pics=[[],[],pics]}
 [].forEach.call(panes,function(pane,n){
 [].slice.call(pane.children).forEach(function(c){if(!c.querySelector||!c.querySelector('#corner'))if(c.id!=='corner')c.remove()});
 text[n].forEach(function(q){var l=el('label','',q[1]),i;
  if(q[3]){i=el('select');q[3].forEach(function(o){var x=el('option','',o[1]);x.value=o[0];i.append(x)})}else i=el('input');
  i.setAttribute('data-nokeep','');i.setAttribute('data-q',q[0]);i.value=v(q[0],q[2]);i.oninput=i.onchange=function(){if(S.v[q[0]]===i.value)return;S.v[q[0]]=i.value;persist();[].forEach.call(ed.querySelectorAll('[data-q="'+q[0]+'"]'),function(o){if(o!==i)o.value=i.value});if(q[0]==='n'||/^stf?$/.test(q[0])){fields();document.dispatchEvent(new Event('upl-scan'))}KV.redraw()};
  l.append(i);pane.append(l)});
 pics[n].forEach(function(q){var l=el('label','file',q[1]),i=el('input');i.type='file';i.accept='image/*';i.id='f'+n+'_'+q[0];i.setAttribute('data-nokeep','');
  i.onchange=function(){var f=i.files[0];if(!f){delete S.im[q[0]];KV.img(q[0],'');persist();return}var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,1600/Math.max(im.width,im.height)),c=el('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.im[q[0]]=c.toDataURL('image/jpeg',.92);persist();KV.img(q[0],S.im[q[0]])};im.src=r.result};r.readAsDataURL(f)};
  l.append(i);pane.append(l)})})}
TABS.forEach(function(n,i){var d=el('div','ps-pn');d.setAttribute('data-t',n);d.hidden=!!i;ed.append(d)});
load();fields();KV.draw(paint);
/* 보이스톡·페이스톡 탭을 누르면 미리보기도 그 통화로 (탭 줄은 studio.js 가 만듦) */
if(KIND==='call')document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ps-seg button');if(!b||b.textContent!=='보이스톡'&&b.textContent!=='페이스톡')return;S.v.mode=b.textContent==='페이스톡'?'f':'';persist();KV.redraw()});
/* 영상: 00:01부터 통화 시간까지 */
if(KIND==='call')VIDEO(function(){var k=S.v.mode==='f'?'f':'';return{key:k,time:v('time'+k,'00:12'),screen:v('st'+k,'talk')}});
$('savePng').onclick=function(){KV.png('kakao-'+(KIND==='call'&&S.v.mode==='f'?'facetalk':KIND),this)};
$('reset').onclick=function(){load(true);K.O.edit={};Object.keys(K.O.img).forEach(function(k){delete K.O.img[k]});fields();KV.redraw()};
})();
