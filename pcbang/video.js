/* 채팅 영상: 고른 좌석의 메시지 창에 글이 하나씩 올라옴. 바탕은 한 번만 찍고 대화 칸·입력칸만 다시 그림 */
(()=>{const btn=document.getElementById('saveMp4'),E=window.PCED,BW=1040,BH=585;
/* 한글이 조합되는 차례 */
const keys=s=>{const o=[''];let d='';for(const c of s){const u=c.charCodeAt(0)-0xAC00;if(u>=0&&u<11172){const a=u/588|0,b=(u%588)/28|0,t=u%28;o.push(d+'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[a],d+String.fromCharCode(0xAC00+a*588+b*28));if(t)o.push(d+c)}else o.push(d+c);d+=c}return o};
const img=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
const COL={c:'#1c45c0',g:'#b02020',s:'#777'},INK='#1e1e32',LH=16.2,FT='12px Galmuri11,Gulim,Dotum,sans-serif';
btn.onclick=async()=>{const P=E.frame.contentWindow.PB;if(!P)return;const s=P.seat(E.seat);if(s.st!=='use'||!s.chat.length){alert('채팅 탭에서 좌석을 고르고 글을 넣어 주세요.');return}
 btn.disabled=true;try{P.chat(s.n);P.unmenu&&P.unmenu();const v=P.view(s.n);await document.fonts.load(FT,'가a');const d=E.frame.contentDocument,rc=(e)=>{const r=e.getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height}},hr=rc(v.box),ir=rc(v.inp),old=v.inp.value,kids=[...v.box.childNodes];
 const base=await E.shot(on=>{if(on){v.box.replaceChildren();v.inp.value=''}else{v.box.replaceChildren(...kids)}});v.inp.value=old;v.box.scrollTop=1e9;
 const pics=new Map();for(const m of s.chat)if(m.img)pics.set(m,await img(m.img));
 const M=s.chat.filter(m=>m.t||m.img).map(m=>({...m,pic:pics.get(m),act:m.w==='c'?m.act||'':''}));
 /* 글 한 덩어리의 줄 나누기 */
 const mx=document.createElement('canvas').getContext('2d');mx.font=FT;const iw=hr.w-3-10;
 const lay=m=>{const nm=m.w==='c'?'카운터':m.w==='s'?'안내':m.nm||'손님',R=[[`[${m.at}]`,'#999',4],[nm+' : ',COL[m.w]||INK,0],...(m.tag?[[m.tag+' ','#2a7a2a',0]]:[]),[m.t,m.w==='s'?'#777':INK,0]],L=[];let x=0,y=0;for(const[t,c,g]of R){let b='',bx=x;const put=()=>{if(b)L.push([b,bx,y,c]);b='';bx=x};for(const ch of t){if(ch==='\n'){put();x=bx=0;y++;continue}const w=mx.measureText(ch).width;if(x+w>iw){put();x=bx=0;y++}b+=ch;x+=w}put();x+=g}let h=(y+1)*LH,p=null;if(m.pic){const k=Math.min(1,150/m.pic.naturalWidth,110/m.pic.naturalHeight);p=[m.pic.naturalWidth*k,m.pic.naturalHeight*k,h+3];h+=p[1]+5}return{L,h,p,m}};
 const B=M.map(lay),fb=mx.measureText('가'),asc=fb.fontBoundingBoxAscent,lead=(LH-asc-fb.fontBoundingBoxDescent)/2;
 const plan=spd=>{const k={slow:1.5,mid:1,fast:.6}[spd],T=[[0,0,'']];let t=.8*k,n=[];const add=(dt,inp)=>{t+=dt*k;T.push([t,[...n],inp])};
  M.forEach((m,i)=>{if(!m.act){add(i?1.1:0,'');n.push(i);T[T.length-1][1]=[...n];return}add(.5,'');const K=keys(m.t);K.slice(1).forEach(x=>add(.085,x));if(m.act==='type'){n.push(i);add(.4,'')}else if(m.act==='del'){const c=[...m.t];t+=.7*k;while(c.length){c.pop();add(.05,c.join(''))}}});T[0][1]=[];
  return{sec:t+1.8,draw:(cv,q)=>{if(cv.width!==1920){cv.width=1920;cv.height=1080}const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.drawImage(base,0,0,1920,1080);g.scale(1920/BW,1080/BH);let a=T[0];for(const e of T){if(e[0]<=q)a=e;else break}
   g.font=FT;g.textBaseline='alphabetic';g.save();g.beginPath();g.rect(hr.x+2,hr.y+2,hr.w-3,hr.h-3);g.clip();const H=a[1].reduce((z,i)=>z+B[i].h+3,0),vis=hr.h-3-8;let y=hr.y+2+4-Math.max(0,H-vis);for(const i of a[1]){const b=B[i];for(const[t,x,l,c]of b.L){g.fillStyle=c;g.fillText(t,hr.x+2+5+x,y+l*LH+lead+asc)}if(b.p)g.drawImage(b.m.pic,hr.x+7,y+b.p[2],b.p[0],b.p[1]);y+=b.h+3}g.restore();
   g.save();g.beginPath();g.rect(ir.x+1,ir.y+1,ir.w-2,ir.h-2);g.clip();g.fillStyle=INK;const w=g.measureText(a[2]).width,sx=Math.max(0,w-(ir.w-14)),ty=ir.y+ir.h/2-LH/2;g.fillText(a[2],ir.x+5-sx,ty+lead+asc);if(a[2]||q%1<.5)g.fillRect(ir.x+5-sx+w+.5,ty+2,1,12);g.restore()}}};
 speedVideo({name:'pcbang.mp4',plan})}catch(e){console.error(e);alert('영상을 준비하지 못했어요. 다시 눌러 주세요.')}btn.disabled=false};
})();
