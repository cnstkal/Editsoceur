/* 챗GPT 대화: chatgpt/m/screens.js 의 room (말풍선 bub, 답변 lay·drawR·acts, 입력창 comp) */
(function(){var d=VW.d,K=d.K,M=GM,P=M.P,STEP=.08;
function msgs(){return d.all('.chat > *').map(function(e){var u=/\bu\b/.test(e.className);if(u){var x=e.textContent.trim();return{me:1,x:x,h:M.ub(x).h+24}}
 var R=M.lay(d.g(e,'.t').split('\n').map(function(s){return['p',s||' ']})),ic=!!e.querySelector('.ic');return{R:R,ic:ic,h:R.reduce(function(a,r){return a+r[0]},0)+16+(ic?44:0)}})}
function draw(){var A=d.anim,ms=msgs(),n=A?A.n:ms.length,inp=d.shown('.inp')&&!!d.q('.inp'),bot=inp?86:20,adv=ms.map(function(m){return m.h}),T=A?d.push(A,adv):adv.reduce(function(a,b){return a+b},0),B=A?852:Math.max(852,118+T+10+bot),y=B-bot-10-T;K.rr(0,0,393,20000,0,P.bg());
 K.clip(0,0,393,B-(inp?70:0),0,function(){for(var j=0;j<n;j++){(function(m){var a=A?d.fade(A,j):1,Y=y;y+=m.h;if(a>0)K.G({a:a},function(){if(m.me)K.G({dy:Y},function(){M.bub(m.x,12,1)});else{var z=Y+8;m.R.forEach(function(r){K.G({dy:z},function(){M.drawR([r],0,1e9)});z+=r[0]});if(m.ic)K.G({dy:z},function(){M.acts(20,{})})}})})(ms[j])}});
 var g=K.c(),v=g.createLinearGradient(0,40,0,118);v.addColorStop(0,'#fff');v.addColorStop(.35,'#fff');v.addColorStop(1,'rgba(255,255,255,0)');K.rr(-2,-2,397,120,0,v);if(d.q('.hd')){M.cb('menu',38,82);M.pill()}
 if(inp){var o={lx:1,ph:d.t('.inp .ph'),act:d.v('sendMode')==='send'?'go':'w'};if(A&&A.typ!=null){if(A.typ)o.s=A.typ;o.cu=A.u}if(!d.q('.inp .mic')&&o.act==='go')o.vo=0;K.G({dy:B-852},function(){M.comp(816,o)})}return B}
/* 내 말풍선 → 답변 순서. '입력창 타이핑 효과'를 켜면 보내기 전에 입력창에 글자가 쳐짐 */
function video(){var ms=msgs();if(!ms.length)return{err:'넣은 대화가 없어요.'};var f={slow:1.35,mid:1,fast:.75}[d.spd()],on=(d.q('#capture')||{dataset:{}}).dataset.typing==='1',at=[],ty=[],t=.5;
 ms.forEach(function(m){if(m.me&&on){var len=Array.from(m.x).length*STEP*f;ty.push({a:t,b:t+len+.3,len:len,x:m.x});t+=len+.3}at.push(t);t+=(m.me?.9:1.6)*f});
 return{sec:t+2,at:function(u){var n=0;while(n<at.length&&u>=at[n])n++;var c=ty.filter(function(e){return u>=e.a&&u<e.b})[0],x=c&&Array.from(c.x);return{n:n,u:u,at:at,typ:c?x.slice(0,Math.ceil(x.length*Math.min(1,(u-c.a)/c.len))).join(''):''}}}}
VW.page({el:'#capture',name:'chatgpt-chat',draw:draw,video:video,scroll:'채팅 속도'});
})();
