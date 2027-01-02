/* 화면마다 페이지가 따로인 앱의 '화면' 탭(그림 카드로 화면 고르기)과 '영상' 탭(사용자 요청): 화면을 담아 순서대로 이어붙여 저장.
   다른 화면은 그 페이지를 안 보이는 틀(iframe, ?pf=1)로 열어 저장해 둔 그대로 그려 온다. 탭은 페이지가 만든 탭 줄(.ps-seg)의 맨 앞·맨 뒤에 나중에 끼운다.
   틀 안에서는 PFOPEN(id) → {sec, frame(t) → 캔버스} 만 내놓음. window.PF(id) → view 그림(VW.pf) → 카카오(KV) → iOS(IOS26) → html2canvas 사진 순으로 씀.
   새 앱은 APPS 에 [키, 이름, 페이지, 화면 번호]를 더하고, 카드 그림은 node thumbs/make.js 로 만든다(thumbs/). */
(function(){
var sleep=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
var fontsReady=function(){return Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),sleep(2500)])};
if(/[?&]pf=1/.test(location.search)){
  /* 다 쓴 틀의 캔버스는 바로 비움(아이폰은 캔버스 메모리가 모자라면 까맣게만 그림) */
  var made=[],ce=document.createElement;document.createElement=function(n){var e=ce.apply(document,arguments);if(/^canvas$/i.test(n))made.push(e);return e};
  window.PFFREE=function(){made.concat([].slice.call(document.querySelectorAll('canvas'))).forEach(function(c){try{c.width=c.height=0}catch(e){}});made=[]};
  window.PFOPEN=async function(id){
    if(window.PREADY)await window.PREADY;await fontsReady();
    if(window.PF){await sleep(500);return window.PF(id)}
    if(document.querySelector('script[data-v]')){for(var w=0;w<150&&!window.VIEW_OK;w++)await sleep(100);if(window.VIEW_OK&&VW.pf){await sleep(900);return VW.pf()}}
    if(window.KV){var c=document.createElement('canvas'),x=c.getContext('2d');c.width=886;c.height=1822;await sleep(400);
      var shot=function(an){KV.anim=an;KV.frame(x,'#fff');KV.anim=null;return c},q=window.PFV&&window.PFV();
      if(!q||q.err){return{sec:2.5,frame:function(){return shot(null)}}}
      if(q.ready)await q.ready;var m=q.modes?q.make(true,false):q.picks?q.make(q.pick):q;
      return{sec:m.sec,frame:function(t){return shot(m.anim(Math.min(t,m.sec)))}}}
    if(window.IOS26){var s=IOS26.ALL[+id||0],cv=document.createElement('canvas');await sleep(900);var d=s.c.dur;
      return{sec:d+.6,frame:function(t){s.vid=1;try{IOS26.draw(cv,s,Math.min(t,d),886/393,'#000000')}finally{s.vid=0}return cv}}}
    if(window.html2canvas){await sleep(700);var e=document.querySelector('#cap,#snap,#shot,.ps-frame,.ps-stage>*'),h=await html2canvas(e,{scale:Math.min(4,1080/e.offsetWidth),useCORS:true,backgroundColor:'#fff',logging:false});/* 사진 앱: 누르는 사진 칸·크게 보는 사진의 자리 */var er=e.getBoundingClientRect(),bx=[].map.call(e.querySelectorAll('.portrait image.ph,.row.mem>*'),function(n){var r=n.getBoundingClientRect();return[(r.left-er.left)/er.width,(r.top-er.top)/er.height,r.width/er.width,r.height/er.height]}).filter(function(r){return r[2]>0});return{sec:2.5,box:bx,frame:function(){return h}}}
    throw new Error('pf')};
  return;
}
var B=function(list){return list.map(function(q){return{k:q[0],n:q[1],p:q[2],id:q[3]}})};
var APPS={
  kakao:B([['friends','친구 목록','friends.html'],['profile','상대 프로필','profile.html?who=other'],['myprofile','내 프로필','profile.html?who=me'],['chats','채팅 목록','chats.html'],['chat','채팅방','chat.html'],['voice','보이스톡','call.html?mode=v'],['face','페이스톡','call.html?mode=f']]),
  telegram:B([['list','채팅 목록','list.html'],['chat','대화방','chat.html'],['call','통화','call.html'],['pc','PC','pc.html']]),
  '위챗':B([['chats','채팅','chats.html'],['contacts','대화 상대','contacts.html'],['chat','대화방','chat.html']]),
  bereal:B([['feed0','친구 피드','feed.html',0],['feed1','올려야 볼 수 있는 피드','feed.html',1],['feed2','게시물 자세히','feed.html',2],['time0','잠금 화면 알림','time.html',0],['time1','홈 화면 배너','time.html',1],['time2','2분 카운트다운','time.html',2],['rm0','RealMoji 고르기','realmoji.html',0],['rm1','누가 반응했는지','realmoji.html',1],['cm0','댓글 화면','comments.html',0],['cm1','댓글 쓰기','comments.html',1],['pr0','내 프로필','profile.html',0],['pr1','친구 프로필','profile.html',1],['mem0','추억 달력','memories.html',0],['mem1','그날의 비리얼','memories.html',1],['mem2','올해의 비리얼 모음','memories.html',2]]),
  instagram:B([['home','홈','home.html'],['search','검색','search.html'],['dmlist','DM 목록','dmlist.html'],['post','게시물','post.html'],['comments','댓글','comments.html'],['story','스토리','story.html'],['live','라이브','live.html'],['dm','DM','dm.html'],['videocall','영상 통화','videocall.html'],['reels','릴스','reels.html'],['profile','프로필','profile.html']]),
  facebook:B([['home','홈','home.html'],['post','게시물','facebook-new.html'],['story','스토리','story.html'],['profile','프로필','profile.html'],['dmlist','메신저 목록','dmlist.html'],['dm','메신저 대화방','dm.html']]),
  twitter:B([['timeline','타임라인','timeline.html'],['tweet','트윗 상세','tweet.html'],['profile','프로필','profile.html'],['search','검색','search.html'],['notify','알림','notify.html'],['dm','쪽지','dm.html']]),
  tiktok:B([['feed','피드','tiktok.html'],['comments','댓글','tiktok-comments.html'],['share','공유','share.html'],['search','검색','search.html'],['profile','프로필','profile.html'],['inbox','받은 편지함','inbox.html'],['dm','대화방','dm.html'],['live','라이브','tiktok-live.html']]),
  youtube:B([['home','홈 타임라인','timeline.html'],['channel','채널','channel.html'],['detail','영상 상세','detail.html'],['comments','댓글','comments.html']]),
  'youtube/pc':B([['home','메인 PC','home-pc.html'],['channel','채널 PC','channel-pc.html'],['detail','영상 상세 PC','detail-pc.html']]),
  netflix:B([['main','메인 화면','main.html'],['detail','상세 화면','detail.html'],['player','재생 화면','player.html']]),
  'netflix/pc':B([['profile','프로필 선택 PC','profile-pc.html'],['play','재생바 PC','netflix-playback-pc.html']]),
  music:B([['play','재생','play.html'],['lyrics','가사','lyrics.html'],['home','보관함','music-home.html'],['list','플레이리스트','playlist.html']]),
  soundcloud:B([['search','검색 화면','SoundCloudMain.html'],['play','재생 화면','SoundCloudPlayback.html']]),
  sumone:B([['home','홈','home.html'],['reveal','답변 열기','reveal.html'],['cal','썸로그 달력','cal.html'],['anv','기념일','anv.html']]),
  fromm:B([['list','목록','list.html'],['chats','채팅 목록','chats.html'],['chat','대화방','fromm.html'],['artist','아티스트 프로필','artist.html'],['media','크게 보기','media.html']]),
  bubble:B([['list','채팅 목록','list.html'],['chat','대화방','bubble.html'],['media','크게 보기','media.html'],['box','콘텐츠','box.html'],['profile','아티스트 프로필','profile.html'],['anniv','기념일','anniv.html']]),
  weverse:B([['home','홈','home.html'],['community','커뮤니티','community.html'],['artist','아티스트','artist.html'],['post','게시글','weversepost.html'],['live','라이브','live.html'],['story','스토리','weversestory.html'],['dmlist','DM 목록','dmlist.html'],['dm','DM','weversedm.html']]),
  everytime:B([['board','게시판','board.html'],['post','게시물','post.html'],['dm','쪽지','dm.html']]),
  community:B([['list','카페 게시판','daum-list.html'],['post','카페 게시글','daum-post.html'],['write','카페 글쓰기','daum-write.html']]),
  dcinside:B([['list','갤러리 목록','list.html'],['post','게시글','post.html'],['write','글쓰기','write.html']]),
  '네이버블로그':B([['main','메인','main.html'],['my','내 페이지','myblog.html'],['post','게시글','post1.html']]),
  discord:B([['server','서버 채팅','discord.html'],['dm','DM','dm.html'],['voice','음성·영상 통화','voice.html']]),
  google:B([['search','검색','google search.html'],['robot','로봇이 아닙니다','recaptcha.html']]),
  naver:B([['search','검색 기록','search.html'],['profile','인물 프로필','profile.html']]),
  chatgpt:B([['chat','채팅','chat.html'],['pc','채팅 PC','gpt-pc.html']]),
  postype:B([['main','메인','main.html'],['detail','상세','detail.html'],['search','검색 목록','search.html'],['comments','댓글','comments.html']]),
  pinterest:B([['home','홈','home.html'],['detail','핀 상세','detail.html']]),
  daangn:B([['main','메인','main.html'],['detail','상품 상세','detail.html'],['chat','채팅','chat.html']]),
  webtoon:B([['main','메인','main.html'],['detail','작품 상세','detail.html'],['viewer','뷰어','viewer.html']]),
  gallery:B([['photos','사진','photos.html'],['detail','사진 상세','detail.html']])};
