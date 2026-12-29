(function(){
  var $=function(i){return document.getElementById(i)},STORE='editsoceur-youtube-detail-pc-v1',E=PCED,S,n=0,MAX=5;
  var DEF={sr:'검색',ph:'댓글 추가...',me:'',cur:true,chips:['모두','내 검색결과','윤호짱 제공','관련 콘텐츠'],sel:2,
    th:'',pf:'',ti:'예뻐서 죄송합니다',cn:'윤호짱',sb:'32만',ss:'off',vf:false,lk:'3.2만',vw:'323만회',cm:'18,832',ag:'3시간 전',ds:'죄송합니다',ro:true,
    c:[['@wjdbqjwe','2시간 전','지금 사과 영상 찍는데 예쁜 척 하는 건가요? 자숙하세요','1만'],['@푸도동','3시간 전','조용히 좀 하세요 얼굴 보는데 집중이 안되잖아요','9.3천'],['@bura_soba','38분 전','아부라소바 맛집 ㅊㅊ 좀','1.2천'],['@남자민수','2시간 전','5:16 잘나왔네여','4.3천'],['@최광식','3시간 전','안녕하세요! 도덕 수업 선플 달기 활동을 하고 있는 초등학교 6학년입니다. 윤호짱님 개예뻐요.','5천']].map(function(x){return{n:x[0],ag:x[1],t:x[2],l:x[3],r:'',av:''}}),
    r:[['27년간 귀여우면 생기는 일','320만','3개월 전'],['골반통신: 이상 감지 모드','18만','4일 전'],['안댄는것은안돼는것.','43만','2주일 전'],['예쁘면 다냐?','457만','6개월 전'],['내가 그걸 모를까','97만','2개월 전'],['고무짜기','36만','1일 전'],['처음에는 장난으로 좋아했는데','77만','3개월 전']].map(function(x){return{t:x[0],c:'윤호짱',vw:x[1],ag:x[2],d:'10:00',pg:0,th:''}})};
  var TX={iSr:'sr',iPh:'ph',iTi:'ti',iCn:'cn',iSb:'sb',iLk:'lk',iVw:'vw',iCm:'cm',iAg:'ag',iDs:'ds'},CK={iCur:'cur',iVf:'vf',iRo:'ro'};
  function copy(o){return JSON.parse(JSON.stringify(o))}
  /* 그림은 view/p/youtube-watchpc.js 가 window.YTPC 를 읽어 그림 */
  function render(){window.YTPC=S;$('pf').textContent=++n}
  function save(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
  function done(){save();render()}
  function sel(){$('iSel').innerHTML=S.chips.map(function(c,i){return '<option value="'+i+'">'+E.esc(c)+'</option>'}).join('');S.sel=Math.max(0,Math.min(S.sel,S.chips.length-1));$('iSel').value=S.sel}
  function lists(){
    $('meBox').innerHTML=E.upl('내 프로필 사진','me',S.me);$('thBox').innerHTML=E.upl('썸네일 사진','th',S.th);$('pfBox').innerHTML=E.upl('채널 프로필 사진','pf',S.pf);
    $('chipList').innerHTML=S.chips.map(function(c,i){return '<div class="xc" data-i="'+i+'">'+E.head('분류 '+(i+1))+E.input('글자','chip',c)+E.acts+'</div>'}).join('');
    $('addChip').hidden=S.chips.length>=MAX;sel();
    $('xc').innerHTML=S.c.map(function(c,i){return '<div class="xc" data-i="'+i+'">'+E.head('댓글 '+(i+1))+E.input('이름','n',c.n)+E.input('시간','ag',c.ag)+'<label>내용<textarea rows="3" data-f="t">'+E.esc(c.t)+'</textarea></label>'+E.input('좋아요','l',c.l)+E.input('답글 수','r',c.r)+E.upl('프로필 사진','av',c.av)+E.acts+'</div>'}).join('');
    $('xr').innerHTML=S.r.map(function(r,i){return '<div class="xc" data-i="'+i+'">'+E.head('추천 영상 '+(i+1))+E.input('제목','t',r.t)+E.input('채널','c',r.c)+'<div class="row r3">'+E.input('길이','d',r.d)+E.input('조회수','vw',r.vw)+E.input('올린 시기','ag',r.ag)+'</div>'+E.input('재생바 %','pg',r.pg,'number')+E.upl('썸네일 사진','th',r.th)+E.acts+'</div>'}).join('')}
  function set(){Object.keys(TX).forEach(function(id){$(id).value=S[TX[id]]||''});Object.keys(CK).forEach(function(id){$(id).checked=!!S[CK[id]]});$('sbSel').value=S.ss;lists()}
  function load(x){if(x)try{localStorage.removeItem(STORE)}catch(e){}
    var s=null;try{s=!x&&JSON.parse(localStorage.getItem(STORE))}catch(e){}
    if(s&&typeof s.chips==='string'){/* 예전에 저장한 것 옮기기 */var a=s.chips.split(',').map(function(t){return t.trim()}).filter(Boolean),on=0;a.forEach(function(t,i){if(t[0]==='*')on=i});s.chips=a.slice(0,MAX).map(function(t){return t.replace(/^\*/,'')});s.sel=on<MAX?on:0}
    S=s&&Array.isArray(s.c)?s:copy(DEF);
    Object.keys(DEF).forEach(function(k){if(S[k]==null)S[k]=copy(DEF[k])});
    S.ss=S.ss==='on'?'on':'off';S.sb=E.num(S.sb);S.r.forEach(function(r){r.vw=E.num(r.vw);if(r.pg==null)r.pg=0});delete S.st;delete S.more;
    set();render()}
  var side=document.querySelector('.ps-side'),L={chipList:'chips',xc:'c',xr:'r'};
  function where(t){var box=t.closest('.xc'),l=t.closest('#chipList,#xc,#xr');return l?{a:S[L[l.id]],i:+box.dataset.i}:null}
  function setImg(t,k,u){var w=where(t);if(w)w.a[w.i][k]=u;else S[k]=u;done()}
  side.addEventListener('input',function(e){var t=e.target,f=t.dataset.f;
    if(TX[t.id]){S[TX[t.id]]=t.value;return done()}
    if(!f||t.type==='file')return;var w=where(t);if(f==='chip'){w.a[w.i]=t.value;sel()}else w.a[w.i][f]=t.value;done()});
  side.addEventListener('change',function(e){var t=e.target,k=t.dataset.img;
    if(CK[t.id]){S[CK[t.id]]=t.checked;return done()}
    if(t.id==='iSel'){S.sel=+t.value;return done()}
    if(t.id==='sbSel'){S.ss=t.value;return done()}
    if(k&&t.files[0])E.read(t.files[0],function(u){setImg(t,k,u)},k==='th'&&!where(t)?1600:0)});
  side.addEventListener('click',function(e){var t=e.target,k=t.dataset.del,a=t.dataset.a;
    if(k)return setImg(t,k,'');
    if(!a)return;var w=where(t);E.move(w.a,w.i,a);lists();done()});
  $('addChip').onclick=function(){if(S.chips.length<MAX)S.chips.push('새 분류');lists();done()};
  $('addC').onclick=function(){S.c.push({n:'@user',ag:'1일 전',t:'댓글입니다',l:'1',r:'',av:''});lists();done()};
  $('addR').onclick=function(){S.r.push({t:'임시 추천 영상 제목입니다',c:'임시 채널',vw:'1만',ag:'1일 전',d:'10:00',pg:0,th:''});lists();done()};
  $('reset').onclick=function(){load(true)};
  load(false);
})();
