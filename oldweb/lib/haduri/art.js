/* 꾸미기 그림: 스티커·프레임·반짝이·말풍선·날짜. 모두 0~100 칸에 그린다. HDA.ST[이름](그림판) */
(function(){
const A=window.HDA={},T=Math.PI*2,e=(g,x,y,a,b,c,r)=>{g.beginPath();g.ellipse(x,y,a,b===undefined?a:b,r||0,0,T);if(c){g.fillStyle=c;g.fill()}},p=(g,d,c,s,w)=>{const q=new Path2D(d);if(c){g.fillStyle=c;g.fill(q)}if(s){g.lineJoin=g.lineCap='round';g.lineWidth=w||4;g.strokeStyle=s;g.stroke(q)}};
const HT='M50 88C16 62 6 46 8 30 11 12 34 8 50 27 66 8 89 12 92 30 94 46 84 62 50 88Z',SR='M50 7 62 37 94 39 69 59 78 91 50 73 22 91 31 59 6 39 38 37Z';A.HT=HT;A.SR=SR;
const face=(g,c)=>{e(g,38,53,3.6,4.6,'#3a2320');e(g,62,53,3.600,4.600,'#3a2320');e(g,39,51.500,1.2,1.4,'#fff');e(g,63,51.500,1.2,1.4,'#fff');e(g,27,63,6,4,c);e(g,73,63,6,4,c)};
const flower=(g,c,m)=>{for(let i=0;i<5;i++){const a=i*T/5-T/4;e(g,50+24*Math.cos(a),50+24*Math.sin(a),20,20,c)}for(let i=0;i<5;i++){const a=i*T/5-T/4;e(g,50+17*Math.cos(a),50+17*Math.sin(a),11,11,'rgba(255,255,255,.35)')}e(g,50,50,12,12,m)};
const spark=(g,x,y,r,c)=>{g.beginPath();for(let i=0;i<8;i++){const a=i*T/8,q=i%2?r*.16:i%4?r*.62:r;g.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}g.closePath();g.fillStyle=c||'#fff';g.fill()};A.spark=spark;
A.ST={
heart:g=>{p(g,HT,'#ff5c93','#fff',9);p(g,HT,'#ff5c93','#e0326e',3);e(g,28,31,8,5,'rgba(255,255,255,.85)',-.6)},
heart2:g=>{p(g,HT,'#ff2f3f','#fff',9);p(g,HT,'#ff2f3f','#a80f22',3);e(g,28,31,8,5,'rgba(255,255,255,.85)',-.6)},
star:g=>{p(g,SR,'#ffd52e','#fff',9);p(g,SR,'#ffd52e','#ee9a12',3);e(g,42,40,6,4,'rgba(255,255,255,.8)',-.5)},
star2:g=>{p(g,SR,'#7fc8ff','#fff',9);p(g,SR,'#7fc8ff','#2f7fd0',3);e(g,42,40,6,4,'rgba(255,255,255,.8)',-.5)},
ribbon:g=>{const d='M50 50C30 22 8 22 8 34V66C8 78 30 78 50 50ZM50 50C70 22 92 22 92 34V66C92 78 70 78 50 50ZM44 54 26 92 40 86 46 96 52 58ZM56 54 74 92 60 86 54 96 48 58Z';p(g,d,'#ff86b3','#fff',9);p(g,d,'#ff86b3','#d9447f',3);e(g,50,50,10,11,'#ffb3cf');g.lineWidth=3;g.strokeStyle='#d9447f';g.stroke()},
flower:g=>flower(g,'#ff9cc0','#ffd84a'),flower2:g=>flower(g,'#fff','#ffb21f'),
bear:g=>{e(g,24,25,15,15,'#a9703f');e(g,76,25,15,15,'#a9703f');e(g,24,25,8,8,'#f0c9a0');e(g,76,25,8,8,'#f0c9a0');e(g,50,55,40,36,'#b97f4c');e(g,50,67,17,13,'#f6dfc0');face(g,'#ff9d94');e(g,50,61,5,3.6,'#3a2320');p(g,'M50 64V68Q45 74 41 69M50 68Q55 74 59 69',0,'#3a2320',2.2)},
rabbit:g=>{e(g,34,24,10,24,'#fff',-.12);e(g,66,24,10,24,'#fff',.12);e(g,34,26,5,17,'#ffb9cd',-.12);e(g,66,26,5,17,'#ffb9cd',.12);e(g,50,62,37,32,'#fff');face(g,'#ffa3bd');p(g,'M47 62H53L50 66ZM50 66Q46 72 42 68M50 66Q54 72 58 68','#ff7f9f','#ff7f9f',2)},
cat:g=>{p(g,'M16 48 18 12 42 28ZM84 48 82 12 58 28Z','#565b6b');e(g,50,56,39,34,'#6b7183');e(g,50,67,15,11,'#fff');face(g,'#ff9fb4');p(g,'M47 62H53L50 66Z','#ff8fa6');p(g,'M14 58 30 62M14 70 30 68M86 58 70 62M86 70 70 68',0,'#fff',2)},
wing:g=>{const f=s=>{g.save();if(s){g.translate(100,0);g.scale(-1,1)}p(g,'M48 60C40 30 18 14 3 18 1 30 6 38 12 42 6 44 6 52 12 58 10 64 16 70 24 70 26 76 38 76 48 66Z','#fff','#9ec9ec',2.6);p(g,'M12 42Q26 42 38 54M12 58Q26 56 40 62',0,'#bcdcf4',2);g.restore()};f();f(1)},
crown:g=>{const d='M10 32 28 54 50 18 72 54 90 32 82 80H18Z';p(g,d,'#ffd83d','#fff',9);p(g,d,'#ffd83d','#e39a10',3);e(g,50,66,6,6,'#ff5c93');e(g,30,68,4,4,'#5fb8ff');e(g,70,68,4,4,'#5fb8ff');e(g,10,30,5,5,'#ffeb8a');e(g,50,16,5,5,'#ffeb8a');e(g,90,30,5,5,'#ffeb8a')},
cherry:g=>{p(g,'M34 62Q42 28 66 14M68 66Q70 36 66 14',0,'#4f9a3a',4);p(g,'M66 14Q84 6 92 20 78 28 66 14Z','#6cc24a');e(g,32,72,18,17,'#ef2f45');e(g,69,76,18,17,'#ef2f45');e(g,26,66,5,3.500,'rgba(255,255,255,.8)',-.6);e(g,63,70,5,3.500,'rgba(255,255,255,.8)',-.6)},
lips:g=>{p(g,'M8 48C22 30 38 22 50 34 62 22 78 30 92 48 76 78 62 84 50 84 38 84 24 78 8 48Z','#f0385e','#fff',7);p(g,'M12 49Q32 48 50 52 68 48 88 49 68 62 50 60 32 62 12 49Z','#8f1230');e(g,34,70,10,4,'rgba(255,255,255,.55)',.2)},
note:g=>{p(g,'M34 74V20L82 10V64',0,'#7a5be0',7);p(g,'M34 30 82 20',0,'#7a5be0',9);e(g,24,76,14,10,'#7a5be0',-.3);e(g,72,66,14,10,'#7a5be0',-.3)},
sweat:g=>{p(g,'M50 10C66 38 74 50 74 64A24 24 0 0 1 26 64C26 50 34 38 50 10Z','#7fd0ff','#2f8fd0',3);e(g,40,66,5,9,'rgba(255,255,255,.8)',.3)},
angry:g=>p(g,'M40 12Q42 38 12 40M60 12Q58 38 88 40M40 88Q42 62 12 60M60 88Q58 62 88 60',0,'#f0303a',8),
twinkle:g=>{spark(g,42,46,40);spark(g,78,20,17);spark(g,76,78,13)},
clover:g=>{for(let i=0;i<4;i++){g.save();g.translate(50,46);g.rotate(i*T/4+T/8);g.scale(.42,.42);g.translate(-50,-94);p(g,HT,'#57bd46','#2f8a2a',5);g.restore()}p(g,'M50 48Q52 76 62 92',0,'#2f8a2a',5)}};
A.STN={heart:'분홍 하트',heart2:'빨간 하트',star:'노란 별',star2:'파란 별',twinkle:'반짝이',ribbon:'리본',flower:'분홍 꽃',flower2:'흰 꽃',clover:'네잎클로버',cherry:'체리',crown:'왕관',wing:'천사 날개',bear:'곰돌이',rabbit:'토끼',cat:'고양이',lips:'입술',note:'음표',sweat:'땀방울',angry:'빠직'};
const at=(g,n,x,y,s,r)=>{g.save();g.translate(x,y);g.rotate(r||0);g.scale(s/100,s/100);g.translate(-50,-50);A.ST[n](g);g.restore()};A.at=at;
/* 프레임: w×h 화면 위에 덮는다. 기준 320 너비 */
const rd=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const hole=(g,c,b,r)=>{g.save();g.beginPath();g.rect(0,0,320,240);const q=[b,b,320-2*b,240-2*b];g.moveTo(q[0]+r,q[1]);g.arcTo(q[0],q[1],q[0],q[1]+q[3],r);g.arcTo(q[0],q[1]+q[3],q[0]+q[2],q[1]+q[3],r);g.arcTo(q[0]+q[2],q[1]+q[3],q[0]+q[2],q[1],r);g.arcTo(q[0]+q[2],q[1],q[0],q[1],r);g.closePath();g.fillStyle=c;g.fill('evenodd');g.restore()};
const around=(n,b,fn)=>{const a=Math.round(296/n),h=Math.round(216/n);for(let i=0;i<=a;i++){fn(12+i*296/a,b,i);fn(12+i*296/a,240-b,i+1)}for(let j=1;j<h;j++){fn(b,12+j*216/h,j);fn(320-b,12+j*216/h,j+1)}};
A.FR={
heart:['하트',g=>{hole(g,'#ffb6cf',17,12);around(25,9,(x,y,i)=>at(g,i%2?'heart':'heart2',x,y,19));at(g,'heart',292,212,58,.25);at(g,'heart2',262,224,34,-.3)}],
star:['별',g=>{hole(g,'#24479e',17,2);around(25,9,(x,y,i)=>at(g,i%2?'star':'star2',x,y,18,i));at(g,'star',290,34,54,.2);at(g,'star2',258,20,28)}],
pink:['스티커사진',g=>{hole(g,'#ffd3e2',14,16);g.save();g.globalCompositeOperation='source-atop';g.restore();for(let x=0;x<320;x+=14)for(const y of[7,233])e(g,x+7,y,3,3,'#fff');for(let y=14;y<230;y+=14)for(const x of[7,313])e(g,x,y+5,3,3,'#fff');at(g,'ribbon',30,28,54,-.3);at(g,'flower',288,210,44);at(g,'flower2',258,222,28);at(g,'flower2',300,176,24)}],
film:['필름',g=>{g.fillStyle='#111';g.fillRect(0,0,320,26);g.fillRect(0,214,320,26);g.fillStyle='#f3f3ea';for(let x=8;x<320;x+=20){g.fillRect(x,8,11,10);g.fillRect(x,222,11,10)}}],
bear:['곰돌이',g=>{g.save();hole(g,'#c9e8b8',15,3);g.fillStyle='rgba(70,150,60,.28)';for(let i=0;i<320;i+=12){g.fillRect(i,0,6,15);g.fillRect(i,225,6,15)}for(let i=0;i<240;i+=12){g.fillRect(0,i,15,6);g.fillRect(305,i,15,6)}g.restore();at(g,'bear',38,206,66);at(g,'rabbit',86,214,48);at(g,'clover',294,28,36,.3)}],
blue:['하두리 파랑',g=>{hole(g,'#3f86d8',9,0);g.fillStyle='#bfe0fb';g.fillRect(9,9,302,2);g.fillRect(9,9,2,222);g.fillStyle='#1d4f9a';g.fillRect(9,229,302,2);g.fillRect(309,9,2,222)}],
pola:['폴라로이드',g=>{g.fillStyle='#fbfaf4';g.fillRect(0,0,320,13);g.fillRect(0,0,13,240);g.fillRect(307,0,13,240);g.fillRect(0,196,320,44);g.strokeStyle='#d6d3c8';g.strokeRect(13.500,13.500,293,182)}],
angel:['천사',g=>{hole(g,'rgba(255,255,255,.72)',16,40);at(g,'wing',56,52,104,-.2);at(g,'wing',266,52,104,.2);for(const q of[[24,208,30],[296,200,24],[60,224,16],[262,226,18],[160,10,18]])spark(g,...q,'#fff')}],
flower:['꽃밭',g=>{for(let i=0;i<17;i++)at(g,i%3?'flower':'flower2',i*20,232-(i%2)*8,32,i);for(let i=0;i<4;i++)at(g,'flower2',12+i*8,14+(i%2)*10,26,i)}]};
/* 말풍선 */
A.bub=(g,w,h,k)=>{const r=Math.min(h/2,k==='sq'?4:18);g.beginPath();if(k==='cl'){const n=9;for(let i=0;i<=n;i++){const a=i/n*T;g.lineTo(0,0);g.ellipse(Math.cos(a)*w*.36,Math.sin(a)*h*.32,w*.18,h*.26,0,0,T)}g.fillStyle='#fff';g.fill();e(g,-w*.3,h*.62,6,5,'#fff');e(g,-w*.38,h*.78,3.500,3,'#fff');return}rd(g,-w/2,-h/2,w,h,r);g.moveTo(-w*.18,h/2-1);g.lineTo(-w*.3,h/2+13);g.lineTo(-w*.02,h/2-1);g.fillStyle='#fff';g.strokeStyle='#333';g.lineWidth=3;g.lineJoin='round';g.stroke();g.fill()};
/* 주황색 날짜 숫자(일곱 획) */
const SG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};
A.date=(g,s,x,y,z,c)=>{g.save();g.translate(x,y);g.scale(z/20,z/20);g.lineCap='round';let X=0;const ln=(a,b,d,f)=>{g.moveTo(X+a,b);g.lineTo(X+d,f)};const W=[...s].reduce((a,q)=>a+(/\d/.test(q)?14:q===' '?8:7),0);X=-W;g.beginPath();[...s].forEach(q=>{if(/\d/.test(q)){const L=SG[q],m={a:[1.5,0,8.500,0],b:[10,1.5,10,8.500],c:[10,11.500,10,18.500],d:[1.5,20,8.500,20],e:[0,11.500,0,18.500],f:[0,1.5,0,8.500],g:[1.5,10,8.500,10]};[...L].forEach(k=>ln(...m[k]));X+=14}else if(q==="'"){ln(3,0,2,4);X+=7}else if(q==='.'){ln(2,20,2.1,20);X+=7}else if(q===':'){ln(2,6,2.1,6);ln(2,14,2.1,14);X+=7}else X+=8});g.lineWidth=5;g.strokeStyle='rgba(120,30,0,.35)';g.stroke();g.lineWidth=2.800;g.strokeStyle=c||'#ff8a1c';g.stroke();g.restore()};
/* 색 효과: 화면 w×h 의 점을 바로 바꾼다 */
A.FX={'':'원본',bw:'흑백',se:'갈색 사진',bl:'파란 조명',pk:'핑크빛',po:'뽀샤시',ne:'반전',mi:'거울 놀이',mo:'모자이크'};
A.fx=(g,w,h,k)=>{if(!k)return;if(k==='mi'){g.save();g.translate(w,0);g.scale(-1,1);g.drawImage(g.canvas,0,0,w/2,h,0,0,w/2,h);g.restore();return}if(k==='po'){const c=document.createElement('canvas');c.width=w/5|0;c.height=h/5|0;const q=c.getContext('2d');q.drawImage(g.canvas,0,0,c.width,c.height);g.save();g.globalAlpha=.55;g.globalCompositeOperation='screen';g.imageSmoothingEnabled=true;g.drawImage(c,0,0,w,h);g.restore();return}if(k==='mo'){const c=document.createElement('canvas');c.width=w/10|0;c.height=h/10|0;c.getContext('2d').drawImage(g.canvas,0,0,c.width,c.height);g.save();g.imageSmoothingEnabled=false;g.drawImage(c,0,0,w,h);g.restore();return}
const D=g.getImageData(0,0,w,h),d=D.data;for(let i=0;i<d.length;i+=4){const l=.3*d[i]+.59*d[i+1]+.11*d[i+2];if(k==='bw')d[i]=d[i+1]=d[i+2]=l;else if(k==='se'){d[i]=l*1.08+18;d[i+1]=l*.9+8;d[i+2]=l*.66}else if(k==='bl'){d[i]=d[i]*.55;d[i+1]=d[i+1]*.8;d[i+2]=d[i+2]*1.1+34}else if(k==='pk'){d[i]=d[i]*.9+42;d[i+1]=d[i+1]*.82+16;d[i+2]=d[i+2]*.88+28}else if(k==='ne'){d[i]=255-d[i];d[i+1]=255-d[i+1];d[i+2]=255-d[i+2]}}g.putImageData(D,0,0)};
})();