var PATH=decodeURIComponent(location.pathname).split('/'),DIR=PATH[PATH.length-2],FILE=PATH[PATH.length-1],pg=function(s){return s.p.split('?')[0]};
var APP=Object.keys(APPS).filter(function(k){return k.split('/')[0]===DIR&&APPS[k].some(function(s){return pg(s)===FILE})})[0],SCREENS=APPS[APP];
if(!SCREENS)return;
var KEY='pagefilm-'+APP,S={};try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
function keep(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var byKey=function(k){return SCREENS.filter(function(s){return s.k===k})[0]};
/* 담은 것 하나: {k 화면, h 머무는 초, s 담을 때 모습(스냅) 번호, p 누를 사진, m 옆으로 넘기기[-1|1]} */
if(!S.it)S.it=(S.film||[]).map(function(k,i){return{k:k,h:+(S.hold||[])[i]||0}});delete S.film;delete S.hold;
var items=function(){return S.it=S.it.filter(function(q){return byKey(q.k)})},film=function(){return items().map(function(q){return q.k})};
var el=function(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
/* ── 틀 ── */
/* ── 담을 때 모습(사용자 요청: 나중에 그 화면의 사진을 바꿔도 먼저 담은 것은 그대로) ──
   담는 순간 그 화면이 저장해 둔 값(localStorage)과 사진(IndexedDB)을 통째로 복사해 두고, 틀(?pfs=번호)은 그 값을 읽음(nozoom.js). 같은 사진은 한 번만 저장 */
var SN=window.PFSNAP={},LIVE=window.PFLIVE=/^(pf|pagefilm|cc-sig|es-|cursor_size|touch_|kb_sug)/,wait={};
var DBS={gallery:['editsoceur-photos-db'],tiktok:['es_tiktok_list','editsoceur-tt-main'],bubble:['editsoceur-bu-main'],fromm:['editsoceur-fr-main'],weverse:['editsoceur-wv-main'],facebook:['editsoceur-fb-main'],discord:['editsoceur-discord'],instagram:['editsoceur-insta-main','ig_story_list','es_reels_list']};
function rq(r){return new Promise(function(ok,no){r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)}})}
var sdb=null;function snapDb(){return sdb||(sdb=new Promise(function(ok,no){var r=indexedDB.open('pagefilm-snap',1);r.onupgradeneeded=function(){r.result.createObjectStore('s');r.result.createObjectStore('b')};r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)}}))}
/* 있는 저장소만 엶(없으면 만들지 않음) */
function openDb(n){return new Promise(function(ok){var r=indexedDB.open(n);r.onupgradeneeded=function(){r.transaction.abort()};r.onsuccess=function(){ok(r.result)};r.onerror=function(e){e.preventDefault();ok(null)}})}
async function dump(n,pre){var d=await openDb(n),o={};if(!d)return o;try{for(var i=0;i<d.objectStoreNames.length;i++){var s=d.objectStoreNames[i],st=d.transaction(s).objectStore(s),rg=pre?IDBKeyRange.bound(pre,pre+'\uffff'):undefined,a=await Promise.all([rq(st.getAllKeys(rg)),rq(st.getAll(rg))]);o[s]={};a[0].forEach(function(k,j){o[s][k]=a[1][j]})}}finally{d.close()}return o}
async function sign(b){var h=new Uint8Array(await new Blob([b.slice(0,65536),b.slice(Math.max(0,b.size-65536))]).arrayBuffer());if(window.crypto&&crypto.subtle)h=new Uint8Array(await crypto.subtle.digest('SHA-1',h));else{var a=5381,c=0;h.forEach(function(v){a=(a*33^v)>>>0;c=(c*31+v)>>>0});h=[a,c]}return b.size+'-'+[].map.call(h,function(v){return v.toString(16)}).join('.')}
/* 사진은 떼어 내 따로 저장하고 자리에는 표시만 남김 */
async function pack(v,bl){if(v instanceof Blob){var k=await sign(v);bl[k]=v;return{$pf:k,n:v.name,t:v.type}}if(Array.isArray(v)){var a=[];for(var i=0;i<v.length;i++)a.push(await pack(v[i],bl));return a}if(v&&Object.getPrototypeOf(v)===Object.prototype){var o={};for(var q in v)o[q]=await pack(v[q],bl);return o}return v}
function unpack(v,bl){if(Array.isArray(v))return v.map(function(x){return unpack(x,bl)});if(v&&Object.getPrototypeOf(v)===Object.prototype){if(v.$pf){var b=bl[v.$pf];return b&&v.n?new File([b],v.n,{type:v.t}):b}var o={};for(var q in v)o[q]=unpack(v[q],bl);return o}return v}
/* 사진을 뺀 기록만 저장 */
async function putRec(id){var z=SN[id];try{var d=await snapDb();await rq(d.transaction('s','readwrite').objectStore('s').put({ls:z.ls,pk:z.pk,bk:z.bk,th:z.th,sig:z.sig,geo:z.geo,ths:z.ths,own:z.own,op:z.op,tp:z.tp},id))}catch(e){console.warn('담은 화면 저장 실패',e)}}
function capture(it){var id=it.s=APP+':'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),u=new URL(encodeURI(byKey(it.k).p),location.href),page=u.pathname+(/[?&](who|k)=/.test(u.search)?u.search:''),z=SN[id]={ls:{},db:{}};
  var raw=window.LSRAW||function(k){return localStorage.getItem(k)},away=[];
  Object.keys(Object.assign({},window.LSPEND,localStorage)).forEach(function(k){if(LIVE.test(k)||!k.indexOf('ps-keep:')&&k!=='ps-keep:'+page)return;z.ls[k]=raw(k);if(window.LSMARK&&z.ls[k]===LSMARK)away.push(k)});
  return wait[id]=(async function(){var bl={};for(var w of away){var pv=await LSPARKED(w);if(pv===undefined)delete z.ls[w];else z.ls[w]=pv}z.db['ps-keep']=await dump('ps-keep',page+'|');for(var n of DBS[APP]||[])z.db[n]=await dump(n);
    z.pk=await pack(z.db,bl);z.bk=Object.keys(bl);try{var d=await snapDb();for(var h of z.bk){if(await rq(d.transaction('b').objectStore('b').getKey(h))===undefined)await rq(d.transaction('b','readwrite').objectStore('b').put(bl[h],h))}}catch(e){console.warn('담은 사진 저장 실패',e)}await putRec(id)})().catch(function(e){console.error(e)})}
/* 담은 것들을 모두 읽어 둠. 예전에 담은 것은 지금 모습으로 담음 */
async function ready(){await Promise.all(items().map(async function(it){if(it.s&&!SN[it.s]){try{var d=await snapDb(),z=await rq(d.transaction('s').objectStore('s').get(it.s));if(z){var bl={};for(var h of z.bk)bl[h]=await rq(d.transaction('b').objectStore('b').get(h));z.db=unpack(z.pk,bl);SN[it.s]=z}}catch(e){console.error(e)}}
    if(!it.s||!SN[it.s]){capture(it);keep()}await wait[it.s]}))}
/* 안 쓰는 것 지우기 */
async function sweep(){try{var d=await snapDb(),use={},bs={};Object.keys(localStorage).forEach(function(k){if(k.indexOf('pagefilm-')===0)try{(JSON.parse(localStorage.getItem(k)).it||[]).forEach(function(q){use[q.s]=1})}catch(e){}});
    for(var k of await rq(d.transaction('s').objectStore('s').getAllKeys())){if(use[k]){(await rq(d.transaction('s').objectStore('s').get(k))).bk.forEach(function(h){bs[h]=1})}else if(!SN[k])await rq(d.transaction('s','readwrite').objectStore('s').delete(k))}
    for(var i in SN)(SN[i].bk||[]).forEach(function(h){bs[h]=1});for(var b of await rq(d.transaction('b').objectStore('b').getAllKeys()))if(!bs[b]&&!Object.keys(wait).some(function(w){return SN[w]&&!SN[w].bk}))await rq(d.transaction('b','readwrite').objectStore('b').delete(b));
    Object.keys(localStorage).forEach(function(k){var m=/^pfsec:.*?@([^~]+?)~?:[^:]*$/.exec(k);if(m&&!use[m[1]])localStorage.removeItem(k)})}catch(e){console.warn(e)}}
var frames={},line=[],busy=0,MAX=APP==='kakao'?1:2;
function drop(){line=[];busy=0;Object.keys(frames).forEach(function(k){var f=frames[k].f;try{f.contentWindow.PFFREE&&f.contentWindow.PFFREE()}catch(e){}f.remove()});frames={}}
function next(){while(busy<MAX&&line.length){busy++;line.shift()()}}
/* id: 화면@담은 번호~ (~ 는 over)
   over: 아래에서 올라오는 창으로 쓸 때(뒤 화면이 비치게 높이를 줄이고 바탕을 비움) */
function load(id){if(frames[id])return frames[id].p;var over=/~$/.test(id),at=id.replace('~','').split('@'),s=byKey(at[0]),sn=at[1],f=document.createElement('iframe'),o=frames[id]={f:f};
  f.setAttribute('aria-hidden','true');f.tabIndex=-1;f.style.cssText='position:fixed;left:-20000px;top:0;width:1200px;height:900px;border:0';
  return o.p=new Promise(function(ok,no){line.push(function(){if(frames[id]!==o)return;
    var who=null,end=function(fn,v){clearTimeout(t);if(frames[id]===o){busy--;next()}fn(v)},t=setTimeout(function(){end(no,new Error('timeout'))},40000);try{who=localStorage.getItem('kakao_profile_who')}catch(e){}
    f.onload=async function(){try{for(var i=0;i<100&&!f.contentWindow.PFOPEN;i++)await sleep(100);var r=await f.contentWindow.PFOPEN(s.id);await note(sn,r);if(APP==='music'){var bg=f.contentDocument.getElementById('iBig');r.big=!!bg&&bg.value==='1'}
        /* 내 프로필을 열어도 프로필 화면에서 고르던 것은 그대로 */if(APP==='kakao'&&who!==null)localStorage.setItem('kakao_profile_who',who);end(ok,r)}catch(e){end(no,e)}};
    f.src=encodeURI(s.p)+(s.p.indexOf('?')<0?'?':'&')+'pf=1'+(over?'&pfover=1':'')+(sn&&SN[sn]?'&pfs='+encodeURIComponent(sn):'');document.body.append(f)});next()})}
function sqr(m){var p=el('canvas'),g=p.getContext('2d');p.width=p.height=96;g.fillStyle='#e5e5ea';g.fillRect(0,0,96,96);if(m){var w=m.naturalWidth||m.width,h=m.naturalHeight||m.height,k=Math.max(96/w,96/h);g.drawImage(m,48-w*k/2,48-h*k/2,w*k,h*k)}return p.toDataURL('image/jpeg',.8)}
/* 담은 화면의 작은 그림과 지문(처음·가운데·끝 모습이 같으면 같은 화면으로 침) */
async function note(sn,r){var z=SN[sn],f=await r.frame(0);if(z&&r.people&&!z.ppl){var P0=r.people();for(var pi=0;pi<40&&P0.some(function(q){return q.img&&!r.pic(q.img)});pi++)await sleep(50);z.ppl=P0.map(function(q){return{n:q.n,t:sqr(q.img&&r.pic(q.img))}});if(z.sig)await putRec(sn)}if(!z||z.sig)return;var w=f.width,h=f.height,pic=function(s,n,q){var c=el('canvas');c.width=n;c.height=Math.round(n*h/w);var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(s,0,0,c.width,c.height);return c.toDataURL('image/jpeg',q)};
  z.th=pic(f,w>h?240:160,.8);var t=pic(f,48,.9);for(var u of[.5,1])t+=pic(await r.frame(r.sec*u),48,.9);await r.frame(0);
  var a=5381,b=0;for(var i=0;i<t.length;i++){var c=t.charCodeAt(i);a=(a*33^c)>>>0;b=(b*31+c)>>>0}z.sig=a.toString(36)+b.toString(36)+Math.round(r.sec*10);
  var sq=function(m){var p=el('canvas'),g=p.getContext('2d');p.width=p.height=96;if(m){var k=Math.max(96/m.naturalWidth,96/m.naturalHeight);g.drawImage(m,48-m.naturalWidth*k/2,48-m.naturalHeight*k/2,m.naturalWidth*k,m.naturalHeight*k)}return p.toDataURL('image/jpeg',.8)};
  /* 8×8 로 줄인 색: 사진 상세에 넣은 사진이 '사진'에도 있으면 그 칸을 누르게 */var px=function(m){if(!m)return null;var p=el('canvas'),g=p.getContext('2d');p.width=p.height=64;g.drawImage(m,0,0,64,64);var q=el('canvas'),y=q.getContext('2d');q.width=q.height=8;y.imageSmoothingQuality='high';y.drawImage(p,0,0,8,8);return[].slice.call(y.getImageData(0,0,8,8).data)};
  if(r.own){z.own=sq(r.own);z.op=px(r.own)}if(r.geo){z.geo=r.geo;z.ths=[];z.tp=[];for(var n=0;n<r.geo.n;n++){z.ths.push(sq(r.im(n)));z.tp.push(px(r.im(n)))}}
  await putRec(sn)}
