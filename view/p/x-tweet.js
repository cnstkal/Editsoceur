/* X 게시물 상세 */
(function(){var d=VW.d,A=XA,K=d.K,W='#fff';
d.xpage({el:'#capture',name:'x-tweet',
 head:function(){A.ib('back',28,80,22);d.mid('게시물',196.5,86,18,700,A.ik());A.ib('more',365,80,22);K.rr(0,107,393,.8,0,A.LN());return 108;},
 body:function(y){
 d.av(d.src(d.q('.au .av img')),36,y+32,20);var n=d.t('.au .nm');K.txt(n,66,y+27,16,700,A.ik());if(d.q('.au .nm svg'))d.lock(70+K.tw(n,16,700),y+27,15);K.txt(d.t('.au .hn'),66,y+46,15,400,A.sb());if(d.q('.au .pill')){K.rr(317,y+15,60,33,16.5,null,'#cfd9de',1.1);d.mid('쪽지',347,y+36.500,14,700,A.ik())}
 y=d.para(d.xrich(d.t('.main .body')),16,y+80,361,18,24,A.ik())-8;var ims=[].map.call(d.q('.main').querySelectorAll(':scope > img, :scope > div:not(.au):not(.quote):not(.acts):not(.info):not(.body) img'),function(i){return i.src}),h=d.photos(ims,16,y,361);if(h)y+=h+12;
 var q=d.q('.quote');if(q){var ln=d.lines(d.g(q,'.qt'),335,15),H=42+ln*20;K.rr(16,y,361,H,16,null,A.LN(),1.1);d.av(d.src(q,'.av img'),38,y+20,10);var b=d.g(q,'b');K.txt(b,54,y+25,14.5,700,A.ik());K.txt(d.cut(d.g(q,'.m')+' '+d.g(q,'.tm'),300-K.tw(b,14.5,700),14.5),58+K.tw(b,14.5,700),y+25,14.5,400,A.sb());d.para(d.xrich(d.g(q,'.qt')),29,y+48,335,15,20,A.ik());y+=H+12}
 var L=[].map.call(d.q('.info').childNodes,function(n){return[n.textContent,n.nodeName==='B'?{w:700,c:A.ik()}:{}]});y=d.para(L,16,y+16,361,15,20,A.sb());K.rr(16,y-4,361,.8,0,A.LN());
 var c=d.all('.acts > span').map(function(e){return e.textContent.trim()});[['rp',28],['rt',112],['ht',196],['bm',280],['up',364]].forEach(function(e,i){if(e[0]==='rt')d.xrt(e[1],y+20,23,A.sb());else A.q(e[0],e[1],y+20,22,A.sb());if(c[i])K.txt(c[i],e[1]+16,y+25,14,400,A.sb())});y+=42;K.rr(0,y,393,.8,0,A.LN());
 d.all('.rp').forEach(function(e){y=d.xpost({av:d.src(e,'.av img'),n:d.g(e,'.rh b'),lock:!!e.querySelector('.rh svg'),m:d.g(e,'.rh .m')+' '+d.g(e,'.rh .tm'),s:d.g(e,'.rt'),ph:[].map.call(e.querySelectorAll('.rt ~ div:not(.ra) img'),function(i){return i.src}),ln:/hasnext/.test(e.className),c:[].slice.call(e.querySelectorAll('.ra > span:not(.s)')).map(function(s){return s.textContent.trim()})},y)});return y}})})();
