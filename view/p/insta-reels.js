/* 인스타 릴스. 화면을 담아 두고 위로 넘기며 이어 붙이는 영상(9:16): 머무는 시간·하트 누르기는 담은 화면마다, 넘기는 속도는 전체 */
(function(){var d=VW.d,I=IG,K=d.K,W='#fff',VH=(VW.d.VH||393*16/9),CUT=808-VH,HY=396;
var list=[],$=function(i){return document.getElementById(i)};
function prep(c){c.im=new Image();c.im.src=c.img;return c}
function db(mode,fn){return new Promise(function(ok,no){var o=indexedDB.open('es_reels_list',1);o.onupgradeneeded=function(){o.result.createObjectStore('a')};o.onerror=function(){no(o.error)};
  o.onsuccess=function(){var t=o.result.transaction('a',mode),r=fn(t.objectStore('a'));t.oncomplete=function(){ok(r.result)};t.onerror=function(){no(t.error)}}})}
function persist(){db('readwrite',function(s){return s.put(list.map(function(c){return{img:c.img,n:c.n,hold:c.hold,heart:c.heart}}),'list')}).catch(function(){say('브라우저에 보관하지 못했어요. 새로고침하면 사라져요.')})}
function say(t){var m=$('rlMsg');if(m)m.textContent=t}
function count(c,liked){var s=String(c.n);if(liked&&/^[\d,]+$/.test(s))return(+s.replace(/,/g,'')+1).toLocaleString('en-US');return s}
function ease(k){return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2}
/* 담은 화면 차례 → 시간표 */
function plan(){var sw={slow:.85,mid:.6,fast:.4}[d.spd()],t=0,l=list.map(function(c){var h=Math.max(.5,Math.min(30,+c.hold||3));if(c.heart)h=Math.max(h,1.6);var o={c:c,a:t,h:h};t+=h+sw;return o});return{l:l,sw:sw,sec:t-sw}}
function video(){if(!list.length)return{err:'담은 화면이 없어요. 「애니메이션」 탭에서 「+ 지금 화면 담기」를 눌러 주세요.'};var p=plan();return{sec:p.sec,at:function(u){return{u:u,p:p}}}}
/* 담은 화면 한 장: 그림 + 하트 + 숫자 + 진행 막대 */
function clip(o,u,dy){var t=u-o.a,g=K.c(),press=o.c.heart&&t>0?K.press(t,.72):0,v=o.c.heart?(t>.85?K.S(t,.85,.32,.5):0):0;
  K.G({dy:dy},function(){g.drawImage(o.c.im,0,44,393,VH);var y=HY-CUT;
    K.G({s:1-.15*press,x:363,y:y},function(){if(v>0)I.heart(363,y,32,v,W);else I.ib('heart',363,y,32,{c:W})});d.mid(count(o.c,v>.4),363,y+30,12.5,600,W);
    if(o.c.heart){var f=K.S(t,.55,.2,1)-K.S(t,1.05,.3,1);if(f>.01)K.touch(363,y,Math.min(1,f))}
    var by=756-CUT;K.rr(0,by,393,2,0,'rgba(255,255,255,.3)');K.rr(0,by,393*Math.max(0,Math.min(1,t/o.h)),2,0,W)})}
function ST(){var s=VW.tabS||{};return{me:d.u('.rlnav .ni:last-child i')||d.u('.rlnav .ni:last-child')||s.me,bd:s.bd||0}}
function chrome(dy){if(d.shown('#rlTop')){K.txt('릴스',22,92,24,700,W);K.txt('친구',22+K.tw('릴스',24,700)+16,92,24,700,'rgba(255,255,255,.55)');I.ib('cam',361,83,27,{c:W})}
 if(!d.c('iNavOff'))IGN.put(ST(),1,0,852-dy,1)}
VW.page({el:'#rl',get tab(){return d.c('iNavOff')?null:1},name:'instagram-reels',cap:'#rl',scroll:'넘기는 속도',vw:1080,vh:VH,bg:'#000',video:video,css:'#rl{height:auto!important;aspect-ratio:393/808!important}#rl .rlpg{position:absolute!important;left:0!important;right:0!important;width:100%!important;top:88.1%!important;bottom:auto!important;height:2px!important;margin:0!important}',draw:function(){if(VW.mix)return IGN.mix(ST());var an=d.anim;
 if(an&&an.p){var u=an.u,l=an.p.l,sw=an.p.sw,i=0;while(i<l.length-1&&u>=l[i].a+l[i].h+sw)i++;var o=l[i],k=i<l.length-1?Math.max(0,Math.min(1,(u-o.a-o.h)/sw)):0,e=ease(k);
   clip(o,u,-e*VH);if(k>0)clip(l[i+1],u,(1-e)*VH);chrome(CUT);d.swipe(k,VH);return 852}
 /* 미리보기(808)와 담기(9:16, 머리·아래 탭·하트·막대는 영상에서 그림) */
 var cap=!!(an&&an.cap),H=cap?VH:808,cut=808-H,u2=d.u('#rlBg')||d.u('#rl');K.rr(0,0,393,860,0,getComputedStyle(d.q('#rl')).backgroundColor);if(u2)d.img(u2,0,44,393,H);
 K.G({dy:-cut},function(){if(u2)K.rr(0,500,393,352,0,K.grad(0,500,0,852,['rgba(0,0,0,0)','rgba(0,0,0,.55)']));
 var X=363;['heart','cmt','rep','send','save'].forEach(function(n,i){var y=HY+i*67;if(cap&&!i)return;I.ib(n,X,y,32,{c:W});d.mid(d.t('#c'+i),X,y+30,12.5,600,W)});I.ib('more',X,728,26,{c:W});
 var c=d.t('#vCap'),ln=Math.min(3,d.lines(c,300,14.5)),yy=752-ln*20-4;
 d.av(d.u('#vAv'),34,yy-26,17);if(/\b(on|ring)\b/.test(d.q('#rlRing').className)||d.c('iRing'))I.ring(34,yy-26,20.5,1,'');var n=d.t('#vUn');K.txt(n,62,yy-21,15,600,W);if(d.shown('#vFw')){var f=d.t('#vFw'),fx=62+K.tw(n,15,600)+10,fw=K.tw(f,13.5,600)+22;K.rr(fx,yy-40,fw,28,8,null,'rgba(255,255,255,.8)',1.2);d.mid(f,fx+fw/2,yy-21.3,13.5,600,W)}
 d.para(d.tags(c,W,{}),18,yy+13,300,14.5,20,W,3);
 if(!cap){K.rr(0,756,393,2,0,'rgba(255,255,255,.3)');K.rr(0,756,393*Math.min(100,parseFloat(d.q('#vPg').style.width)||0)/100,2,0,W)}});
 if(!cap)chrome(0);return 852}});
/* 담기 목록 */
function render(){$('rlList').innerHTML=list.map(function(c,i){return'<div class="rl-item" data-i="'+i+'"><img src="'+c.img+'" alt=""><div class="rl-f"><b>'+(i+1)+'번째 화면</b>'+
  '<label>머무는 시간<input type="number" data-f="hold" min="0.5" max="30" step="0.5" value="'+c.hold+'">초</label><div class="rl-h"><span>하트 누르기</span><label class="sw"><input type="checkbox" data-f="heart"'+(c.heart?' checked':'')+'><i></i></label></div>'+
  '<div><button type="button" data-a="u">↑</button><button type="button" data-a="d">↓</button><button type="button" data-a="x">삭제</button></div></div></div>'}).join('')||'<p class="hint">아직 담은 화면이 없어요.</p>'}
function add(){var c=document.createElement('canvas');c.width=1080;c.height=1920;KV.anim={cap:true};KV.frame(c.getContext('2d'),'#000');KV.anim=null;
  try{list.push(prep({img:c.toDataURL('image/jpeg',.92),n:d.t('#c0'),hold:3,heart:false}))}catch(e){return say('담지 못했어요. 사진을 다시 넣어 주세요.')}persist();render();say(list.length+'번째 화면으로 담았어요. 내용을 바꾸고 또 담으면 이어져요.')}
if($('rlAdd')){$('rlAdd').onclick=add;
  $('rlList').addEventListener('click',function(e){var a=e.target.getAttribute('data-a');if(!a)return;var i=+e.target.closest('.rl-item').dataset.i,j=a==='u'?i-1:i+1;if(a==='x')list.splice(i,1);else if(j>=0&&j<list.length)list.splice(j,0,list.splice(i,1)[0]);persist();render()});
  $('rlList').addEventListener('input',function(e){var f=e.target.getAttribute('data-f');if(!f)return;list[+e.target.closest('.rl-item').dataset.i][f]=f==='heart'?e.target.checked:e.target.value;persist()});
  $('reset').addEventListener('click',function(){list=[];persist();render();say('')});
  render();db('readonly',function(s){return s.get('list')}).then(function(v){if(v){list=v.map(prep).concat(list);render()}}).catch(function(){})}
})();
