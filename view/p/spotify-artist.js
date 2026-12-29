/* 스포티파이 아티스트: spotify/m/scenes.js 의 sp-list-artist. 팔로우·탭·목록 제목은 고정 */
(function(){var d=VW.d,K=d.K,X=PX,q=X.q,BK='#121212',S2='#b3b3b3',W='#fff',N=['v1','x13','n6','v4','x5','v7'];
function im(u,n,x,y,w,h,r){d.img(u,x,y,w,h,r||0,{no:function(){var m=d.pic(d.art(n));if(m)K.cover(m,x,y,w,h)}})}
VW.page({el:'#snap',name:'spotify-artist',bar:0,png:'#save',draw:function(){/* 첫 그림은 편집칸 코드보다 먼저일 수 있음 */var S=window.SPED||{name:'',listen:'',head:'',songs:[]},L=S.songs,end=Math.max(868,508+L.length*60);K.rr(0,0,393,end+32,0,BK);
 im(S.head,'a5',-2,-2,397,334);K.rr(-2,100,397,232,0,K.grad(0,130,0,331,['rgba(18,18,18,0)',BK]));q('left',28,79,22);var nm=S.name,z=44;while(z>24&&K.tw(nm,z,800)>361)z-=2;K.txt(d.cut(nm,361,z,800),16,306,z,800,W);
 K.txt(d.cut('월간 청취자 '+(S.listen||'0')+'명',361,14,400),16,352,14,400,S2);im(L[0]&&L[0].img,'v3',16,368,29,38,4);X.btn(57,370,74,34,'팔로우',{z:13.5});q('dots',153,387,24,S2);q('shuf',297,387,26,S2);X.pb(345,387,24,0);
 var aw=K.tw('음악',15,700);K.txt('음악',16,440,15,700,W);K.txt('클립',16+aw+24,440,15,700,S2);K.rr(16,450,aw,3,1.5,'#1ed760');K.txt('인기',16,490,20,700,W);
 L.forEach(function(s,j){var i=j+1,y=444+i*60;d.mid(String(i),24,y+35,15.5,400,W);im(s.img,N[j%6],38,y+6,48,48,4);K.txt(d.cut(s.t,240,16),98,y+27,16,400,W);K.txt(d.cut(s.p,240,13.5,400),98,y+46,13.5,400,S2);q('dots',366,y+30,22,S2)});return end}})})();
