(function(){
  var $=function(i){return document.getElementById(i)},STORE='editsoceur-youtube-channel-pc-v1',E=PCED,S,n=0;
  function vid(t,vw,ago,d,pg){return{t:t,vw:vw,ago:ago,d:d||'10:00',pg:pg||0,th:''}}
  var DEF={nm:'Mars U',hd:'marsu',on:false,vf:true,sb:'23만',cn:'12',ds:'채널 자세히 알아보기',lk:'YouTube',ln:'6',bn:'',av:'',me:'',cur:true,sec:[
    {ty:'one',t:'',v:[vid('4월 기록','108만','1주 전','12:36')]},
    {ty:'sm',t:'동영상',v:[vid('Q&A','92만','6달 전','42:21'),vid('12월 기록','50만','4달 전','54:29',40),vid('3월 기록','34만','1달 전','10:19'),vid('브이로그','9.7만','4일 전','44:15'),vid('근황','12만','6일 전','20:32',100),vid('질문 받기','6천','1시간 전','8:05')]},
    {ty:'big',t:'추천',v:[vid('여름 기록','11만','2일 전','54:29',15),vid('가을 기록','11만','1개월 전','53:28',20),vid('겨울 기록','25만','1개월 전','40:57')]}]};
  var TY=[['one','하나만 크게'],['big','크게 여러 개'],['sm','작게 여러 개']];
  var TX={iNm:'nm',iHd:'hd',iSb:'sb',iCn:'cn',iDs:'ds',iLk:'lk',iLn:'ln'};
  function copy(o){return JSON.parse(JSON.stringify(o))}
  /* 그림은 view/p/youtube-channelpc.js 가 window.YTPC 를 읽어 그림 */
  function render(){window.YTPC=S;$('pf').textContent=++n}
  function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
  function done(){persist();render()}
  function video(v,j,one){return '<div class="xc" data-j="'+j+'">'+E.head(one?'영상':'영상 '+(j+1))+E.input('제목','t',v.t)+'<div class="row r3">'+E.input('길이','d',v.d)+E.input('조회수','vw',v.vw)+E.input('올린 시기','ago',v.ago)+'</div>'+E.input('재생바 %','pg',v.pg,'number')+E.upl('썸네일 사진','th',v.th)+(one?'':E.acts)+'</div>'}
  function lists(){
    $('avBox').innerHTML=E.upl('채널 프로필 사진','av',S.av)+E.upl('배너 사진','bn',S.bn);$('meBox').innerHTML=E.upl('내 프로필 사진','me',S.me);
    $('slist').innerHTML=S.sec.map(function(s,i){var one=s.ty==='one';
      return '<div class="xc sec" data-s="'+i+'">'+E.head('묶음 '+(i+1)+(s.t?' · '+s.t:''))+'<label>모양<select data-f="ty">'+TY.map(function(t){return '<option value="'+t[0]+'"'+(t[0]===s.ty?' selected':'')+'>'+t[1]+'</option>'}).join('')+'</select></label>'+E.input(one?'묶음 제목(없어도 됨)':'묶음 제목','t',s.t)+
        (one?s.v.slice(0,1):s.v).map(function(v,j){return video(v,j,one)}).join('')+(one?'':'<button class="ghost" type="button" data-add>+ 영상 추가</button>')+E.acts+'</div>'}).join('')}
  function seg(){[].forEach.call(document.querySelectorAll('#sbSeg button'),function(b){b.classList.toggle('on',!!S.on===/중/.test(b.dataset.v))})}
  function set(){Object.keys(TX).forEach(function(id){$(id).value=S[TX[id]]||''});$('iCur').checked=!!S.cur;$('iVf').checked=!!S.vf;seg();lists()}
  function load(r){if(r)try{localStorage.removeItem(STORE)}catch(e){}
    var s=null;try{s=!r&&JSON.parse(localStorage.getItem(STORE))}catch(e){}
    if(s&&!s.sec&&Array.isArray(s.v)){/* 예전에 저장한 것 옮기기 */
      var m=String(s.fm||'').split('·');s.sec=[{ty:'one',t:'',v:[{t:s.ft||'',vw:E.num(m[0]),ago:(m[1]||'').trim(),d:'10:00',pg:0,th:s.fth||''}]},{ty:'big',t:s.sc==null?'추천':s.sc,v:s.v.map(function(v){return{t:v.t,vw:E.num(v.vw),ago:v.ago,d:'10:00',pg:0,th:v.th||''}})}];
      ['ft','fm','fth','sc','v'].forEach(function(k){delete s[k]})}
    S=s&&Array.isArray(s.sec)?s:copy(DEF);
    S.sb=E.num(S.sb);S.cn=E.num(S.cn);S.hd=String(S.hd||'').replace(/^@+/,'');if(S.cur==null)S.cur=true;if(S.me==null)S.me='';if(S.vf==null)S.vf=true;if(S.ln==null){S.ln=DEF.ln;if(!S.lk)S.lk=DEF.lk}if(S.bn==null)S.bn='';delete S.lu;
    set();render()}
  var side=document.querySelector('.ps-side');
  function where(t){var s=t.closest('[data-s]'),v=t.closest('[data-j]');if(!s)return null;var si=+s.dataset.s;return{si:si,sec:S.sec[si],v:v?S.sec[si].v[+v.dataset.j]:null,j:v?+v.dataset.j:-1}}
  function setImg(t,k,u){var w=where(t);if(w)w.v[k]=u;else S[k]=u;done()}
  side.addEventListener('input',function(e){var t=e.target,f=t.dataset.f;
    if(TX[t.id]){S[TX[t.id]]=t.value;return done()}
    if(!f||t.type==='file'||t.tagName==='SELECT')return;var w=where(t);(w.v||w.sec)[f]=t.value;done()});
  side.addEventListener('change',function(e){var t=e.target,k=t.dataset.img;
    if(t.id==='iCur'){S.cur=t.checked;return done()}
    if(t.id==='iVf'){S.vf=t.checked;return done()}
    if(t.dataset.f==='ty'){var w=where(t);w.sec.ty=t.value;if(!w.sec.v.length)w.sec.v.push(vid('임시 영상 제목입니다','1만','1일 전'));lists();return done()}
    if(k&&t.files[0])E.read(t.files[0],function(u){setImg(t,k,u)})});
  side.addEventListener('click',function(e){var t=e.target,k=t.dataset.del,a=t.dataset.a;
    if(t.closest('#sbSeg')){S.on=/중/.test(t.dataset.v);seg();return done()}
    if(k)return setImg(t,k,'');
    if(t.hasAttribute('data-add')){where(t).sec.v.push(vid('임시 영상 제목입니다','1만','1일 전'));lists();return done()}
    if(!a)return;var w=where(t);if(w.v)E.move(w.sec.v,w.j,a);else E.move(S.sec,w.si,a);lists();done()});
  $('addS').onclick=function(){S.sec.push({ty:'sm',t:'새 묶음',v:[vid('임시 영상 제목입니다','1만','1일 전')]});lists();done()};
  $('reset').onclick=function(){load(true)};
  load(false);
})();
