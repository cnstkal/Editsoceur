/* 도트 글꼴로 바로 그리는 글(R.q: 날짜·조회수·가격·머리글 등)도 고칠 수 있게 한다. oldweb/lib 는 복사본이라 고치지 않고 여기서 감싼다.
   noframe.js 다음, naverold/m.js 앞에 불러온다. '하늘04' 는 닉네임 칸 하나로 모든 곳이 바뀜. */
(function(){const R=RMO,q=R.q,sw=s=>{if(typeof s!=='string')return s;const E=K.O.edit||{};if(E[s]!=null)return E[s];const n=E['하늘04'];return n!=null&&s.indexOf('하늘04')>=0?s.split('하늘04').join(n):s};
R.q=(s,...a)=>q(sw(s),...a)})();
