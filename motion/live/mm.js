/* 새 앱 모션이 같이 쓰는 작은 그리기 도구(전역 MM). ios/kit.js, insta/base.js, live/icons.js 다음에 불러옴 */
window.MM=(function(){
const {clip,rr,cir,line,G,slot,cover}=K,{lb,lp,lu,tl,tm}=IG,P={};
const ico=(n,x,y,z,c,f)=>{const g=K.c(),k=n+(f?1:0),p=P[k]||(P[k]=(t=>{const m=[...t.matchAll(/ d="([^"]+)"/g)].map(q=>q[1]);return(m.length?m:[t]).map(d=>new Path2D(d))})(String((window.LVI[n]||['',''])[f?1:0])));g.save();g.translate(x-z/2,y-z/2);g.scale(z/256,z/256);g.fillStyle=c||'#111';p.forEach(q=>g.fill(q));g.restore()};
/* 기본 그림: load({칸이름:주소}) 한 번 그려 두고, 사용자가 사진을 넣기 전까지 보여 줌 */
const IM={},load=o=>Object.keys(o).forEach(k=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas'),z=Math.min(1,900/i.width);c.width=i.width*z;c.height=i.height*z;c.getContext('2d').drawImage(i,0,0,c.width,c.height);IM[k]=c};i.src=o[k]});
const bg=c=>lb(()=>rr(-2,-2,397,860,0,c||'#fff')),CO=['#f6b07c','#8fd3a9','#a9b8f0','#f2a0b5','#c5a3e8','#7cc6e0','#e8c15a','#9fc97a'];
const av=(key,i,x,y,r)=>{const im=slot(key,'프로필')||IM[key];lp(()=>clip(x-r,y-r,r*2,r*2,r,()=>{if(im)cover(im,x-r,y-r,r*2,r*2);else{cir(x,y,r,CO[i%8]);cir(x,y-r*.2,r*.34,'#fff');cir(x,y+r*.84,r*.64,'#fff')}}))};
const pic=(key,i,x,y,w,h,r)=>{const im=slot(key,'그림')||IM[key];lp(()=>clip(x,y,w,h,r||0,()=>{if(im)cover(im,x,y,w,h);else{const s=Math.min(w,h);rr(x,y,w,h,0,CO[i%8]);cir(x+w*.72,y+h*.28,s*.11,'#fff6cc');cir(x+w*.28,y+h*.7+w*.4,w*.45,'rgba(0,0,0,.18)');cir(x+w*.82,y+h*.78+w*.4,w*.45,'rgba(0,0,0,.28)')}}))};
const tabs=(l,s,on,pr,off)=>lu(()=>{rr(0,769,393,83,0,'#fff');rr(0,769,393,.7,0,'#ececec');l.forEach((q,i)=>{const w=393/l.length,x=w*i+w/2,a=i===s;G({s:1-.12*((pr||[])[i]||0),x,y:790},()=>ico(q[0],x,790,25,a?on:off||'#888',a));tm(q[1],x,815,10.5,a?700:500,a?on:off||'#888')})});
const back=()=>lu(()=>line([[24,72],[16,80],[24,88]],'#111',2));
return{load,IM,ico,bg,av,pic,tabs,back};
})();
