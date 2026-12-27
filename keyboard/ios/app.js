/* 모션 목록 · 문구/사진 바꾸기 · 저장 (모든 모션 페이지 공용). 페이지마다 window.APP={key,root,fn,ref} 를 먼저 정한다 */
(function(){
var $=function(i){return document.getElementById(i)},el=function(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e},O=K.O,A=window.APP;
var set={size:'1080x1920',fps:'60',dark:'',lang:'ko',side:'gray',exit:false,v2:1,touch:false,sug:true,edit:{},tab:'list',id:'',part:'',opt:{},sp:{},len:{},nobar:false,sound:false,snd:{}},store={};
/* 브라우저가 사이트 데이터(사진·설정)를 임의로 지우지 않도록 요청 */
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
try{store=JSON.parse(localStorage.getItem(A.key)||'{}');if(!store.v2)store.exit=false;store.v2=1;Object.assign(set,store)}catch(e){}
/* 합쳐진 모션: 이어서 목록과 마지막에 보던 모션을 새 것으로 옮김 */
(function(M){var one=function(q){for(var n=0;q&&n<5;n++){var f=M[q.id],r=f&&f(q.o||{});if(!r)return;['len','snd'].forEach(function(k){var z=set[k]||{};if(z[q.id]!=null&&z[r[0]]==null)z[r[0]]=z[q.id]});q.id=r[0];q.o=Object.assign({},q.o,r[1])}};if(!M)return;(Array.isArray(set.seq)?set.seq:[]).forEach(one);var m={id:set.id,o:{}};one(m);if(m.id!==set.id){set.id=m.id;set.opt=Object.assign({},set.opt,m.o)}})(K.MOVE);
var FD=$('fade'),PT=$('part'),cur=K.clips.find(function(c){return c.id===set.id})||K.clips[0],fold=cur.f,t0=0,ps=-1,busy=false,stop=false,view=$('cv').getContext('2d'),timer;
function keep(){SEQ.dirty();try{localStorage.setItem(A.key,JSON.stringify(set))}catch(e){}}
function sync(){if(set.nc!==2){set.nc=2;delete set.col;K.clips.forEach(function(c){(c.opts||[]).forEach(function(q){if(CLO(q)){delete set.opt[q.k];(set.seq||[]).forEach(function(i){if(i.id===c.id)delete i.o[q.k]})}})})}O.lang=set.lang;O.dark=!!set.dark;O.tbGray=set.side!=='blue';O.touch=set.touch;O.nosug=set.sug===false;O.still=rise()==='n';O.edit=set.edit;O.opt=set.opt;O.nobar=!!set.nobar;O.tr=set.tr||'';O.nokb=!!set.nokb;O.bare=shape('phone')==='n';O.fit='all';O.lst=set.lst=set.lst||{};delete set.add;K.mark();SEQ.pickup();SEQ.dirty()}
/* 폰 모양 켜고 끄기: 모든 앱에 같이 적용. 화면은 언제나 전부 보인다 */
function shape(k,v){try{if(v!=null)localStorage.setItem('editsource-kb-'+k,v);return localStorage.getItem('editsource-kb-'+k)||''}catch(e){return shape[k]=v!=null?v:shape[k]||''}}
function phone(c){return c.box[0]===393&&c.box[1]===852&&!c.full}
/* 위쪽과 아래쪽 중 어디가 더 많이 움직이는지 보고 보일 자리를 정함 */
function aim(c){if(!O.bare||O.fit||!phone(c)||c.vp!=null)return;var v=el('canvas'),x=v.getContext('2d',{willReadFrequently:true}),p=null,a=0,b=0,i,j,d,y;v.width=48;v.height=104;c.vp=0;O.fit='all';try{for(i=0;i<12;i++){K.render(x,c,c.dur*i/11,{exit:false});d=x.getImageData(0,0,48,104).data;if(p)for(y=0;y<104;y++){if(y>18&&y<85)continue;for(j=y*192;j<y*192+192;j++)if(Math.abs(d[j]-p[j])>12){if(y<=18)a++;else b++}}p=d}}finally{O.fit=''}c.vp=b>a*1.15?1:0}
function rise(v){try{if(v!=null)localStorage.setItem('editsource-kb-rise',v);return localStorage.getItem('editsource-kb-rise')||''}catch(e){return''}}
function wh(){return set.size.split('x').map(Number)}
/* 저장·재생할 구간. 모션에 parts=[등장 끝,퇴장 시작]이 있고 페이지에 구간 단추가 있을 때만 나뉨 */
var SUF={'1':'-intro','2':'-hold','3':'-outro'};
/* 연출 여러 개: 재생바에 고른 순서대로 번호 구간을 보여 주고, 하나를 고르면 그 구간만 재생·저장 */
function segList(c){var k=c.segKey;if(!k||!c.segDur)return null;var raw=(K.O.opt||{})[k];if(raw==null)return null;var codes=String(raw).split(',');if(codes.length<2)return null;var q=(c.opts||[]).filter(function(x){return x.k===k})[0],l=(q&&q.l)||[],a=0;return codes.map(function(code){var d=c.segDur(code),hit=l.filter(function(p){return p[0]===code})[0],r={code:code,name:hit?hit[1]:code,a:a,b:a+d,d:d};a+=d;return r})}
function segSel(c){var L=segList(c),n=set.sg&&set.sg[c.id];if(!L||!n)return null;return L[+n-1]||null}
function segBar(c){var box=$('segs'),L=segList(c);if(!box){box=el('div','f');box.id='segs';var sp=el('span','','연출 구간'),g=el('div','seg');g.id='segg';box.append(sp,g);PT.parentNode.insertBefore(box,PT)}box.hidden=!L;if(!L)return;var g=$('segg'),n=(set.sg&&set.sg[c.id])||'';g.innerHTML='';var all=el('button','','전체');all.type='button';all.setAttribute('aria-pressed',String(!n));all.onclick=function(){if(set.sg)delete set.sg[c.id];keep();info();t0=0;soon()};g.append(all);L.forEach(function(s,i){var b=el('button','',(i+1)+'. '+s.name+' '+s.d.toFixed(1)+'초');b.type='button';b.setAttribute('aria-pressed',String(String(n)===String(i+1)));b.onclick=function(){set.sg=set.sg||{};set.sg[c.id]=i+1;keep();info();t0=0;soon()};g.append(b)})}
function span(c){var sg=segSel(c);if(sg)return{a:sg.a,b:sg.b,ex:false,s:'',x:0};var p=c.parts,q=$('part')&&p?set.part:'',ex=q==='3'&&!c.own&&c.dur-p[1]<.2||set.exit&&q!=='1'&&q!=='2',z=xt(c),T=K.total(c,ex,z),y=c.hold==null&&!c.roll?0:z;return q==='1'?{a:0,b:p[0],ex:false,x:z}:q==='2'?{a:p[0],b:p[1]+z,ex:false,x:z}:{a:q==='3'?p[1]+y:0,b:T,ex:ex,s:q,x:z}}
/* 속도. 모션마다 따로 기억함 */
function spd0(c){return set.sp[c.id]||1}
/* 영상 길이. 원래보다 길면 그만큼 이어지고, 짧으면 전체가 빨라짐 */
function nat(c){return K.total(c,!!set.exit&&!c.own)}
function xt(c){var l=set.len[c.id];return l?Math.max(c.free?-1e3:0,l*spd0(c)-nat(c)):0}
function spd(c){var l=set.len[c.id],v=spd0(c);return l&&!c.free&&l*v<nat(c)?nat(c)/l:v}
function secs(c){var s=span(c);return((s.b-s.a)/spd(c)).toFixed(1)+'초'}
function fname(c){return SEQ.on()?(A.root||'motion').toLowerCase().replace(/_motion$/,'')+'-mix':c.id+($('part')&&c.parts?SUF[set.part]||'':'')}
/* ── 탭 (모션 · 수정 · 설정) ── */
var side=document.querySelector('.side'),PANE={},TAB=el('nav','tabs st');
(function(){var od=side.querySelector('.ed'),rest=[].slice.call(side.querySelectorAll('.opt:not(.ed)')),E0=$('edit');TAB.setAttribute('aria-label','작업');
  [['list','모션'],['edit','수정'],A.tl?['make','편집']:['seq','이어서'],['set','설정']].forEach(function(p){var b=el('button','',p[1]),d=PANE[p[0]]=el('div','pane');b.type='button';b.dataset.t=p[0];b.onclick=function(){tab(p[0])};TAB.append(b)});
  if(A.tl)PANE.seq=el('div','pane');PANE.list.append($('chips'),$('list'));PANE.edit.append(E0);rest.forEach(function(r){r.open=r===rest[0]||r.open;PANE.set.append(r)});od.remove();side.append(TAB,PANE.list,PANE.seq,PANE.edit,PANE.set);if(A.tl)side.append(PANE.make)})();
function tab(k,q){if(A.tl&&k==='seq')k='make';if(!PANE[k])k='list';set.tab=k;Object.keys(PANE).forEach(function(n){PANE[n].hidden=n!==k});[].forEach.call(TAB.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k)});document.body.classList.toggle('sqon',k==='seq');if(!q){if(k==='make'){var c=K.clips.find(function(c){return c.id===A.tl});if(cur!==c)pick(c);else tlPane()}if(k==='edit')fill();keep();fit()}}
/* 편집 탭: 장면을 쌓는 타임라인. 편집용 모션(A.tl)의 mk 칸만 냄 */
function tlPane(){var b=PANE.make,y=scrollY;b.innerHTML='';opts(sec(b,'편집','수정 탭에서 저장한 화면을 눌러 순서대로 이어 붙여요.'),'m');scrollTo(0,y)}
/* 미리보기 속 글자를 누르면 그 글자 칸으로 */
$('cv').style.cursor='pointer';
$('cv').addEventListener('click',function(e){if(busy)return;var r=this.getBoundingClientRect();if(SEQ.on()){SEQ.hitc((e.clientX-r.left)/r.width*this.width,(e.clientY-r.top)/r.height*this.height,this);return}now();var X=(e.clientX-r.left)/r.width*this.width,Y=(e.clientY-r.top)/r.height*this.height,s=span(cur),T=(s.b-s.a)/spd(cur),t=s.a+Math.min(T,pz!=null?pz:(performance.now()-t0)/1000)*spd(cur),g=8,h=K.hits(cur,view,t,{exit:s.ex,x:s.x}).filter(function(q){return X>q[1]-g&&X<q[3]+g&&Y>q[2]-g&&Y<q[4]+g}).pop();tab('edit');if(!h)return;half('t');
  var w=h[0],best=null,bs=-1;[].forEach.call($('edit').querySelectorAll('input[data-w]'),function(i){var v=i.value||' ',n=v===w?1e6:v.length>1&&w.indexOf(v)>=0?v.length:v.indexOf(w)>=0?w.length-(v.length-w.length)*.01:-1;if(n>bs){bs=n;best=i}});if(!best)return;var d=best.closest('details');if(d)d.open=true;best.focus({preventScroll:true});best.select();best.scrollIntoView({behavior:'smooth',block:'center'});best.classList.add('hit');setTimeout(function(){best.classList.remove('hit')},1200)});
