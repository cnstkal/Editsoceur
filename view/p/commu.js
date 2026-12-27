/* 더쿠·인스티즈 공용: commu/m.js 의 아이콘(24칸 선) */
(function(){var PP={},pth=function(d){return PP[d]||(PP[d]=new Path2D(d))};VW.cpath=pth;
VW.cic=function(n,x,y,z,c,f,w){var g=VW.d.K.c();g.save();g.translate(x-z/2,y-z/2);g.scale(z/24,z/24);if(n==='fire'){g.fillStyle=c;g.fill(pth(CMP.FI))}else{g.strokeStyle=c;g.lineWidth=w||1.9;g.lineCap=g.lineJoin='round';if(f){g.fillStyle=c;g.fill(pth(CMP.I[n]))}g.stroke(pth(CMP.I[n]))}g.restore()};
/* 본문 사진 */VW.cimg=function(x,y,w){VW.d.all('#edImgs img').forEach(function(e){var p=VW.d.pic(e.src),h=p?w*p.naturalHeight/p.naturalWidth:200;VW.d.img(e.src,x,y,w,h,0);y+=h+10});return y};
VW.cwide=function(){var e=document.querySelector('[data-k="ratio"]');return !!e&&e.value==='16:9'}})();
