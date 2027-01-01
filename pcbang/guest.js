/* 손님 쪽: 손님이 먼저 말 걸기(자동), 손님 PC 화면(직접 쳐 보기) */
(()=>{const P=PB,{h,btn,D}=P,pk=a=>a[Math.floor(Math.random()*a.length)];
const Q=['저기요.','키보드가 잘 안 눌려요.','화면이 갑자기 꺼졌어요.','에어컨 좀 줄여 주세요.','옆자리로 옮겨도 되나요?','물티슈 좀 주세요.','헤드셋 바꿔 주실 수 있나요?','게임이 안 켜져요.','흡연실이 어디예요?','프린트 되나요?'],R=['네 감사합니다.','넵','네, 알겠습니다.','감사합니다~'];
const idle=()=>P.using().filter(s=>!s.un&&!(P.W.get('g'+s.n)));
P.auto=()=>{const go=()=>{if(D.opt.auto&&!document.hidden){const L=idle(),s=L.length&&pk(L);if(s){const r=Math.random();if(s.left!=null&&s.left<P.SOON*1.5)P.say(s.n,'시간 1시간 추가해주세요.','g');else if(r<.35){const i=Math.floor(Math.random()*P.MENU.length);P.order(s.n,i,1);P.say(s.n,`${P.MENU[i][0]} 하나 주문할게요.`,'g')}else P.say(s.n,pk(Q),'g')}}setTimeout(go,40000+Math.random()*50000)};setTimeout(go,25000)};
/* 카운터가 답하면 가끔 손님이 짧게 대답한다 */
P.on('msg',(n,w,t)=>{if(w!=='c'||!D.opt.auto||P.W.get('g'+n))return;const s=P.seat(n),l=s.chat.slice(0,-1).pop(),m=s.chat[s.chat.length-1];if(m.tag||!l||l.w!=='g'||R.includes(l.t)||Math.random()<.35)return;const nm=s.name;setTimeout(()=>{if(s.st==='use'&&s.name===nm)P.say(n,pk(R),'g')},2500+Math.random()*3000)});
P.guest=n=>{const s=P.seat(n);if(s.st!=='use')return;if(P.W.has('g'+n))return P.win({id:'g'+n});const box=h('div',{class:'hist',role:'log'}),inp=h('input',{type:'text',maxlength:200,'aria-label':'카운터에 보낼 말'}),it=h('select',{'aria-label':'주문할 상품'},P.MENU.map((m,i)=>h('option',{value:i},`${m[0]}  ${P.won(m[1])}`))),tm=h('b',{});
 const send=()=>{const t=inp.value.trim();if(t){inp.value='';P.say(n,t,'g')}};inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)send()});
 const w=P.win({id:'g'+n,title:`손님 PC 화면 - ${n}번`,short:`손님 ${n}번`,ic:'pc',w:300,h:330,x:20,y:250,body:()=>h('div',{class:'chat gs'},h('div',{class:'mc'},h('span',{},s.name+'님 '),tm),box,h('div',{class:'mc'},inp,btn('보내기',send,{class:'def'})),h('div',{class:'mc'},it,btn('주문',()=>{const i=+it.value;P.order(n,i,1);P.say(n,`${P.MENU[i][0]} 하나 주문할게요.`,'g')}),btn('닫기',()=>w.close()))) });
 w.gd=()=>{box.replaceChildren(...s.chat.map(m=>h('p',{class:m.w},h('b',{},m.w==='c'?'카운터 : ':'나 : '),h('span',{},m.t))));box.scrollTop=1e9};w.gt=()=>{tm.textContent=s.left==null?'후불 '+P.hms(s.used):'남은 시간 '+P.hms(s.left)};w.gd();w.gt();inp.focus()};
P.on('msg',n=>{const w=P.W.get('g'+n);w&&w.gd()});P.on('tick',()=>P.W.forEach(w=>w.gt&&w.gt()));
})();