/* ── 화면마다 원래 몇 초인지(사용자 요청): 담은 화면을 안 보이는 틀로 한 번 열어 재고 이 기기에 적어 둠. 그 화면을 고치면 다시 잼 ── */
var PVON=false,turn=0;
function sk(id){var v='';try{v=localStorage.getItem('es-scroll-speed')||'mid'}catch(e){}return'pfsec:'+APP+':'+id+':'+v}
function secOf(id){try{return+localStorage.getItem(sk(id))||0}catch(e){return 0}}
function setSec(id,v){try{localStorage.setItem(sk(id),v)}catch(e){}}
function stale(e){if(!e.isTrusted||!e.target.closest||e.target.closest('.pf,.pf-pv,.ps-seg'))return;var h='pfsec:'+APP+':'+curKey();try{Object.keys(localStorage).forEach(function(k){if(k.indexOf(h+':')===0||k.indexOf(h+'~:')===0)localStorage.removeItem(k)})}catch(x){}}
['input','change','click'].forEach(function(n){document.addEventListener(n,stale,true)});
/* DM 다음의 영상 통화는 '전화 거는 중'만큼 길어짐 */
function extra(i){var L=film();return APP==='instagram'&&L[i]==='videocall'&&L[i-1]==='dm'?3.2:0}
function free(id){var o=frames[id];if(!o)return;try{o.f.contentWindow.PFFREE&&o.f.contentWindow.PFFREE()}catch(e){}o.f.remove();delete frames[id]}
/* 담은 순서대로 [틀 이름 또는 '' (돌아온 화면)] */
function sigs(){return items().map(function(q,i){return SN[q.s]&&SN[q.s].sig||'?'+i})}
function slots(){var I=items();return moves(film(),sigs()).map(function(m,i){return m.same>=0?'':I[i].k+(I[i].s?'@'+I[i].s:'')+(i&&m.kind==='sheet'&&!m.back?'~':'')})}
async function measure(done){var me=++turn;drop();await ready();if(me!==turn||PVON)return;done();var L=slots().filter(function(id,i,a){var z=SN[(id.replace('~','').split('@'))[1]];return id&&(!secOf(id)||z&&(!z.sig||APP==='instagram'&&/^home/.test(id)&&!z.ppl))&&a.indexOf(id)===i});
  async function work(){while(L.length&&me===turn&&!PVON){var id=L.shift();try{var r=await load(id);if(me!==turn||PVON)return;setSec(id,r.sec)}catch(e){console.error(e);if(me!==turn||PVON)return}free(id);done()}}
  for(var i=0;i<MAX;i++)work()}
/* ── 편집칸 ── */
var box=el('div','pf'),menu=el('div','pf');
var css=el('style');css.textContent='.pf h4{margin:14px 0 8px;font-size:14px}.pf .pf-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.pf .pf-grid button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 4px;border:0;border-radius:12px;background:#f5f6f8;font:inherit;font-size:12px;font-weight:700;color:#222;cursor:pointer}.pf .pf-grid{gap:10px}.pf .pf-grid button{border:2px solid transparent;border-radius:14px;line-height:1.3;word-break:keep-all}.pf .pf-grid button.on{border-color:#e8457a;background:#fff0f5;color:#e8457a}.pf .pf-grid img{display:block;width:100%;height:112px;object-fit:contain}.ps-side .pf-off:not(#_):not(#__):not(#___){display:none!important}.pf{padding:0 0 4px}.pf .pf-card{background:#f7f8fa}.ps-side .pf .pf-card label:not(#_):not(#__):not(#___){display:flex!important;flex-direction:row!important;align-items:center;gap:10px!important;width:auto;margin:8px 0 0!important;padding:0!important;white-space:nowrap;font-size:13px!important}.ps-side .pf .pf-card label input:not(#_):not(#__):not(#___){flex:1 1 0!important;width:auto!important;min-width:0;height:42px!important;margin:0!important;padding:0 12px!important;border:0!important;border-radius:12px!important;background:#fff!important;font-size:16px!important}.pf .pf-card{background:#f5f6f8;border-radius:14px;padding:10px 12px;margin:0 0 8px}.pf .pf-card b{display:block;font-size:13px;margin-bottom:8px}.pf .pf-ops{display:flex;gap:8px}.pf .pf-ops button{flex:1;height:38px;border:0;border-radius:10px;background:#fff;font:inherit;font-weight:700;cursor:pointer;color:#222}.pf .pf-ops button.x{background:#fde8ef;color:#d4285f}.pf .pf-card label{display:flex;align-items:center;gap:10px;margin-top:8px;font-size:13px;font-weight:700}.pf .pf-card input{flex:1;min-width:0;height:38px;border:0;border-radius:10px;padding:0 10px;font:inherit;background:#fff}.pf .pf-card select{flex:1;height:38px;border:0;border-radius:10px;font:inherit;background:#fff}.pf .pf-hint{font-size:12px;color:#8a8f98}.pf .pf-go{width:100%;height:52px;border:0;border-radius:14px;background:#e8457a;color:#fff;font:inherit;font-size:16px;font-weight:700;cursor:pointer;margin-top:10px}.pf .pf-go:disabled{opacity:.4}'
  +'.pf-pv{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.75)}.pf-pv>div{width:min(420px,100%);max-height:100%;overflow:auto;padding:14px;border-radius:18px;background:#fff}.pf-pv canvas{display:block;margin:0 auto;max-width:100%;height:auto;max-height:56vh}.pf-pv p{margin:8px 0;text-align:center;font-size:13px;color:#6f6f76}.pf-pv .r{display:flex;gap:8px;margin-top:8px}.pf-pv button{flex:1;height:46px;border:0;border-radius:14px;font:inherit;font-weight:700;background:#f2f3f5;color:#222;cursor:pointer}.pf-pv button.on{background:#e8457a;color:#fff}';
css.textContent+='.pf .pf-hd{display:flex;align-items:center;gap:10px;margin-bottom:8px}.pf .pf-hd b{margin:0}.pf .pf-hd img{width:38px;height:54px;object-fit:cover;object-position:top;border-radius:8px;background:#fff}.pf .pf-ops button{white-space:nowrap}.pf .pf-ops button:disabled{opacity:.4}.pf h5{margin:12px 0 6px;font-size:13px;font-weight:600;color:#50555e}.pf .pf-pick{display:flex;gap:6px;overflow-x:auto;padding-bottom:8px}.pf .pf-pick img{flex:none;box-sizing:border-box;width:56px;height:56px;object-fit:cover;border-radius:10px;border:3px solid transparent;background:#fff}.pf .pf-pick img.on{border-color:#e8457a}.pf .pf-who button{flex:none;width:68px;padding:0;border:0;background:none;font:inherit;font-size:12px;color:#50555e;cursor:pointer}.pf .pf-who img{display:block;margin:0 auto 4px;border-radius:50%}.pf .pf-who span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pf .pf-who button.on{color:#e8457a;font-weight:700}.pf .pf-who button.on img{border-color:#e8457a}';document.head.append(css);
/* ── 카드 그림: 미리 만든 그림(thumbs/), 이 기기에서 고친 화면은 고친 모습 ── */
var ROOT=(document.currentScript&&document.currentScript.src||'').replace(/pagefilm\.js.*$/,''),TH='pfth:'+APP+':',dirty=false;
function curKey(){var L=SCREENS.filter(function(s){return pg(s)===FILE});if(L.length<2)return L[0].k;
  if(APP==='kakao'){var w=null;try{w=localStorage.getItem('kakao_profile_who')}catch(e){}if(FILE==='profile.html')return w==='me'?'myprofile':'profile';
    var on=[].filter.call(document.querySelectorAll('.ps-seg button'),function(b){return b.textContent==='페이스톡'&&b.classList.contains('on')})[0];return on||/mode=f/.test(location.search)?'face':'voice'}
  return L[0].k}
function grab(){if(!dirty||APP==='bereal')return;try{var c=document.querySelector('#vwCv,.ps-stage canvas');if(!c||!c.width||c.width<50)return;var w=c.width,h=w<c.height?Math.min(c.height,w*808/393):Math.min(c.height,w*.63),o=el('canvas');o.width=w<c.height?160:240;o.height=Math.round(o.width*h/w);
  var x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,o.width,o.height);x.drawImage(c,0,0,w,h,0,0,o.width,o.height);localStorage.setItem(TH+curKey(),o.toDataURL('image/jpeg',.8));dirty=false}catch(e){}}
['input','change'].forEach(function(n){document.addEventListener(n,function(e){if(e.isTrusted&&!(e.target.closest&&e.target.closest('.pf')))dirty=true},true)});
addEventListener('pagehide',grab);
/* 뒤로 가기로 되살아난 화면은 옛 목록을 들고 있으니 다시 읽음 */addEventListener('pageshow',function(e){if(e.persisted)location.reload()});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(b&&b.closest('.ps-side')&&(b.id==='reset'||/초기화/.test(b.textContent)))setTimeout(function(){dirty=true},0);else if(b&&b.closest('.ops'))dirty=true},true);
function thumb(k){var i=el('img'),v=null;i.alt='';i.draggable=false;try{v=localStorage.getItem(TH+k)}catch(e){}i.src=v||ROOT+'thumbs/'+encodeURIComponent(APP.replace('/','-'))+'-'+k+'.webp?v=1';return i}
/* ── 화면 탭 ── */
function screens(){grab();menu.innerHTML='';var g=el('div','pf-grid'),me=curKey();menu.append(g);
  SCREENS.forEach(function(s){var b=el('button',s.k===me?'on':'');b.type='button';b.append(thumb(s.k),s.n);b.onclick=function(){if(s.k!==me)location.href=encodeURI(s.p)};g.append(b)})}
