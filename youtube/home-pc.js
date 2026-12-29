(function(){
  var $=function(i){return document.getElementById(i)},STORE='editsoceur-youtube-home-pc-v1',E=PCED,S,n=0;
  function vid(d,vw,ago,t){return{th:'',av:'',d:d,vw:vw,ago:ago,t:t||'임시 영상 제목입니다',c:'임시 채널',pg:0}}
  var DEF={sr:'검색',me:'',cur:true,sel:0,subs:[{n:'서재로36',u:''},{n:'침착맨',u:''},{n:'ATEEZ',u:''}],
    chips:['전체','음악','믹스','라이브','요리','최근에 업로드된 동영상','감상한 동영상','새로운 맞춤 동영상'],
    v:[vid('3:27','58만','3개월 전'),vid('32:55','49만','4개월 전','임시 영상 제목입니다. 두 줄까지 보입니다'),vid('9:30','12만','1주 전'),vid('9:24','3만','2일 전'),vid('10:12','8천','5일 전'),vid('4:05','21만','1개월 전')]};
  function copy(o){return JSON.parse(JSON.stringify(o))}
  /* 그림은 view/p/youtube-homepc.js 가 window.YTPC 를 읽어 그림 */
  function render(){window.YTPC=S;$('pf').textContent=++n}
  function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
  function done(){persist();render()}
  function lists(){
    $('meBox').innerHTML=E.upl('내 프로필 사진','me',S.me);
    $('subList').innerHTML=S.subs.map(function(s,i){return '<div class="xc" data-i="'+i+'">'+E.head('구독 '+(i+1))+E.upl('프로필 사진','u',s.u)+E.input('이름','n',s.n)+E.acts+'</div>'}).join('');
    $('chipList').innerHTML=S.chips.map(function(c,i){return '<div class="xc" data-i="'+i+'">'+E.input('카테고리 '+(i+1),'chip',c)+E.acts+'</div>'}).join('');
    sel();
    $('xlist').innerHTML=S.v.map(function(v,i){return '<div class="xc" data-i="'+i+'">'+E.head('영상 '+(i+1))+E.input('제목','t',v.t)+E.input('채널 이름','c',v.c)+'<div class="row r3">'+E.input('길이','d',v.d)+E.input('조회수','vw',v.vw)+E.input('올린 시기','ago',v.ago)+'</div>'+E.input('재생바 % (0은 안 본 영상)','pg',v.pg,'number')+E.upl('썸네일 사진','th',v.th)+E.upl('프로필 사진','av',v.av)+E.acts+'</div>'}).join('')}
  function sel(){$('iSel').innerHTML=S.chips.map(function(c,i){return '<option value="'+i+'">'+E.esc(c)+'</option>'}).join('');S.sel=Math.max(0,Math.min(S.sel,S.chips.length-1));$('iSel').value=S.sel}
  function set(){$('iSr').value=S.sr;$('iCur').checked=!!S.cur;lists()}
  function load(r){if(r)try{localStorage.removeItem(STORE)}catch(e){}
    var s=null;try{s=!r&&JSON.parse(localStorage.getItem(STORE))}catch(e){}
    S=s&&Array.isArray(s.v)?s:copy(DEF);
    if(!S.subs)S.subs=copy(DEF.subs);if(S.cur==null)S.cur=true;if(!S.sel)S.sel=0;if(S.me==null)S.me=S.av||'';delete S.av;
    S.v.forEach(function(v){v.vw=E.num(v.vw);if(v.pg==null)v.pg=0;if(v.av==null)v.av=''});
    set();render()}
  /* 목록: 어느 값을 고치는지는 목록 이름과 data-i 로 */
  var L={subList:'subs',chipList:'chips',xlist:'v'};
  var side=document.querySelector('.ps-side');
  function where(t){var box=t.closest('.xc'),l=t.closest('#subList,#chipList,#xlist');return l?{a:S[L[l.id]],i:+box.dataset.i,id:l.id}:null}
  function setImg(t,k,u){var w=where(t);if(w)w.a[w.i][k]=u;else S[k]=u;done()}
  side.addEventListener('input',function(e){var t=e.target,f=t.dataset.f;
    if(t.id==='iSr'){S.sr=t.value;return done()}
    if(!f||t.type==='file')return;var w=where(t);if(f==='chip'){w.a[w.i]=t.value;sel()}else w.a[w.i][f]=t.value;done()});
  side.addEventListener('change',function(e){var t=e.target,k=t.dataset.img;
    if(t.id==='iCur'){S.cur=t.checked;return done()}
    if(t.id==='iSel'){S.sel=+t.value;return done()}
    if(k&&t.files[0])E.read(t.files[0],function(u){setImg(t,k,u)})});
  side.addEventListener('click',function(e){var t=e.target,k=t.dataset.del,a=t.dataset.a;
    if(k)return setImg(t,k,'');
    if(!a)return;var w=where(t);E.move(w.a,w.i,a);lists();done()});
  $('addSub').onclick=function(){S.subs.push({n:'새 채널',u:''});lists();done()};
  $('addChip').onclick=function(){S.chips.push('새 카테고리');lists();done()};
  $('addV').onclick=function(){S.v.push(vid('0:00','1만','1일 전'));lists();done()};
  $('reset').onclick=function(){load(true)};
  load(false);
})();
