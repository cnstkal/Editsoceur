/* 유튜브 조각. Edit_video 에는 유튜브 '교체용 부품' 묶음이 없어, youtube/base.js(YT)의 그리기 함수와 좌표를 그대로 써서 하나씩 떼어 냄.
   알림 배너는 10-system.js 의 ban, 댓글은 05-set.js 의 item 자리, 좋아요 단추는 base.js 의 pinfo 를 옮김 */
(function(){
const {O,G,T,L,S,E,rr,cir,line,shade,txt,tw}=K,{P,RED,icon,ui,logo,ava,thumb,para,pill,subBtn,spin,card,tabbar,toast,mini,MX,MY,vd,wrapT}=YT;
const F=(id,name,box,dur,draw)=>{K.D(1,K.clips.length+1,id,name,box,dur,'유튜브|부품|빈 자리||부품',(t,w,h)=>{SF.setDK(0);draw(t,w,h)},{});const c=K.clips[K.clips.length-1];c.rl=2;c.src='';c.parts=[.8,dur-.4];c.ond=0;c.opts=[]};
/* 톡 커지며 나타남 */
const pop=(t,x,y,s,fn)=>{const k=S(t,.15,.45,.8);if(k<=0)return;G({a:Math.min(1,k*2),s:s*(.7+.3*k),x:x,y:y},fn)};
F('yt-p-logo','로고',[300,100],2.4,t=>pop(t,150,50,2.2,()=>logo(96,50,P().ink)));
F('yt-p-sub','구독 버튼',[240,90],2.8,t=>{const k=E(t,1.2,.3);pop(t,120,45,1.6,()=>subBtn(k>.5?87-22:89,27,k,{p:K.press(t,1.1),bl:t-1.4}))});
F('yt-p-like','좋아요 · 싫어요',[260,90],2.8,t=>{const p=P(),lk=t>1.2?1:0,c=L(lk?'1.3만':'1.2만',lk?'13K':'12K'),w=tw(c,13.5,600)+46+48,x=130-w/2;pop(t,130,45,1.7,()=>{rr(x,27,w,36,18,p.chip);icon(lk?'likef':'like',x+21,45,19,p.ink);txt(c,x+34,50,13.5,600,p.ink);rr(x+w-48,35,1,20,0,p.ln);icon('dislike',x+w-23,46,19,p.ink)})});
F('yt-p-actions','공유 · 저장 단추 줄',[393,70],2.4,t=>{let x=14;[['share',L('공유','Share')],['remix',L('리믹스','Remix')],['save',L('저장','Save')],['dl',L('오프라인 저장','Download')]].forEach((q,i)=>{const w=tw(q[1],13.5,600)+50,X=x,k=S(t,.2+i*.1,.4,.7);if(k>0)G({a:Math.min(1,k*2),dy:(1-k)*14},()=>pill(X,17,w,36,q[1],{ic:q[0],z:13.5,is:18}));x+=w+8})});
F('yt-p-channel','채널 줄 · 구독',[393,80],2.8,t=>{const p=P(),v=vd(0),k=E(t,1.4,.3);pop(t,196,40,1,()=>{ava(0,32,40,18);txt(K.fitw?v[1]:v[1],60,37,15,700,p.ink);txt(v[5],60,56,12,400,p.sub);const bw=Math.max(62,tw(L('구독','Subscribe'),14,600)+30),w=bw+(106-bw)*k;subBtn(379-w,22,k,{p:K.press(t,1.3),bl:t-1.6})})});
F('yt-p-card','영상 카드',[393,322],2.4,t=>pop(t,196,161,1,()=>card(0,0,{})));
F('yt-p-thumb','썸네일 · 길이',[393,221],2.4,t=>pop(t,196,110,1,()=>thumb(0,0,0,393,221,12,{})));
F('yt-p-comment','댓글 한 개',[393,150],2.6,t=>{const p=P();pop(t,196,75,1,()=>{rr(0,0,393,150,16,p.sh);ava(2,36,28,12);txt(T('@moodroom')+' • '+L('2일 전','2 days ago'),60,30,13.6,400,p.sub);icon('dotsh',369,28,17.5,p.ink);const n=para(L('영상 분위기 너무 좋아요. 밤에 틀어두기 딱이에요','Love the vibe. Perfect for late nights'),60,52,308,15.5,400,p.ink,3,22),y=52+n*22+14,lk=t>1.4;
  icon(lk?'likef':'like',67,y,18,p.ink);txt(L('1.8천','1.8K'),80,y+5,13.6,400,p.ink);icon('dislike',128,y+1,18,p.ink);icon('cmt',178,y+1,18,p.ink);txt(L('답글 12개','12 replies'),60,y+40,15.5,600,p.ink)})});
F('yt-p-noti','새 동영상 알림',[393,104],3.6,t=>{const p=P(),k=S(t,.3,.45,.85)-S(t,2.9,.35,1);if(k<=0)return;ui(()=>G({dy:(1-k)*-160-48},()=>{shade(24,8,'rgba(0,0,0,.28)',()=>rr(10,58,373,84,24,'#f6f6f8'));rr(24,72,38,38,9,RED);const g=K.c();g.fillStyle='#fff';g.beginPath();g.moveTo(39,84);g.lineTo(49,91);g.lineTo(39,98);g.closePath();g.fill();txt(T('YouTube'),74,86,14,600,p.ink);txt(L('지금','now'),300,86,12.5,400,p.sub,'right');
  para(L('Blue Avenue님이 업로드함: 서울 야경 드라이브 4K','Blue Avenue uploaded: Seoul Night Drive 4K'),74,106,226,13.5,400,p.ink,2,18);thumb(0,312,72,58,44,8,{dur:0})}))});
F('yt-p-toast','하단 알림 글',[393,70],2.8,t=>{const k=S(t,.2,.35,.8)-S(t,2.3,.3,1);if(k>0)toast(k,L('나중에 볼 동영상에 저장함','Saved to Watch later'),null,{y:11})});
F('yt-p-mini','미니 플레이어',[240,146],2.8,t=>{const k=S(t,.2,.5,.8);if(k>0)G({a:Math.min(1,k*2),dy:(1-k)*60},()=>mini({i:0,dx:12-MX,dy:12-MY,pos:.18+t*.04,ph:t}))});
F('yt-p-tabbar','하단 탭 막대',[393,83],2.4,t=>{const k=S(t,.2,.45,1);G({dy:-769+(1-k)*90},()=>tabbar(0,{}))});
F('yt-p-spin','로딩 원',[110,110],2.4,t=>spin(55,55,26,t,RED,4.5));
F('yt-p-bar','빨간 재생 막대',[393,50],3,t=>{const k=E(t,.3,2.2);rr(12,24,369,3,1.5,'rgba(128,128,128,.35)');rr(12,24,369*.65*k,3,1.5,RED);cir(12+369*.65*k,25.5,7,RED)});
})();