/* ── 영상 탭 ── */
function render(){grab();box.innerHTML='';
  box.append(el('h4','','화면 담기'));var grid=el('div','pf-grid');box.append(grid);
  SCREENS.forEach(function(s){var b=el('button');b.type='button';b.append(thumb(s.k),'+ '+s.n);b.onclick=function(){var it={k:s.k,h:0};capture(it);items().push(it);keep();list()};grid.append(b)});
  var rest=el('div');box.append(rest);
  var heads=[],fills=[];
  function names(){var q=slots(),G=APP==='gallery'?gal(film(),items(),function(i){var z=SN[items()[i].s];return z&&z.geo}):APP==='instagram'&&crowd(film(),items(),function(i){var z=SN[items()[i].s];return z&&z.ppl});fills.forEach(function(f){f(G)});film().forEach(function(k,i){var v=q[i]?secOf(q[i]):1.2;if(q[i]&&v)v+=extra(i);if(G&&G[i]&&G[i].sec)v=G[i].sec;if(heads[i])heads[i].textContent=(i+1)+'. '+byKey(k).n+(v?' · 기본 '+Math.round(v/(S.spd||1)*10)/10+'초':'')})}
  function list(){var L=film();heads=[];fills=[];rest.innerHTML='';rest.append(el('h4','','영상 순서 ('+L.length+')'));
    L.forEach(function(k,i){var d=el('div','pf-card'),ops=el('div','pf-ops');[['u','↑'],['d','↓'],['r','다시 담기'],['x','✕ 삭제']].forEach(function(a){var x=el('button',a[0]==='x'?'x':'',a[1]);x.type='button';
        x.onclick=function(){var n=items();if(a[0]==='x')n.splice(i,1);else if(a[0]==='r')capture(n[i]);else{var j=a[0]==='u'?i-1:i+1;if(j<0||j>=n.length)return;var t=n[i];n[i]=n[j];n[j]=t}keep();list()};ops.append(x)});
      var hd=el('div','pf-hd'),pi=el('img'),it=items()[i];pi.alt='';fills.push(function(){var z=SN[it.s];pi.src=z&&z.th||thumb(k).src});hd.append(pi,heads[i]=el('b'));d.append(hd,ops);{const hl=el('label','','머무는 시간(초)'),hs=el('input');hs.type='text';hs.inputMode='decimal';hs.autocomplete='off';hs.placeholder='0';hs.setAttribute('data-nokeep','');hs.value=it.h||'';hs.oninput=function(){const t=hs.value.replace(/[^\d.]/g,'');if(t!==hs.value)hs.value=t;it.h=Math.min(600,parseFloat(t)||0);keep()};hl.append(hs);d.append(hl)};if(APP==='gallery'&&k==='detail')picker(d,it,i);if(APP==='instagram'&&k==='story'&&L[i-1]==='home')person(d,it,i);rest.append(d)});
    rest.append(el('p','pf-hint',L.length?'담을 때 모습 그대로, 위 순서대로 이어져요.':'화면을 눌러 담아 주세요.'));
    var go=el('button','pf-go','영상 저장');go.type='button';go.disabled=!L.length;go.onclick=preview;if(!saver())rest.append(go);names();measure(names);clearTimeout(sweep.t);sweep.t=setTimeout(sweep,4000)}
  /* 사진 상세(사용자 요청): 앞의 '사진'에서 누를 사진을 고르고, 들어간 뒤 왼쪽·오른쪽으로 넘김. 고르지 않으면 사진 상세에 넣은 사진 */
  function picker(d,it,i){var w=el('div'),sig='';d.append(w);
    fills.push(function(G){var g=G&&G[i],z=g&&g.from>=0&&SN[items()[g.from].s],T=z&&z.ths;if(!T||!T.length){w.innerHTML='';sig='';return}
      var me=JSON.stringify([it.p,it.m,g.list,SN[it.s]&&SN[it.s].own?1:0,items()[g.from].s]);if(me===sig)return;sig=me;var sx=w.firstChild&&w.firstChild.nextSibling?w.firstChild.nextSibling.scrollLeft:0;w.innerHTML='';
      var strip=function(name){var r=el('div','pf-pick');w.append(el('h5','',name),r);return r},pic=function(u,on){var m=el('img',on?'on':'');m.alt='';m.src=u;return m};
      if(film()[i-1]==='photos'){var r=strip('누를 사진');T.forEach(function(u,n){var m=pic(u,it.p===n);m.onclick=function(){it.p=it.p===n?null:n;keep();names()};r.append(m)});r.scrollLeft=sx}
      var s=strip('옆으로 넘기기');g.list.forEach(function(n,j){s.append(pic(j||it.p!=null&&film()[i-1]==='photos'?T[n]:SN[it.s]&&SN[it.s].own||T[n]))});
      var o=el('div','pf-ops'),last=g.list[g.list.length-1];[['‹ 왼쪽',-1],['오른쪽 ›',1],['✕ 지우기',0]].forEach(function(a){var b=el('button',a[1]?'':'x',a[0]);b.type='button';b.disabled=a[1]?last+a[1]<0||last+a[1]>=T.length:!(it.m||[]).length;b.onclick=function(){it.m=(it.m||[]).slice();if(a[1])it.m.push(a[1]);else it.m.pop();keep();names()};o.append(b)});w.append(o)})}
  /* 인스타 스토리(사용자 요청): 앞의 홈 위쪽에 있는 사람 중 누구를 누를지. 고르면 그 사람의 이름·사진으로 열림 */
  function person(d,it,i){var w=el('div'),sig='';d.append(w);
    fills.push(function(G){var g=G&&G[i],T=g&&g.ppl;if(!T||!T.length){w.innerHTML='';sig='';return}
      var me=it.p+'|'+g.src+'|'+T.length;if(me===sig)return;sig=me;var sx=w.lastChild?w.lastChild.scrollLeft:0,r=el('div','pf-pick pf-who');w.innerHTML='';w.append(el('h5','','누를 사람'),r);
      T.forEach(function(q,n){var b=el('button',it.p===n?'on':''),m=el('img');b.type='button';m.alt='';m.src=q.t;b.append(m,el('span','',q.n));b.onclick=function(){it.p=it.p===n?null:n;keep();names()};r.append(b)});r.scrollLeft=sx})}
  list();}
/* ── 인스타 홈 → 스토리: 스토리 줄을 그 사람까지 밀고 누름. pplOf(i): 그 홈의 사람들. 자리는 view/p/insta-main.js 와 맞춤(첫 사람 157, 칸 104.7) ── */
function crowd(L,I,pplOf){var M=moves(L,sigs()),st=null;return L.map(function(k,i){
  if(k==='home'){var src=M[i].same>=0?M[i].same:i,P=pplOf(i)||pplOf(src),back=st&&st.src===src&&L[i-1]==='story',to=null,x=function(n){return 157+104.7*n};if(!back)st={src:src,row:0,seen:[]};
    var r0=st.row,r1=r0,was=st.seen.slice(),last=st.to;if(L[i+1]!=='story'||!P||!P.length){if(!back){st=null;return null}return{sec:1.2,at:function(){return{off:0,row:r0,seen:was}},back:last}}
    to=I[i+1].p!=null&&I[i+1].p<P.length?I[i+1].p:0;if(x(to)-r0>345||x(to)-r0<48)r1=Math.max(0,Math.min(x(P.length-1)+52-393,x(to)-196));
    var D=Math.abs(r1-r0),T=D?.35+D/700:0,a=back?.5:.8,sec=a+T+.5;st.row=r1;st.to=[(x(to)-r1)/393,.142];st.seen=was.concat(to);
    return{sec:sec,tap:st.to,back:last,at:function(t){var u=T?Math.max(0,Math.min(1,(t-a)/T)):1,e=u*u*(3-2*u);return{off:0,row:r0+(r1-r0)*e,seen:was,hit:to,down:Math.max(0,Math.min(1,(t-sec+.2)/.14))}}}}
  if(k==='story'&&L[i-1]==='home'){var H=st&&st.src,Q=st&&(pplOf(i-1)||pplOf(H));return Q?{ppl:Q,src:H,who:I[i].p!=null&&I[i].p<Q.length?I[i].p:null}:null}
  return null})}
/* ── 사진 앱: 사진 → 사진 상세 → 넘기기 → 사진. baseOf(i): 그 '사진' 화면의 칸 자리 {W,H,over,v,n,c:[[x,y,w,h]]} ── */
function same(d,p){var a=d&&d.op,best=null,lo=12;if(a&&p&&p.tp)p.tp.forEach(function(b,n){if(!b)return;var s=0;for(var i=0;i<256;i++)s+=Math.abs(a[i]-b[i]);s/=192;if(s<lo){lo=s;best=n}});return best}
function gal(L,I,baseOf){var ph=null,M=moves(L,sigs());return L.map(function(k,i){
  if(k==='photos'){var src=i;if(M[i].same>=0)src=M[i].same;var g=baseOf(i)||baseOf(src);if(!g){ph=null;return null}
    var back=ph&&L[i-1]==='detail',vis=function(o){var a=[];g.c.forEach(function(c,n){var y=c[1]-o;if(y>=g.H*.109&&y+c[3]<=g.H*.89)a.push(n)});return a},
      seek=function(o,n){var c=g.c[n];return !c||vis(o).indexOf(n)>=0?o:Math.max(0,Math.min(g.over,c[1]+c[3]/2-g.H/2))},
      o0=back?seek(Math.min(ph.o,g.over),ph.j):0,i0=back?ph.j:0,to=L[i+1]==='detail'?I[i+1].p!=null&&I[i+1].p<g.c.length?I[i+1].p:same(SN[I[i+1].s],SN[I[i].s]):null,o1=to!=null?seek(o0,to):back?o0:g.over;
    if(to==null){var v=vis(o1);to=v.length?v[Math.min(v.length-1,v.length>6?4:0)]:0}
    var d=Math.abs(o1-o0),r=Math.min(.4,d/g.v)||.01,T=d?d/g.v+r:0;ph={g:g,o:o1,j:to,i:i};
    return{sec:d?.8+T+.8:back?1.2:2.5,i0:i0,i1:to,o0:o0,o1:o1,at:function(t){t=Math.max(0,Math.min(T,t-.8));var s=!d?0:t<r?g.v*t*t/(2*r):t>T-r?d-g.v*(T-t)*(T-t)/(2*r):g.v*(t-r/2);return o0+(o1>o0?s:-s)}}}
  if(k==='detail'){var q=I[i],st=ph?ph.j:0,list=[st],n=ph?ph.g.n:0;if(ph)(q.m||[]).forEach(function(m){var j=list[list.length-1]+m;if(j>=0&&j<n)list.push(j)});
    var from=ph?ph.i:-1,own=!(L[i-1]==='photos'&&q.p!=null&&q.p<n);if(ph)ph.j=list[list.length-1];return{from:from,own:own,list:list,sec:2.5+1.5*(list.length-1)}}
  return null})}
