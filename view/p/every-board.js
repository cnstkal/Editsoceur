/* 에브리타임 게시판. 줄 아래: 공감(빨강) · 댓글(하늘) | 시간 | 작성자 */
(function(){var d=VW.d,E=EV,K=d.K,q=d.fq,INK='#292929',SB='#a6a6a6';
d.epage({el:'#ef',name:'everytime-board',
 head:function(w){q('ebk',28,80,22,INK);d.mid(d.t('#eBd'),w/2,78,16.5,700,INK);d.mid(d.t('#eSc'),w/2,97,12.5,400,SB);q('efind',w-73,80,22,INK);d.kebab(w-29,80,INK)},
 body:function(y,w){d.all('#eL .ep').forEach(function(e){y=d.it(y,function(){if(/\bbk\b/.test(e.className)){y+=70;K.rr(0,y,w,.8,0,'#ededed');return y}
   K.txt(d.cut(d.g(e,'b'),w-48,16.5,700),24,y+30,16.5,700,INK);y=d.para(d.g(e,'p'),24,y+53,w-48,15,21,'#5b5b5b',2)-53+30;
   var em=e.querySelector('.em'),X=24,any=false;
   [['eup',em.getAttribute('data-l'),E.RED],['ecm',em.getAttribute('data-c'),E.CY]].forEach(function(r){if(!r[1])return;q(r[0],X+7,y+22,15,r[2]);K.txt(r[1],X+18,y+27,13.5,600,r[2]);X+=28+K.tw(r[1],13.5,600);any=true});
   [em.getAttribute('data-t'),em.getAttribute('data-a')].forEach(function(s){if(!s)return;if(any){K.rr(X-4,y+17,1,10,0,'#dedede');X+=5}any=true;K.txt(s,X,y+27,13.5,400,SB);X+=K.tw(s,13.5)+9});
   y+=44;K.rr(0,y,w,.8,0,'#ededed');return y})});return y}})})();
