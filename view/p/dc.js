/* 디시인사이드 화면 공용(9:16·16:9 같은 디자인, 폭만 다름): dcinside/m.js 의 색·머리·고정닉 */
(function(){var d=VW.d,K=d.K,T=K.txt,ico=MM.ico,PP={},pth=function(s){return PP[s]||(PP[s]=new Path2D(s))};
var C=d.DC={W:'#fff',NB:'#3b4890',ND:'#29367c',TX:'#333',MU:'#999',BL:'#dfe1ee',SQ:'#ebecf1',CT:'#f9fafc',T0:'#000',L2:'#ccc',CR:'#d22227'};
C.wide=function(){var e=document.getElementById('ratio');return !!e&&e.value==='16:9'};
C.vec=function(s,x,y,k,c){var g=K.c();g.save();g.translate(x,y);g.scale(k,k);g.fillStyle=c;g.fill(pth(s));g.restore()};
C.gk=function(x,y){K.rr(x,y-9,12,10,2,'#b9b9b9','#8b8b8b',1);K.line([[x+3,y-2.5],[x+5.5,y-6],[x+7.5,y-3.5],[x+9.5,y-6]],C.W,1.2);K.rr(x+9,y-1.5,4,4,0,'#ffd600','#6b6b6b',.8)};
C.nick=function(n,ip,x,y,z){T(n,x,y,z,400,C.T0);var e=x+K.tw(n,z,400);if(ip){T(ip,e,y,z*.88,400,C.MU);return e+K.tw(ip,z*.88,400)}C.gk(e+3,y);return e+17};
/* 위 남색 머리 + 메뉴 줄 */
C.top=function(w){var x=w-393;K.rr(0,0,w,107,0,C.ND);C.vec(DCAR.MK,4,62,.98,C.W);K.rr(40,62,w-46,37,0,C.W,'#1d2761',1);for(var i=0;i<3;i++)K.rr(48,73.5+i*6,18,2,1,'#9e9fab');K.line([[73,63],[73,98]],C.BL,1);T('갤러리 & 통합검색',82,86,14,400,C.MU);ico('magnifying-glass',301+x,80.5,21,C.NB);K.line([[316+x,71],[316+x,90]],C.BL,1);T('최근 방문',326+x,85.5,13,700,'#555');K.rr(0,107,w,36,0,C.NB);['갤러리','마이너갤','미니갤','인물갤','갤로그','실북갤'].reduce(function(X,n,i){T(n,X,130.5,15,700,i?C.W:'#ffed44');return X+K.tw(n,15,700)+30},12)};
/* 갤러리 제목 줄. star: 이름 옆 별 */
C.gall=function(w,name,star){var x=w-393,gl=d.cut(name,215,17,700);T(gl,12,172,17,700,C.T0);if(star)ico('star',12+K.tw(gl,17,700)+16,166,19,'#ffb400',1);ico('info',270+x,166,19,'#b0b1bb');K.line([[285+x,160],[285+x,171]],C.BL,1);T('설정',292+x,170.5,13,400,C.TX);K.rr(329+x,151,58,30,0,C.W,C.NB,1);d.mid('글쓰기',358+x,171,14,700,C.NB);K.rr(0,187,w,1,0,C.SQ)};
/* 쓰는 쪽: VW.dc.page({el,name,draw(w)→끝 y, …}) */
C.page=function(o){var p={el:o.el,name:o.name,wide:true,get w(){return C.wide()?720:393},get min(){return C.wide()?405:808},draw:function(){var c=document.getElementById('vwCv');if(c)c.style.maxWidth=C.wide()?'720px':'390px';return o.draw(C.wide()?720:393)}};
 for(var k in o)if(k!=='el'&&k!=='name'&&k!=='draw'){Object.defineProperty(p,k,Object.getOwnPropertyDescriptor(o,k))}VW.page(p)};
})();
