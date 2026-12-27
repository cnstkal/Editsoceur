/* 웹툰 회차 보기: webtoon/m.js 의 reader(위·아래 메뉴). 가운데는 그림을 얹을 빈 자리 */
(function(){var d=VW.d,K=d.K,TX='#111',SB='#888',LN='#ececec',ic=MM.ico;
VW.page({el:'#screen',name:'webtoon-viewer',draw:function(){K.rr(0,0,393,860,0,'#fff');K.rr(0,102,393,.7,0,LN);K.rr(0,102,118,2,0,'#00c73c');ic('caret-left',26,80,24,TX);d.mid(d.cut(d.t('#wTitle'),280,15.5,700),196.5,86,15.5,700,TX);
 K.rr(0,768,393,.7,0,LN);d.mid('‹ 이전화',42,800,13,500,SB);d.mid('목록',98,800,13,500,TX);var L=d.t('#wLike'),C=d.t('#wCmt'),a=K.tw(L,13,500),b=K.tw(C,13,500),x=222-(a+b+82)/2;ic('heart',x+11,795,22,TX);K.txt(L,x+26,800,13,500,TX);x+=a+44;ic('chat-circle',x+9,795,22,TX);K.txt(C,x+24,800,13,500,TX);d.mid('다음화 ›',350,800,13,500,TX);return 838}})})();