/* ── 미리보기 ── */
function fit(){var s=wh(),st=$('stage'),mw=st.clientWidth-32,mh=Math.min(innerHeight*(innerWidth<900?set.tab==='seq'?.32:.44:.6),620),k=Math.min(mw/s[0],mh/s[1]),d=Math.min(2,devicePixelRatio||1),c=$('cv');
  c.style.width=s[0]*k+'px';c.style.height=s[1]*k+'px';c.width=Math.round(s[0]*k*d);c.height=Math.round(s[1]*k*d);st.classList.toggle('dk',O.dark||!!cur.ond);document.body.style.setProperty('--sh',st.offsetHeight+'px')}
/* 한 번 그리다 틀려도 미리보기가 멈추지 않게: 캔버스를 새로 하고 다음 번에 다시 그림 */
function loop(n){requestAnimationFrame(loop);if(busy||document.hidden)return;try{step(n)}catch(e){if(!loop.e){loop.e=1;console.error(e)}try{fit()}catch(q){}}}
function step(n){if(!t0)t0=n;if(SEQ.on()){SK.hide();var Q=SEQ.plan().T,z=SEQ.pause(),u=(n-t0)/1000;if(z!=null){SEQ.draw(view,z);SEQ.now(z);return}if(u>Q+.9){t0=n;u=0}vplay(u<.1&&t0===n);if(t0!==ps){ps=t0;SND.play((n-t0)/1000)}u=Math.max(0,Math.min(u,Q-.001));SEQ.draw(view,u);SEQ.now(u);return}var s=span(cur),v=spd(cur),T=(s.b-s.a)/v,t=(n-t0)/1000;if(pz!=null){t=Math.min(pz,T);SK.at(t,T);K.render(view,cur,s.a+t*v,{exit:s.ex,x:s.x});return}vplay(t<.1&&t0===n);if(t0!==ps){ps=t0;SND.play()}if(t>T+(set.part==='2'&&cur.parts&&$('part')?0:.6)){t0=n;t=0}SK.at(Math.min(t,T),T);K.render(view,cur,s.a+Math.min(t,T)*v,{exit:s.ex,x:s.x})}
function pick(c){note('');cur=c;if(A.tl&&set.tab==='make'&&c.id!==A.tl)setTimeout(function(){tab('list')},0);pz=null;SK.sync();set.id=c.id;aim(c);t0=0;keep();fit();speed();soon();try{info()}finally{}SND.update();if(set.tab==='make'&&c.id===A.tl)tlPane();[].forEach.call($('list').children,function(b){b.setAttribute('aria-pressed',b.dataset.id===c.id)});SEQ.marks($('list'))}
function info(){var J=SEQ.on();segBar(cur);$('nm').textContent=J?'이어 붙인 영상':cur.name;$('fn').textContent=fname(cur)+(J?' · '+SEQ.plan().L.length+'개 · '+SEQ.plan().T.toFixed(1)+'초':'');FD.hidden=!!cur.own;shp();if($('part'))$('part').hidden=J||!cur.parts;var s=cur.spec,d=[['기능 이름',cur.name+' (기능 '+String(cur.no).padStart(2,'0')+')']].concat(A.ref(cur),[['포함한 UI 요소',s.el],['모션 순서',s.steps],['시작',s.enter]],s.hold?[['유지',s.hold]]:[],[['끝',set.exit||cur.own?s.exit:'마지막 상태로 끝남'],['영상 길이',secs(cur)+(spd(cur)!==1?' ('+(+spd(cur).toFixed(2))+'배 속도)':'')],['파일',A.root+'/'+K.FOLD[cur.f]+'/'+fname(cur)+'.mov · .mp4']]);
  $('spec').innerHTML='';d.forEach(function(r){var b=el('dd');if(r[2])r[2].forEach(function(u,i){if(i)b.append(' ');var a=el('a','',u[0]);a.href=u[1];a.target='_blank';a.rel='noopener';b.append(a)});else b.textContent=r[1];$('spec').append(el('dt','',r[0]),b)})}
