/* iOS 26 화면 모음 공용: 화면 고르기 · 문구/사진 바꾸기 · PNG 저장 (페이지마다 window.SCR 을 먼저 정한다)
   SCR={key,name,anim(움직임·영상 저장), pc(아이폰 화면이 아님: 공통 설정 숨김),groups:[[묶음,[[모션 id, 보여 줄 시각, 이름, {옵션}]…]]…]} */
(function(){
var $=function(i){return document.getElementById(i)},el=function(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e},O=K.O,A=window.SCR,KEY='ed-ios26-'+A.key;
var ALL=[];A.groups.forEach(function(g){g[1].forEach(function(s){var c=K.clips.find(function(q){return q.id===s[0]});if(!c)return console.error('없는 화면',s[0]);ALL.push({g:g[0],c:c,t:s[1],n:s[2],o:s[3]||{},k:s[0]+'@'+s[2]})})});
var DEF={cur:'',dark:false,lang:'ko',nobar:true,round:false,frame:false,edit:{},opt:{},pos:{},bg:'#00ff00'},S=JSON.parse(JSON.stringify(DEF)),names={},cur,play=null,busy=false;
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
function keep(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function sync(s){O.lang=S.lang;O.dark=S.dark;O.nobar=S.nobar;O.touch=false;O.edit=S.edit;O.opt=Object.assign({},s.o,S.opt[s.k]);if(window.SCRP){SCRP.init(S);O.buddy=S.buddy;O.talk=S.talk;O.note=S.note;O.info=S.info;O.hp=S.hp;O.room=S.room;O.toast=S.toast;O.ask=S.ask}if(s.o.mp4&&!s.vid)O.opt.mc='n';if(s.o.video){O.opt.mc=s.vid&&(S.opt[s.k]||{}).mc!=='n'?'':'n';if(s.vid)O.opt.play=1}K.square=!S.round;s.c.vid=!!s.vid;if(A.frame){window.OLDWEB_FRAME=S.frame||!!s.o.fix;s.c.box=OLDWEB_FRAME?[1040,760]:[977,581]}if(K.mark)K.mark()}
/* 크기는 숫자일 수도, 고른 값에 따라 달라지는 함수일 수도 있음 */
function box(c){var b=typeof c.box==='function'?c.box():c.box;return b.map(function(v){return typeof v==='function'?v():v})}
function phone(c){var b=box(c);return b[0]===393&&b[1]===852}
function pos(s){return S.pos[s.k]!=null?S.pos[s.k]:s.t<0?-s.t*s.c.dur:s.t}
/* 여백 없이 딱 맞게 그림. px = 가로 1pt 를 몇 픽셀로 */
var tmp=document.createElement('canvas').getContext('2d');
function draw(cv,s,t,px,bg){if(s.film){s.film(cv,t,px,bg);return}sync(s);var c=s.c,w=box(c)[0],h=box(c)[1],W=Math.round(w*px),H=Math.round(h*px),x=cv.getContext('2d');
  if(c.full){w=393;h=852;W=Math.round(w*px);H=Math.round(h*px);cv.width=W;cv.height=H;K.render(x,c,t,{exit:false,bg:bg});return}
  var m=Math.max(1/.9,180*1.001/Math.min(w,h)),bw=Math.ceil(W*m),bh=Math.ceil(H*m);tmp.canvas.width=bw;tmp.canvas.height=bh;K.render(tmp,c,t,{exit:false,bg:bg});cv.width=W;cv.height=H;x.drawImage(tmp.canvas,-(bw-W)/2,-(bh-H)/2)}
var cv=$('cv');
function fit(){sync(cur);var s=cur,p=phone(s.c)||s.c.full,w=p?393:box(s.c)[0],h=p?852:box(s.c)[1],st=$('stage'),mw=st.clientWidth-(p?0:24),mh=innerWidth<1100?Math.max(320,innerHeight*.6):Math.max(420,innerHeight-300),k=Math.min(mw/w,A.tall&&!p?2:mh/h,2);cv.style.width=Math.round(w*k)+'px';cv.style.height=Math.round(h*k)+'px';st.classList.toggle('ck',!!(!p||S.round||O.opt.ly));return A.pc?Math.max(Math.min(4,1600/w),k*Math.min(2,devicePixelRatio||1)):k*Math.min(2,devicePixelRatio||1)}
function show(){sync(cur);draw(cv,cur,pos(cur),fit())}
/* 움직임: 처음부터 한 번 보여 주고 고른 장면에서 멈춤 */
function run(){if(!A.anim){show();return}if(matchMedia('(prefers-reduced-motion:reduce)').matches){show();return}var t0=0,me=play={},px=fit();(function f(n){if(play!==me||busy)return;if(n&&!t0)t0=n;var t=t0?(n-t0)/1000:0,E=pos(cur);draw(cv,cur,Math.min(t,cur.c.dur),px);if(t<cur.c.dur)requestAnimationFrame(f);else setTimeout(function(){if(play===me){play=null;show()}},700)})()}
function halt(){play=null}
/* 지금 장면의 문구·사진. 조각 페이지는 Edit_video 의 kit 이라 시각 대신 구간을 받음 */
function scanNow(){var t=pos(cur);return K.scan(cur.c,K.scanA&&/-pieces$/.test(A.key)&&!/^(phone|music|map|calendar)-/.test(A.key)?{a:t,b:t+.002}:t)}
/* 글을 치는 동안에는 그리지 않고 잠깐 멈추면 그림(싸이월드 입력 렉, 사용자 요청) */
var tl,sl;function typing(){var a=document.activeElement;return!!a&&(a.tagName==='TEXTAREA'||a.tagName==='INPUT'&&/^(text|number|search)$/.test(a.type))}
function later(){var ty=typing();halt();clearTimeout(tl);clearTimeout(sl);if(ty)sl=setTimeout(function(){if(!play&&!busy)show()},220);else show();
  tl=setTimeout(function(){thumbs();emo().then(function(){if(!play&&!busy)show()})},ty?1100:400)}
/* 화면 목록 */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);var s=e.target.s;draw(e.target,s,pos(s),phone(s.c)||s.c.full?.55:A.pc?Math.min(2,360/box(s.c)[0]):.9);sync(cur)}})},{rootMargin:'150px'});
function thumbs(){[].forEach.call(document.querySelectorAll('.sc-list canvas'),function(c){io.unobserve(c);io.observe(c)})}
function list(){var b=$('list'),g;if(!b)return drop();b.innerHTML='';A.groups.forEach(function(q){b.append(el('h4','',q[0]));g=el('div','sc-grid');b.append(g);ALL.filter(function(s){return s.g===q[0]}).forEach(function(s){var u=el('button',s===cur?'on':''),c=el('canvas');u.type='button';c.width=c.height=2;c.s=s;u.append(c,s.n);u.onclick=function(){if(!busy)pick(s,1)};u.s=s;g.append(u);io.observe(c)})})}
function drop(){var l=el('label','',A.select),q=el('select');q.setAttribute('data-nokeep','');ALL.forEach(function(s){var o=el('option','',s.n);o.value=s.k;q.append(o)});q.value=cur.k;q.onchange=function(){if(!busy)pick(ALL.find(function(s){return s.k===q.value}),1)};l.append(q);$('pick').innerHTML='';$('pick').append(l)}
function pick(s,go){halt();cur=s;S.cur=s.k;keep();[].forEach.call(document.querySelectorAll('.sc-grid button'),function(b){b.classList.toggle('on',b.s===s)});$('nm').textContent=s.n;if(A.pc&&$('saveMp4'))$('saveMp4').hidden=!(s.o.video||s.o.mp4);if($('saveMov'))$('saveMov').hidden=!s.o.mov;opts();fields();if(go)run();else show();emo().then(function(){if(!play&&!busy)show()});if(go&&innerWidth<1100)$('stage').scrollIntoView({behavior:'smooth',block:'nearest'})}
function seg(n,l,v,fn){if(A.dropdown){var lb=el('label','',n),se=el('select');se.setAttribute('data-nokeep','');l.forEach(function(p,i){var o=el('option','',p[1]);o.value=i;o.selected=p[0]===v;se.append(o)});se.onchange=function(){fn(l[+se.value][0])};lb.append(se);return lb}var d=el('div','sc-opt'),g=el('div','sc-seg');d.append(el('span','',n),g);l.forEach(function(p){var b=el('button',p[0]===v?'on':'',p[1]);b.type='button';b.onclick=function(){[].forEach.call(g.children,function(x){x.classList.toggle('on',x===b)});fn(p[0])};g.append(b)});return d}
function opts(){var b=$('opts');b.innerHTML='';sync(cur);
  ((cur.c.shown?cur.c.shown():cur.c.opts)||[]).forEach(function(q){if(q.type==='range'){var r=el('label','',q.n),n=el('input');n.type='range';n.min=q.min;n.max=q.max;n.step=q.step;n.value=(S.opt[cur.k]||{})[q.k]==null?q.v:S.opt[cur.k][q.k];n.setAttribute('data-nokeep','');n.oninput=function(){(S.opt[cur.k]=S.opt[cur.k]||{})[q.k]=+n.value;keep();halt();show()};n.onchange=later;r.append(n);b.append(r);return}if(q.type!=='seg'||/동작|방향|손가락|시점 바꾸기/.test(q.n))return;b.append(seg(q.n,q.l,q.k==='mc'&&cur.o.video?((S.opt[cur.k]||{}).mc||''):O.opt[q.k]==null?(q.v==null?'':q.v):O.opt[q.k],function(v){(S.opt[cur.k]=S.opt[cur.k]||{})[q.k]=v;keep();fields();later()}))});
  if(cur.o.video||cur.o.custom||cur.o.still)return;
  var l=el('label','sc-rg','장면 위치 (움직이는 화면의 한 순간 고르기)'),i=el('input');i.type='range';i.min=0;i.max=1000;i.value=pos(cur)/cur.c.dur*1000;i.setAttribute('data-nokeep','');i.oninput=function(){S.pos[cur.k]=+(i.value/1000*cur.c.dur).toFixed(3);keep();halt();show()};i.onchange=function(){fields();later()};l.append(i);b.append(l);
  if(S.pos[cur.k]!=null||S.opt[cur.k]){var z=el('button','ps-ghost','이 화면 설정 처음으로');z.type='button';z.onclick=function(){delete S.pos[cur.k];delete S.opt[cur.k];keep();opts();fields();later()};b.append(z)}}