/* 아래 줄에 영상 저장 단추가 있으면 이 탭에서는 그 단추가 이어붙인 영상을 저장(버디버디와 같음) */
function saver(){return[].filter.call(document.querySelectorAll('.ps-side .ps-acts button,.ps-side .ps-savers button'),function(b){return /영상|MP4|애니메이션/.test(b.textContent)&&getComputedStyle(b).display!=='none'})[0]}
window.addEventListener('click',function(e){if(open!=='film')return;var b=e.target.closest&&e.target.closest('button');if(!b||b!==saver())return;e.preventDefault();e.stopImmediatePropagation();if(film().length)preview();else alert('화면을 먼저 담아 주세요.')},true);
/* ── 탭 끼우기: 페이지가 만든 탭 줄은 그대로 두고 맨 앞에 '화면', 맨 뒤에 '영상'. 줄을 다시 만들어도 다시 끼움 ── */
var open='menu',bar=null,mine=[];
function swap(){/* 우리 칸을 보일 때 원래 칸을 가림 */
  [].forEach.call(document.querySelectorAll('.pf-off'),function(n){n.classList.remove('pf-off')});menu.hidden=open!=='menu';box.hidden=open!=='film';
  mine.forEach(function(m){m.b.classList.toggle('on',m.k===open)});if(open!=='film'&&!PVON&&Object.keys(frames).length){turn++;drop()}if(!open)return;
  var side=bar.closest('.ps-side'),n=bar,skip=function(e){return e===menu||e===box||e.matches('script,style,.ps-acts,.acts,.ps-savers')||e.querySelector('.ps-acts,.ps-savers,#savePng,#anim')&&!e.querySelector('input,select,textarea')};
  while(n&&n!==side){var q=n;while(q=q.nextElementSibling){if(skip(q))continue;if(q.querySelector('.ps-acts')){[].forEach.call(q.children,function(c){if(!skip(c)&&!c.contains(bar))c.classList.add('pf-off')});continue}q.classList.add('pf-off')}n=n.parentNode}
  [].forEach.call(bar.children,function(b){if(!mine.some(function(m){return m.b===b}))b.classList.remove('on')});
  open==='menu'?screens():render()}
function fit(){var side=document.querySelector('.ps-side');if(!side)return;
  var b=bar&&side.contains(bar)?bar:side.querySelector('.ps-seg');
  if(!b){var e=side.querySelector('.ps-edwrap .editor,.editor,.ed');if(!e)return;b=el('div','ps-seg');var one=el('button','on','기본');one.type='button';b.append(one);e.parentNode.insertBefore(b,e)}
  if(b!==bar){bar=b;var own=function(e){var t=e.target.closest('button');return t&&!mine.some(function(m){return m.b===t})?t:null};
    /* 먼저 우리 칸을 닫고(줄을 다시 만드는 페이지도 있음), 페이지가 탭을 바꾼 뒤 고른 표시를 맞춤 */
    b.addEventListener('click',function(e){if(own(e))open=''},true);
    b.addEventListener('click',function(e){var t=own(e);if(!t)return;swap();if(t.parentNode===bar)[].forEach.call(bar.children,function(c){c.classList.toggle('on',c===t)})})}
  var txt=[].filter.call(bar.children,function(c){return!mine.some(function(m){return m.b===c})}).map(function(c){return c.textContent}),want=[];
  if(!side.querySelector('.sc-grid')&&SCREENS.length>1)want.push(['menu',txt.indexOf('화면')<0?'화면':'화면 고르기']);want.push(['film',txt.indexOf('영상')<0?'영상':'이어붙이기']);
  if(!mine.length){mine=want.map(function(w){var b=el('button','',w[1]);b.type='button';b.onclick=function(){open=w[0];swap()};return{k:w[0],b:b}});if(want.length<2)open=''}
  var moved=false;mine.forEach(function(m){if(m.b.parentNode!==bar){moved=true;m.k==='menu'?bar.prepend(m.b):bar.append(m.b)}});
  if(bar.nextElementSibling!==menu){bar.after(menu,box);moved=true}
  if(moved)swap()}
function start(){fit();var side=document.querySelector('.ps-side');if(side)new MutationObserver(function(){if(!bar||!side.contains(bar)||mine.some(function(m){return m.b.parentNode!==bar}))fit()}).observe(side,{childList:true,subtree:true})}
if(document.readyState==='complete')start();else document.addEventListener('DOMContentLoaded',start);
/* ── 앱마다 실제로 화면이 바뀌는 모습(사용자 요청: 아무 모션이나 넣지 않는다) ──
   화면: [깊이, 여는 모습, 누를 자리(가로·세로 비율)]. 깊이 0 은 아래 탭이라 바로 바뀌고, 얕은 화면으로 가면 연 모습을 거꾸로 해서 닫힘.
   push 오른쪽에서 밀려 들어옴 / sheet 아래에서 올라와 뒤 화면이 비치는 창 / modal 아래에서 올라와 다 덮음 / mini 보던 영상이 오른쪽 아래 작은 창으로 줄어들고 다른 영상을 열 때까지 떠 있음(유튜브) / grow 아래 작은 재생 막대 자리에서 한 화면으로 커짐(음악) / art 앨범 커버가 왼쪽 위로 작아지며 가사로 바뀜(음악) / dark 까맣게 됐다가 재생 화면이 나옴(넷플릭스) / part 윗부분(재생 중인 영상)은 그대로 두고 아래만 올라옴
   photo 사진 앱: 누른 사진 칸만 커져 큰 사진이 됨(나머지 화면은 서서히) /
   zoom 누른 자리에서 커짐 / call 제자리에서 0.2초 겹쳐 바뀜(인스타 영상 통화, 사용자 녹화를 잰 것) / pager 아래 탭끼리 옆으로 이어져 밀리고 유리 막대는 제자리에서 표시만 미끄러짐(인스타) / tab 유리 탭바는 제자리, 아이콘만 바뀌고 화면은 짧게 겹침(X) / soft 폰 앱의 나머지 아래 탭: 짧게 겹치며 바뀜 / fade 겹쳐 바뀜 / cut 바로 바뀜(웹·탭) / load 위쪽 빨간 줄이 차고 바로 바뀜(유튜브 PC) */
var MO={
  instagram:{home:[0,'pager',[.165,.936]],reels:[0,'pager',[.33,.936]],dmlist:[0,'pager',[.5,.936]],search:[0,'pager',[.667,.936]],profile:[1,'push',[.07,.27]],post:[2,'push',[.17,.75],{search:[.17,.2]}],dm:[3,'push',[.6,.3],{dmlist:[.4,.446]}],comments:[4,'sheet',[.33,.745],{reels:[.92,.58]}],story:[3,'zoom',[.158,.153],{home:[.4,.14]}],live:[3,'zoom',[.158,.153],{home:[.4,.14]}],videocall:[5,'call',[.928,.046]]},
  facebook:{home:[0,'cut',[.083,.93]],profile:[1,'push',[.085,.117]],post:[2,'push',[.25,.9]],dmlist:[1,'push',[.921,.047]],dm:[3,'push',[.5,.34]],story:[3,'zoom',[.46,.29]]},
  twitter:{timeline:[0,'tab',[.157,.925]],search:[0,'tab',[.328,.925]],notify:[0,'tab',[.672,.925]],tweet:[1,'push',[.5,.4]],profile:[1,'push',[.1,.25]],dm:[1,'push',[.842,.925]]},
  tiktok:{feed:[0,'cut',[.11,.94]],profile:[0,'cut',[.89,.94]],inbox:[0,'cut',[.695,.94]],search:[1,'push',[.924,.042]],live:[1,'push',[.08,.05]],dm:[2,'push',[.5,.52],{profile:[.67,.35]}],comments:[3,'sheet',[.914,.6]],share:[3,'sheet',[.914,.766]]},
  youtube:{home:[0,'cut',[.1,.94]],channel:[1,'push',[.08,.5]],detail:[2,'modal',[.5,.3]],comments:[3,'part',[.5,.52]]},
  'youtube/pc':{home:[0,'load',[.05,.03]],channel:[1,'load',[.3,.6]],detail:[1,'load',[.4,.3]]},
  netflix:{main:[0,'cut',[.1,.94]],detail:[1,'modal',[.3,.6]],player:[2,'dark',[.5,.47]]},
  'netflix/pc':{profile:[0,'fade',[.5,.5]],play:[1,'fade',[.4,.55]]},
  music:{home:[0,'cut',[.6,.94]],list:[1,'push',[.3,.3]],play:[2,'grow',[.4,.86]],lyrics:[3,'art',[.13,.93]]},
  soundcloud:{search:[0,'cut',[.7,.94]],play:[1,'modal',[.4,.55]]},
  sumone:{home:[0,'cut',[.1,.95]],cal:[0,'cut',[.3,.95]],anv:[0,'cut',[.9,.95]],reveal:[1,'push',[.5,.87]]},
  fromm:{list:[0,'cut',[.145,.94]],chats:[0,'cut',[.323,.94]],artist:[1,'modal',[.12,.3]],chat:[2,'push',[.5,.143],{artist:[.5,.922]}],media:[3,'zoom',[.44,.6]]},
  bubble:{list:[0,'cut',[.07,.05]],profile:[1,'modal',[.13,.187]],chat:[2,'push',[.5,.187],{profile:[.5,.914]}],media:[3,'zoom',[.44,.6]],box:[3,'push',[.905,.053]],anniv:[3,'modal',[.5,.113]]},
  weverse:{home:[0,'cut',[.153,.936]],community:[0,'cut',[.326,.936]],artist:[1,'push',[.265,.24]],dmlist:[1,'push',[.674,.936]],post:[2,'push',[.5,.85]],dm:[2,'push',[.4,.285]],story:[3,'modal',[.1,.1]],live:[3,'modal',[.5,.74]]},
  everytime:{board:[0,'push',[.1,.05]],post:[1,'push',[.5,.2]],dm:[2,'push',[.9,.05]]},
  community:{list:[0,'push',[.1,.05]],post:[1,'push',[.5,.3]],write:[2,'modal',[.9,.05]]},
  dcinside:{list:[0,'push',[.1,.15]],post:[1,'push',[.4,.4]],write:[1,'push',[.9,.15]]},
  '네이버블로그':{main:[0,'cut',[.1,.95]],my:[0,'cut',[.9,.95]],post:[1,'push',[.5,.4]]},
  discord:{server:[0,'cut',[.02,.2]],dm:[0,'cut',[.02,.05]],voice:[0,'cut',[.1,.5]]},
  google:{search:[0,'cut',[.5,.5]],robot:[0,'cut',[.5,.5]]},naver:{search:[0,'cut',[.07,.05]],profile:[1,'cut',[.4,.2]]},chatgpt:{chat:[0,'cut',[.5,.5]],pc:[0,'cut',[.5,.5]]},
  postype:{main:[0,'cut',[.25,.872]],search:[0,'cut',[.585,.957]],detail:[1,'push',[.5,.3]],comments:[2,'modal',[.43,.854]]},
  pinterest:{home:[0,'zoom',[.5,.5]],detail:[1,'zoom',[.26,.3]]},
  daangn:{main:[0,'cut',[.1,.94]],detail:[1,'push',[.5,.25]],chat:[2,'push',[.8,.94],{main:[.69,.94]}]},
  webtoon:{main:[0,'cut',[.1,.94]],detail:[1,'push',[.2,.4]],viewer:[2,'push',[.4,.65]]},
  gallery:{photos:[0,'cut',[.15,.94]],detail:[1,'photo',[.5,.4]]},
  kakao:{friends:[0,'cut',[.1,.935]],chats:[0,'cut',[.3,.935]],profile:[1,'modal',[.4,.5]],myprofile:[1,'modal',[.15,.05]],chat:[1,'push',[.45,.3],{profile:[.23,.82]}],voice:[2,'modal',[.785,.045]],face:[2,'modal',[.785,.045]]},
  telegram:{list:[0,'push',[.1,.05]],chat:[1,'push',[.45,.44]],call:[2,'fade',[.935,.045]],pc:[0,'cut',[.5,.5]]},
  '위챗':{chats:[0,'cut',[.125,.955]],contacts:[0,'cut',[.375,.955]],chat:[1,'push',[.45,.3]]},
  bereal:{time0:[0,'fade',[.5,.8]],time1:[0,'fade',[.5,.08]],time2:[1,'zoom',[.5,.8],{time1:[.5,.08]}],feed0:[2,'soft',[.5,.5]],feed1:[2,'soft',[.5,.5]],feed2:[3,'push',[.5,.4]],rm0:[3,'panel',[.57,.847]],rm1:[3,'panel',[.84,.8]],cm0:[4,'push',[.3,.847]],cm1:[4,'push',[.3,.94]],pr0:[3,'push',[.93,.1]],pr1:[3,'push',[.07,.1]],mem0:[4,'push',[.88,.5]],mem1:[5,'zoom',[.49,.53]],mem2:[5,'modal',[.94,.1]]}};
