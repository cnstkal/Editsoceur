/* 편집 패널 정리: 탭 안의 입력칸을 묶음(프로필·글·시간·숫자·사진·표시 설정)으로 모아 제목 붙은 카드로 보여줌.
   이미 제목(h2/h3)이나 카드(.ec)로 나뉜 탭은 건드리지 않음. 입력칸은 옮기기만 하므로 동작은 그대로. */
(function(){
if(window.__psOrganize)return;window.__psOrganize=true;
var ON=window.PS_ORGANIZE!==false&&(window.PS_ORGANIZE||/\/(instagram|twitter|facebook|tinder|tiktok|sumone|fromm|bubble|weverse|everytime|community|dcinside|%EB%84%A4%EC%9D%B4%EB%B2%84%EB%B8%94%EB%A1%9C%EA%B7%B8|네이버블로그)\//.test(decodeURIComponent(location.pathname)));
/* 비율 정하는 칸은 어느 화면이든 첫 탭 맨 위(사용자 요청) */
function ratio(){var side=document.querySelector('.ps-side');if(!side)return;
  var sel=side.querySelector('select#iR,select#iRatio,select#iAr,select#iRa,select#ratio,select#ratioSel');if(!sel)return;
  var pane=side.querySelector('.ps-pn')||side.querySelector('.editor,.ed');if(!pane)return;
  var b=sel.closest('label,.ps-tg')||sel,up=b.parentNode;
  if(up!==pane&&up.classList.contains('row')&&up.children.length===1){b=up;up=b.parentNode}
  if(pane.firstElementChild!==b)pane.insertBefore(b,pane.firstChild);
  [].forEach.call(pane.querySelectorAll('.pso'),function(c){if(c.children.length<2)c.remove()})} /* 제목만 남은 묶음은 지움 */
/* 좋아요와 댓글(답댓글) 수 칸은 언제나 한 줄, 좋아요 먼저(사용자 요청) */
var LK=/^좋아요( ?수)?$/,CM=/^(답?댓글|답글)( ?수)?$/,RP=/^리포스트( ?수)?$/,SH=/^공유( ?수)?$/; /* 리포스트와 공유도 한 줄(사용자 요청) */
function title(l){var s='';[].forEach.call(l.childNodes,function(n){if(n.nodeType===3||n.tagName==='SPAN'||n.tagName==='B')s+=n.textContent});return s.trim()}
function duo(){pair(LK,CM);pair(RP,SH)}
function pair(A,B){var side=document.querySelector('.ps-side');if(!side)return;
  [].forEach.call(side.querySelectorAll('label'),function(a){
    if(!A.test(title(a))||!a.querySelector('input:not([type=checkbox],[type=file],[type=range])')||a.closest('.ps-duo'))return;
    var up=a.closest('.it,.pe,.ec,.card,.ps-pn,.editor')||side;
    var b=[].filter.call(up.querySelectorAll('label'),function(l){return l!==a&&!l.closest('.ps-duo')&&B.test(title(l))&&l.querySelector('input:not([type=checkbox],[type=file])')})[0];
    if(!b)return;
    if(!document.getElementById('duo-css')){var st=document.createElement('style'),q='html body .ps-side.ps-side:not(#_):not(#__) .ps-duo.ps-duo';st.id='duo-css';st.textContent=q+'{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;margin:0 0 8px!important;padding:0!important}'+q+'>label{display:grid!important;grid-template-columns:var(--lw,80px) minmax(0,1fr)!important;align-items:center;gap:10px!important;margin:0!important;padding:0!important;width:100%!important;min-width:0!important;text-align:left!important}'+q+'>label:last-child{grid-template-columns:auto minmax(0,1fr)!important}'+q+'>label>input{width:100%!important;min-width:0!important;margin:0!important}';document.head.appendChild(st)}
    var up2=a.parentNode;if(up2===b.parentNode&&up2.children.length===2){up2.classList.add('ps-duo');up2.insertBefore(a,b)}
    else{var w=document.createElement('div');w.className='ps-duo';up2.insertBefore(w,a);w.appendChild(a);w.appendChild(b)}});}
function watch(){var side=document.querySelector('.ps-side'),t;duo();if(side&&window.MutationObserver)new MutationObserver(function(){clearTimeout(t);t=setTimeout(duo,40)}).observe(side,{childList:true,subtree:true})}
if(document.readyState==='complete')setTimeout(watch,700);else window.addEventListener('load',function(){setTimeout(watch,700)});
function later(){setTimeout(ratio,30);setTimeout(ratio,600)}
if(document.readyState==='complete')later();else window.addEventListener('load',later);
if(!ON)return;

var G=[
 {k:'pf',t:'프로필',rx:/이름|아이디|닉네임|계정|채널|작성자|사용자|유저|상대|프로필 ?이름|핸들|팔로워|팔로잉|구독자|소개|바이오|인증/},
 {k:'tx',t:'글 내용',rx:/내용|제목|캡션|본문|문구|설명|텍스트|메시지|글|댓글 ?내용|해시태그|태그|음악|노래|가수|곡|가사|위치|장소|링크/},
 {k:'tm',t:'시간 · 날짜',rx:/시간|날짜|시각|일시|시기|몇 ?분|전$|요일|기간|업로드/},
 {k:'nm',t:'반응 수치',rx:/좋아요|댓글 ?수|^댓글$|저장|공유|조회|리트윗|리포스트|마음|멘션|하트|추천|팔로|구독|재생|방문|시청자|개수|배지|카운트|답글 ?수/},
 {k:'et',t:'기타',rx:null},
 {k:'ph',t:'사진',rx:null},
 {k:'op',t:'표시 설정',rx:null}
];
function txt(el){return (el.textContent||'').replace(/\s+/g,' ').trim()}
function kind(b){
  if(b.matches('.upl')||b.querySelector('.upl,input[type=file]')&&!b.querySelector('input:not([type=file]):not([type=checkbox]),textarea,select'))return 'ph';
  if(b.matches('.ps-tg,.ek,.sw')||(b.querySelector('input[type=checkbox]')&&!b.querySelector('input:not([type=checkbox]),textarea,select')))return 'op';
  if(!b.querySelector('input,textarea,select'))return null; /* 버튼·안내문 등: 앞 블록을 따라감 */
  var lab=b.querySelector('label');var t=lab?txt(lab):txt(b);
  if(/^(좋아요|댓글|답글|답댓글|공유|저장)( ?수)?$/.test(t))return 'nm';
  if(b.querySelector('input[type=range]')&&/사진|이미지/.test(t))return 'ph'; /* 사진 위치·확대는 사진 묶음 */
  for(var i=0;i<4;i++)if(G[i].rx.test(t))return G[i].k;
  return 'et';
}
function css(){
  if(document.getElementById('pso-css'))return;
  var s=document.createElement('style');s.id='pso-css';
  s.textContent='body.studio .ps-side .pso{padding:16px 0 4px;margin:0;border-top:1px solid #eef0f2}'
  +'body.studio .ps-side .pso:first-child{border-top:0;padding-top:4px}'
  +'body.studio .ps-side .pso>h4{margin:0 0 10px;font-size:13px;font-weight:700;color:#8a8f98;letter-spacing:.02em}'
  +'body.studio .ps-side .pso-op .ps-tg,body.studio .ps-side .pso-op>label{min-height:44px;margin:0!important;display:flex!important;align-items:center;justify-content:space-between;flex-direction:row!important}'
  +'body.studio .ps-side .pso .upl{margin-bottom:12px}';
  document.head.appendChild(s);
}
function organize(pn){
  if(pn.__pso||pn.getAttribute('data-t')==='테마')return;
  if(pn.querySelector('h2,h3,.ec,.pso,.st-btns'))return;            /* 이미 나뉜 탭 */
  var blocks=[];
  [].slice.call(pn.children).forEach(function(b){
    if(b.matches('script,style,template,.ps-acts'))return;
    var kids=[].slice.call(b.children);
    /* 여러 칸이 한 줄(.row)에 섞여 있으면 칸별로 나눠서 분류 */
    if(/\brow\b/.test(b.className)&&b.attributes.length===1&&kids.length>1&&kids.every(function(k){return k.tagName==='LABEL'})){
      kids.forEach(function(k){k.__rowCls=b.className;blocks.push(k)});b.__emptyRow=true;
    }else blocks.push(b);
  });
  if(blocks.length<4)return;
  var buckets={},last='et',order=[];
  blocks.forEach(function(b){var k=kind(b)||last;last=k;(buckets[k]=buckets[k]||[]).push(b)});
  var used=G.filter(function(g){return buckets[g.k]});
  if(used.length<2)return;
  pn.__pso=true;css();
  used.forEach(function(g){
    var c=document.createElement('div');c.className='pso pso-'+g.k;
    var h=document.createElement('h4');h.textContent=g.t;c.appendChild(h);
    var row=null;
    buckets[g.k].forEach(function(b){
      if(b.__rowCls&&!b.querySelector('textarea,input[type=checkbox],input[type=file]')){
        if(!row||row.children.length>=2){row=document.createElement('div');row.className=b.__rowCls;c.appendChild(row)}
        row.appendChild(b);
      }else{row=null;c.appendChild(b)}
    });
    pn.appendChild(c);
  });
  [].slice.call(pn.children).forEach(function(b){if(b.__emptyRow&&!b.children.length)b.remove();else if(b.matches('.ps-acts'))pn.appendChild(b)});/* 저장 줄은 언제나 맨 끝 */
}
function run(){
  var side=document.querySelector('.ps-side');if(!side)return;
  var pns=side.querySelectorAll('.ps-pn');
  if(pns.length)[].forEach.call(pns,organize);
  else{var ed=side.querySelector('.editor,.ed');if(ed)organize(ed)}
}
/* 탭 나누기(studio.js 등)가 끝난 뒤 실행 */
function start(){setTimeout(run,0)}
if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();

/* 편집 카드 안의 이름(닉네임)과 시간은 한 줄에(사용자 요청) */
(function(){
  var NAME=/^\s*(이름|닉네임|작성자|아이디)\s*$/,TIME=/^\s*(시간|날짜|작성 ?시간|작성일시|올린 ?시간)\s*$/;
  function text(l){var n=l.firstChild;while(n&&!(n.nodeType===3&&n.textContent.trim()))n=n.nextSibling;return n?n.textContent:''}
  function run(){
    [].forEach.call(document.querySelectorAll('.ps-side :is(.xc,.it,.ecard,.cmi,.cm-card,.card,.ec,.it2)'),function(c){
      var ls=[].slice.call(c.querySelectorAll('label')),a=ls.filter(function(l){return NAME.test(text(l))})[0],b=ls.filter(function(l){return TIME.test(text(l))})[0];
      if(!a||!b||a.parentNode===b.parentNode&&a.parentNode.classList.contains('dcr')||a.closest('.dcr'))return;
      var w=document.createElement('div');w.className='dcr c2';a.parentNode.insertBefore(w,a);w.appendChild(a);w.appendChild(b)});
  }
  var t=0;new MutationObserver(function(){if(!t)t=setTimeout(function(){t=0;run()},0)}).observe(document.documentElement,{childList:true,subtree:true});run();
})();
