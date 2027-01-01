/* 검색: 낱말을 조사까지 떼어 비교하고 제목 > 태그 > 본문 > 답변 순으로 점수 */
(function(){
const S=K.S,J=/(으로|에서|에게|까지|부터|처럼|이나|하는|해요|하나요|인가요|은|는|이|가|을|를|에|의|도|로|와|과|만|요)$/;
const low=s=>s.toLowerCase().replace(/\s+/g,' ');
const toks=s=>[...new Set(low(s).split(/[^0-9a-z가-힣ㄱ-ㅎ%.]+/).filter(Boolean).map(w=>{const x=w.replace(J,'');return x.length>=2?x:w}))];
K.toks=toks;
const pack=q=>({t:low(q.title),g:low(q.tags.join(' ')+' '+q.s+' '+K.cat(q.c).name),b:low(K.text(q.html))});
const txt=new Map();const T=x=>{let c=txt.get(x.id);if(!c||c.h!==x.html)txt.set(x.id,c={h:x.html,t:low(K.text(x.html))});return c.t};
K.find=(w,o)=>{o=o||{};const k=toks(w),full=low(w.trim());if(!k.length)return[];let R=[];
 for(const q of S.qs()){if(o.c&&q.c!==o.c)continue;const A=S.ans(q.id);if(o.has==='y'&&!A.length)continue;if(o.has==='n'&&A.length)continue;const p={t:low(q.title),g:low(q.tags.join(' ')+' '+q.s+' '+K.cat(q.c).name),b:T(q)};
  if(o.in==='a'){for(const a of A){const t=T(a),n=k.filter(x=>t.includes(x)).length;if(n>=Math.ceil(k.length*.6)){const sc=n*4+(t.includes(full)?8:0)+(a.ad?2:0)+Math.log1p(a.up);R.push({q,a,sc,n:n/k.length})}}continue}
  let sc=0,n=0;for(const x of k){let f=0;if(p.t.includes(x))f+=10;if(p.g.includes(x))f+=6;if(p.b.includes(x))f+=3;if(A.some(a=>T(a).includes(x)))f+=1;if(f)n++;sc+=f}
  if(n<Math.ceil(k.length*.5)||!sc||sc<k.length*1.5)continue;if(p.t.includes(full))sc+=20;R.push({q,a:S.sort(A)[0],sc:sc*(n/k.length)+Math.log1p(q.v)*.3,n:n/k.length})}
 return R.sort(o.sort==='new'?(x,y)=>(y.a&&o.in==='a'?y.a.at:y.q.at)-(x.a&&o.in==='a'?x.a.at:x.q.at):(x,y)=>y.sc-x.sc)};
K.sugg=w=>{w=low(w.trim());if(!w)return[];const W=new Map(),add=(s,n)=>{if(low(s).includes(w))W.set(s,Math.max(W.get(s)||0,n+(low(s).startsWith(w)?5:0)))};
 K.HOT.forEach(x=>add(x,9));const st=S.st();for(const x in st.kw)add(x,7);for(const q of S.qs()){q.tags.forEach(t=>add(t,6));add(q.title,2)}return[...W].sort((a,b)=>b[1]-a[1]||a[0].length-b[0].length).slice(0,8).map(x=>x[0])};
K.hotWords=()=>{const st=S.st(),n={};K.HOT.forEach((w,i)=>n[w]=12-i);for(const w in st.kw)if(K.find(w).length)n[w]=(n[w]||0)+st.kw[w]*2;return Object.keys(n).sort((a,b)=>n[b]-n[a]).slice(0,10)};
/* 비슷한 질문: 태그와 제목 낱말이 겹치는 정도 */
K.near=(q,n)=>{const k=new Set([...toks(q.title),...(q.tags||[]).map(low)].filter(x=>x.length>1));return S.qs().filter(x=>x.id!==q.id).map(x=>{const t=low(x.title+' '+x.tags.join(' '));let s=x.c===q.c?1.5:0;if(x.c===q.c&&x.s===q.s)s+=2;k.forEach(w=>{if(t.includes(w))s+=3});return{x,s}}).filter(o=>o.s>=1.5).sort((a,b)=>b.s-a.s||S.hot(b.x)-S.hot(a.x)).slice(0,n||5).map(o=>o.x)};
/* 분야 추천 */
K.guess=(title,body)=>{const k=toks(title+' '+body);if(!k.length)return[];const sc={};const W={it:'컴퓨터 노트북 와이파이 윈도우 아이폰 갤럭시 앱 프로그램 코딩 모니터 파일',pet:'강아지 고양이 햄스터 사료 산책 반려',law:'소송 고소 계약 보증금 합의 법원',tax:'세금 연말정산 신고 공제 부가세',health:'아파 아프 통증 병원 두통 피부 잠',food:'요리 레시피 맛집 반찬 빵',car:'자동차 운전 면허 타이어 주차 시동',job:'면접 이력서 자소서 알바 퇴사 회사',lang:'영어 일본어 중국어 문법 번역 맞춤법',trip:'여행 비행기 숙소 공항 캠핑',beauty:'염색 머리 화장 옷 코디 신발',edu:'수학 문제 시험 숙제 대학 공부',game:'게임 계정 캐릭터',ent:'노래 드라마 영화 가수',eco:'적금 대출 주식 월급 부동산',shop:'환불 배송 중고 구매 추천',life:'친구 청소 빨래 세탁 고민 이사',soc:'신고 선거 투표 민원 군대',art:'그림 악기 피아노 전시 책 사진'};
 for(const c of K.C){let s=0;const wd=W[c.id].split(' ');for(const x of k){if(wd.some(w=>x.includes(w)||w===x))s+=3;if(c.subs.some(b=>b.includes(x)))s+=4}if(s)sc[c.id]=s}
 for(const q of S.qs()){const t=low(q.title+' '+q.tags.join(' '));let m=0;k.forEach(x=>{if(x.length>1&&t.includes(x))m++});if(m)sc[q.c]=(sc[q.c]||0)+m}
 return Object.entries(sc).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>{const c=K.cat(x[0]),near=K.near({id:'',title,tags:[],c:c.id},1)[0];return{c:c.id,s:c.subs.find(b=>k.some(x=>b.includes(x)))||(near&&near.c===c.id?near.s:c.subs[0])}})};
/* 답변 요약: 새 글을 지어내지 않고 답변에서 중요한 문장만 뽑음 */
K.brief=(ans,key)=>{const k=toks(key||'');const L=[];S.sort([...ans]).slice(0,3).forEach((a,i)=>K.text(a.html).split(/\n|(?<=[.!?])\s+/).map(s=>s.trim()).forEach((s,j)=>{if(s.length<14||s.length>110||/:$/.test(s)||/순서|아래에|이 네 가지/.test(s)&&s.length<30)return;let p=(3-i)*1.6-j*.18+(a.ad?2:0);k.forEach(w=>{if(w.length>1&&s.includes(w))p+=1.4});if(/세요|습니다|해야|됩니다/.test(s))p+=.8;L.push({s:s.replace(/^[-\d]+[.)]?\s+/,''),a,p,o:i*100+j})}));
 return L.sort((a,b)=>b.p-a.p).slice(0,3).sort((a,b)=>a.o-b.o)};
K.helpers=(q,n)=>Object.values(S.st().users).filter(u=>u.id!==q.uid&&u.cats.includes(q.c)&&u.set.one!==undefined&&!S.ans(q.id).some(a=>a.uid===u.id)).map(u=>({u,s:u.g+(u.cats[0]===q.c?4:0)+(u.hard?2:0)+(u.kw.some(w=>(q.title+q.tags).includes(w))?5:0)})).sort((a,b)=>b.s-a.s).slice(0,n||3).map(x=>x.u);
})();