/* 화면을 그릴 때 만들기만 하고 안 보이는 문구(다른 알림 등)는 칸을 만들지 않음: 바꿔 그려서 달라지는 것만 */
var probe=document.createElement('canvas');
function seen(keys){if(!keys.length||A.fast)return keys;var shot=function(){draw(probe,cur,pos(cur),1);return probe.toDataURL()},base=shot();return keys.filter(function(k){var had=k in S.edit,old=S.edit[k],a,b;S.edit[k]='▇▇▇';a=shot();S.edit[k]=' ';b=a===base?shot():a;if(had)S.edit[k]=old;else delete S.edit[k];return a!==base||b!==base})}
/* 문구·사진: 지금 장면에 보이는 것만 */
function fields(){sync(cur);var u=scanNow(),b=$('texts'),p=$('pics');b.innerHTML='';p.innerHTML='';var tk=cur.o.custom?[]:seen(Object.keys(u.t).filter(function(k){return !(cur.o.hide||[]).includes(u.t[k])&&(!A.only||A.only.includes(u.t[k]))})),pk=cur.o.custom?[]:Object.keys(u.p);
  tk.forEach(function(k){var l=el('label','',u.t[k].length>24?u.t[k].slice(0,24)+'…':u.t[k]),i=el('input');i.value=S.edit[k]!=null?S.edit[k]:u.t[k];i.placeholder='(비움)';i.setAttribute('data-nokeep','');i.oninput=function(){if(i.value===u.t[k])delete S.edit[k];else S.edit[k]=i.value;keep();later()};l.append(i);b.append(l)});
  /* 이름을 따로 정한 칸(SCR.labels) */
  [].forEach.call(b.children,function(l,n){var q=(A.labels||{})[tk[n]];if(q)l.firstChild.textContent=q});
  /* 화면이 정한 켜고 끄는 칸(SCR 화면 옵션 checks) */
  /* [키, 이름, 처음 값, 이 칸이 켜져야 보임] · 글칸은 inputs [키, 이름, 안내, 보이는 조건] */
  var O2=S.opt[cur.k]||{};
  function inputs(){(cur.o.inputs||[]).forEach(function(q){if(q[3]&&!O2[q[3]])return;var l=el('label','bd-sub',q[1]),i=el('input');i.value=O2[q[0]]||'';i.placeholder=q[2];i.setAttribute('data-nokeep','');i.oninput=function(){(S.opt[cur.k]=S.opt[cur.k]||{})[q[0]]=i.value;keep();later()};l.append(i);b.append(l)})}
  (cur.o.checks||[]).forEach(function(q,n){if(q[3]&&!O2[q[3]])return;if(!n)b.append(el('h4','','로그인 창'));var l=el('label','xk'),i=el('input'),v=O2[q[0]];i.type='checkbox';i.checked=v==null?!!q[2]:!!v;i.setAttribute('data-nokeep','');i.onchange=function(){(S.opt[cur.k]=S.opt[cur.k]||{})[q[0]]=i.checked;keep();fields();later()};l.append(i,' '+q[1]);b.append(l)});
  inputs();
  var x=cur.o.extra;if(x&&(S.opt[cur.k]||{})[x.on]){var z=el('button','ps-ghost',x.name);z.type='button';z.onclick=function(){var c=K.clips.find(function(q){return q.id===x.id}),k=el('canvas');halt();fonts.then(function(){draw(k,{c:c,o:{},k:x.id},0,4);k.toBlob(function(f){if(!f)return msg('저장하지 못했어요. 다시 눌러 주세요.');down(f,A.key+'-'+x.id+'.png');show()},'image/png')})};b.append(z)}
  if(!tk.length&&!A.only)b.append(el('p','sc-hint','이 화면에는 바꿀 문구가 없어요.'));
  pk.forEach(function(k){p.append(fileLabel(k,u.p[k]))});
  if(!pk.length&&!cur.o.custom)p.append(el('p','sc-hint','이 화면에는 사진 자리가 없어요.'));
  if(window.SCRP)SCRP({cur:cur,now:function(){return cur},texts:b,S:S,keep:keep,later:later,fields:fields,file:fileLabel,copy:function(a,b){if(!O.img[a])return;O.img[b]=O.img[a];names[b]=names[a];db.then(function(d){if(!d)return;var q=d.transaction('img').objectStore('img').get(a);q.onsuccess=function(){if(q.result)put(b,q.result)}})},drop:function(k){delete O.img[k];put(k)}});
  setTimeout(cards,90);setTimeout(cards,400)}
