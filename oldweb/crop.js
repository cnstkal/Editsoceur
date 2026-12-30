/* 블라인드: 폰 화면 위쪽 상단바 자리(44)를 잘라 냄(이 저장소 규칙: 상단바·홈 막대 없음). oldweb/lib 는 복사본이라 고치지 않고 여기서 감싼다. */
K.clips.forEach(function(c){if(c.box[0]!==393||c.box[1]!==852)return;var d=c.draw;c.box=[393,808];c.draw=function(){var a=arguments,s=this,r;K.G({dy:-44},function(){r=d.apply(s,a)});return r}});
