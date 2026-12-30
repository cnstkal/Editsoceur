/* 도트 글꼴로 바로 그리는 글(R.q: 날짜·조회수·머리글 등)과 입력칸 안 글(R.inp)도 고칠 수 있게 한다. oldweb/lib 는 복사본이라 고치지 않고 감싼다.
   noframe.js 다음, 모션 m.js 앞에 불러온다. data-nick 의 이름은 칸 하나로 모든 곳이 바뀜. */
(function(){const nick=document.currentScript.dataset.nick,R=RMO,q=R.q,inp=R.inp,sw=s=>{if(typeof s!=='string'||!s)return s;const E=K.O.edit||{};if(E[s]!=null)return E[s];const n=E[nick];return n!=null&&s.indexOf(nick)>=0?s.split(nick).join(n):s};
R.q=(s,...a)=>q(sw(s),...a);R.inp=(s,...a)=>inp(sw(s),...a)})();