/* 사진 한 장 넣는 칸. 넣거나 지우면 done(있음) */
var fileNo=0;
function fileLabel(k,name,done,video){var l=el('label','',name),i=el('input');i.type='file';i.accept=video?'image/*,video/*':'image/*';i.id='iPic'+(fileNo++);i.setAttribute('data-nokeep','');i.k=k;i.onchange=function(){var f=i.files&&i.files[0];if(!f){delete O.img[k];put(k);if(done)done(false);later();return}load(f).then(function(c){O.img[k]=c;names[k]=f.name;put(k,{b:f,n:f.name});if(done)done(true);later()},function(){msg('이 사진은 열 수 없어요. JPG나 PNG로 다시 골라 주세요.')})};l.append(i);return l}
/* 전에 넣은 사진을 카드에 다시 보여 줌 */
function cards(){[].forEach.call(document.querySelectorAll('.ps-side .upl'),function(c){var i=c.querySelector('input'),m=i&&O.img[i.k],g=c.querySelector('.upl-th img');if(!m||!g||g.getAttribute('src'))return;var t=el('canvas');t.width=t.height=112;var s=Math.max(112/m.width,112/m.height);t.getContext('2d').drawImage(m,(112-m.width*s)/2,(112-m.height*s)/2,m.width*s,m.height*s);g.src=t.toDataURL();c.querySelector('.upl-th span').hidden=true;c.querySelector('.upl-name').textContent=names[i.k]||'넣은 사진'})}
var db=new Promise(function(r){try{var q=indexedDB.open(KEY,1);q.onupgradeneeded=function(){q.result.createObjectStore('img')};q.onsuccess=function(){r(q.result)};q.onerror=function(){r(null)}}catch(e){r(null)}});
function put(k,v){return db.then(function(d){if(!d)return;var s=d.transaction('img','readwrite').objectStore('img');v?s.put(v,k):s.delete(k)})}
/* 영상도 넣는 칸(싸이월드 미니룸): 영상은 캔버스 한 장으로 두고, 그릴 때 그 순간의 장면을 옮겨 담음. 짧으면 되풀이 */
function loadVideo(f){return new Promise(function(ok,no){var v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.onerror=no;v.onloadeddata=function(){v.onloadeddata=null;var k=Math.min(1,1600/Math.max(v.videoWidth,v.videoHeight)),c=el('canvas');c.width=Math.max(1,v.videoWidth*k);c.height=Math.max(1,v.videoHeight*k);c.getContext('2d').drawImage(v,0,0,c.width,c.height);c.video=v;ok(c)};v.src=URL.createObjectURL(f);v.load()})}
function vids(){return Object.keys(O.img).map(function(k){return O.img[k]}).filter(function(m){return m&&m.video})}
function seekVids(t){return Promise.all(vids().map(function(c){var v=c.video,d=isFinite(v.duration)&&v.duration>0?v.duration:0,at=d?Math.min(t%d,d-.001):0,paint=function(){c.getContext('2d').drawImage(v,0,0,c.width,c.height)};
  if(Math.abs(v.currentTime-at)<.001){paint();return}return new Promise(function(r){var done=function(){clearTimeout(to);v.removeEventListener('seeked',done);paint();r()},to=setTimeout(done,1000);v.addEventListener('seeked',done);v.currentTime=at})}))}