/* 비리얼 장면은 앞 화면에서 스스로 열리는 모습이 들어 있음: 앞이 그 화면이면 그대로 이어 붙임(또 밀지 않음). PN: 반응 판이 시작하는 높이 */
var FROM=APP==='bereal'?{feed2:'feed0',rm0:'feed0',rm1:'feed0',cm0:'feed0',cm1:'cm0',pr0:'feed0',mem0:'pr0',mem1:'mem0'}:{},PN={rm0:.753,rm1:.45};
var DUR={join:0,panel:.4,push:.5,sheet:.5,modal:.5,mini:.5,photo:.45,flick:.45,grow:.55,art:.45,dark:.55,part:.45,zoom:.42,fade:.3,load:.55,cut:0,pager:.5,soft:.24,call:.2,tab:.24},REST=.35;
function how(k){return(MO[APP]||{})[k]||[0,'fade',[.5,.5]]}
/* G: 담은 모습의 지문. 같은 화면이라도 모습이 다르면 새로 염 */
/* 지나온 화면(stack)을 보고 여는 것인지 닫는 것인지 정함 */
function moves(L,G){var eq=function(a,b){return !G||G[a]===G[b]};var st=[];return L.map(function(k,i){var h=how(k).slice();if(i&&h[3]&&h[3][L[i-1]])h[2]=h[3][L[i-1]];var m={kind:'cut',back:false,same:-1,tap:h[2],at:h[2]},own=null;if(i){var a=L[i-1],g=how(a),j=-1;st.forEach(function(q,n){if(q.k===k&&n<st.length-1)j=n});
      if(a===k)m.kind=eq(i-1,i)?'cut':APP==='gallery'&&k==='detail'?'flick':'soft';
      else if(j>=0){var tp=st[APP==='bubble'||APP==='kakao'?st.length-1:j+1].m;/* 버블·카카오 프로필은 대화방에 들어가면 닫혀 있음 */m={kind:APP==='youtube'&&tp.kind==='modal'?'mini':tp.kind,back:true,same:eq(st[j].i,i)||h[1]==='sheet'?st[j].i:-1,at:tp.at};own=st[j].m;st.length=j}
      else if(h[0]<g[0]&&!(APP==='instagram'&&h[0]&&g[0]<4)){m={kind:APP==='youtube'&&/modal|part/.test(g[1])?'mini':g[1],back:true,same:-1,at:g[2]};own={kind:h[1],at:h[2]};st=[]}
      else if(!h[0]&&!g[0]){m.kind=h[1]==='load'||h[1]==='fade'||/pager|tab/.test(h[1])&&g[1]===h[1]?h[1]:'cut';st=[]}
      else m.kind=h[1];
      if(APP==='bereal'&&j<0&&a!==k){var cam=a==='time2';
        if(FROM[k]===a){own={kind:h[1],at:h[2]};m={kind:'join',back:false,same:-1,tap:h[2],at:h[2]}}
        else if(cam&&/^feed/.test(k)){/* 카메라는 아래로 내려가며 닫힘 */m={kind:'modal',back:true,same:-1,tap:[.06,.1],at:[.5,.93]};own={kind:'soft',at:h[2]}}
        else if(k==='time2'&&/^feed/.test(a)){m={kind:'modal',back:false,same:-1,tap:[.5,.93],at:[.5,.93]};own=null}
        else if(/^time[01]/.test(a)&&!/^time/.test(k)){m.kind='zoom';m.back=false;m.tap=m.at=how(a)[2];own=null}
        else if(m.kind==='panel'&&!m.back)m.kind='soft'}
      if(m.back&&!(APP==='bereal'&&m.kind==='modal'))m.tap=m.kind==='panel'?[.5,.3]:m.kind==='sheet'||m.kind==='part'?[.93,.05]:[.07,APP==='bereal'?.1:.05]}
    /* 창으로 올라올 화면은 바로 앞 화면 위에만 */
    st.push({k:k,i:i,m:own||m});return m})}
/* ── 이어붙이기 ── */
/* 아이폰 화면 전환처럼 빠르게 나왔다가 부드럽게 멈춤 */
function spring(u){u=Math.max(0,Math.min(1,u));return u===1?1:1-(1+9*u)*Math.exp(-9*u)}
/* 사진 앱의 담은 것 하나를 그 영상에서 쓸 모습으로: 고른 사진까지 스크롤하는 '사진', 옆으로 넘기는 '사진 상세' */
function view(p,base,ph){
  if(p.at){var g=base.geo,bx=function(n,o){var c=g.c[n];return c?[[c[0]/g.W,(c[1]-o)/g.H,c[2]/g.W,c[3]/g.H]]:[]},b1=bx(p.i1,p.o1);
    return{sec:p.sec,b0:bx(p.i0,p.o0),b1:b1,mid:function(){var b=b1[0];return b?[b[0]+b[2]/2,b[1]+b[3]/2]:[.5,.5]},frame:function(t){return base.at(p.at(t))}}}
  if(!base.at)return base;
  var im=p.list.map(function(n,i){return(!i&&p.own&&base.own)||ph&&ph.im(n)||null}),dir=p.list.map(function(n,i){return i?n-p.list[i-1]:0}),N=im.length,strip=function(pos){return ph?{n:ph.geo.n,im:function(i){return i===p.list[0]&&im[0]||ph.im(i)},pos:pos}:null},box=function(m){var b=base.rect(m);return b?[b]:[]};
  if(ph&&!ph.geo.n)ph=null;return{sec:p.sec,b0:box(im[0]),b1:box(im[N-1]),band:base.band,frame:function(t){var i=Math.max(0,Math.min(N-1,Math.floor((t-.45)/1.5))),u=i<N-1?(t-(1.05+1.5*i))/.45:0;if(t<1.05)i=0;
    if(!(u>0))return base.at([[im[i],0]],strip(p.list[i]));if(u>=1)return base.at([[im[i+1],0]],strip(p.list[i+1]));var e=spring(u),d=dir[i+1];var c=base.at([[im[i],-d*e],[im[i+1],d*(1-e)]],strip(p.list[i]+d*e));if(window.TOUCH&&TOUCH.on()&&c.height>c.width){var g=c.getContext('2d');g.save();if(d<0){g.translate(c.width,0);g.scale(-1,1)}TOUCH.swipe(g,u,c.width,c.height*.7,c.height*.1,1,c.width/393);g.restore()}return c}}}