/* ── 목록 ── */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);TQ.push(e.target)}});if(!TQ.on&&TQ.length){TQ.on=1;setTimeout(tnext,16)}},{rootMargin:'200px'});
/* 목록 그림은 한 장씩 쉬어 가며 그림 */
var TQ=[];
function tnext(){var n=TQ.shift();while(n&&!n.isConnected)n=TQ.shift();if(!n){TQ.on=0;return}if(!busy)try{thumb(n)}catch(e){}else TQ.push(n);setTimeout(tnext,busy?400:12)}
function thumb(cv){var c=K.clips.find(function(q){return q.id===cv.dataset.id});aim(c);K.render(cv.getContext('2d'),c,c.dur*(c.poster||(c.own?.5:.62)),{})}
function list(){var l=$('list');io.disconnect();l.innerHTML='';K.clips.filter(function(c){return c.f===fold&&!c.hide}).forEach(function(c){
    var b=el('button'),cv=el('canvas');b.type='button';b.dataset.id=cv.dataset.id=c.id;b.setAttribute('aria-pressed',c===cur);cv.width=220;cv.height=c.full?300:170;if(c.ond||O.dark)cv.className='dk';
    b.append(cv,el('span','',c.name),el('small','',secs(c)));b.onclick=function(){if(!busy){if(SEQ.join())return SEQ.tap(c);pick(c);if(innerWidth<900)$('stage').scrollIntoView({behavior:'smooth',block:'nearest'})}};l.append(b);io.observe(cv)});
  [].forEach.call($('chips').children,function(b,i){b.setAttribute('aria-pressed',i+1===fold)});SEQ.marks(l)}
function later(){SND.update();clearTimeout(timer);timer=setTimeout(list,350)}
A.fn.forEach(function(n,i){var c=K.clips.filter(function(q){return q.f===i+1}),b=el('button','',n+' '+c.length);b.type='button';b.onclick=function(){if(busy)return;fold=i+1;if(!SEQ.join())pick(c[0]);list()};$('chips').append(b)});
/* ── 문구·사진 바꾸기 ── */
var db=new Promise(function(r){try{var q=indexedDB.open('editsource-kb',1);q.onupgradeneeded=function(){q.result.createObjectStore('img')};q.onsuccess=function(){r(q.result)};q.onerror=function(){r(null)}}catch(e){r(null)}});
function put(k,v){return db.then(function(d){if(!d)return;var s=d.transaction('img','readwrite').objectStore('img');v?s.put(v,k):s.delete(k)})}
/* 파일 → 캔버스. 비치는 곳이 있으면 alpha 표시 */
var vids={};
function dvid(c){try{c.getContext('2d').drawImage(c.vid,0,0,c.width,c.height)}catch(e){}}
/* 영상 파일 → 매 순간의 장면을 담는 캔버스 */
function loadv(f){return new Promise(function(ok,no){var v=el('video'),t=setTimeout(function(){no(new Error('v'))},15000);v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.loop=true;v.preload='auto';v.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none';v.onerror=function(){clearTimeout(t);v.remove();no(new Error('v'))};
  v.onloadeddata=function(){if(!v.videoWidth)return v.onerror();var k=Math.min(1,1280/Math.max(v.videoWidth,v.videoHeight)),c=el('canvas');c.width=Math.max(2,Math.round(v.videoWidth*k));c.height=Math.max(2,Math.round(v.videoHeight*k));c.vid=v;v.onseeked=function(){clearTimeout(t);v.onseeked=null;dvid(c);ok(c)};v.currentTime=.01};
  v.src=URL.createObjectURL(f);document.body.append(v);v.load()})}