/* 고치는 화면에서도 영상이 흘러가게 */
var vbusy=false;setInterval(function(){if(vbusy||busy||play||document.hidden||!cur||!vids().length||!/^cy-/.test(cur.c.id)||typing())return;vbusy=true;seekVids(Date.now()/1000).then(function(){vbusy=false;if(!busy&&!play&&!typing())show()},function(){vbusy=false})},125);
function load(f){if(/^video\//.test(f.type))return loadVideo(f);return createImageBitmap(f).then(function(b){var k=Math.min(1,1600/Math.max(b.width,b.height)),c=el('canvas'),x;c.width=Math.max(1,b.width*k);c.height=Math.max(1,b.height*k);x=c.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0,c.width,c.height);c.alpha=/png|webp|gif/.test(f.type)&&[[0,0],[c.width-1,0],[0,c.height-1],[c.width-1,c.height-1]].some(function(p){return x.getImageData(p[0],p[1],1,1).data[3]<128});return c})}
/* 공통 설정 */
function common(){var b=$('common');b.innerHTML='';if(A.frame)b.append(seg('인터넷 창 틀',[[false,'숨기기'],[true,'보이기']],S.frame,function(v){S.frame=v;keep();later()}));if(A.pc)return;b.append(seg('화면 모드',[[false,'라이트'],[true,'다크']],S.dark,function(v){S.dark=v;keep();later()}),seg('기본 문구 언어',[['ko','한국어'],['en','English']],S.lang,function(v){S.lang=v;keep();fields();later()}),seg('위쪽 시간·아일랜드·신호',[[false,'보이기'],[true,'숨기기']],S.nobar,function(v){S.nobar=v;keep();later()}),seg('화면 모서리',[[false,'각지게'],[true,'아이폰처럼 둥글게']],S.round,function(v){S.round=v;keep();later()}))}
/* 아이폰 이모지 글꼴은 쓰는 글자만 받아 온다 */
function emo(){if(K.APPLE)return Promise.resolve();sync(cur);var u=scanNow(),x=Object.keys(u.t).map(function(k){return S.edit[k]!=null?S.edit[k]:u.t[k]}).join('');return Promise.race([document.fonts.load('17px Emj',x||'가').catch(function(){}),new Promise(function(r){setTimeout(r,12000)})])}
var pvInfo=null,clipPreview;function msg(s){$('msg').textContent=s||'';if(pvInfo&&s)pvInfo.textContent=s}
function down(b,n,seen){var a=el('a');a.spvDone=seen;a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4)}
var fonts=Promise.race([Promise.all([400,500,600,700,800,900].map(function(w){return document.fonts.load(w+' 17px Pretendard','가A').catch(function(){})})),new Promise(function(r){setTimeout(r,8000)})]);
$('savePng').onclick=function(){var b=this;if(busy)return;b.disabled=true;halt();msg('저장 중…');fonts.then(emo).then(function(){var c=el('canvas');draw(c,cur,pos(cur),phone(cur.c)||cur.c.full?3:Math.min(4,2400/box(cur.c)[0],A.tall?Math.sqrt(16e6/(box(cur.c)[0]*box(cur.c)[1])):4));c.toBlob(function(f){b.disabled=false;if(!f)return msg('저장하지 못했어요. 다시 눌러 주세요.');down(f,A.key+'-'+cur.c.id+'.png');msg('PNG로 저장했어요. ('+c.width+'×'+c.height+')');show()},'image/png')})};
$('reset').onclick=function(){if(!confirm('바꾼 문구와 사진, 설정을 모두 처음으로 되돌릴까요?'))return;var k=S.cur;S=JSON.parse(JSON.stringify(DEF));S.cur=k;Object.keys(O.img).forEach(function(q){delete O.img[q];put(q)});keep();common();opts();fields();later()};
if($('replay'))$('replay').onclick=run;
if($('saveMp4')){var encode=async function(sp){if(busy)return;halt();var me=sp||cur,c=me.c,p=phone(c)||c.full,px=p?1080/393:A.pc?Math.min(4,1920/box(c)[0],1080/box(c)[1]):Math.min(4,1080/Math.min(393,box(c)[0]||393),1920/box(c)[0]),k=el('canvas'),fps=me.o.fps||60,keepDur=c.dur,enc,bad,i,n;
  if(!window.VideoEncoder)return msg('이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어 주세요.');busy=true;$('saveMp4').disabled=true;await fonts;await emo();
  if(window.Mp4Muxer===undefined)await new Promise(function(r){var q=el('script');q.src='../view/lib/ios/mp4-muxer.min.js';q.onload=q.onerror=r;document.body.append(q)});
  if(c.plan){me.vid=1;sync(me);c.dur=c.plan()}else if(me.o.mp4)me.vid=1;n=Math.round((c.dur+.6)*fps);
  try{var bg=me.o.solid?undefined:A.pc?'#ffffff':p&&!S.round&&O.opt.bg!=='x'?'#000000':S.bg;draw(k,me,0,px,bg);var W=k.width&~1,H=k.height&~1,o=el('canvas');o.width=W;o.height=H;var x=o.getContext('2d'),cfg={codec:'avc1.640033',width:W,height:H,bitrate:18e6,framerate:fps,latencyMode:'quality'};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw new Error('mp4');
    var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:fps},fastStart:'in-memory'});enc=new VideoEncoder({output:function(a,b){mux.addVideoChunk(a,b)},error:function(e){bad=e}});enc.configure(cfg);
    for(i=0;i<n;i++){if(bad)throw bad;if(vids().length)await seekVids(i/fps);draw(k,me,Math.min(c.dur,i/fps),px,bg);x.drawImage(k,0,0);var f=new VideoFrame(o,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(f,{keyFrame:i%fps===0});f.close();if(i%4===0)msg('영상 저장 중 '+Math.round(i/n*100)+'%');do{await new Promise(function(r){setTimeout(r,0)})}while(enc.encodeQueueSize>6&&!bad)}
    await enc.flush();if(bad)throw bad;mux.finalize();down(new Blob([mux.target.buffer],{type:'video/mp4'}),A.key+'-'+c.id+'.mp4',me.o.video?1:0);msg('영상을 저장했어요.'+(bg==='#00ff00'?' 배경은 초록색이에요.':''))}
  catch(e){msg(e.message==='mp4'?'이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어 주세요.':'저장하지 못했어요. 다시 눌러 주세요.')}
  if(enc&&enc.state!=='closed')enc.close();me.vid=0;c.dur=keepDur;busy=false;$('saveMp4').disabled=false;show()}
  /* 투명 배경 MOV(ProRes 4444). 브라우저가 틀 수 없어서 저장 전 미리보기는 우리 창에서 */
  async function mov(sp){if(busy)return;var me=sp||cur,c=me.c,keepDur=c.dur,px=A.pc?Math.min(4,1080/box(c)[0],1920/box(c)[1]):Math.min(4,1080/Math.min(393,box(c)[0])),k=el('canvas'),fps=30,i,n,clear=me.film?'none':undefined;busy=true;await fonts;await emo();
    if(!window.ProResMov)await new Promise(function(r){var q=el('script');q.src='../motion/ios/prores.js?v=1';q.onload=q.onerror=r;document.body.append(q)});
    try{me.vid=1;if(c.plan){sync(me);c.dur=c.plan()}n=Math.round((c.dur+.6)*fps);draw(k,me,0,px,clear);var m=new ProResMov(k.width,k.height,fps),x=k.getContext('2d');for(i=0;i<n;i++){draw(k,me,Math.min(c.dur,i/fps),px,clear);m.add(x.getImageData(0,0,k.width,k.height).data);if(i%3===0){msg('영상 저장 중 '+Math.round(i/n*100)+'%');await new Promise(function(r){setTimeout(r,0)})}}down(m.finish(),A.key+'-'+c.id+'.mov',1);msg('MOV로 저장했어요. 배경은 투명해요.')}
    catch(e){msg('저장하지 못했어요. 다시 눌러 주세요.')}me.vid=0;c.dur=keepDur;busy=false;show()}
  function movPreview(){var me=cur,c=me.c,raf=0,t0=0,box=el('div','bd-pv'),card=el('div','bd-pv-card'),cv2=el('canvas'),info=el('p','bd-pv-info','투명 배경 MOV'),bar=el('div','bd-pv-bar'),x=el('button','','닫기'),ok=el('button','on','저장');halt();
    cv2.style.background='conic-gradient(#e3e5ea 25%,#f6f7f9 0 50%,#e3e5ea 0 75%,#f6f7f9 0) 0 0/22px 22px';
    function step(n){t0=t0||n;var t=((n-t0)/1000)%(c.dur+.6);me.vid=1;try{draw(cv2,me,Math.min(t,c.dur),2)}finally{me.vid=0}raf=requestAnimationFrame(step)}
    function close(){cancelAnimationFrame(raf);box.remove();pvInfo=null;show()}
    x.type=ok.type='button';x.onclick=function(){if(!busy)close()};ok.onclick=async function(){if(busy)return;cancelAnimationFrame(raf);ok.disabled=x.disabled=true;pvInfo=info;await mov();close()};
    bar.append(x,ok);card.append(cv2,info,bar);box.append(card);document.body.append(box);raf=requestAnimationFrame(step)}
  if($('saveMov'))$('saveMov').onclick=function(){if(!busy)fonts.then(movPreview)};
  /* 버디버디: 저장 전에 미리보기 창에서 빠르기를 고름(사용자 요청) */
  function preview(sp){var me=sp&&sp.c?sp:cur,c=me.c,keepDur=c.dur,raf=0,t0=0,pv=el('div','bd-pv'),card=el('div','bd-pv-card'),cv2=el('canvas'),info=el('p','bd-pv-info'),g=el('div','sc-seg'),bar=el('div','bd-pv-bar'),x=el('button','','닫기'),ok=el('button','on',matchMedia('(hover:none) and (pointer:coarse)').matches?'영상 만들기':'영상 저장') /* 폰은 만든 뒤 save-preview 창에서 저장 */,w=box(c)[0],dur=0;
    var O2=S.opt[me.k]=S.opt[me.k]||{};halt();
    /* 버디버디는 투명 배경 MOV 가 기본, MP4 도 고를 수 있음(사용자 요청) */
    var fm=el('div','sc-seg'),fmt=A.key==='buddy'?'mov':'mp4',clear=function(){return fmt==='mov'},
      checker=function(){cv2.style.background=clear()?'conic-gradient(#e3e5ea 25%,#f6f7f9 0 50%,#e3e5ea 0 75%,#f6f7f9 0) 0 0/22px 22px':''};
    [['mov','MOV 투명'],['mp4','MP4']].forEach(function(p){var b=el('button',fmt===p[0]?'on':'',p[1]);b.type='button';b.onclick=function(){if(busy)return;fmt=p[0];[].forEach.call(fm.children,function(q){q.classList.toggle('on',q===b)});checker()};fm.append(b)});checker();
    function plan(){me.vid=1;sync(me);dur=c.plan();c.dur=dur;me.vid=0;t0=0;info.textContent='영상 길이 약 '+dur.toFixed(1)+'초'}
    function step(n){t0=t0||n;var t=((n-t0)/1000)%(dur+.6);me.vid=1;try{draw(cv2,me,Math.min(t,dur),Math.min(2.4,720/w),clear()&&me.film?'none':undefined)}finally{me.vid=0}raf=requestAnimationFrame(step)}
    function play(){cancelAnimationFrame(raf);plan();raf=requestAnimationFrame(step)}
    function close(){cancelAnimationFrame(raf);pv.remove();pvInfo=null;c.dur=keepDur;show()}
    [['slow','느리게'],['mid','보통'],['fast','빠르게']].forEach(function(p){var b=el('button',(O2.spd||'mid')===p[0]?'on':'',p[1]);b.type='button';b.onclick=function(){if(busy)return;O2.spd=p[0];keep();[].forEach.call(g.children,function(q){q.classList.toggle('on',q===b)});play()};g.append(b)});
    x.type=ok.type='button';x.onclick=function(){if(!busy)close()};ok.onclick=async function(){if(busy)return;cancelAnimationFrame(raf);ok.disabled=x.disabled=true;pvInfo=info;c.dur=keepDur;await(clear()?mov(me):encode(me));close()};
    bar.append(x,ok);card.append(cv2,info,el('span','bd-pv-t',c.id==='bd-main-open'?'스크롤 빠르기':'속도'),g);if(A.key==='buddy')card.append(el('span','bd-pv-t','파일'),fm);card.append(bar);pv.append(card);document.body.append(pv);play()}
  clipPreview=preview;$('saveMp4').onclick=function(){if(busy)return;if(cur.o.video)fonts.then(preview);else encode()}}
addEventListener('resize',function(){if(!play&&cur)show()});
/* 그림을 늦게 받는 앱(조각): 다 받으면 다시 그림 */
if(window.PREADY)PREADY.then(function(){fields();thumbs();run()});
window.IOS26={ALL:ALL,draw:draw,pick:pick,S:S,clip:function(s){if($('saveMp4')&&!busy)fonts.then(function(){clipPreview(s)})}};
cur=ALL.find(function(s){return s.k===S.cur})||ALL[0];common();list();pick(cur);
fonts.then(function(){thumbs();run()});
db.then(function(d){if(!d)return;var q=d.transaction('img').objectStore('img').openCursor(),w=[];q.onsuccess=function(){var c=q.result;if(c){w.push([c.key,c.value]);c.continue()}else if(w.length)Promise.all(w.map(function(p){names[p[0]]=p[1].n;return load(p[1].b).then(function(v){O.img[p[0]]=v},function(){})})).then(function(){fields();later()})}});
})();
