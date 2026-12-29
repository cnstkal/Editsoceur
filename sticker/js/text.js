/* 글자 그리기. 글꼴은 font/ 의 OFL 글꼴 */
(function(){
const SP=window.SP;
SP.FT={bagel:['통통','"Bagel Fat One"',1],jua:['동글','Jua',1],gaegu:['손글씨','Gaegu',1.12],gamja:['감자꽃','"Gamja Flower"',1.1],dongle:['몽글','Dongle',1.35],cute:['네모','"Cute Font"',1.3],neo:['픽셀','NeoDunggeunmo',.95]};
const R=['#ff5f98','#ff9f2e','#ffc91f','#46b94e','#38a4ee','#8d63e6'];
SP.font=(k,s)=>{const f=SP.FT[k]||SP.FT.jua;return `${k==='gaegu'||k==='dongle'?700:400} ${s*f[2]}px ${f[1]},Jua,sans-serif`};
/* o: t 글, f 글꼴, s 크기, c 색, c2 아래 색, m 's'|'g'|'r', o1 안쪽 테두리 색, o2 바깥 테두리 색, ow 굵기 배수, sh 그림자, al 정렬, j 손으로 쓴 듯 삐뚤빼뚤, b 펜 굵기. (0,0) 가운데. 크기를 돌려준다 */
SP.txt=(c,o,dry)=>{const s=o.s,L=String(o.t==null?'':o.t).split('\n'),lh=s*1.16;c.save();c.font=SP.font(o.f,s);c.textAlign='left';c.textBaseline='middle';c.lineJoin=c.lineCap='round';
  const wd=L.map(t=>[...t].reduce((a,ch)=>a+c.measureText(ch).width,0)),W=Math.max(1,...wd),H=lh*L.length;if(!dry){const ow=(o.ow==null?1:o.ow),z=Math.hypot(c.getTransform().a,c.getTransform().b)||1;
    const each=f=>L.forEach((t,i)=>{let x=o.al==='left'?0:o.al==='right'?-wd[i]:-wd[i]/2,y=(i-(L.length-1)/2)*lh,n=0;for(const ch of t){const w=c.measureText(ch).width;if(o.j){const q=(ch.charCodeAt(0)*7+n*13+i*5)%11/10-.5;c.save();c.translate(x+w/2,y+q*s*.13);c.rotate(q*.2);c.scale(1+q*.12,1-q*.14);f(ch,-w/2,0,n++);c.restore()}else f(ch,x,y,n++);x+=w}});
    const sh=()=>{if(o.sh){c.shadowColor=typeof o.sh==='string'?o.sh:'rgba(110,40,90,.45)';c.shadowBlur=s*.05*z;c.shadowOffsetX=s*.035*z;c.shadowOffsetY=s*.055*z}},no=()=>{c.shadowColor='transparent'};
    const a=o.o1&&ow?s*.17*ow:0,b=o.o2&&ow?a+s*.13*ow:0;if(b){sh();c.strokeStyle=o.o2;c.lineWidth=b;each((ch,x,y)=>c.strokeText(ch,x,y));no()}if(a){if(!b)sh();c.strokeStyle=o.o1;c.lineWidth=a;each((ch,x,y)=>c.strokeText(ch,x,y));no()}if(!a&&!b)sh();
    each((ch,x,y,n)=>{if(o.m==='r')c.fillStyle=R[n%6];else if(o.m==='g'){const g=c.createLinearGradient(0,y-s*.45,0,y+s*.45);g.addColorStop(.1,o.c);g.addColorStop(.95,o.c2||'#fff');c.fillStyle=g}else c.fillStyle=o.c;if(o.b){c.strokeStyle=c.fillStyle;c.lineWidth=s*.065*o.b;c.strokeText(ch,x,y)}c.fillText(ch,x,y)})}
  c.restore();return{w:W,h:H}};
/* 칸 안에 맞춰 넣기 */
SP.fit=(c,o,b)=>{const m=SP.txt(c,Object.assign({},o,{s:100}),1),s=Math.min(b.h/ (m.h/100)*.98,(b.w*.96)/(m.w/100+.3),o.max||1e9);c.save();c.translate(b.a==='left'?b.x+s*.15:b.a==='right'?b.x+b.w-s*.15:b.x+b.w/2,b.y+b.h/2);if(o.r)c.rotate(o.r);SP.txt(c,Object.assign({},o,{s,al:b.a}));c.restore()};
SP.fonts=()=>Promise.all(Object.keys(SP.FT).map(k=>document.fonts.load(SP.font(k,20),'가A').catch(()=>0)))})();