function drop(k){var c=O.img[k];if(c&&c.vid){c.vid.pause();URL.revokeObjectURL(c.vid.src);c.vid.remove()}delete O.img[k]}
/* 미리보기: 지금 모션에 보이는 영상만 재생. 처음부터 다시 볼 때 영상도 처음부터 */
function vk(){return SEQ.on()?Object.keys(O.img).filter(function(k){return O.img[k]&&O.img[k].vid}):Object.keys(vids)}
function vplay(re){var h=cur.hit||{},J=SEQ.on();Object.keys(O.img).forEach(function(k){var c=O.img[k],v=c&&c.vid;if(!v)return;if(!J&&!vids[k]){if(!v.paused)v.pause();return}if(re)v.currentTime=0;if(v.paused){var p=v.play();if(p)p.catch(function(){})}if(v.readyState>1&&(J||h[k]||re))dvid(c)})}
/* 저장: s초 장면으로 정확히 맞춤 */
function vseek(s){return Promise.all(vk().map(function(k){var c=O.img[k],v=c&&c.vid;if(!v||!(v.duration>0)||!isFinite(v.duration))return;var n=Math.floor((s%v.duration)*30+1e-6);if(c.at===n)return;c.at=n;return new Promise(function(r){var t=setTimeout(d,3000);function d(){clearTimeout(t);v.onseeked=null;dvid(c);r()}v.onseeked=d;v.currentTime=Math.min(v.duration-.01,n/30+.005)})}))}
function load(f){if(/^video\//.test(f.type)||/\.(mov|mp4|m4v|webm)$/i.test(f.name||''))return loadv(f);return createImageBitmap(f).then(function(b){var k=Math.min(1,1600/Math.max(b.width,b.height)),c=el('canvas');c.width=Math.max(1,b.width*k);c.height=Math.max(1,b.height*k);var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0,c.width,c.height);c.alpha=/png|webp|gif/.test(f.type)&&[[0,0],[c.width-1,0],[0,c.height-1],[c.width-1,c.height-1]].some(function(p){return x.getImageData(p[0],p[1],1,1).data[3]<128});return c})}
function setImg(k,f){return load(f).then(function(c){drop(k);O.img[k]=c;put(k,{b:f,n:f.name})},function(e){note(e&&e.message==='v'?'이 영상은 이 브라우저에서 열 수 없어요. MP4(H.264)로 바꿔서 넣어 주세요.':'이 사진은 열 수 없어요. JPG나 PNG로 다시 골라 주세요.')})}
var names={};
/* 칸이 많으면 n개만 보이고 나머지는 접어 둠 */
var open={};
function more(box,all,n,w){if(all.length<=n+1)return;var r=[].slice.call(all,n),d=el('details','more'),h=w==='사진'?d:el('div',w==='문구'?'texts':'texts emo');d.append(el('summary','',w+' '+r.length+'개 더 보기'));if(h!==d)d.append(h);r.forEach(function(e){h.append(e)});d.open=!!open[w];d.ontoggle=function(){open[w]=d.open};box.append(d)}
/* 모션마다 있는 설정(시각·속도 등): 시각, 슬라이더+숫자, 고르기 */
/* 색은 고칠 수 없음: 색을 고르는 옵션은 숨기고 늘 원래 색(사용자 요청) */
/* 화면에 내지 않는 옵션: 색, 저장할 레이어(사용자 요청) */
function CLO(q){return/(^|[^검])색|저장할 레이어/.test(q.n)}
/* 연출 구간을 골랐으면 그 구간 동작의 칸만 */
function OP(c){var sg=segSel(c);return(c.shown?c.shown():c.opts||[]).filter(function(q){return!CLO(q)&&!(sg&&q.on&&q.on.indexOf(sg.code||'-')<0)})}
/* 수정 탭에 내는 고르기: 전용 칸과, A.ed 를 켠 앱(카카오톡)의 모든 고르기 */
function inEd(q){return q.type==='ui'||!!A.ed||!!cur.act}
/* 연출: 화면 전환 방법과 키보드 표시. 모든 앱 공통이고 그 모션에 있는 것만 보임. ios/kit.js 의 ts·go·bk·kbon 이 적용 */
function cues(box,u){var add=function(n,k,l,h){var w=el('div','f opt1'),g=el('div','seg wrap');w.append(el('span','',n));l.forEach(function(p){var b=el('button','',p[1]);b.type='button';b.setAttribute('aria-pressed',(set[k]||'')===p[0]);b.onclick=function(e){e.stopPropagation();if(busy)return;if(p[0])set[k]=p[0];else delete set[k];[].forEach.call(g.children,function(x){x.setAttribute('aria-pressed',x===b)});sync();keep();if(SEQ.on())SEQ.tray();again();later()};g.append(b)});w.append(g);if(h)w.append(el('p','none',h));box.append(w)};
  if(!u||u.trs)add('화면 전환','tr',[['','하드 컷'],['f','페이드 인·아웃'],['m','앱 움직임']],'새 화면이 나올 때: 하드 컷은 바로 바뀌고, 앱 움직임은 실제 앱처럼 밀려 들어와요.');if(u&&u.kb&&hasKb)add('키보드','nokb',[['','표시'],['n','미표시']])}
var hasKb=A.key!=='editsource-kb-keys';
/* kd: 't'·'p' 는 전용 칸(type ui)만 그 탭 몫으로, 's' 는 나머지 고르기, 비면 모두 */
function opts(box,kd){function ch(soft){keep();sync();fit();info();lens();SEQ.head();if(soft!==1)again();later()}
  OP(cur).forEach(function(q){if(kd==='m'?!q.mk:q.mk||kd&&(kd==='s')===inEd(q))return;var v=set.opt[q.k];if(v==null||v===''&&q.type!=='seg')v=q.v;var w=el('div','f opt1');w.append(el('span','',q.n));
    if(q.type==='time'){var i=el('input');i.type='time';i.value=v;i.setAttribute('aria-label',q.n);i.onchange=function(){if(i.value){set.opt[q.k]=i.value;ch()}};w.append(i)}
    else if(q.type==='range'){var r=el('input'),n=el('input'),d=el('div','rg'),u=Math.log(q.max/q.min),put=function(x){x=Math.min(q.max,Math.max(q.min,x));set.opt[q.k]=+x.toFixed(q.int?0:2);ch();return set.opt[q.k]};r.type='range';r.min=0;r.max=1000;r.value=Math.log(v/q.min)/u*1000;n.type='number';n.min=q.min;n.max=q.max;n.step=q.int?1:.01;n.value=v;r.setAttribute('aria-label',q.n);n.setAttribute('aria-label',q.n+' ('+q.unit+')');r.oninput=function(){n.value=put(q.min*Math.exp(u*r.value/1000))};n.onchange=function(){if(+n.value>0){n.value=put(+n.value);r.value=Math.log(n.value/q.min)/u*1000}};d.append(r,n,el('b','',q.unit));w.append(d)}
    else if(q.type==='ui')w.append(q.ui(v,function(x,soft){if(x==null)delete set.opt[q.k];else set.opt[q.k]=x;ch(soft?1:0)},{photos:photos,m:kd==='m'?null:kd,seek:kd==='m'?function(t){pz=t;SK.sync()}:null}));
    else if(q.type==='own'){/* 직접 만드는 값: q.make(지금 값, 끝나면 부를 함수) */
      var h=el('div','acts'),mk=el('button',v?'ghost':'main',v?q.redo:q.go);mk.type='button';mk.onclick=function(){if(busy)return;q.make(set.opt[q.k],function(x){if(x)set.opt[q.k]=x;else delete set.opt[q.k];delete set.len[cur.id];sync();pick(cur);list()})};h.append(mk);
      if(v){var rm=el('button','ghost','지우기');rm.type='button';rm.onclick=function(){if(busy||!confirm(q.ask))return;delete set.opt[q.k];delete set.len[cur.id];sync();pick(cur);list()};h.append(rm)}w.append(h)}
    else if(q.type==='mseq'){/* 여러 개를 고르면 고른 순서대로 번호가 붙고, 다시 누르면 빠짐. 고른 게 없으면 기본(첫 번째) */
      var g=el('div','seg wrap'),sel=function(){var r=set.opt[q.k];return String(r==null?q.v:r).split(',')},paint=function(){var s=sel();[].forEach.call(g.children,function(b,i){var c=q.l[i][0],j=s.indexOf(c);b.textContent=(j>=0?(j+1)+'. ':'')+q.l[i][1];b.setAttribute('aria-pressed',j>=0)})};
      q.l.forEach(function(p){var b=el('button','',p[1]);b.type='button';b.onclick=function(e){e.stopPropagation();if(busy)return;var s=sel(),j=s.indexOf(p[0]);if(j>=0)s.splice(j,1);else s.push(p[0]);set.opt[q.k]=s.join(',');paint();ch();/* 고르기에 따라 칸이 달라지는 것은 다시 그림 */if(q.re){var y=scrollY;pick(cur);list();scrollTo(0,y)}};g.append(b)});paint();w.append(g,el('p','none','여러 개를 누르면 번호 순서대로 이어서 보여요. 다시 누르면 빠져요.'))}
    else{var g=el('div','seg wrap');q.l.forEach(function(p){var b=el('button','',p[1]);b.type='button';b.setAttribute('aria-pressed',p[0]===v);b.onclick=function(e){e.stopPropagation();if(busy)return;set.opt[q.k]=p[0];[].forEach.call(g.children,function(x){x.setAttribute('aria-pressed',x===b)});ch();/* 합친 모션에서 다른 것을 고르면 수정 칸도 새로 */if(q.re){var y=scrollY;pick(cur);list();scrollTo(0,y)}};g.append(b)});w.append(g)}
    box.append(w)})}
/* 편집 탭: a~b 초에 나오는 화면 가운데 tabs 에 든 화면의 글·사진 칸만 */
function sceneBox(box,a,b,tabs){box.append(el('p','none','이 장면 화면을 불러오는 중…'));setTimeout(function(){if(!box.isConnected)return;var c=cur,u=K.scan(c,{a:a,b:b});box.innerHTML='';EDT.places(box,u,c,function(k,v){return word(k,v,'문구')},function(f){return f()});
  [].slice.call(box.querySelectorAll('[data-tab]')).forEach(function(e){if(tabs&&tabs.indexOf(e.dataset.tab)<0)e.remove()});[].slice.call(box.querySelectorAll('h4,:scope>p.none')).forEach(function(e){e.remove()});
  [].slice.call(box.querySelectorAll('details.more')).forEach(function(d){if(!d.querySelector('input,label,canvas'))d.remove()});
  if(!box.querySelector('.plc'))box.append(el('p','none','이 장면 화면에서 따로 바꿀 것은 없어요.'));else box.prepend(el('p','none','이 장면에 나오는 것 (여러 장면에 나오면 함께 바뀌어요)'))},30)}
function sec(box,n,k){var d=el('section','sec');d.append(el('h3','',n));if(k)d.append(el('p','none',k));box.append(d);return d}
function word(k,v,name){var i=el('input');i.dataset.w=1;i.dataset.k=k;i.value=set.edit[k]!=null?set.edit[k]:v;i.setAttribute('aria-label',v+' '+name);i.placeholder=(window.KHINT&&KHINT(k))||name;i.oninput=function(){if(i.value===v)delete set.edit[k];else set.edit[k]=i.value;K.mark();keep();later();EDT.same(i)};return i}
/* 모션을 바꾸면 화면부터 바꾸고 수정 칸은 뒤에서 채움. 급하면 now()로 바로 채움 */
var wt=null;
function soon(){if(wt)wt();lzy=null;$('edit').innerHTML='';vids={};bl.hidden=rl.hidden=false;lens();var id=setTimeout(function(){wt=K.scanA(cur,function(u){wt=null;edit(u)},segSel(cur))},60);wt=function(){clearTimeout(id)}}
function now(){if(wt)edit()}
function edit(u){if(wt){wt();wt=null}u=u||K.scan(cur,segSel(cur));var box=$('edit'),ps=Object.keys(u.p),d;vids={};ps.forEach(function(k){vids[k]=1});bl.hidden=!u.bar;rl.hidden=!u.en;lens();info();box.innerHTML='';motion();lzy=u;if(set.tab==='edit')fill()}
/* 수정 칸은 큰 그림을 여러 장 그리므로 수정 탭이 열려 있을 때만 채움(폰에서 미리보기가 늦거나 비는 것을 막음) */
var lzy=null;
function fill(){var u=lzy,box=$('edit');if(!u)return;lzy=null;last=u;box.innerHTML='';var one=!!A.one,g=el('div','seg ets'),m=one?null:set.et==='p'?'p':'t';
  /* A.one(카카오톡): 텍스트·이미지를 나누지 않고 글과 사진을 한 목록에 같이 보여 줌 */
  if(!one){[['t','텍스트'],['p','이미지']].forEach(function(p){var b=el('button','',p[1]);b.type='button';b.setAttribute('aria-pressed',p[0]===m);b.onclick=function(e){e.stopPropagation();if(!busy)half(p[0])};g.append(b)});box.append(g)}
  if(A.tl&&screens(box))return;
  if(cur.scenes){var v=el('details','more'),n=el('div');v.append(el('summary','','영상에 쌓은 장면 하나씩 고치기'),n);if(cur.sel()!=null)v.open=true;if(cur.scenes().length){box.append(v);nums(n)}return}
  if(u.trs||u.kb&&hasKb||OP(cur).some(function(q){return !q.mk&&inEd(q)})){var d=sec(box,'연출');opts(d,m);cues(d,u)}
  EDT.edit(box,u,cur,m)}
/* 수정 탭 맨 위: 대표 화면 그림을 골라 고침(A.tl). 화면을 고쳤으면 참 */
function screens(box){var sc=K.clips.find(function(c){return c.id==='ka-screen'}),on=cur===sc?set.opt.scr||'sn_in':'';
  function go(k){if(busy)return;set.opt.scr=k;pz=null;if(cur!==sc)pick(sc);else{keep();edit()}$('stage').scrollIntoView({behavior:'smooth',block:'nearest'})}
  var P=KK.TKR.picker(on,go);box.append(el('p','none','① 고칠 화면을 누르고 ② 아래에서 고친 뒤 ③ 저장을 누르세요.'),P);
  if(!on)return false;
  if(on==='sn_in')box.append(KK.TKR.roomUI(function(x,soft){if(x==null)delete set.opt.sc_room;else set.opt.sc_room=x;keep();sync();list();if(soft!==1){lzy=last;fill()}}));
  var z=el('div','tks');box.append(z);sceneBox(z,0,1,null);
  /* 저장: 편집 탭에서 이어 붙일 화면으로 올림. 글·사진은 이 브라우저에 남음 */
  var had=(set.opt.saved||{})[on],s=el('button','main',had?'저장됨 ✓ (고치면 바로 반영돼요)':'이 화면 저장');s.type='button';s.style.cssText='position:sticky;bottom:10px;z-index:5;width:100%;min-height:52px;margin-top:12px;font-size:16px';
  s.onclick=function(){(set.opt.saved=set.opt.saved||{})[on]=1;keep();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
    var ok=false;try{ok=!!(JSON.parse(localStorage.getItem(A.key)).opt.saved||{})[on]}catch(e){}
    if(!ok){s.textContent='저장하지 못했어요. 저장 공간을 확인해 주세요.';return}
    KK.TKR.fresh();var n=KK.TKR.picker(on,go);P.replaceWith(n);P=n;s.textContent='저장했어요 ✓ 편집 탭에서 이어 붙이세요'};
  box.append(s);return true}
/* 편집 탭에서 쌓은 영상: 번호를 고르면 그 장면에 나오는 것만. 골랐으면 참 */
function nums(box){var l=cur.scenes(),c=cur,now=l.find(function(s){return s.id===c.sel()}),bar=el('div','tkn2');if(!l.length)return false;
  [null].concat(l).forEach(function(s){var b=el('button','',s?String(s.n):'전체');b.type='button';b.setAttribute('aria-pressed',s===(now||null));if(s)b.setAttribute('aria-label',s.n+'번 '+s.label);b.onclick=function(e){e.stopPropagation();if(busy)return;c.sel(s?s.id:null);if(s){pz=s.at;SK.sync()}lzy=lzy||last;fill()};bar.append(b)});box.prepend(bar);
  if(!now){box.append(el('p','none','번호를 누르면 그 장면의 글과 설정을 고칠 수 있어요.'));return false}box.append(el('p','none',now.n+'번 · '+now.label));box.append(c.form2(function(x,soft){if(x==null)delete set.opt.tl;else set.opt.tl=x;keep();sync();fit();info();lens();if(soft!==1)again();later()},photos));var z=el('div','tks');box.append(z);sceneBox(z,now.a,now.b,now.tabs);return true}
/* 수정 탭 안의 텍스트·이미지 바꾸기 */
var last=null;
function half(m){if((set.et==='p'?'p':'t')===m)return;set.et=m;keep();if(last){lzy=lzy||last;fill()}}
/* 이 모션의 고르기 옵션과 속도·길이: 설정 탭 맨 위 */
var MS=el('div','sets');
function motion(){MS.innerHTML='';if(OP(cur).some(function(q){return !q.mk&&!inEd(q)}))opts(sec(MS,'이 모션의 동작'),'s');sec(MS,'속도·길이').append(SPD.v,SPD.l,lb,bl,rl,FD)}
function photos(box,ps,u){if(!u.own)ps=ps.filter(function(k){return k.indexOf('tk_')});
  ps.forEach(function(k){var r=el('div','photo'),th=el('canvas'),d=el('div'),l=el('label','ghost',O.img[k]?'변경':'사진·영상 넣기'),f=el('input'),im=O.img[k];th.width=th.height=112;var x=th.getContext('2d');
    if(im){var s=(im.alpha?Math.min:Math.max)(112/im.width,112/im.height);x.drawImage(im,(112-im.width*s)/2,(112-im.height*s)/2,im.width*s,im.height*s)}else{x.strokeStyle='#8b8c95';x.lineWidth=5;x.lineCap=x.lineJoin='round';x.strokeRect(30,34,52,44);x.beginPath();x.moveTo(32,74);x.lineTo(48,54);x.lineTo(58,66);x.lineTo(66,58);x.lineTo(80,74);x.stroke()}
    d.append(el('b','',u.p[k]),el('span','',im?((im.vid?'영상 · ':'')+(names[k]||'넣은 사진')):'기본 그림'));f.type='file';f.accept='image/*,video/*';f.onchange=function(){if(f.files[0]){names[k]=f.files[0].name;setImg(k,f.files[0]).then(function(){edit();list();SEQ.tray()})}};l.append(f);r.append(th,d,l);
    if(im){var b=el('button','ghost','삭제');b.type='button';b.onclick=function(){drop(k);put(k);edit();list();SEQ.tray()};r.append(b)}box.append(r)});
  if(u.solo)return;more(box,box.querySelectorAll('.photo'),4,'사진');many(box,ps)}
function many(box,ps){if(ps.length>1){var m=el('label','ghost wide','사진·영상 여러 개 한꺼번에 넣기'),fi=el('input');fi.type='file';fi.accept='image/*,video/*';fi.multiple=true;fi.onchange=function(){var fs=[].slice.call(fi.files,0,ps.length);Promise.all(fs.map(function(f,i){names[ps[i]]=f.name;return setImg(ps[i],f)})).then(function(){edit();list();SEQ.tray()})};m.append(fi);box.append(m)}}
/* ── 설정 ── */
function ui(){sync();[].forEach.call(document.querySelectorAll('.seg[data-k] button'),function(b){b.type='button';b.setAttribute('aria-pressed',String(set[b.parentNode.dataset.k])===b.dataset.v)});fit();info()}
function again(){var s=SEQ.start();t0=s?performance.now()-s*1000:0}
document.addEventListener('click',function(e){var b=e.target.closest('.seg[data-k] button');if(!b||busy)return;set[b.parentNode.dataset.k]=b.dataset.v;keep();ui();edit();list();t0=0;SND.update()});
/* 폰 모양 칸: 설정 탭 맨 위 */
var SHP=el('div','shp');
function shp(){SHP.querySelector('input').checked=!O.bare}
(function(){var l=el('label','ln fade','폰 모양 (끄면 네모난 화면)'),i=el('input'),z=el('section','sec sets');function ch(){ui();aim(cur);keep();list();t0=0}i.type='checkbox';i.onchange=function(){if(busy){i.checked=!O.bare;return}shape('phone',i.checked?'':'n');ch()};l.append(i);SHP.append(l);z.append(el('h3','','소리·폰 모양'),SHP);PANE.set.prepend(z);PANE.set.prepend(MS)})();
/* 상단바 끄기·영상 길이: 속도 칸 옆에 넣음 */
var rl=el('label','ln fade','등장 효과 (화면이 열릴 때 하나씩 올라오기)'),ri=el('input'),bl=el('label','ln fade','위쪽 시간·아일랜드·신호 표시'),bi=el('input'),lr=el('input'),ln=el('input'),lz=el('button','ghost','원래대로'),lb=el('p','none lenp'),lw;
(function(){bi.type='checkbox';bi.checked=!set.nobar;bi.onchange=function(){set.nobar=!this.checked;keep();ui();list();t0=0};bl.append(bi);ri.type='checkbox';ri.checked=rise()!=='n';ri.onchange=function(){rise(this.checked?'y':'n');ui();list();t0=0};rl.append(ri);
  var LM=.5,LX=120,u=Math.log(LX/LM),put=function(x){x=+Math.min(LX,Math.max(LM,x)).toFixed(1);if(Math.abs(x-nat(cur)/spd0(cur))<.06)delete set.len[cur.id];else set.len[cur.id]=x;keep();info();t0=0;later();lens(1);return x};
  lr.type='range';lr.min=0;lr.max=1000;lr.setAttribute('aria-label','영상 길이');ln.type='number';ln.min=LM;ln.max=LX;ln.step=.5;ln.setAttribute('aria-label','영상 길이 (초)');lz.type='button';
  lr.oninput=function(){ln.value=put(LM*Math.exp(u*lr.value/1000))};ln.onchange=function(){if(+ln.value>0)put(+ln.value);lens()};lz.onclick=function(){delete set.len[cur.id];keep();info();t0=0;later();lens()};lr.pos=function(v){return Math.log(Math.max(LM,v)/LM)/u*1000};
  lw=el('div','ln spd');lw.append(el('span','','길이'),lr,ln,el('b','','초'),lz)})();
function lens(only){var l=set.len[cur.id],v=l||+(nat(cur)/spd0(cur)).toFixed(1);if(!only){lr.value=lr.pos(v);ln.value=v}lz.disabled=!l;var x=xt(cur);lb.hidden=!l;lb.textContent=!l?'':cur.free?cur.free:x>0?(cur.roll?'늘어난 만큼 계속 스크롤하거나 넘겨요.':cur.loop?'늘어난 만큼 효과가 다시 반복돼요.':cur.str?'움직임이 길이에 맞춰 천천히 이어져요.':cur.hold!=null?'늘어난 만큼 가운데에서 더 오래 머물러요.':'늘어난 만큼 마지막 모습이 이어져요.'):'원래보다 짧아서 전체가 조금 빨라져요.'}
(function(){var t=$('oTouch');if(!t||$('oSug'))return;var l=document.createElement('label');l.className='ln';l.innerHTML='키보드 자동완성 줄<input type="checkbox" id="oSug">';t.closest('label').after(l)})();
[['oExit','exit'],['oTouch','touch'],['oSug','sug']].forEach(function(p){$(p[0]).checked=set[p[1]];$(p[0]).onchange=function(){set[p[1]]=this.checked;keep();ui();list();t0=0;SND.update()}});
/* 속도 칸: 저장 단추 바로 아래 */
var SPD,sr=el('input'),sn=el('input'),sz=el('button','ghost','1배로');
(function(){var w=el('div','ln spd'),l=el('span','','속도'),SM=.1,SX=5,u=Math.log(SX/SM),put=function(x){x=Math.min(SX,Math.max(SM,x));x=+x.toFixed(2);if(Math.abs(x-1)<.04)x=1;if(x===1)delete set.sp[cur.id];else set.sp[cur.id]=x;keep();info();t0=0;later();lens();return x};
  sr.type='range';sr.min=0;sr.max=1000;sr.setAttribute('aria-label','속도');sn.type='number';sn.min=SM;sn.max=SX;sn.step=.1;sn.setAttribute('aria-label','속도 (배)');sz.type='button';
  sr.oninput=function(){sn.value=put(SM*Math.exp(u*sr.value/1000))};sn.onchange=function(){if(+sn.value>0)put(+sn.value);speed()};sz.onclick=function(){put(1);speed()};
  sr.pos=function(v){return Math.log(v/SM)/u*1000};w.append(l,sr,sn,el('b','','배'),sz);SPD={v:w,l:lw}})();
function speed(){var v=spd(cur);sr.value=sr.pos(v);sn.value=v}
$('again').onclick=function(){SEQ.play();pz=null;SK.sync();t0=0};addEventListener('resize',fit);
/* 미리보기 멈추기·원하는 순간으로 옮기기(한 모션일 때. 이어서 볼 때는 seq-ui 의 막대) */
var pz=null,SK=(function(){var w=el('div','seek'),b=el('button','ghost'),r=el('input'),n=el('b'),T1=1;b.type='button';r.type='range';r.min=0;r.max=1000;r.value=0;r.setAttribute('aria-label','보일 순간');
  b.onclick=function(){if(busy)return;if(pz==null){pz=Math.min(T1,(performance.now()-t0)/1000);SND.halt()}else{t0=performance.now()-(pz>T1-.05?0:pz*1000);pz=null}q.sync()};r.oninput=function(){if(busy)return;if(pz==null)SND.halt();pz=r.value/1000*T1;q.sync()};
  w.append(b,r,n);document.querySelector('.view .now').after(w);var q={at:function(t,T){T1=T;w.hidden=false;r.value=t/T*1000;n.textContent=t.toFixed(1)+' / '+T.toFixed(1)+'초'},sync:function(){b.textContent=pz==null?'멈춤':'재생'},hide:function(){w.hidden=true}};q.sync();return q})();
/* ── 저장 ── */
function note(s){$('note').textContent=s||'';$('note').hidden=!s}
function wait(){return new Promise(function(r){var c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)})}
/* 그린스크린 색: 기본은 초록. 모션에 초록이 있으면 가장 겹치지 않는 색으로 바꾼다 */
var KEYS=[['초록','#00ff00',120],['분홍','#ff00ff',300],['파랑','#0000ff',240],['하늘','#00ffff',180],['노랑','#ffff00',60],['빨강','#ff0000',0]];
function key(c){var v=el('canvas'),x=v.getContext('2d',{willReadFrequently:true}),h=new Float64Array(360),n=0,i,j,d;v.width=108;v.height=Math.round(108*wh()[1]/wh()[0]);
  for(i=0;i<24;i++){if(SEQ.on())SEQ.draw(x,SEQ.plan().T*(i+.5)/24);else K.render(x,c,K.total(c,set.exit)*(i+.5)/24,{exit:set.exit});d=x.getImageData(0,0,v.width,v.height).data;for(j=0;j<d.length;j+=4){if(d[j+3]<90)continue;n++;var r=d[j],g=d[j+1],b=d[j+2],M=Math.max(r,g,b),q=M-Math.min(r,g,b);if(M<50||q/M<.3)continue;var u=M===r?((g-b)/q+6)%6:M===g?(b-r)/q+2:(r-g)/q+4;h[Math.floor(u*60)%360]+=q/255}}
  var res=KEYS.map(function(k){var s=0;for(var a=0;a<360;a++){var e=Math.abs(a-k[2]);e=Math.min(e,360-e);if(e<48)s+=h[a]*(1-e/60)}return s/Math.max(1,n)});
  if(res[0]<.0008)return KEYS[0];return KEYS[res.indexOf(Math.min.apply(0,res))]}
async function make(c,mov,bg,prog){
  var J=SEQ.on(),s=wh(),W=s[0],H=s[1],fps=+set.fps,sp=span(c),v=spd(c),n=Math.max(1,Math.round((J?SEQ.plan().T:(sp.b-sp.a)/v)*fps)),cv=el('canvas'),o={exit:sp.ex,bg:bg,x:sp.x},i,shot=function(){J?SEQ.draw(x,(i+.5)/fps,bg):K.render(x,c,sp.a+(i+.5)/fps*v,o)};cv.width=W;cv.height=H;
  var x=cv.getContext('2d',{willReadFrequently:mov});
  var au=set.sound?await SND.mix(c,n/fps,(J?SEQ.plan().L.slice(-1)[0].ex:sp.ex)?.25:0):null;
  if(mov){var m=new ProResMov(W,H,fps);for(i=0;i<n;i++){if(stop)throw new Error('stop');await vseek(i/fps);shot();m.add(x.getImageData(0,0,W,H).data);if(i%3===0){prog(i/n);await wait()}}return m.finish(au&&SND.pcm(au))}
  if(!window.VideoEncoder)throw new Error('mp4');
  var cfg={codec:'avc1.640033',width:W,height:H,bitrate:24e6,framerate:fps,latencyMode:'quality'};if(!(await VideoEncoder.isConfigSupported(cfg)).supported)throw new Error('mp4');
  var aa=au&&await SND.aac(),mux=new Mp4Muxer.Muxer(Object.assign(aa?{audio:{codec:'aac',numberOfChannels:2,sampleRate:48000}}:{},{target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:fps},fastStart:'in-memory'})),bad,en=new VideoEncoder({output:function(a,b){mux.addVideoChunk(a,b)},error:function(e){bad=e}});en.configure(cfg);
  try{for(i=0;i<n;i++){if(stop)throw new Error('stop');if(bad)throw bad;await vseek(i/fps);shot();var f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});en.encode(f,{keyFrame:i%fps===0});f.close();prog(i/n);do{await wait()}while(en.encodeQueueSize>6&&!bad)}
  await en.flush();if(bad)throw bad}finally{if(en.state!=='closed')en.close()}if(aa)await SND.encode(au,mux);mux.finalize();var out=new Blob([mux.target.buffer],{type:'video/mp4'});if(au&&!aa)out.wav=SND.wav(au);return out;
}
function down(b,name){var a=el('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4)}
async function run(mov){
  if(busy)return;now();busy=true;SND.halt();if(SEQ.on())SEQ.plan(1);await emj((SEQ.on()?SEQ.plan().L:[{c:cur}]).map(function(g){return JSON.stringify(K.scan(g.c).t)+K.scan(g.c).emo.join('')}).join('')+JSON.stringify(set.edit)+JSON.stringify(set.seq||0)+'😀');stop=false;vk().forEach(function(k){var c=O.img[k];if(c&&c.vid){c.vid.pause();c.at=-1}});note('');$('prog').hidden=false;$('mov').disabled=$('mp4').disabled=PNG.disabled=true;document.body.classList.add('busy');
  try{await fonts;var c=cur,k=mov?null:key(c),b=await make(c,mov,k&&k[1],function(p){$('pb').style.width=p*100+'%';$('pt').textContent='저장 중 '+Math.round(p*100)+'%'});down(b,fname(c)+(mov?'.mov':'.mp4'));if(b.wav)down(b.wav,fname(c)+'.wav');
    note((mov?'투명 MOV를 저장했어요.':'MP4를 저장했어요. 배경은 '+k[0]+'색('+k[1].toUpperCase()+')'+(k===KEYS[0]?'이에요.':'이에요. 모션에 초록이 있어서 바꿨어요.'))+' ('+(b.size/1048576).toFixed(1)+'MB)'+(b.wav?' 이 브라우저는 MP4에 소리를 넣지 못해서 소리는 WAV로 따로 저장했어요. MOV로 저장하면 같이 들어가요.':''))}
  catch(e){note(e.message==='stop'?'저장을 멈췄어요.':e.message==='mp4'?'이 브라우저는 MP4 저장을 지원하지 않아요. 크롬을 쓰거나 MOV로 저장해 주세요.':'저장하지 못했어요. 다시 눌러 주세요. ('+e.message+')')}
  busy=false;t0=0;$('prog').hidden=true;$('pb').style.width=0;$('mov').disabled=$('mp4').disabled=PNG.disabled=false;document.body.classList.remove('busy');
}
/* 지금 보이는 순간의 화면만 PNG로. 폰 모양·배경색 없이 화면(393×852)만 3배 크기, 부품과 PC는 그 모양만(뒤는 투명) */
var PNG=el('button','main img','이미지 ');PNG.type='button';PNG.append(el('small','','화면만'));document.querySelector('.view .acts').append(PNG);
async function shoot(){if(busy)return;now();var Q=SEQ.on(),c=cur,cv=el('canvas'),x=cv.getContext('2d'),sp=span(c),T=(sp.b-sp.a)/spd(c),z=Q?SEQ.pause():pz,u=z!=null?z:Math.max(0,(performance.now()-t0)/1000),kb=O.bare,kf=O.fit,b=c.box,w=typeof b[0]==='function'?b[0]():b[0],h=b[1],a=[393,852],k;
  busy=true;PNG.disabled=true;note('');try{await fonts;O.bare=true;O.fit='all';
    if(Q){a=SEQ.plan().L.every(function(g){return phone(g.c)||g.c.full})?a:wh();k=a[0]===393?3:1;cv.width=a[0]*k;cv.height=a[1]*k;SEQ.plan(1);SEQ.draw(x,Math.min(u,SEQ.plan().T-.001))}
    else{var ph=c.full||w===393&&h===852||w===852&&h===393;if(!c.full)a=[w,h];k=ph?3:Math.min(4,Math.max(1,2400/Math.max(w,h)));var o={exit:sp.ex,x:sp.x},t=sp.a+Math.min(u,T)*spd(c);
      if(ph){cv.width=a[0]*3;cv.height=a[1]*3;K.render(x,c,t,o)}
      else{/* render 는 둘레를 10% 비우고 작은 것은 180까지만 키우므로 넉넉히 그린 뒤 그림이 있는 데까지만 자른다 */
        var m=Math.max(w,h,180)*k*1.150,g=el('canvas'),y=g.getContext('2d',{willReadFrequently:true});g.width=g.height=Math.round(m);K.render(y,c,t,o);var d=y.getImageData(0,0,g.width,g.height).data,W=g.width,L=W,R=0,U=W,B=0,i,j;for(j=0;j<W;j++)for(i=0;i<W;i++)if(d[(j*W+i)*4+3]>3){if(i<L)L=i;if(i>R)R=i;if(j<U)U=j;if(j>B)B=j}if(R<L)throw new Error('이 순간에는 아무것도 없어요');cv.width=R-L+1;cv.height=B-U+1;x.drawImage(g,-L,-U)}}
    var bl=await new Promise(function(r){cv.toBlob(r,'image/png')}),fn=fname(c)+'-'+u.toFixed(1)+'s.png',fl=window.File&&new File([bl],fn,{type:'image/png'});
    if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[fl]})){try{await navigator.share({files:[fl]});note('화면 이미지를 내보냈어요. ('+cv.width+'×'+cv.height+')')}catch(e){if(e.name!=='AbortError')down(bl,fn)}}
    else{down(bl,fn);note('화면 이미지를 저장했어요. ('+cv.width+'×'+cv.height+')')}}
  catch(e){note('이미지를 저장하지 못했어요. ('+e.message+')')}
  O.bare=kb;O.fit=kf;if(Q)SEQ.plan(1);busy=false;PNG.disabled=false;if(z==null)t0=performance.now()-u*1000;ps=t0}