async function build(step){
  await ready();var T=[],I=items(),L=film(),done=0,idOf=function(q,o){return q.k+(q.s?'@'+q.s:'')+(o?'~':'')};
  /* 아직 지문이 없는 것은 먼저 열어 봄 */
  await Promise.all(I.map(function(q){return SN[q.s]&&!SN[q.s].sig?load(idOf(q)).catch(function(){}):0}));
  var M=moves(L,sigs());
  var rs=await Promise.all(L.map(function(k,i){if(M[i].same>=0)return null;return load(idOf(I[i],i&&M[i].kind==='sheet'&&!M[i].back)).then(function(r){step&&step(++done,L.length);return r},function(e){e.screen=byKey(k).n;throw e})}));
  var gv=rs.map(function(r){return r&&r.tab&&r.tab.give()}).filter(Boolean)[0];if(gv)await Promise.all(rs.map(function(r){return r&&r.tab&&!r.tab.give()&&r.tab.take(gv)}));
  L.forEach(function(k,i){if(rs[i]&&extra(i))rs[i].dial(rs.filter(function(r,j){return r&&L[j]==='dm'})[0].who(),extra(i))});
  var full0=APP==='gallery'?gal(L,I,function(i){return rs[i]&&rs[i].geo}):[];
  var cw=APP==='instagram'?crowd(L,I,function(i){return rs[i]&&rs[i].people&&rs[i].people()}):[];
  /* 고른 사람으로 바꾼 홈·스토리. 같은 틀을 여러 번 쓰므로 그릴 때마다 상태를 다시 줌 */
  function role(b,c){var set=function(){if(b.act)b.act(c&&c.at||null);if(b.as)b.as(c&&c.who!=null?c.ppl[c.who]:null)},r=Object.assign({},b,{frame:async function(t){set();return b.frame(t)}});if(c&&c.sec)r.sec=c.sec;if(b.tab)r.tab=Object.assign({},b.tab,{bare:async function(t){set();return b.tab.bare(t)}});return r}
  for(var i=0;i<L.length;i++){var m=M[i],o=m.same>=0?T[m.same]:null,r=o?o.r:rs[i],gp=full0[i];if(gp&&(rs[i]||o)){r=view(gp,rs[i]||rs[m.same],gp.from>=0&&(rs[gp.from]||rs[M[gp.from].same]));o=null;if(m.kind==='photo')m.tap=m.back?[.07,.05]:T[i-1]&&T[i-1].r.mid?T[i-1].r.mid():m.tap}var cp=cw[i],b0=rs[i]||rs[m.same];if(b0&&(b0.act||b0.as)&&(cp||!o)){r=role(b0,cp);if(cp&&cp.at)o=null;if(cp&&cp.who!=null&&b0.as){var wi=cp.ppl[cp.who].img;for(var wn=0;wi&&wn<60&&!b0.pic(wi);wn++)await sleep(50)}
      if(L[i]==='story'&&cw[i-1]&&cw[i-1].tap)m.tap=m.at=cw[i-1].tap;if(cp&&cp.back&&m.back)m.at=cp.back}var f=await r.frame(0);
    /* 닫고 돌아온 화면은 떠날 때 모습 그대로 */
    T.push({k:L[i],r:r,m:m,still:!!o,sec:o?1.2:r.sec,pl:!!(cp&&cp.sec),sheet:o?o.sheet:i&&m.kind==='sheet'&&!m.back,under:o?o.under:i-1,hold:+I[i].h||0,w:f.width,h:f.height})}
  /* 유튜브 작은 창: 영상을 닫고 나온 화면부터 다음 영상을 열 때까지 */
  T.forEach(function(q,i){var p=T[i-1];q.mini=q.m.kind==='mini'?p:p&&p.mini&&!/detail|comments/.test(q.k)?p.mini:null});
  T.forEach(function(q,i){var n=T[i+1];if(n){if(/pager|tab/.test(n.m.kind)&&!(q.r.tab&&n.r.tab))n.m.kind='cut';/* 폰에서는 툭 끊기지 않게 */if(n.m.kind==='cut'&&q.r!==n.r&&q.h>q.w&&n.h>n.w)n.m.kind='soft'}
    q.move=n?DUR[n.m.kind]:0;q.rest=n&&n.m.kind!=='join'&&(!q.move||/pager|soft|tab|flick/.test(n.m.kind)&&q.k+n.k!=='detaildetail')?REST:0});
  var tall=T.filter(function(q){return!q.sheet&&q.h>q.w*1.6}).map(function(q){return Math.min(2.2,q.h/q.w)}),W=886,H;
  if(T[0].w>T[0].h){W=1600;H=Math.round(1600*T[0].h/T[0].w)}else H=Math.round(886*(tall.length?Math.max.apply(null,tall):T[0].h/T[0].w));W&=~1;H&=~1;
  var mk=function(){var c=el('canvas');c.width=W;c.height=H;return c},A=mk(),B=mk(),M=null,U=null,ui=-1;
  /* 화면 하나를 W×H 에 꽉 차지 않으면 가장자리 색으로 채워 가운데에 */
  async function full(c,q,t,bare){var x=c.getContext('2d'),src=bare||await q.r.frame(q.still?q.r.sec:Math.min(t,q.r.sec)),k=Math.min(W/src.width,H/src.height),w=src.width*k,h=src.height*k;
    x.fillStyle='#000';x.fillRect(0,0,W,H);if(w<W-1||h<H-1)x.drawImage(src,w<W-1?1:src.width>>1,h<H-1?1:src.height>>1,1,1,0,0,W,H);
    x.drawImage(src,(W-w)/2,(H-h)/2,w,h)}
  async function below(i){if(ui!==i){U=U||mk();await full(U,T[i],1e9);ui=i}return U}
  /* 창: k=0 아래에 숨음, 1 다 올라옴. 뒤 화면은 어두워짐(틱톡은 그대로) */
  async function sheet(c,q,t,k){var x=c.getContext('2d'),src=await q.r.frame(q.still?q.r.sec:Math.min(t,q.r.sec)),h=src.height*W/src.width,y=H-h*k,r=W*.036;
    x.drawImage(await below(q.under),0,0);if(APP!=='tiktok'){x.fillStyle='rgba(0,0,0,'+.5*k+')';x.fillRect(0,0,W,H)}
    x.save();x.beginPath();x.moveTo(0,y+h);x.lineTo(0,y+r);x.arcTo(0,y,r,y,r);x.lineTo(W-r,y);x.arcTo(W,y,W,y+r,r);x.lineTo(W,y+h);x.clip();x.drawImage(src,0,y,W,h);x.restore()}
  async function scene(c,q,t){if(q.sheet)await sheet(c,q,t,1);else await full(c,q,t)}
  /* k=0 위쪽 원래 자리, 1 오른쪽 아래 작은 창. 영상 자리는 폭 393 에서 높이 221(위 10) */
  async function mini(x,p,k){var c=await p.r.frame(p.r.sec),s=c.width/393,g=W/393,w=393-173*k,h=w*221/393,X=(393-w-12*k)*g,Y=(10+(H/g-83-12-124-10)*k)*g,r=12*k*g;x.save();x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w*g,Y,X+w*g,Y+h*g,r);x.arcTo(X+w*g,Y+h*g,X,Y+h*g,r);x.arcTo(X,Y+h*g,X,Y,r);x.arcTo(X,Y,X+w*g,Y,r);x.closePath();
    x.shadowColor='rgba(0,0,0,'+.35*k+')';x.shadowBlur=14*g;x.shadowOffsetY=3*g;x.fillStyle='#000';x.fill();x.shadowColor='transparent';x.clip();x.drawImage(c,0,10*s,393*s,221*s,X,Y,w*g,h*g);x.restore()}
  async function change(x,q,n,u){var kind=n.m.kind,bk=n.m.back,k=spring(u),e=bk?1-k:k;
    if(kind==='mini'){/* 아래 글은 내려가며 흐려지고 영상은 작은 창으로 */await scene(A,q,1e9);await scene(B,n,0);x.drawImage(B,0,0);x.fillStyle='rgba(0,0,0,'+.35*(1-k)+')';x.fillRect(0,0,W,H);x.globalAlpha=Math.max(0,1-k*1.25);x.drawImage(A,0,H*.55*k);x.globalAlpha=1;await mini(x,q,k);return}
    await change0(x,q,n,u);if(q.mini&&n.mini)await mini(x,q.mini,1)}
  async function change0(x,q,n,u){var kind=n.m.kind,bk=n.m.back,k=spring(u),e=bk?1-k:k;
    if(kind==='sheet'&&(bk?q.sheet:n.sheet)){if(bk){await sheet(A,q,1e9,e);x.drawImage(A,0,0)}else{await sheet(A,n,0,e);x.drawImage(A,0,0)}return}
    if(kind==='tab'){var pa=q.r.tab,nb=n.r.tab,f0=await pa.bare(q.r.sec),k0=f0.k;await full(A,q,0,f0.c);var f1=await nb.bare(0);await full(B,n,0,f1.c);M=M||mk();var my=M.getContext('2d'),s1=u*u*(3-2*u);my.globalAlpha=1;my.drawImage(A,0,0);my.globalAlpha=s1;my.drawImage(B,0,0);my.globalAlpha=1;
      x.drawImage(nb.mix({src:M,at:nb.at,k:k0+(f1.k-k0)*s1,pr:[nb.at,Math.sin(Math.PI*Math.min(1,u*1.2)),pa.at,Math.min(1,u*2.5)]}),0,0,W,H);return}
    if(kind==='pager'){var qa=q.r.tab,na=n.r.tab,dir=na.at>qa.at?1:-1,a=await qa.bare(q.r.sec),ka=a.k;await full(A,q,0,a.c);var b=await na.bare(0),kb=b.k;await full(B,n,0,b.c);M=M||mk();var mx=M.getContext('2d'),sl=1-Math.pow(1-u,4)*(1+3*u);
      mx.drawImage(A,-dir*W*sl,0);mx.drawImage(B,dir*W*(1-sl),0);
      /* 표시는 화면보다 조금 먼저 움직이고 살짝 지나쳤다가 멈춤 */var pu=Math.min(1,u*1.15),ps=pu>=1?1:1-Math.exp(-7.5*pu)*Math.cos(6.2*pu)*(1-pu*pu*pu),dk=function(t){return t.at===1?1:0},own=qa.at===1?na:qa;
      x.drawImage(own.mix({src:M,at:qa.at+(na.at-qa.at)*ps,k:ka+(kb-ka)*k,dk:dk(qa)+(dk(na)-dk(qa))*sl,pr:[na.at,Math.sin(Math.PI*Math.min(1,u*2.2)),qa.at]}),0,0,W,H);return}
    await scene(A,q,1e9);if(q.mini&&!n.mini)await mini(A.getContext('2d'),q.mini,1);await scene(B,n,0);if(kind==='soft'){x.drawImage(A,0,0);var so=u*u*(3-2*u),z0=.985+.015*so;x.globalAlpha=so;x.drawImage(B,W*(1-z0)/2,H*(1-z0)/2,W*z0,H*z0);x.globalAlpha=1;return}
    if(kind==='flick'){/* 사진 상세끼리: 위아래 단추는 그대로, 사진만 옆으로 */var bd=n.r.band||[0,1],by=H*bd[0],bh=H*(bd[1]-bd[0]);x.drawImage(A,0,0);x.globalAlpha=k;x.drawImage(B,0,0);x.globalAlpha=1;x.fillStyle='#fff';x.fillRect(0,by,W,bh);x.drawImage(A,0,by,W,bh,-W*1.05*k,by,W,bh);x.drawImage(B,0,by,W,bh,W*1.05*(1-k),by,W,bh);if(window.TOUCH&&TOUCH.on()&&H>W)TOUCH.swipe(x,u,W,bh,by,1,W/393);return}
    var back=bk?B:A,front=bk?A:B;
    if(kind==='dark'){var d2=u<.45;x.drawImage(d2?A:B,0,0);x.fillStyle='rgba(0,0,0,'+(d2?u/.45:u<.6?1:(1-u)/.4)+')';x.fillRect(0,0,W,H);return}
    if(kind==='art'&&(bk?n:q).r.big)kind='fade';
    if(kind==='art'){/* 커버 자리를 바탕색으로 지운 두 화면을 겹치고, 커버만 따로 움직임. 좌표는 view/p/music-play.js·music-lyrics.js */
      var z1=W/393,big=[32,60,329],sm=[32,47,72],cf=mk(),cg=cf.getContext('2d');cg.drawImage(front===A?B:A,0,0);
      [[back,big,26],[front,sm,8]].forEach(function(o){var g=o[0].getContext('2d'),a=o[1],m=o[2],X=(a[0]-m)*z1,Y=(a[1]-m)*z1,S0=(a[2]+m*2)*z1;var w0=Math.min(S0,W-X),tc=mk(),tg=tc.getContext('2d'),gd=tg.createLinearGradient(X,0,X+w0,0);gd.addColorStop(0,'rgba(0,0,0,0)');gd.addColorStop(1,'#000');
        tg.drawImage(o[0],Math.min(W-3,X+w0+1),Y,2,S0,X,Y,w0,S0);tg.globalCompositeOperation='destination-in';tg.fillStyle=gd;tg.fillRect(0,0,W,H);g.drawImage(o[0],X-3,Y,2,S0,X,Y,w0,S0);if(a===big)g.drawImage(tc,0,0)});
      x.globalAlpha=1;x.drawImage(back,0,0);x.globalAlpha=Math.max(0,Math.min(1,e*1.4-.2));x.drawImage(front,0,0);x.globalAlpha=1;
      var ax=big[0]+(sm[0]-big[0])*e,ay=big[1]+(sm[1]-big[1])*e,as=big[2]+(sm[2]-big[2])*e,ar=14-7*e;x.save();x.beginPath();var R=ar*z1,X1=ax*z1,Y1=ay*z1,S1=as*z1;x.moveTo(X1+R,Y1);x.arcTo(X1+S1,Y1,X1+S1,Y1+S1,R);x.arcTo(X1+S1,Y1+S1,X1,Y1+S1,R);x.arcTo(X1,Y1+S1,X1,Y1,R);x.arcTo(X1,Y1,X1+S1,Y1,R);x.clip();x.drawImage(cf,big[0]*z1,big[1]*z1,big[2]*z1,big[2]*z1,X1,Y1,S1,S1);x.restore();return}
    if(kind==='fade'||kind==='call'){x.drawImage(A,0,0);x.globalAlpha=u;x.drawImage(B,0,0);x.globalAlpha=1;return}
    if(kind==='load'){x.drawImage(A,0,0);x.fillStyle='#ff0033';x.fillRect(0,0,W*(1-Math.pow(1-u,2)),Math.max(3,H*.004));return}
    if(kind==='push'){x.drawImage(back,-W*.3*e,0);x.fillStyle='rgba(0,0,0,'+.12*e+')';x.fillRect(0,0,W,H);x.save();x.shadowColor='rgba(0,0,0,.28)';x.shadowBlur=W*.03;x.drawImage(front,W*(1-e),0);x.restore();return}
    x.drawImage(back,0,0);
    if(kind==='panel'){/* 반응 판만 아래로 내려가고 뒤 피드가 다시 밝아짐 */var pk=(bk?q:n).k,y0=H*(PN[pk]||.5),dy=(H-y0)*(1-e),pr=W*.06;x.fillStyle='rgba(0,0,0,'+.55*e+')';x.fillRect(0,0,W,H);x.save();x.beginPath();x.moveTo(0,H+pr);x.lineTo(0,y0+dy+pr);x.arcTo(0,y0+dy,pr,y0+dy,pr);x.arcTo(W,y0+dy,W,y0+dy+pr,pr);x.lineTo(W,H+pr);x.clip();x.drawImage(front,0,dy);x.restore();return}
    if(kind==='grow'){/* 작은 재생 막대(좌우 20, 높이 48) → 한 화면 */var gs=W/393,gx=20*gs*(1-e),gw=W-2*gx,gy=(H-142*gs)*(1-e),gh=48*gs+(H-48*gs)*e,gr=(24+20*Math.sin(Math.PI*e))*gs*(1-e*e*e)+.01;x.fillStyle='rgba(0,0,0,'+.3*e+')';x.fillRect(0,0,W,H);x.save();x.globalAlpha=Math.min(1,e*6);x.beginPath();x.moveTo(gx+gr,gy);x.arcTo(gx+gw,gy,gx+gw,gy+gh,gr);x.arcTo(gx+gw,gy+gh,gx,gy+gh,gr);x.arcTo(gx,gy+gh,gx,gy,gr);x.arcTo(gx,gy,gx+gw,gy,gr);x.clip();x.drawImage(front,gx,gy,gw,gw*H/W);x.restore();return}
    if(kind==='photo'){/* 사진 앱: 누른 사진 칸이 그 자리에서 커져 큰 사진이 되고, 나머지 화면은 서서히 바뀜. 닫을 때는 거꾸로 */
      var fr=function(p,cv){var s=Math.min(W/p.w,H/p.h),w=p.w*s,h=p.h*s,ox=(W-w)/2,oy=(H-h)/2;return(p.r[(p===q)?'b1':'b0']||[]).map(function(b){return[ox+b[0]*w,oy+b[1]*h,b[2]*w,b[3]*h]})},lo=bk?n:q,hi=bk?q:n,to=fr(hi)[0],ce=fr(lo)[0];
      if(!to||!ce){x.globalAlpha=e;x.drawImage(front,0,0);x.globalAlpha=1;return}
      M=M||mk();M.getContext('2d').drawImage(front,0,0);var fg=front.getContext('2d');fg.fillStyle='#fff';fg.fillRect(to[0],to[1],to[2],to[3]);var mxx=function(i){return ce[i]+(to[i]-ce[i])*e},bX=mxx(0),bY=mxx(1),bW=mxx(2),bH=mxx(3);x.fillStyle='#fff';x.fillRect(ce[0],ce[1],ce[2],ce[3]);x.globalAlpha=Math.max(0,Math.min(1,e*1.3-.1));x.drawImage(front,0,0);
      var fit=function(src,r){/* r 자리의 그림을 지금 칸에 꽉 차게 잘라 그림 */var kk=Math.max(bW/r[2],bH/r[3]),sw=bW/kk,sh=bH/kk;x.drawImage(src,r[0]+(r[2]-sw)/2,r[1]+(r[3]-sh)/2,sw,sh,bX,bY,bW,bH)};
      x.globalAlpha=1;fit(back,ce);x.globalAlpha=Math.max(0,Math.min(1,e*2.2-.2));fit(M,to);x.globalAlpha=1;return}
    if(kind==='part'){var y=Math.round(H*231/808);x.drawImage(front,0,y,W,H-y,0,y+(H-y)*(1-e),W,H-y);return}
    if(kind==='zoom'){var p=n.m.at||[.5,.5],z=.12+.88*e,cx=p[0]*W+(W/2-p[0]*W)*e,cy=p[1]*H+(H/2-p[1]*H)*e,w=W*z,h=H*z,X=cx-w/2,Y=cy-h/2,r=W*.09*(1-e);x.fillStyle='rgba(0,0,0,'+.6*e+')';x.fillRect(0,0,W,H);
      x.save();x.globalAlpha=Math.min(1,e*5);x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.clip();x.drawImage(front,X,Y,w,h);x.restore();return}
    /* modal */x.fillStyle='rgba(0,0,0,'+.35*e+')';x.fillRect(0,0,W,H);x.drawImage(front,0,H*(1-e))}
  async function draw(x,t){var i=0;while(i<T.length-1&&t>=T[i+1].at)i++;var q=T[i],u=t-q.at,stay=q.sec+q.wait+q.rest;
    if(!q.move||u<=stay){await scene(A,q,Math.min(u,q.r.sec));x.drawImage(A,0,0);if(q.mini)await mini(x,q.mini,1);var nx=T[i+1];if(nx&&nx.m.kind==='call'&&!nx.m.back&&stay-u<.22){var pk=Math.min(1,(.22-stay+u)/.08),pp=nx.m.tap;x.fillStyle='rgba(128,128,134,'+.28*pk+')';x.beginPath();x.arc(pp[0]*W,pp[1]*H,W*.056,0,7);x.fill()}}else await change(x,q,T[i+1],(u-stay)/q.move)}
  /* 터치 표시(기본 꺼짐): 다음 화면으로 넘어가기 직전에 그 화면으로 가는 곳을 누름 */
  function tap(x,t){if(!window.TOUCH||!TOUCH.on())return;T.forEach(function(q,i){var n=T[i+1];if(!n||q.w>q.h)return;var at=q.at+q.sec+q.wait+(q.rest?q.rest*.6:0);if(t<at-.5||t>at+.4)return;var p=n.m.tap;TOUCH.hit(x,t,at-.03,p[0]*W,p[1]*H,W/393)})}
  /* 머무는 시간은 빠르기와 상관없이 실제 초 */
  var F={W:W,H:H,T:T,sec:0,draw:async function(x,t){await draw(x,t);tap(x,t)},use:function(rate){var at=0;T.forEach(function(q){q.wait=q.hold*rate;q.at=at;at+=q.sec+q.wait+q.rest+q.move});F.sec=at}};return window.PFLAST=F}
