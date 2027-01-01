/* PC 구글 첫 화면과 검색어 목록. 영상: 입력창을 누른 뒤 목록에서 고르거나 직접 입력(사용자 요청) */
(function(){var d=VW.d,K=d.K,SB='#5f6368',TX='#1f1f1f';
var on=function(id){var e=document.getElementById(id);return !e||e.checked};
var c01=function(x){return Math.max(0,Math.min(1,x))},ease=function(x){x=c01(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
/* 한글은 자모가 합쳐지며 입력되는 모습 */
var CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
function strokes(s){var out=[''],done='';Array.from(s).forEach(function(c){var n=c.charCodeAt(0)-0xAC00;if(n>=0&&n<11172){var a=Math.floor(n/588),b=Math.floor(n%588/28);out.push(done+CHO[a]);out.push(done+String.fromCharCode(0xAC00+a*588+b*28));if(n%28)out.push(done+c)}else out.push(done+c);done+=c});return out}
/* 화면 좌표(폭 1200): 검색창 가운데 (600,255), 목록 i 번째 줄 y = 290+i*42 */
var rowY=function(i){return 290+i*42+21};
function arrow(x,y,press){var g=K.c();g.save();g.translate(x,y);var s=1.5*(1-.3*press)*(window.CURSOR_K?CURSOR_K():1);g.scale(s,s);g.beginPath();[[0,0],[0,17],[4,13.3],[6.8,19.6],[9.6,18.4],[6.9,12.3],[12.3,12.2]].forEach(function(q,i){g[i?'lineTo':'moveTo'](q[0],q[1])});g.closePath();g.fillStyle='#111';g.fill();g.strokeStyle='#fff';g.lineWidth=1.4;g.stroke();g.restore()}
var bump=function(u,at){var x=(u-at+.12)/.24;return x>0&&x<1?Math.sin(x*Math.PI):0};
/* 시각 u 의 모습 */
function scene(a){var u=a.u,q=a.q,st={open:u>=q.click,text:'',caret:false,hl:-1,cx:900,cy:560,press:bump(u,q.click)};
  var p=ease((u-.4)/(q.click-.55));st.cx=900+(520-900)*p;st.cy=560+(258-560)*p;
  if(!q.typed){
    if(u>q.click+.3){var k=ease((u-q.click-.3)/(q.pick-q.click-.55));st.cx=520+(470-520)*k;st.cy=258+(rowY(q.i)-258)*k}
    st.press=Math.max(st.press,bump(u,q.pick));
    if(st.open&&u<q.pick+.18){var h=Math.floor((st.cy-290)/42);if(st.cy>=290&&h<q.n)st.hl=h;st.caret=(u-q.click)%1<.55}
    else if(u>=q.pick+.18){st.open=false;st.text=q.word}
  }else{
    var m=ease((u-q.click-.4)/.8);st.cx=520+(760-520)*m;st.cy=258+(430-258)*m;
    if(st.open){var n=Math.floor((u-q.type)/q.step);st.text=n<0?'':q.keys[Math.min(q.keys.length-1,n)];st.caret=u<q.type+q.keys.length*q.step||(u-q.click)%1<.55}
  }
  return st}
VW.page({el:'#gp',name:'google',w:1200,top:0,min:675,vw:1920,vh:675,scroll:'영상 빠르기',
video:function(){var f={slow:1.45,mid:1,fast:.7}[d.spd()],how=d.v('gHow'),R=d.all('#rows .row'),typed=how==='type',click=1.3*f,q={typed:typed,click:click,n:R.length},sec;
  if(typed){var w=d.v('gType').trim();if(!w)return{err:'입력할 검색어를 넣어 주세요.'};q.keys=strokes(w);q.type=click+.5*f;q.step=.11*f;sec=q.type+q.keys.length*q.step+1.6}
  else{if(!R.length)return{err:'검색어 목록이 비어 있어요.'};q.i=Math.max(0,Math.min(R.length-1,+d.v('gPick')||0));q.word=d.g(R[q.i],'span');q.pick=click+.3+(1+q.i*.16)*f;sec=q.pick+1.8}
  return{sec:sec,at:function(u){return{u:u,q:q}}}},
draw:function(){K.rr(0,0,1200,2000,0,'#fff');var an=d.anim&&d.anim.q?scene(d.anim):null,op=an?an.open:/open/.test(d.q('#bx').className),R=d.all('#rows .row'),h=op?R.length*42+18:0;
  GX.word(600,150,272);K.shade(op?10:6,op?2:1,'rgba(32,33,36,'+(op?.24:.2)+')',function(){K.rr(280,228,640,54+h,27,'#fff')});if(!op)K.rr(280,228,640,54,27,null,'#dadce0',1);
  GX.q('search',307,255,20,SB);var text=an?an.text:'';
  if(text)K.txt(d.cut(text,460,17),334,261,17,400,TX);else if(!an||!an.open)K.txt(d.t('#qph')||'Google 검색',334,261,16.5,400,SB);
  if(an&&an.caret)K.rr(335+(text?K.tw(d.cut(text,460,17),17,400):0),244,1.5,22,0,TX);
  var r=920;if(d.q('.ai')&&d.shown('.ai')){var t=d.t('.ai span'),w=K.tw(t,14,500)+46;K.rr(r-w-7,235,w,40,20,'#f1f3f4');GX.ai(r-w+13,255,17);K.txt(t,r-w+28,260,14,500,TX);r-=w+14}
  GX.lens(r-24,255,23);GX.mic(r-62,255,23);
  if(op){K.rr(300,282,600,1,0,'#e8eaed');R.forEach(function(e,i){var y=290+i*42;if(an?i===an.hl:/\bhl\b/.test(e.className))K.rr(280,y,640,42,0,'#eef0f2');GX.q('hist',307,y+21,20,SB);K.txt(d.cut(d.g(e,'span'),500,16.5),334,y+27,16.5,400,TX);GX.q('x',894,y+21,18,SB)})}
  else{var B=[['gB1','gB1T'],['gB2','gB2T']].filter(function(b){return on(b[0])}).map(function(b){var s=d.v(b[1]);return{s:s,w:Math.max(112,K.tw(s,14,400)+40)}}),x=600-(B.reduce(function(a,b){return a+b.w},0)+14*(B.length-1))/2;
    B.forEach(function(b){K.rr(x,316,b.w,38,8,'#f8f9fa');d.mid(b.s,x+b.w/2,340,14,400,TX);x+=b.w+14})}
  if(an&&on('gCur'))arrow(an.cx,an.cy,an.press);
  return Math.max(675,310+h)}})})();
