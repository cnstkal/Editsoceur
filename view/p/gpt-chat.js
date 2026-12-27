/* 챗GPT 대화: chatgpt/m/screens.js 의 room (말풍선 bub, 답변 lay·drawR·acts, 입력창 comp) */
(function(){var d=VW.d,K=d.K,M=GM,P=M.P,STEP=.08;
function msgs(){return d.all('.chat > *').map(function(e){var u=/\bu\b/.test(e.className);if(u){var x=e.textContent.trim();return{me:1,x:x,h:M.ub(x).h+24}}
 var R=M.lay(d.g(e,'.t').split('\n').map(function(s){return['p',s||' ']})),ic=!!e.querySelector('.ic');return{R:R,ic:ic,h:R.reduce(function(a,r){return a+r[0]},0)+16+(ic?44:0)}})}
function draw(){var A=d.anim,ms=msgs(),n=A?A.n:ms.length,T=0,i,inp=d.shown('.inp')&&!!d.q('.inp'),bot=inp?86:20;ms=ms.slice(0,n);ms.forEach(function(m,j){T+=m.h*(A&&j===n-1&&m.me?A.k:1)});var B=A?852:Math.max(852,118+T+10+bot),y=B-bot-10-T;K.rr(0,0,393,20000,0,P.bg());
 K.clip(0,0,393,B-(inp?70:0),0,function(){ms.forEach(function(m,j){var k=A&&j===n-1&&m.me?A.k:1,Y=y;y+=m.h*k;if(m.me)K.G({dy:Y},function(){M.bub(m.x,12,k)});else{var z=Y+8;m.R.forEach(function(r){K.G({dy:z},function(){M.drawR([r],0,1e9)});z+=r[0]});if(m.ic)K.G({dy:z},function(){M.acts(20,{})})}})});
 var g=K.c(),v=g.createLinearGradient(0,40,0,118);v.addColorStop(0,'#fff');v.addColorStop(.35,'#fff');v.addColorStop(1,'rgba(255,255,255,0)');K.rr(-2,-2,397,120,0,v);if(d.q('.hd')){M.cb('menu',38,82);M.pill()}
 if(inp){var o={lx:1,ph:d.t('.inp .ph'),act:d.v('sendMode')==='send'?'go':'w'};if(A&&A.typ!=null){if(A.typ)o.s=A.typ;o.cu=A.u}if(!d.q('.inp .mic')&&o.act==='go')o.vo=0;K.G({dy:B-852},function(){M.comp(816,o)})}return B}
VW.page({el:'#capture',name:'chatgpt-chat',draw:draw});
/* 애니메이션 모드(gpt-anim.js 와 같은 시간표): 내 말풍선은 올라오고 답변은 한 번에 */
window.saCustom=function(el){return document.fonts.ready.then(function(){var on=el.dataset.typing==='1',ms=msgs(),ev=[],t=.6;ms.forEach(function(m){if(m.me){var st=t;if(on)t+=Array.from(m.x).length*STEP+.3;ev.push({at:t,ts:on?st:null,x:m.x});t+=.6}else{t+=.7;ev.push({at:t});t+=.5}});
 var cv=document.createElement('canvas');cv.width=1572;cv.height=3232;var g=cv.getContext('2d');return{cv:cv,total:t+2,br:2e7,draw:function(tm){var n=0;while(n<ev.length&&ev[n].at<=tm)n++;var k=n?Math.max(.01,1-Math.pow(1-Math.min(1,(tm-ev[n-1].at)/.4),3)):1,ty=ev.filter(function(e){return e.ts!=null&&tm>=e.ts&&tm<e.at})[0];d.anim={n:n,k:k,u:tm,typ:ty?Array.from(ty.x).slice(0,Math.floor((tm-ty.ts)/STEP)).join(''):null};KV.frame(g,'#fff');d.anim=null}}})}})();
