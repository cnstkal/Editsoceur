/* 수정 탭: 화면을 부분마다 잘라 보여 주고 바로 아래에 그 부분의 글·사진 칸을 둔다.  app.js 가 EDT.init 으로 켠다 */
(function(){
var H,O=K.O,el,M=null;/* M: 수정 탭에서 보고 있는 쪽. 't' 텍스트, 'p' 이미지, 비면 둘 다('이어서' 탭) */
function btn(s,f,c){var b=el('button',c||'ghost',s);b.type='button';b.onclick=function(){if(!H.busy())f()};return b}
/* 같은 글자를 쓰는 다른 칸도 같이 바꿈 */
function same(i){var p=i.closest('.sqw,#edit');if(p)[].forEach.call(p.querySelectorAll('input[data-k]'),function(q){if(q!==i&&q.dataset.k===i.dataset.k)q.value=i.value});clearTimeout(same.t);var ch=same.k||(same.k={});ch[i.dataset.k]=1;same.t=setTimeout(function(){same.k=null;pics.forEach(function(f){f(ch)})},350)}
var pics=[];
/* 앱의 단추·메뉴·안내 글(각 앱 fixed.js 의 K.fixed)은 칸을 만들지 않음 */
function plain(u){var f=K.fixed;if(!f)return u;var t={};Object.keys(u.t).forEach(function(k){if(u.tk[k]||!f.has(k))t[k]=u.t[k]});return Object.assign({},u,{t:t,raw:u.raw.filter(function(s){return!f.has(s)})})}
/* c.form 이 있는 모션: 쓰는 사람이 바꿀 수 있는 것만 칸으로 만든다. {n 제목, l:[['text',글자,이름,영어]|['pic',열쇠,이름]], more:{k 개수 옵션, n 이름, d 처음 개수, mx 최대, p 열쇠 앞}} */
function cnt(m){return Math.min(m.mx,Math.max(1,+H.set.opt[m.k]||m.d))}
function only(c,u){if(!c.form)return u;var ok={},m=c.form.more,r=Object.assign({},u,{t:{},p:{},raw:[],emo:[]});c.form.l.forEach(function(f){ok[f[1]]=1});if(m)for(var i=0;i<cnt(m);i++)ok[m.p+i]=1;Object.keys(u.t).forEach(function(k){if(ok[k])r.t[k]=u.t[k]});Object.keys(u.p).forEach(function(k){if(ok[k])r.p[k]=u.p[k]});r.F=u.F.map(function(d){return d.filter(function(e){return !e.p||ok[e.p]})});return r}
function form(box,c){var f=c.form,d=H.sec(box,f.n),m=f.more,pic=function(k,n){if(M==='t')return;var p={};p[k]=n;H.photos(d,[k],{p:p,own:1,solo:1})};
  f.l.forEach(function(e){if(e[0]==='pic')return pic(e[1],e[2]);if(M==='p')return;var l=el('label','cmf',e[2]);l.append(H.word(e[1],O.lang==='en'?e[3]:e[1],e[2]));d.append(l)});
  if(m&&M!=='t'){var n=cnt(m),a=el('div','acts'),go=function(v){H.set.opt[m.k]=v;H.keep();H.edit();H.later()},x,y;d.append(el('h4','plh',m.n+' '+n+'개'));for(var i=0;i<n;i++)pic(m.p+i,m.n+' '+(i+1));x=btn('＋ '+m.n+' 추가',function(){go(n+1)},'main');y=btn('마지막 것 빼기',function(){var k=m.p+(n-1);if(O.img[k]){H.drop(k);H.put(k)}go(n-1)});x.disabled=n>=m.mx;y.disabled=n<2;a.append(x,y);d.append(a)}
  if(M!=='p')d.append(btn('문구 처음으로 되돌리기',function(){f.l.forEach(function(e){if(e[0]==='text')delete H.set.edit[e[1]]});K.mark();H.keep();H.edit();H.list()},'ghost wide'))}
/* ── 살핀 결과에서 부분 나누기 ── */
function split(c,u){var q=K.base(48,96,c),w=q.w,h=q.h,V={},ph=w<500;u=only(c,u);u=plain(u);
  Object.keys(u.t).forEach(function(k){V[k]=O.edit[k]!=null?O.edit[k]:u.t[k]});u.raw.concat(u.emo).forEach(function(k){V['~'+k]=k});var ks=Object.keys(V).filter(function(k){return V[k].trim()||u.keep[k]}),kn=ks.filter(function(k){return !u.tk[k]});
  var fr=u.F.map(function(d){return d.map(function(e){var b=e.b;if(b[2]<4||b[0]>w-4||b[3]<4||b[1]>h-4)return null;if(e.p)return e.p.indexOf('tk_')?{k:['p:'+e.p],b:b,z:e.z}:null;
      if(b[0]<-6||b[2]>w+6)return null;if(e.tk&&e.tk.length)return{k:e.tk,b:b,z:e.z};var s=e.s.trim(),m=kn.filter(function(k){var v=V[k].trim();return v===s});if(!m.length){m=kn.filter(function(k){var v=V[k].trim(),i=s.indexOf(v);return v.length>1&&i>=0&&!(/\d/.test(v[0])&&/[\d,.]/.test(s[i-1]||''))||s.length>1&&v.length>s.length&&v.indexOf(s)>=0});m=m.filter(function(k){return !m.some(function(j){return j!==k&&V[j].length>V[k].length&&V[j].indexOf(V[k].trim())>=0})})}return m.length?{k:m,b:b,z:e.z}:null}).filter(Boolean)});
  /* 장면 고르기: 아직 안 나온 칸이 많이 보이고 멈춰 있는 순간부터 */
  var done={},S=[];for(var z=0;z<7;z++){var best=null,bs=0;fr.forEach(function(d,i){var n={},st=0,o=fr[i+1]||fr[i-1];d.forEach(function(e){e.k.forEach(function(k){if(!done[k])n[k]=1});if(o&&o.some(function(g){return g.k[0]===e.k[0]&&Math.abs(g.b[1]-e.b[1])<1&&Math.abs(g.b[0]-e.b[0])<1}))st++});var v=Object.keys(n).length;if(!v)return;v+=.9*st/Math.max(1,d.length);if(v>bs){bs=v;best=i}});if(best==null)break;
    var G=[];fr[best].forEach(function(e){e={k:e.k,b:e.b.slice(),z:e.z};if(!(e.z&&e.z.indexOf('|kcz-')>0)&&e.k.every(function(k){return done[k]})||G.some(function(g){return g.e.some(function(r){return r.k[0]===e.k[0]&&Math.abs(r.b[0]-e.b[0])<2&&Math.abs(r.b[1]-e.b[1])<2})}))return;var b=[Math.max(0,e.b[0]),Math.max(0,e.b[1]),Math.min(w,e.b[2]),Math.min(h,e.b[3])],big=e.k[0].slice(0,2)==='p:'&&(b[3]-b[1])>h*.4&&(b[2]-b[0])>w*.5,g={b:b,e:[e],big:big,z:big?null:e.z};if(!big)for(var i=G.length-1;i>=0;i--){var o=G[i];if(!o.big&&o.z===g.z&&b[0]<=o.b[2]+(ph?999:34)&&b[2]>=o.b[0]-(ph?999:34)&&b[1]<=o.b[3]+11&&b[3]>=o.b[1]-11){b=g.b=[Math.min(b[0],o.b[0]),Math.min(b[1],o.b[1]),Math.max(b[2],o.b[2]),Math.max(b[3],o.b[3])];g.e=o.e.concat(g.e);G.splice(i,1);i=G.length}}G.push(g)});
    G=join(G,ph);G=G.filter(function(g){return g.e.some(function(e){return e.k.some(function(k){return !done[k]})})}).sort(function(a,b){return a.b[1]-b.b[1]||a.b[0]-b.b[0]});
    G.forEach(function(g){g.e.sort(function(a,b){var pa=a.k[0].slice(0,2)==='p:',pb=b.k[0].slice(0,2)==='p:';if(/^ka-/.test(c.id)&&pa!==pb)return pa?-1:1;var y=(a.b[1]+a.b[3]-b.b[1]-b.b[3])/2;return Math.abs(y)<9?a.b[0]-b.b[0]:y});g.e.forEach(function(e){e.k.forEach(function(k){done[k]=1})})});
    S.push({pk:best===37?u.peek.dy:0,t:best===37?u.peek.t:u.rg?u.rg.a+(u.rg.b-u.rg.a-.001)*best/36:c.dur*best/36,g:G,w:w,h:h})}
  S.sort(function(a,b){if(c.id==='ka-friends-open'&&!!a.pk!==!!b.pk)return a.pk?-1:1;return!a.pk-!b.pk?(a.pk?1:-1):a.t-b.t});/* 한 번도 그려지지 않은 글자는 칸을 만들지 않음 */
  var sn=Object.keys(u.r),rest=ks.filter(function(k){var v=V[k].trim();if(u.keep[k]&&!v)return !done[k];return v&&!done[k]&&!(u.dup[v]&&!u.tk[k])&&sn.some(function(s){return s.indexOf(v)>=0||s.length>2&&v.indexOf(s)>=0})}),rp=Object.keys(u.p).filter(function(k){return k.indexOf('tk_')&&!done['p:'+k]});return{S:S,V:V,rest:rest,rp:rp}}
/* 채팅방 묶음 머리: 고정 켜기·끄기, 단톡방 켜기·끄기(단톡이면 최소 3명) */
function roomTg(box,rid){var st=window.KCR.state(rid),row=el('div','acts');function set(k,on){O.edit[k]=on?'1':'0';K.mark();H.keep();H.edit()}
  row.append(btn(st.pin?'고정 끄기':'고정 켜기',function(){set('kt-'+rid+'-pin',!st.pin)},'ghost'),btn(st.grp?'단톡방 끄기 (개인톡으로)':'단톡방 켜기 (최소 3명)',function(){set('kt-'+rid+'-grp',!st.grp)},'ghost'));box.append(row)}
/* 가까이 있는 작은 조각끼리 한 칸으로 묶음(사용자 요청: 너무 잘게 쪼개지 않기). K.zone 으로 이름 붙인 자리는 멀어도 묶고 다른 자리와는 안 섞음 */
function join(G,ph){for(;;){var A=null,m=1e9;for(var i=0;i<G.length;i++)for(var j=i+1;j<G.length;j++){var a=G[i],b=G[j];if(a.big||b.big||a.z!==b.z)continue;var gx=Math.max(0,Math.max(a.b[0],b.b[0])-Math.min(a.b[2],b.b[2])),gy=Math.max(0,Math.max(a.b[1],b.b[1])-Math.min(a.b[3],b.b[3])),W=Math.max(a.b[2],b.b[2])-Math.min(a.b[0],b.b[0]),H=Math.max(a.b[3],b.b[3])-Math.min(a.b[1],b.b[1]),d=gx+gy;
      if(!a.z&&(ph?gy>80||H>330:gx>150||gy>90||W>640||H>420))continue;if(!a.z&&a.e.length+b.e.length>18)continue;if(d<m){m=d;A=[i,j]}}
    if(!A)return G;var p=G[A[0]],q=G[A[1]];p.b=[Math.min(p.b[0],q.b[0]),Math.min(p.b[1],q.b[1]),Math.max(p.b[2],q.b[2]),Math.max(p.b[3],q.b[3])];p.e=p.e.concat(q.e);G.splice(A[1],1)}}
/* 장면 하나를 그려 둠 */
function shot(c,s,ctx){var W=s.w<500?786:Math.min(1800,s.w*(innerWidth<900?1.15:1.6)),cv=el('canvas');cv.width=W;cv.height=Math.max(60,Math.round(W*s.h/s.w));ctx(function(){var k=O.bare;O.bare=true;O.peek=s.pk||0;try{K.render(cv.getContext('2d'),c,s.t,{exit:false});s.q=K.base(cv.width,cv.height,c)}finally{O.peek=0;O.bare=k}});return cv}
function area(s,g){var p=s.w<500,x0=p?Math.max(0,g.b[0]-30):Math.max(0,g.b[0]-60),x1=p?Math.min(s.w,g.b[2]+30):Math.min(s.w,g.b[2]+60),v=p?10:20,y0=Math.max(0,g.b[1]-v),y1=Math.min(s.h,g.b[3]+v);return[x0,y0,x1,y1]}
function crop(cv,s,r,to){var q=s.q,k=q.s,w=Math.max(2,(r[2]-r[0])*k),h=Math.max(2,(r[3]-r[1])*k);to.width=w;to.height=h;to.getContext('2d').drawImage(cv,q.e+r[0]*k,q.f+r[1]*k,w,h,0,0,w,h)}
/* 텍스트·이미지 탭 중 보고 있는 쪽 칸만 남김. 복사할 때 쓰게 원래 칸은 g.all 에 둠 */
function half(P){P.S.forEach(function(s){s.g.forEach(function(g){g.all=[];g.e.forEach(function(e){e.k.forEach(function(k){if(g.all.indexOf(k)<0)g.all.push(k)})});if(M)g.e=g.e.filter(function(e){return(e.k[0].slice(0,2)==='p:')===(M==='p')})});s.g=s.g.filter(function(g){if(!g.e.length)return false;if(!g.big){g.b=[1e9,1e9,0,0];g.e.forEach(function(e){var b=e.b;g.b=[Math.max(0,Math.min(g.b[0],b[0])),Math.max(0,Math.min(g.b[1],b[1])),Math.min(s.w,Math.max(g.b[2],b[2])),Math.min(s.h,Math.max(g.b[3],b[3]))]})}return true})});P.S=P.S.filter(function(s){return s.g.length});if(M==='t')P.rp=[];if(M==='p')P.rest=[];return P}
/* 칸마다 무엇인지 적는 이름표(KHINT 가 있는 앱: 카카오톡). 채워진 칸도 무슨 칸인지 보이게 */
var CAP={kc:{n:'방 이름',nu:'안 읽은 수',u:'안 읽은 수',g:'단톡 인원',m:'마지막 메시지',t:'마지막 시각',nt:'새 메시지 시각'}};
function cap(k,v,title){v=String(v||'');if(title&&v===title)return'이름';if(/^\p{Extended_Pictographic}\uFE0F?$/u.test(v.trim()))return'이모지';var m=/^kc-.*-(nu|nt|n|u|g|m|t)$/.exec(k);if(m)return CAP.kc[m[1]];if(/^kfv?-.*-n$/.test(k))return'친구 이름';if(/^(kbio|kfvb)/.test(k))return'상태메시지';
  if(/^(오전|오후)?\s*\d{1,2}:\d{2}(\s*[AP]M)?$/.test(v.trim()))return'시각';if(window.KK&&[0,1,2,3,4,5,6,7,8,9].some(function(i){return KK.nm(i)===v}))return'이름';if(/^(\d{4}년\s*)?\d{1,2}월(\s*\d{1,2}일.*)?$/.test(v.trim()))return'날짜';if(/^[\d,]+$/.test(v.trim()))return'숫자';return'글'}
function named(k,v,i,t){if(!window.KHINT)return i;var w=el('label','cmf');w.append(el('span','',t||cap(k,v)),i);return w}
/* 화면 자리로 맨 위 시계·탭 숫자·개수를 알려 줌 */
function where(b,v){if(!b)return cap('',v);if(b[1]<55)return'맨 위 시계';if(b[1]>760)return'아래 탭 빨간 숫자';if(b[1]<175&&b[1]>110)return'폴더 옆 숫자';return'제목 옆 개수'}
/* 카카오톡(window.KS): 수정 탭을 화면별 작은 탭으로 나눔. 장면이 어느 화면인지는 작게 한 번 그려 보고 앎 */
function screen(c,s,ctx){var cv=el('canvas');cv.width=48;cv.height=96;return ctx(function(){KS.v=null;O.peek=s.pk||0;try{K.render(cv.getContext('2d'),c,s.t,{exit:false})}finally{O.peek=0}return KS.v||'화면'})}
var TABS=['대화·연출','알림','홈 화면','채팅 목록','친구','지금','채팅방','+ 판','사진첩','통화','프로필','서랍','모아보기','설정 화면','화면','기타'],SUB={};
function tabs(box,c){[].forEach.call(box.querySelectorAll(':scope>section'),function(sc){var h=sc.querySelector(':scope>h3');if(!h||h.textContent!=='연출')return;[].forEach.call(sc.children,function(e){e.dataset.tab=e.querySelector('.cbgp')||e.classList.contains('cbgp')?'채팅방':e.querySelector('.galw')?'사진첩':'대화·연출'})});
  var all=[].slice.call(box.querySelectorAll('[data-tab]')),has=TABS.filter(function(n){return all.some(function(e){return e.dataset.tab===n&&(e.tagName!=='H3'&&e.tagName!=='P')})});if(has.length<2)return;
  var bar=el('div','subt'),show=function(n){SUB[c.id]=n;all.forEach(function(e){e.hidden=e.dataset.tab!==n});[].forEach.call(box.querySelectorAll(':scope>section'),function(sc){sc.hidden=!sc.querySelector('[data-tab="'+n+'"]')});[].forEach.call(bar.children,function(b){b.setAttribute('aria-pressed',b.textContent===n)})};
  has.forEach(function(n){var b=el('button','',n);b.type='button';b.onclick=function(e){e.stopPropagation();show(n);if(bar.getBoundingClientRect().top<60)bar.scrollIntoView({block:'start'})};bar.append(b)});box.prepend(bar);var st=document.querySelector('.st');if(st)bar.style.top=st.offsetHeight+'px';bar.style.scrollMarginTop=bar.style.top;show(has.indexOf(SUB[c.id])>=0?SUB[c.id]:has[0])}
/* 부분마다 그림 + 칸. mk(열쇠,기본 글자) 가 글 칸을 만든다 */
function places(box,u,c,mk,ctx){var P=half(ctx(function(){return split(c,u)})),n=0,hid=null,cnt={},one=box.querySelector('.plc');P.S.forEach(function(s){var o={};s.g.forEach(function(g){g.e.forEach(function(e){e.k.forEach(function(k){o[k]=(o[k]||0)+1})})});Object.keys(o).forEach(function(k){cnt[k]=Math.max(cnt[k]||0,o[k])})});
  var had={},In={},wait=[],get=function(k){return k[0]==='~'?k.slice(1):u.t[k]};
  /* 부가 항목(z 가 '부가 …')은 장면마다 흩어 그리지 않고 한 상자에 모아 글 칸만 보여 줌 */
  var XK=[],XB={},hm=null;P.S.forEach(function(s){s.g=s.g.filter(function(g){if(!g.z||g.z.indexOf('부가 ')!==0)return true;g.e.forEach(function(e){e.k.forEach(function(k){if(k[0]!=='p'&&XK.indexOf(k)<0){XK.push(k);XB[k]=e.b}})});return false})});if(!one)pics=[];
  P.S.forEach(function(s,si){if(!s.g.length)return;var tab=window.KS&&screen(c,s,ctx),cv,L=[],to=box,mine={},draw=function(){if(!box.isConnected)return;cv=shot(c,s,ctx);L.forEach(function(f){f(cv)});cv.width=cv.height=1};pics.push(function(ch){if(!ch||Object.keys(ch).some(function(k){return mine[k]}))draw()});wait.push(draw);
    s.g.forEach(function(g,gi){var keys=[];g.e.forEach(function(e){e.k.forEach(function(k){mine[k]=1;if((!had[k]||g.z&&g.z.indexOf('|kcz-')>0)&&keys.indexOf(k)<0)keys.push(k)})});if(!keys.length)return;keys.forEach(function(k){had[k]=1});if(n===7&&!tab){hid=el('details','more');hid.append(el('summary','','다른 부분 더 보기'));box.append(hid)}to=hid||box;n++;var home=g.z&&g.z.indexOf('홈 화면')===0;if(home){if(!hm){hm=el('details','more');hm.append(el('summary','','홈 화면 꾸미기 (앱 아이콘·날씨, 안 바꿔도 돼요)'));if(tab)hm.dataset.tab='홈 화면'}to=hm}if(!home&&!gi&&P.S.length>1)to.append(el('h4','plh',s.pk?'아래로 내리면 보이는 화면':si?s.t.toFixed(1)+'초쯤 나오는 화면':'처음 나오는 화면'));
      if(tab&&!home){var h4=to.lastElementChild;if(h4&&h4.tagName==='H4'&&!gi)h4.dataset.tab=tab}
      var d=el('div','plc'),w=el('div','plv'),im=el('canvas'),r=area(s,g),F=el('div','texts'),num={},j=0,I={};w.append(im);im.width=(r[2]-r[0])*2;im.height=(r[3]-r[1])*2;if(g.z)d.append(el('b','plt',g.z.split('|')[0]));if(g.z&&g.z.indexOf('|kcz-')>0&&window.KCR)roomTg(d,g.z.split('|kcz-')[1]);L.push(function(v){crop(v,s,r,im)});im.style.maxHeight=(s.w<500&&r[3]-r[1]>320?340:300)+'px';
      keys.forEach(function(k){num[k]=++j;var f=el('div','plf');
        if(k.slice(0,2)==='p:'){var pk=k.slice(2);f.classList.add('ph');H.photos(f,[pk],{p:u.p,solo:1});I[k]=f.querySelector('label')}
        else{var i=mk(k,get(k));I[k]=i;f.append(named(k,i.value,i,window.KHINT&&cap(k,i.value,g.z&&g.z.split('|')[0])));if(cnt[k]>1)f.append(el('small','','여러 곳이 같이 바뀌어요'))}F.append(f)});
      g.e.forEach(function(e){var k=e.k[0],m=el('span','plb'),b=e.b,W=r[2]-r[0],Q=r[3]-r[1],pad=3,x=Math.max(0,(b[0]-pad-r[0])/W),y=Math.max(0,(b[1]-pad-r[1])/Q);m.style.cssText='left:'+x*100+'%;top:'+y*100+'%;width:'+Math.min(1-x,(b[2]-b[0]+2*pad)/W)*100+'%;height:'+Math.min(1-y,(b[3]-b[1]+2*pad)/Q)*100+'%';m.dataset.k=k;m.setAttribute('aria-label',(k.slice(0,2)==='p:'?u.p[k.slice(2)]:P.V[k])+' 자리');if(k.slice(0,2)==='p:')m.classList.add('ph');m.onclick=function(){var i=In[k];if(!i)return;if(i.focus)i.focus();i.scrollIntoView({block:'nearest',behavior:'smooth'});lit(k)};w.append(m)});
      function lit(k){[].forEach.call(w.querySelectorAll('.plb'),function(m){m.classList.toggle('on',m.dataset.k===k)});[].forEach.call(F.children,function(f,i){f.classList.toggle('on',keys[i]===k)})}
      Object.keys(I).forEach(function(k){In[k]=I[k];I[k].addEventListener('focus',function(){lit(k)});I[k].addEventListener('click',function(){lit(k)})});
      if(tab&&!home){var ek=g.e.map(function(e){return e.k[0]}),all=function(re){return ek.every(function(k){return re.test(k)})};d.dataset.tab=all(/^p:kgal/)?'사진첩':all(/^p:(kbg|tk_cbg)/)?'채팅방':tab}d.append(w,F);to.append(d)})});
  /* 그림은 한 장씩 쉬어 가며 그림: 탭을 눌렀을 때 화면이 멈추지 않게 */
  (function go(){var f=wait.shift();if(!f)return;setTimeout(function(){f();go()},wait.first?30:0);wait.first=1})();
  if(hm)box.append(hm);
  if(XK.length){var xb=el('div','plc');xb.append(el('b','plt',window.KHINT?'시계·빨간 숫자':'부가 숫자·시간 '+XK.length+'개'));var xg=el('div','texts');XK.forEach(function(k){var i=mk(k,get(k));xg.append(named(k,i.value,i,where(XB[k],i.value)))});xb.append(xg);if(window.KS)xb.dataset.tab='기타';if(/^ka-/.test(c.id))box.prepend(xb);else box.append(xb);n++}
  if(P.rest.length+P.rp.length){var o=el('details','more'),g=el('div','texts');o.append(el('summary','','잠깐 나오거나 가려진 것 '+(P.rest.length+P.rp.length)+'개'));if(window.KS)o.dataset.tab='기타';P.rest.forEach(function(k){var i=mk(k,get(k));g.append(named(k,i.value,i))});o.append(g);if(P.rp.length)H.photos(o,P.rp,{p:u.p,solo:1});box.append(o)}
  if(!n&&!P.rest.length&&!P.rp.length)box.append(el('p','none','이 모션에는 바꿀 '+(M==='t'?'글자가':M==='p'?'사진이':'글자나 사진이')+' 없어요.'));return P}
/* 목록 항목 더하고 빼기 */
/* 카카오 채팅 목록: 고른 연출에 맞춰 방마다 단추(어느 방을 밀지·길게 누를지·나갈지) */
var ROOMACT=[['chats-swipe','sw','밀기'],['chats-menu','lp','길게'],['chats-leave','lv','나가기']];
function lists(box,u,c){Object.keys(u.l).forEach(function(k){if(c&&c.id==='ka-room-open'&&k==='kcl')return;var o=u.l[k].o,l=(H.set.lst[k]||u.l[k].d).slice(),d=H.sec(box,o.n+' 목록','순서를 바꾸거나 새 '+o.n+'을 더하면 화면 목록에 그대로 나와요. 내용은 아래 그림에서 고쳐요.'),go=function(){H.set.lst[k]=l;H.keep();H.edit();H.list()};if(window.KS)d.dataset.tab=/친구/.test(o.n)?'친구':'채팅 목록';
  l.forEach(function(i,n){var r=el('div','lsr'),t=o.t(i),up=btn('↑',function(){l.splice(n-1,0,l.splice(n,1)[0]);go()}),x=btn('빼기',function(){l.splice(n,1);go()});up.disabled=!n;x.disabled=l.length<2;up.setAttribute('aria-label',t+' 위로');x.setAttribute('aria-label',t+' 빼기');r.append(el('b','',(n+1)+'. '+t));if(c&&c.id==='ka-chats-open'&&k==='kcl'){var on=String(H.set.opt.jn_cl||'').split(',');ROOMACT.forEach(function(a){if(on.indexOf(a[0])<0)return;var now=H.set.opt[a[1]],sel=(l.indexOf(now)<0?l[Math.min(1,l.length-1)]:now)===i,q=btn(a[2],function(){H.set.opt[a[1]]=i;K.mark();H.keep();H.edit();H.list()},sel?'ghost sel':'ghost');q.setAttribute('aria-pressed',sel);q.setAttribute('aria-label',t+' '+a[2]);r.append(q)})}r.append(up,x);d.append(r)});
  var a=el('div','acts');a.append(btn('새 '+o.n+' 추가',function(){var m=(H.set.lsn||0)+1;H.set.lsn=m;l.unshift('n'+m);go()},'main'));if(H.set.lst[k])a.append(btn('처음 목록으로',function(){delete H.set.lst[k];H.keep();H.edit();H.list()}));d.append(a)})}
/* APP.nopic 에 든 모션(카카오톡 통화 화면)은 사진 칸을 만들지 않고 글·초 칸만 둠 */
function nopic(c,u){var NP=window.APP&&window.APP.nopic;if(!NP||!NP.test(c.id))return u;return Object.assign({},u,{p:{},F:u.F.map(function(d){return d.filter(function(e){return !e.p})})})}
function edit(box,u,c,m){M=m||null;u=nopic(c,u);if(c.form){form(box,c);return}if(M!=='p')lists(box,u,c);var d=H.sec(box,M==='p'?'이미지':M==='t'?'텍스트':'문구·사진','그림은 바뀌는 자리를 보여 줘요. 아래 칸에서 고쳐요.');
  var P=places(d,u,c,function(k,v){return H.word(k,v,'문구')},function(f){return f()});
  if(M!=='t'){var nb=d.children.length;H.many(d,Object.keys(u.p).filter(function(k){return k.indexOf('tk_')}));if(window.KS&&d.children.length>nb)d.lastElementChild.dataset.tab='채팅방'}
  if(M!=='p'&&Object.keys(P.V).length)d.append(btn('문구 처음으로 되돌리기',function(){Object.keys(P.V).forEach(function(k){delete H.set.edit[k]});K.mark();H.keep();H.edit();H.list()},'ghost wide'));
  if(window.KS)tabs(box,c)}
function init(h){H=h;el=h.el}
window.EDT={init:init,edit:edit,places:function(){var m=M;M=null;try{return places.apply(null,arguments)}finally{M=m}},same:same};
})();
