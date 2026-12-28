/* 인스티즈 글: commu/m1.js 의 ihd·ipost·icm. 9:16·16:9 같은 디자인(폭만 다름) */
(function(){var d=VW.d,K=d.K,ic=VW.cic,T=K.txt,W='#fff',GR='#14bf68',GD='#12a75a',GY='#999',BN=['인티포털','이슈','일상','연예','익명','팬픽','뷰티','장터'];
/* 프로필 그림 세 가지(행성·비행접시·외계인) — 받은 그림을 따라 그림. [좌표 폭, 높이, 선 굵기, 색, 선, 점] */
var AV=[
 [300,300,21,'#8ab90d',['M225 70C250 46 279 24 290 36C301 54 260 112 210 160C155 215 82 284 46 292C28 296 27 270 66 229','M265 155A105 105 0 1 1 55 155A105 105 0 1 1 265 155Z']],
 [280,190,17,'#1bb86a',['M100 105C100 60 125 35 158 35C190 35 208 55 210 85C196 106 172 116 145 116C120 116 104 113 100 105Z','M40 148C32 122 70 92 150 78C222 66 274 82 280 108C284 138 236 164 166 176C96 188 48 176 40 148Z'],[[88,146],[163,151],[232,116]]],
 [1120,920,56,'#1cbf28',['M320 195C285 195 260 168 260 135S285 75 320 75S380 100 380 135S355 195 320 195Z','M800 195C765 195 740 168 740 135S765 75 800 75S860 100 860 135S835 195 800 195Z','M380 135H450L500 185V235H620V185L670 135H740','M320 195V240L360 295H220L170 230L115 250V500L145 525H190L215 550V600L260 630H860L905 600V550L930 525H975L1010 500V250L950 230L900 295H760L800 240V195','M210 290V405','M910 290V405','M430 415V520','M690 415V520','M330 640V785H490V640','M340 645L480 775','M630 640V785H790V640','M780 645L640 775']]];
function avatar(n,cx,cy){var a=AV[n]||AV[0],g=K.c(),k=Math.min(28/a[0],28/a[1]);if(n===2)k=28/a[0];g.save();g.translate(cx-a[0]*k/2,cy-a[1]*k/2);g.scale(k,k);g.strokeStyle=a[3];g.fillStyle=a[3];g.lineWidth=a[2];g.lineCap=g.lineJoin='round';a[4].forEach(function(p){g.stroke(VW.cpath(p))});(a[5]||[]).forEach(function(q){g.beginPath();g.arc(q[0],q[1],10,0,7);g.fill()});g.restore()}
function wide(){return VW.cwide()}
VW.page({el:'#cap',name:'instiz',wide:true,hdr:96,get w(){return wide()?720:393},get min(){return wide()?405:808},draw:function(){
 var cv=document.getElementById('vwCv');if(cv)cv.style.maxWidth=wide()?'720px':'390px';
 var w=wide()?720:393,x0=w-393;K.rr(0,0,w,20000,0,W);var bd=(d.q('.board h2').firstChild.nodeValue||'').trim(),at=BN.indexOf(bd);
 K.rr(0,0,w,140,0,GR);K.rr(10,62,29,29,9,W);d.mid('i',24.5,84,21,900,GR);T('instiz',47,84,22,800,W);ic('srch',324+x0,77,22,W,0,2.4);ic('menu',365+x0,77,23,W,0,2.4);ic('fire',24,115.5,18,'#ffe04a');BN.reduce(function(X,n,i){var a=i===at,tw=K.tw(n,15.5,a?700:500);if(a)K.rr(X-11,100,tw+22,31,15.5,W);T(n,X,121,15.5,a?700:500,a?'#111':W);return X+tw+22},53);
 var y=140,bw=K.tw(bd,18.5,700),t=d.q('#title'),L=d.flow([[t.firstChild.nodeValue||'',{w:700}],[' '+t.querySelector('em').textContent,{w:700,c:GR}]],w-21,17.5),ex=(L.length-1)*25,mt=d.t('#meta').split('|');T(bd,10,y+35,18.5,700,'#111');ic('star',24+bw,y+28.5,20,'#fbb916',1);K.rr(10,y+52,w-20,1,0,'#ddd');d.put(L,10,y+82,17.5,25,'#111');
 /* 익인 | 시간 | 조회 */
 var mx=10,my=y+107+ex;['익인',mt[0].trim(),(mt[1]||'').trim()].forEach(function(s,i){if(i){K.rr(mx+7,my-10,1,11,0,'#ccc');mx+=15}T(s,mx,my,12.5,i?400:600,i?GY:'#555');mx+=K.tw(s,12.5,i?400:600)});y+=121+ex;K.rr(10,y,w-20,1,0,'#ddd');
 var BL=[];d.all('#body p').forEach(function(p){BL=BL.concat(p.textContent?d.flow([[p.textContent]],w-20,17):[[]])});var Y=y+22;d.put(BL,10,Y+18,17,30,'#222');Y+=BL.length*30+6;if(d.all('#edImgs img').length)Y=VW.cimg(10,Y+4,w-20);Y+=26;
 /* 좋아요 큰 칸 + 스크랩·좋아요 알약 + 더 보기 */
 var up=d.t('#acts .pill span'),uw=K.tw(up,15,700),mid=w/2,bx=Math.max(92,uw+60);K.rr(mid-bx/2,Y,bx,50,14,'#fafafa','#e6e6e6',1);var hx=mid-(uw+23)/2;ic('heart',hx+9,Y+25,18,'#1a1a1a');T(up,hx+23,Y+30.5,15,700,'#1a1a1a');Y+=68;
 var u2=K.tw(up,14,400),hw=Math.max(62,u2+40),pw=44+hw,X=mid-(pw+6+40)/2;K.rr(X,Y,pw,40,20,'#fafafa','#e3e3e3',1);K.line([[X+44,Y],[X+44,Y+40]],'#e3e3e3',1);ic('mark',X+23,Y+20,17,'#222');var sx=X+44+(hw-u2-22)/2;ic('heart',sx+8,Y+20,17,'#222');T(up,sx+21,Y+25,14,400,'#222');K.cir(X+pw+26,Y+20,20,'#fafafa','#e3e3e3',1);[-5,0,5].forEach(function(i){K.cir(X+pw+26+i,Y+20,1.6,'#222')});Y+=56;
 /* 댓글: 위에 선·제목·정렬 없음(사용자 요청) */
 d.all('#comments .cm').forEach(function(c){Y=d.it(Y,function(){var D=parseInt(getComputedStyle(c).getPropertyValue('--d'))||0,x=10+Math.min(D,3)*26,n=d.g(c,'.nm'),me=n==='글쓴이',r=D?30:36,X=x+r+10,l=[];d.g(c,'.tx').split('\n').forEach(function(s){l=l.concat(d.flow([[s]],w-10-X,15))});var h=80+(l.length-1)*21,k=h-80;
  avatar(+c.getAttribute('data-ic')||0,x+r/2,Y+14+r/2);T(n,X,Y+26,13,700,me?GD:'#1a1a1a');d.put(l,X,Y+48,15,21,'#1a1a1a');var s=d.g(c,'.tm'),sw=K.tw(s,12,400);T(s,X,Y+69+k,12,400,'#aaa');T('답글',X+sw+11,Y+69+k,12,400,'#aaa');ic('heart',X+sw+55,Y+65+k,13,'#aaa');K.rr(X,Y+79+k,w-10-X,1,0,'#ededed');return Y+h})});
 return Y+30}})})();
