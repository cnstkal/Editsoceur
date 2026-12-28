/* 야후: 익스플로러 창 틀(제목 줄·메뉴·주소 줄·상태 줄)을 빼고 페이지만 그림(사용자 요청, 설정에서 다시 켤 수 있음).
   oldweb/lib 는 복사본이라 고치지 않고 여기서 RMO.win·mouse 를 감싼다. */
(function(){var R=RMO,win=R.win,mouse=R.mouse,G=K.G;
R.win=function(o,fn){if(window.OLDWEB_FRAME)return win(o,fn);var top=R.top(o),h=(o.h||R.H)-top-R.bot-3;
  G({dx:-20,dy:-14},function(){K.rr(0,0,R.W-23,h,0,'#fff');K.clip(0,0,R.W-23,h,0,fn)})};
R.mouse=function(t,p){if(window.OLDWEB_FRAME)return mouse(t,p);G({dx:-23,dy:-14-R.top({})},function(){mouse(t,p)})};
})();