async function preview(){
  PVON=true;turn++;var over=function(){PVON=false;drop();if(open==='film')render()};
  var pv=el('div','pf-pv'),card=el('div'),cv=el('canvas'),info=el('p','','화면을 불러오는 중...'),spd=el('div','r'),bar=el('div','r'),no=el('button','','닫기'),ok=el('button','on','저장'),rate=S.spd||1,F=null,closed=false,saving=false,t0=0;
  card.append(cv,info,spd,bar);pv.append(card);document.body.append(pv);no.type=ok.type='button';bar.append(no,ok);ok.disabled=true;
  no.onclick=function(){if(saving){closed=true}closed=true;pv.remove();over()};
  [[.75,'느리게'],[1,'보통'],[1.35,'빠르게']].forEach(function(p){var b=el('button',rate===p[0]?'on':'',p[1]);b.type='button';b.onclick=function(){if(saving)return;rate=S.spd=p[0];if(F)F.use(rate);keep();t0=0;[].forEach.call(spd.children,function(q){q.className=q===b?'on':''});say()};spd.append(b)});
  function say(){if(F)info.textContent='영상 길이 약 '+(F.sec/rate).toFixed(1)+'초'}
  try{drop();var first=thumb(film()[0]),z0=SN[items()[0].s];if(z0&&z0.th)first.src=z0.th;first.onload=function(){if(F||closed)return;cv.width=first.naturalWidth;cv.height=first.naturalHeight;cv.getContext('2d').drawImage(first,0,0)};
    F=await build(function(a,b){if(!closed)info.textContent='화면을 불러오는 중... '+a+'/'+b});F.use(rate);slots().forEach(function(id,i){if(APP!=='gallery'&&id&&F.T[i]&&!F.T[i].pl)setSec(id,F.T[i].sec-extra(i))})}catch(e){if(closed)return;console.error(e);info.textContent=(e.screen?"'"+e.screen+"' ":'')+'화면을 불러오지 못했어요. 닫고 다시 눌러 주세요.';return}
  if(closed)return;cv.width=F.W;cv.height=F.H;var x=cv.getContext('2d');ok.disabled=false;say();
  var off=el('canvas'),ox=off.getContext('2d');off.width=F.W;off.height=F.H;
  (async function loop(){while(!closed){if(!saving){var n=performance.now();t0=t0||n;var t=((n-t0)/1000)%(F.sec/rate+.6);try{await F.draw(ox,Math.min(F.sec,t*rate))}catch(e){if(closed)return;console.error(e);info.textContent='영상을 그리지 못했어요. 닫고 다시 눌러 주세요.';return}if(!saving&&!closed)x.drawImage(off,0,0)}await new Promise(requestAnimationFrame)}})();
  ok.onclick=async function(){if(saving)return;if(!window.VideoEncoder){info.textContent='이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어 주세요.';return}
    saving=true;ok.disabled=true;var enc,bad;
    try{if(!window.Mp4Muxer)await new Promise(function(r){var q=el('script');q.src='../view/lib/ios/mp4-muxer.min.js';q.onload=q.onerror=r;document.body.append(q)});
      var fps=30,n=Math.ceil((F.sec/rate+.6)*fps),cfg={codec:'avc1.640033',width:F.W,height:F.H,bitrate:14e6,framerate:fps},c=el('canvas'),cx=c.getContext('2d');c.width=F.W;c.height=F.H;
      if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw new Error('mp4');
      var mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:F.W,height:F.H,frameRate:fps},fastStart:'in-memory'});
      enc=new VideoEncoder({output:function(a,b){mux.addVideoChunk(a,b)},error:function(e){bad=e}});enc.configure(cfg);
      for(var i=0;i<n;i++){if(closed)throw new Error('stop');if(bad)throw bad;await F.draw(cx,Math.min(F.sec,i/fps*rate));var f=new VideoFrame(c,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(f,{keyFrame:i%(fps*2)===0});f.close();
        if(i%5===0)info.textContent='영상 만드는 중... '+Math.round(i/n*100)+'%';do{await sleep(0)}while(enc.encodeQueueSize>6&&!bad)}
      await enc.flush();if(bad)throw bad;mux.finalize();var a=el('a');a.spvDone=1;a.href=URL.createObjectURL(new Blob([mux.target.buffer],{type:'video/mp4'}));a.download=APP.replace('/','-')+'-film.mp4';document.body.append(a);a.click();a.remove();closed=true;pv.remove();over()}
    catch(e){if(e.message!=='stop'){console.error(e);info.textContent='영상을 만들지 못했어요. 다시 눌러 주세요.';saving=false;ok.disabled=false}}
    if(enc&&enc.state!=='closed')enc.close()}}
})();
