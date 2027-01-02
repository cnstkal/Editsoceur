/* 더쿠·인스티즈 공용: commu/m.js 의 아이콘(24칸 선) */
(function(){var PP={},pth=function(d){return PP[d]||(PP[d]=new Path2D(d))};VW.cpath=pth;
VW.cic=function(n,x,y,z,c,f,w){var g=VW.d.K.c();g.save();g.translate(x-z/2,y-z/2);g.scale(z/24,z/24);if(n==='fire'){g.fillStyle=c;g.fill(pth(CMP.FI))}else{g.strokeStyle=c;g.lineWidth=w||1.9;g.lineCap=g.lineJoin='round';if(f){g.fillStyle=c;g.fill(pth(CMP.I[n]))}g.stroke(pth(CMP.I[n]))}g.restore()};
/* 본문 사진 */VW.cimg=function(x,y,w){VW.d.all('#edImgs img').forEach(function(e){var p=VW.d.pic(e.src),h=p?w*p.naturalHeight/p.naturalWidth:200;VW.d.img(e.src,x,y,w,h,0);y+=h+10});return y};
VW.cwide=function(){var e=document.querySelector('[data-k="ratio"]');return !!e&&e.value==='16:9'}})();

/* 다음 카페 공용: commu/m-daum.js 의 색·머리·줄. 9:16·16:9 같은 디자인(폭만 다름) */
(function(){var d=VW.d,K=d.K,ic=VW.cic,T=K.txt,W='#fff',BK='#111',GY='#8c8c8c',CR='#c1291c',HR='#e3262b';
var D=VW.daum={W:W,BK:BK,GY:GY,CR:CR};
D.wide=function(){var e=document.getElementById('ratio');return !!e&&e.value==='16:9'};
D.n0=function(v){return /^\d+$/.test(v)?Number(v).toLocaleString():v};
D.nb=function(x,y){K.cir(x,y,6.8,HR);d.mid('N',x,y+3.1,8.5,800,W)};
D.bars=function(L,x,y){L.reduce(function(X,s,i){if(s===1){D.nb(X+9,y-5);return X+18}if(i){T('·',X+6,y,12.7,400,GY);X+=12}T(s,X,y,12.7,400,GY);return X+K.tw(s,12.7,400)},x)};
/* 카페 색 머리 + 게시판 줄. 높이 144 */
D.head=function(w,cafe,board){var x=w-393,g=K.c();K.rr(0,0,w,99,0,CR);g.save();g.translate(12,66);g.scale(18.5/18,18.5/18);g.fillStyle=W;g.fill(VW.cpath(CMP.CF));g.restore();
 d.mid(d.cut(cafe,w-170,18.6,400),w/2,81.5,18.6,400,W);ic('info',331+x,75.5,26,W,0,1.2);ic('srch',369+x,75.5,25,W,0,1.2);
 K.rr(0,99,w,45,0,W);ic('back',19,121,17,CR,0,2.3);T(d.cut(board,w-130,15.7,700),31,127,15.7,700,CR);K.rr(0,143,w,1,0,'#ebebeb')};
/* 쓰는 쪽: VW.daum.page({el,name,draw(w)→끝 y, …}) */
D.page=function(o){var p={el:o.el,name:o.name,wide:true,get w(){return D.wide()?720:393},get min(){return D.wide()?405:808},draw:function(){var c=document.getElementById('vwCv');if(c)c.style.maxWidth=D.wide()?'720px':'390px';return o.draw(D.wide()?720:393)}};
 for(var k in o)if(k!=='el'&&k!=='name'&&k!=='draw')Object.defineProperty(p,k,Object.getOwnPropertyDescriptor(o,k));VW.page(p)};
/* 머리는 두고 아래만 넘어가는 영상이 있는 화면 */
D.scroller=function(name,top,body,head){var end=0;function H(){return D.wide()?405:(VW.d.VH||393*16/9)}
 D.page({el:'#cap',name:name,scroll:true,dir:true,get vw(){return D.wide()?1920:1080},get vh(){return H()},
  video:function(){var dist=Math.max(0,end+12-(44+H())),q=d.scroll(dist);return d.dir()==='up'?{sec:q.sec,at:function(u){return{off:dist-q.at(u).off}}}:q},
  draw:function(w){var an=d.anim,B;K.rr(0,0,w,20000,0,W);if(an){B=44+H();K.clip(0,top,w,Math.max(1,B-top),0,function(){K.G({dy:-an.off},function(){body(top,w)})})}else{end=body(top,w);B=Math.max(end+12,D.wide()?449:852)}head(w);return B}})};
})();