PNG.onclick=shoot;$('mov').onclick=function(){run(true)};$('mp4').onclick=function(){run(false)};$('stop').onclick=function(){stop=true};
/* Pretendard를 먼저 받아 둔 다음 그린다 */
var fonts=Promise.race([Promise.all([400,500,600,700,800,900].map(function(w){return document.fonts.load(w+' 17px Pretendard','가A').catch(function(){})})),new Promise(function(r){setTimeout(r,8000)})]);
/* 이모지 글꼴은 크기가 있어 뒤에서 받고, 다 받으면 다시 그린다 */
function emj(s){return K.APPLE?Promise.resolve():Promise.race([document.fonts.load('17px Emj',s||'😀').catch(function(){}),new Promise(function(r){setTimeout(r,20000)})])}
if(!K.APPLE){emj();document.fonts.addEventListener('loadingdone',function(){if(!busy)later()})}
/* 전에 넣은 사진 불러오기 */
db.then(function(d){if(!d)return;var q=d.transaction('img').objectStore('img').openCursor(),w=[];q.onsuccess=function(){var c=q.result;if(c){w.push([c.key,c.value]);c.continue()}else if(w.length)Promise.all(w.map(function(p){names[p[0]]=p[1].n;return load(p[1].b).then(function(v){O.img[p[0]]=v},function(){})})).then(function(){edit();list()})}});
EDT.init({set:set,keep:keep,sec:sec,el:el,more:more,many:many,photos:photos,word:word,put:put,drop:drop,setImg:setImg,names:names,later:later,edit:function(){edit()},list:list,cur:function(){return cur},on:function(){return SEQ.on()},busy:function(){return busy},hold:function(t){pz=t;SK.sync()},tab:function(){return set.tab},time:function(){var s=span(cur);return s.a+(pz!=null?pz:Math.min((performance.now()-t0)/1000,(s.b-s.a)/spd(cur)))*spd(cur)}});
SND.init({set:set,keep:keep,at:SHP,cur:function(){return cur},again:function(){t0=0},chain:function(){return SEQ.on()?SEQ.plan():null},plan:function(c){var s=span(c),v=spd(c);return{a:s.a,x:s.x,v:v,T:(s.b-s.a)/v,fade:s.ex?.25:0}}});
SEQ.init({photos:photos,cues:cues,quiet:function(){SND.halt();Object.keys(O.img).forEach(function(k){var v=O.img[k]&&O.img[k].vid;if(v)v.pause()})},more:function(d,g,n){more(d,g.children,n,'문구')},aim:aim,set:set,keep:keep,xt:xt,spd:spd,busy:function(){return busy},cur:function(){return cur},pick:function(c){pick(c);SEQ.head()},info:info,opts:opts,tab:tab,ui:ui,list:list,marks:function(){SEQ.marks($('list'))},jump:function(s){t0=s?performance.now()-s*1000:0},stage:function(){document.querySelector('.top').scrollIntoView({behavior:'smooth',block:'start'})}},PANE.list,PANE.seq);
if(A.tl)delete set.join;requestAnimationFrame(loop);tab(set.tab,1);sync();aim(cur);ui();speed();soon();list();if(A.tl){var sb=document.querySelector('.seqb');if(sb)sb.style.display='none';if(set.tab==='make')tab('make')}
/* 새로고침해도 보던 자리 그대로(사용자 요청): 창·안쪽 스크롤(.view·#edit)·펼친 '더 보기'·미리보기 순간. 손을 대면 더 옮기지 않는다 */
(function(){var key=A.key+'-pos',P={},n=0,hit=0,on;try{P=JSON.parse(localStorage.getItem(key))||{};history.scrollRestoration='manual'}catch(e){}
  var box=function(){return[document.scrollingElement,document.querySelector('.view'),document.getElementById('edit')]},more=function(){return[].slice.call(document.querySelectorAll('.pane:not([hidden]) details'))};
  on=!!P.y;['wheel','touchstart','pointerdown','keydown'].forEach(function(t){addEventListener(t,function(){on=false},{passive:true,capture:true})});
  function save(){if(on)return;try{localStorage.setItem(key,JSON.stringify({y:box().map(function(e){return e?Math.round(e.scrollTop):0}),o:more().map(function(d){return d.open?1:0}),pz:pz,id:set.id,tab:set.tab}))}catch(e){}}
  addEventListener('scroll',save,{passive:true,capture:true});addEventListener('pagehide',save);addEventListener('beforeunload',save);addEventListener('visibilitychange',save);addEventListener('click',function(){setTimeout(save,300)},true);
  if(P.pz!=null&&P.id===set.id&&!SEQ.on()){pz=P.pz;SK.sync()}
  (function back(){if(!on)return;var ok=P.id===set.id&&P.tab===set.tab;if(!ok){on=false;return}
    more().forEach(function(d,i){if(P.o&&P.o[i])d.open=true});var all=true;box().forEach(function(e,i){if(!e)return;var y=P.y[i]||0;if(Math.abs(e.scrollTop-y)>=2){e.scrollTo({top:y,behavior:'instant'});if(Math.abs(e.scrollTop-y)>=2)all=false}});
    hit=all?hit+1:0;if(hit<30&&++n<150)setTimeout(back,100);else on=false})()})();
/* 다른 페이지로 갈 때 캔버스를 비움: 아이폰은 캔버스 메모리를 여러 페이지가 나눠 써서, 남겨 두면 다음 앱의 미리보기가 빈칸이 됨 */
addEventListener('pagehide',function(e){if(e.persisted)[].forEach.call(document.querySelectorAll('canvas'),function(c){c.width=c.height=1})});addEventListener('pageshow',function(e){if(e.persisted)location.reload()});
fonts.then(function(){list();fit()});
window.EV={key:key};
})();
