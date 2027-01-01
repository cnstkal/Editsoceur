/* 화면 묶기: 상태 S 하나(보정값 P 와 원본은 따로)와 실행 취소 기록 */
(function(){
var CM=window.CM,$=function(i){return document.getElementById(i)},clamp=CM.clamp;
var S={P:CM.defaults(),auto:null,tweak:{},filter:null},src=null,ref=null,hist=[],hi=-1,band='red',zoomSet,curve,view,saving=false;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(x,f,c){var b=el('button',c||'',x);b.type='button';b.onclick=f;return b}
var tt;function toast(m){$('toast').textContent=m;$('toast').className='on';clearTimeout(tt);tt=setTimeout(function(){$('toast').className=''},2600)}
function busy(m){$('busy').hidden=!m;$('busy').textContent=m||''}

/* ── 사진 읽기 ── */
function small(img,w,h,max){var s=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));var g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(img,0,0,c.width,c.height);return c}
function data(c){return c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height)}
function decode(f){return createImageBitmap(f).catch(function(){throw new Error('이 파일은 읽을 수 없는 사진입니다')})}
function setSrc(f){
  if(!f){src=null;$('empty').hidden=false;$('cv').style.visibility='hidden';S.P=CM.defaults();S.auto=null;S.filter=null;S.tweak={};hist=[];hi=-1;begin();view.onDraw({});return Promise.resolve()}
  busy('사진을 여는 중');
  return decode(f).then(function(b){
    var max=Math.min(view.gpu?view.gpu.max:4096,/iPhone|iPad|Android/i.test(navigator.userAgent)?4096:8192),tex=Math.max(b.width,b.height)>max?small(b,b.width,b.height,max):b,mid=small(b,b.width,b.height,512),sm=small(mid,mid.width,mid.height,200);
    src={file:f,name:(f.name||'사진').replace(/\.[^.]+$/,''),w:b.width,h:b.height,tex:tex,small:data(sm),thumb:data(small(mid,mid.width,mid.height,120)),s:CM.samples(data(mid),5000)};
    if(tex!==b&&b.close)b.close();
    /* 새 사진: 고른 필터(고친 값 포함)는 그대로, 참고 사진이 있으면 이 사진에 맞춰 다시 계산, 아니면 처음부터 */
    if(ref&&ref.profile)S.P=match();else if(!S.filter){S.P=CM.defaults();S.auto=null}
    $('empty').hidden=true;$('cv').style.visibility='';view.load({w:src.w,h:src.h,tex:tex,small:src.small});hist=[];hi=-1;begin();filters();
  }).catch(function(e){toast(e.message)}).finally(function(){busy()});
}
function setRef(f){
  if(!f){ref=null;$('refBox').hidden=true;S.tweak={};refresh();return Promise.resolve()}
  busy('색감을 분석하는 중');
  return decode(f).then(function(b){var c=small(b,b.width,b.height,640);b.close&&b.close();ref={cv:c,name:(f.name||'').replace(/\.[^.]+$/,''),crop:null,profile:null};$('refBox').hidden=false;drawRef();return analyze()}).catch(function(e){toast(e.message)}).finally(function(){busy()});
}
function analyze(){
  var c=ref.crop,w=ref.cv.width,h=ref.cv.height,me=ref,o=ref.cv;
  if(c){o=document.createElement('canvas');o.width=Math.max(8,Math.round(c[2]*w));o.height=Math.max(8,Math.round(c[3]*h));o.getContext('2d').drawImage(ref.cv,-c[0]*w,-c[1]*h)}
  return CM.analyze(data(small(o,o.width,o.height,320))).then(function(p){if(ref!==me)return;ref.profile=p;ref.thumb=small(o,o.width,o.height,160).toDataURL('image/jpeg',.8);S.tweak={};applyRef()});
}
function match(){S.filter=null;var p=CM.match(src.s,CM.tweaked(ref.profile,S.tweak));S.auto=CM.clone(p);return p}
function applyRef(){
  if(!ref||!ref.profile)return toast('참고 사진을 먼저 넣어 주세요');
  if(!src){refresh();return toast('분석했어요. 보정할 사진을 넣으면 적용됩니다')}
  S.P=match();commit();refresh();toast('참고 사진의 색감을 맞췄어요');
}

/* 참고 사진에서 분석할 부분 고르기 */
function drawRef(){
  var c=$('refCv'),w=ref.cv.width,h=ref.cv.height;c.width=w;c.height=h;var g=c.getContext('2d');g.drawImage(ref.cv,0,0);
  if(ref.crop){var r=ref.crop;g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.rect(0,0,w,h);g.rect(r[0]*w,r[1]*h,r[2]*w,r[3]*h);g.fill('evenodd');g.strokeStyle='#fff';g.lineWidth=w/150;g.strokeRect(r[0]*w,r[1]*h,r[2]*w,r[3]*h)}
  $('refAll').disabled=!ref.crop;
}
(function(){var c=$('refCv'),st=null;
  function at(e){var r=c.getBoundingClientRect();return [clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1)]}
  c.addEventListener('pointerdown',function(e){if(!ref)return;e.preventDefault();c.setPointerCapture(e.pointerId);st={p:at(e),old:ref.crop}});
  c.addEventListener('pointermove',function(e){if(!st)return;var p=at(e);ref.crop=[Math.min(p[0],st.p[0]),Math.min(p[1],st.p[1]),Math.abs(p[0]-st.p[0]),Math.abs(p[1]-st.p[1])];drawRef()});
  c.addEventListener('pointerup',function(){if(!st||!ref)return;var o=st.old;st=null;if(ref.crop===o)return;if(ref.crop[2]<.06||ref.crop[3]<.06){ref.crop=o;drawRef();return}analyze().catch(function(e){toast(e.message)})});
  c.addEventListener('pointercancel',function(){if(st&&ref){ref.crop=st.old;st=null;drawRef()}});
})();

/* ── 기록 ── */
function snap(){return JSON.stringify({P:S.P,auto:S.auto,tweak:S.tweak,filter:S.filter})}
function commit(){var s=snap();if(hist[hi]===s)return;hist.length=hi+1;hist.push(s);if(hist.length>80)hist.shift();hi=hist.length-1;buttons()}
function begin(){commit();refresh()}
function go(d){if(hi+d<0||hi+d>=hist.length)return;hi+=d;Object.assign(S,JSON.parse(hist[hi]));refresh();buttons()}
function buttons(){$('undo').disabled=hi<=0;$('redo').disabled=hi>=hist.length-1;$('reset').disabled=CM.isDefault(S.P)&&S.P.strength===100;['savePng','saveJpg'].forEach(function(i){$(i).disabled=!src||saving})}

/* ── 그리기 ── */
var rq=0;function live(){if(rq)return;rq=requestAnimationFrame(function(){rq=0;view.recipe(CM.bake(S.P));buttons()})}
function refresh(){panels();live();$('filters').querySelectorAll('.th').forEach(function(t){var on=t.dataset.id===(S.filter||'none')&&(S.filter||CM.isDefault(S.P));t.setAttribute('aria-pressed',!!on)})}

/* ── 슬라이더 ── */
function slider(name,min,max,step,def,get,set,color){
  var r=el('div','sl'),n=el('span','',name),a=el('input'),b=el('input');
  a.type='range';b.type='number';b.inputMode=min<0?'text':'decimal';[a,b].forEach(function(i){i.min=min;i.max=max;i.step=step;i.setAttribute('aria-label',name)});
  if(color)a.style.accentColor=color;
  function show(){var v=get();a.value=v;if(document.activeElement!==b)b.value=v;r.classList.toggle('ch',v!==def)}
  function put(v){v=clamp(+v||0,min,max);v=Math.round(Math.round(v/step)*step*100)/100;set(v);show();live()}
  a.oninput=function(){put(a.value)};a.onchange=commit;
  b.oninput=function(){if(b.value!==''&&!isNaN(b.value))put(b.value)};b.onchange=function(){if(b.value==='')put(def);b.blur();show();commit()};
  n.title='눌러서 처음 값으로';n.onclick=function(){put(def);commit()};
  r.append(n,a,b);r.show=show;show();return r;
}
var shows=[],fxShows=[];
function build(){
  var b=$('pBasic'),add=function(p,s){p.append(s);shows.push(s)};
  add(b,slider('적용 강도',0,100,1,100,function(){return S.P.strength},function(v){S.P.strength=v}));
  CM.BASIC.forEach(function(g){b.append(el('h3','',g[0]));g[1].forEach(function(d){add(b,slider(d[1],d[2],d[3],d[5],d[4],function(){return S.P[d[0]]},function(v){S.P[d[0]]=v}))})});
  CM.BANDS.forEach(function(q){var x=btn('',function(){band=q[0];panels()});x.dataset.b=q[0];x.style.setProperty('--c',q[3]);x.append(el('i'),el('span','',q[1]));$('bandPick').append(x)});
  ['색조','채도','밝기'].forEach(function(n,i){add($('bandSl'),slider(n,-100,100,1,0,function(){return S.P.hsl[band][i]},function(v){S.P.hsl[band][i]=v}))});
  curve=new CM.Curve($('curve'),{input:live,commit:commit});
  $('cvPick').onclick=function(e){var c=e.target.dataset.c;if(!c)return;[].forEach.call(this.children,function(x){x.classList.toggle('on',x===e.target)});curve.channel(c)};
  $('ptDel').onclick=function(){curve.remove()};$('cvReset').onclick=function(){curve.reset()};
  $('bandReset').onclick=function(){CM.BANDS.forEach(function(q){S.P.hsl[q[0]]=[0,0,0]});commit();refresh()};
  var s=$('fxAdd');s.append(new Option('＋ 효과 더하기',''));CM.FXT.forEach(function(t){s.append(new Option(CM.FX[t][0],t))});
  s.onchange=function(){if(s.value){if(S.P.fx.length>=CM.FXMAX)toast('효과는 '+CM.FXMAX+'개까지예요');else{S.P.fx.push(CM.newFx(s.value));commit();refresh()}}s.value=''};
}
function panels(){
  shows.forEach(function(s){s.show()});
  [].forEach.call($('bandPick').children,function(x){x.setAttribute('aria-pressed',x.dataset.b===band);x.classList.toggle('ch',S.P.hsl[x.dataset.b].some(Boolean))});
  curve.set(S.P,src&&src.hist||(src&&(src.hist=histo(src.s))));
  fx();ana();
}
function histo(s){var h=[0,1,2].map(function(){return new Array(64).fill(0)});for(var i=0;i<s.rgb.length;i++)h[i%3][Math.min(63,s.rgb[i]*64|0)]++;return h}
function fx(){
  var L=$('fxList'),a=S.P.fx;L.textContent='';if(!a.length)L.append(el('p','hint','걸린 효과가 없어요. 필터를 누르거나 아래에서 더해 주세요. 위에서부터 차례로 걸려요.'));
  a.forEach(function(f,i){
    var c=el('div','card'+(f.on?'':' off')),h=el('div','hd');h.append(el('b','',(i+1)+'. '+CM.FX[f.t][0]));c.append(h);
    if(f.t==='layer'){var q=el('div','two'),col=el('input'),m=el('select');col.type='color';col.value=f.color;col.setAttribute('aria-label','레이어 색');col.oninput=function(){f.color=col.value;live()};col.onchange=commit;
      CM.MODES.forEach(function(x){m.append(new Option(x[1],x[0]))});m.value=f.m;m.setAttribute('aria-label','합성 방식');m.onchange=function(){f.m=m.value;live();commit()};q.append(col,m);c.append(q)}
    if(f.t==='noise'){var ty=el('select');ty.setAttribute('aria-label','노이즈 종류');ty.append(new Option('흑백 노이즈','gray'),new Option('컬러 노이즈','color'));ty.value=f.k;ty.onchange=function(){f.k=ty.value;live();commit()};c.append(ty)}
    CM.FX[f.t][1].forEach(function(d){c.append(slider(d[1],d[2],d[3],1,d[4]&&f.t!=='layer'?d[4]:f.t==='layer'?100:0,function(){return f[d[0]]},function(v){f[d[0]]=v},f.t==='cb'?{r:'#e23b3b',g:'#1f9d48',b:'#2f62e0'}[d[0]]:''))});
    var o=el('div','ops');function mv(d){return function(){var t=a[i];a[i]=a[i+d];a[i+d]=t;commit();refresh()}}
    var u=btn('↑',mv(-1)),w=btn('↓',mv(1));u.disabled=!i;w.disabled=i===a.length-1;u.setAttribute('aria-label','위로');w.setAttribute('aria-label','아래로');
    o.append(u,w,btn(f.on?'끄기':'켜기',function(){f.on=f.on?0:1;commit();refresh()}),btn('✕ 삭제',function(){a.splice(i,1);commit();refresh()}));c.append(o);L.append(c);
  });
}

/* ── 분석 탭 ── */
var anaKey=null,anaShows=[];
function ana(){
  var b=$('pAna'),p=ref&&ref.profile;if(anaKey===p&&p){anaShows.forEach(function(s){s.show()});table(p);return}
  anaKey=p;anaShows=[];b.textContent='';
  if(!p){anaKey=null;b.append(el('p','hint','참고 사진을 넣으면 색감을 분석한 값이 여기에 나와요.'));return}
  var pal=el('div','pal');p.palette.forEach(function(c){var i=el('i');i.style.background=c.hex;i.style.flexGrow=Math.max(.05,c.w);i.title=c.hex;pal.append(i)});
  b.append(el('h3','','전체 색 분위기'),pal);
  var c=el('canvas','his');c.width=600;c.height=180;var g=c.getContext('2d');g.globalCompositeOperation='multiply';['#ff8f8f','#8fdc9f','#93b0ff'].forEach(function(k,i){var h=p.hist[i],m=Math.max.apply(0,h.slice(1,63))||1;g.fillStyle=k;g.beginPath();g.moveTo(0,180);h.forEach(function(v,j){g.lineTo(j/63*600,180-Math.min(1,v/m)*170)});g.lineTo(600,180);g.fill()});
  b.append(el('h3','','RGB 분포'),c,el('h3','','분석값'),Object.assign(el('dl','ana'),{id:'anaT'}));
  var sw=el('div','sws');function sq(n,rgb,ok){var d=el('div'),i=el('i');if(ok)i.style.background=CM.hex(rgb[0],rgb[1],rgb[2]);d.append(i,el('span','',n+(ok?'':' 없음')));sw.append(d)}
  sq('피부톤',p.skin.rgb,p.skin.w>.02);sq('배경',p.bg.rgb,p.bg.w>0);
  [['어두운 곳',0,.25],['중간',2,.5],['밝은 곳',4,.85]].forEach(function(z){var o=CM.fromLab(Math.cbrt(CM.dec(z[2])),p.z[z[1]].a,p.z[z[1]].b,[0,0,0]);sq(z[0]+' 색 기운',o,1)});
  b.append(el('h3','','피부·배경·명암별 색'),sw,el('h3','','색상별 채도·밝기'));
  var t=el('div','bt');CM.BANDS.forEach(function(q,i){var x=p.bands[i],r=el('div'),d=el('i');d.style.background=q[3];r.append(d,el('span','',q[1]),el('em','',x.w<.01?'거의 없음':'채도 '+Math.round(Math.min(1,x.c/.25)*100)+' · 밝기 '+Math.round(x.l*100)+' · '+Math.round(x.w*100)+'%'));t.append(r)});b.append(t);
  b.append(el('h3','','분석값 수정'),el('p','hint','참고 사진의 분석 결과를 다듬으면 보정값을 다시 계산해요. 직접 고친 값은 새로 계산한 값으로 바뀝니다.'));
  CM.TWEAK.forEach(function(k){var s=slider(k[1],-100,100,1,0,function(){return S.tweak[k[0]]||0},function(v){S.tweak[k[0]]=v;clearTimeout(tw);tw=setTimeout(function(){tw=0;retweak()},60)}),a=s.children;
    a[1].onchange=a[2].onchange=function(){if(tw){clearTimeout(tw);tw=0}retweak();commit()};a[0].onclick=function(){S.tweak[k[0]]=0;retweak();commit()};b.append(s);anaShows.push(s)});
  table(p);
}
var tw=0;function retweak(){if(src){S.P=match()}refresh()}
function table(p){var d=$('anaT');d.textContent='';var q=CM.tweaked(p,S.tweak);CM.describe(q).forEach(function(r){d.append(el('dt','',r[0]),el('dd','',r[1]))})}

/* ── 필터 ── */
function preview(k){var im=src?src.thumb:sample(),c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').putImageData(CM.processData(im,k,CM.bloomMap(im,k)),0,0);return c}
var smp;function sample(){if(smp)return smp;var c=document.createElement('canvas');c.width=c.height=90;var g=c.getContext('2d'),l=g.createLinearGradient(0,0,90,90);[['#f4efe8',0],['#d9a98c',.35],['#8c5a48',.6],['#4f6a86',.8],['#1d1a1c',1]].forEach(function(s){l.addColorStop(s[1],s[0])});g.fillStyle=l;g.fillRect(0,0,90,90);return smp=g.getImageData(0,0,90,90)}
function filters(){
  var F=$('filters');F.textContent='';
  [{id:'none',n:'필터 없음',fx:[]}].concat(CM.FILTERS).forEach(function(f){
    var t=btn('',function(){S.P=make(f);S.auto=null;S.tweak={};S.filter=f.id==='none'?null:f.id;commit();refresh()},'th');t.dataset.id=f.id;t.append(preview(CM.bake(make(f))),el('span','',f.n));F.append(t)});
  refresh();
}
function make(f){var p=CM.defaults();p.fx=CM.clone(f.fx);p.bloom=f.bloom||0;return p}

/* ── 스타일 ── */
function styles(){
  return CM.store.all().then(function(a){
    var L=$('styles');L.textContent='';if(!a.length)L.append(el('p','hint','저장한 스타일이 없어요. ‘저장’을 누른 것만 이 기기에 남습니다.'));
    a.forEach(function(s){
      var c=el('div','card st'),i=el('img'),h=el('div','hd'),n=el('input'),o=el('div','ops');i.alt='';i.src=s.thumb;n.value=s.name;n.maxLength=30;n.setAttribute('aria-label','스타일 이름');
      n.onchange=function(){s.name=n.value.trim()||s.name;n.value=s.name;CM.store.put(s).catch(fail)};h.append(i,n);
      o.append(btn('불러오기',function(){load(s)},'main'),btn('덮어쓰기',function(){CM.store.put(Object.assign(pack(),{id:s.id,name:s.name,at:s.at})).then(styles).then(function(){toast('지금 값으로 바꿨어요')}).catch(fail)}),
        btn('복제',function(){CM.store.put(Object.assign(CM.clone(s),{id:CM.store.id(),name:s.name+' 사본',at:Date.now()})).then(styles).catch(fail)}),btn('✕ 삭제',function(){if(confirm('‘'+s.name+'’ 스타일을 삭제할까요?'))CM.store.del(s.id).then(styles).catch(fail)}));
      c.append(h,o);L.append(c)});
  }).catch(fail);
}
function fail(e){console.error(e);toast('스타일을 저장소에서 다루지 못했어요: '+(e&&e.message||e))}
function pack(){return CM.clone({P:S.P,auto:S.auto,tweak:S.tweak,filter:S.filter,profile:S.auto&&ref?ref.profile:null,thumb:S.auto&&ref&&ref.thumb||preview(CM.bake(S.P)).toDataURL('image/jpeg',.8)})}
/* 참고 사진에서 만든 스타일은 지금 사진에 맞춰 다시 계산하고, 사람이 고쳤던 만큼을 그 위에 더한다 */
function load(s){
  s=CM.clone(s);
  if(s.profile){ref={profile:s.profile,thumb:s.thumb,name:s.name,cv:null,crop:null};$('refBox').hidden=true;S.tweak=s.tweak||{};
    if(src){var p=match(),q=s.P,a=s.auto;CM.BASIC.forEach(function(g){g[1].forEach(function(d){var v=p[d[0]]+(q[d[0]]-a[d[0]]);p[d[0]]=clamp(Math.round(v*100)/100,d[2],d[3])})});
      CM.BANDS.forEach(function(b){b=b[0];p.hsl[b]=p.hsl[b].map(function(v,i){return clamp(v+q.hsl[b][i]-a.hsl[b][i],-100,100)})});CM.CH.forEach(function(c){if(JSON.stringify(q.curve[c])!==JSON.stringify(a.curve[c]))p.curve[c]=q.curve[c]});p.fx=q.fx;p.strength=q.strength;S.P=p}
    else{S.P=s.P;S.auto=s.auto;S.filter=null}}
  else{S.P=Object.assign(CM.defaults(),s.P);S.auto=null;S.tweak={};S.filter=s.filter}
  commit();refresh();toast('‘'+s.name+'’ 스타일을 불러왔어요');
}

/* ── 저장 ── */
function save(type){
  if(!src||saving)return;saving=true;buttons();busy('원본 크기로 만드는 중');var n=src.name+'_보정.'+type;
  CM.exportImage(src.file,type,CM.bake(S.P),src.small,function(p){busy('원본 크기로 만드는 중 '+Math.round(p*100)+'%')}).then(function(b){
    var a=el('a');a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},60000);
    toast(src.w+'×'+src.h+' '+type.toUpperCase()+' · '+(b.size/1048576).toFixed(1)+'MB');
  }).catch(function(e){console.error(e);toast('저장하지 못했어요: '+e.message)}).finally(function(){saving=false;busy();buttons()});
}

/* ── 시작 ── */
view=new CM.View($('cv'),function(p,fit){$('zPct').textContent=p+'%';$('zFit').setAttribute('aria-pressed',fit)});
view.onDraw=function(o){
  var l=$('ln');l.hidden=o.line==null;if(!l.hidden){l.style.left=o.line+'px';l.style.top=o.y0+'px';l.style.height=Math.max(0,o.y1-o.y0)+'px'}
  var two=!!src&&(!l.hidden||o.side);$('tgL').hidden=!(two||(src&&view.hold));$('tgR').hidden=!two;$('tgR').className='tg '+(o.side&&!o.vert?'b':'r')};
var mob=matchMedia('(max-width:1099px)'),T=['사진','필터','기본','색상별','커브','효과','분석','스타일'],LEFT=['사진','필터','스타일'],G=document.querySelector('.cm-grid');
T.forEach(function(t){var b=btn(t,function(){tab(t)},LEFT.indexOf(t)<0?'':'m');b.dataset.t=t;$('tabs').append(b)});
function tab(t){G.dataset.on=t;[].forEach.call($('tabs').children,function(b){b.classList.toggle('on',b.dataset.t===t)});document.querySelectorAll('.pn').forEach(function(p){p.classList.toggle('on',p.dataset.p===t)});var on=$('tabs').querySelector('.on');if(on)$('tabs').scrollLeft=on.offsetLeft-$('tabs').offsetWidth/2+on.offsetWidth/2}
function lay(){if(!mob.matches&&LEFT.indexOf(G.dataset.on)>=0)tab('기본')}
build();tab('사진');lay();mob.addEventListener('change',lay);begin();filters();styles();$('cv').style.visibility='hidden';
$('iSrc').addEventListener('change',function(){setSrc(this.files[0])});$('iRef').addEventListener('change',function(){setRef(this.files[0])});
function give(i,f){var d=new DataTransfer();d.items.add(f);$(i).files=d.files;$(i).dispatchEvent(new Event('change'))}
$('iDrop').addEventListener('change',function(){var f=this.files[0];if(f)give('iSrc',f);this.value=''});
document.addEventListener('dragover',function(e){e.preventDefault()});
document.addEventListener('drop',function(e){e.preventDefault();var f=[].find.call(e.dataTransfer.files,function(f){return /^image\//.test(f.type)});if(f)give(e.target.closest('#refBox')||e.target.closest('.upl')&&e.target.closest('.upl').querySelector('#iRef')?'iRef':'iSrc',f)});
$('apply').onclick=applyRef;$('refAll').onclick=function(){if(ref){ref.crop=null;drawRef();analyze()}};
$('undo').onclick=function(){go(-1)};$('redo').onclick=function(){go(1)};
$('reset').onclick=function(){S.P=CM.defaults();S.auto=null;S.filter=null;S.tweak={};commit();refresh()};
$('modes').onclick=function(e){var m=e.target.dataset.m;if(!m)return;[].forEach.call(this.children,function(b){b.setAttribute('aria-pressed',b===e.target)});view.setMode(m)};
var H=$('hold');function hold(v){return function(e){if(v)e.preventDefault();if(view.hold!==v){view.hold=v;view.draw()}}}
H.addEventListener('pointerdown',hold(true));addEventListener('pointerup',hold(false));addEventListener('pointercancel',hold(false));addEventListener('blur',hold(false));H.addEventListener('contextmenu',function(e){e.preventDefault()});
H.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter')hold(true)(e)});H.addEventListener('keyup',hold(false));
$('zIn').onclick=function(){view.zoom(1.25)};$('zOut').onclick=function(){view.zoom(.8)};$('zFit').onclick=function(){view.fit()};$('zPct').onclick=function(){view.full()};
/* 전체화면: 아이폰처럼 지원하지 않으면 화면을 꽉 채우는 모양으로 */
function fs(on){document.body.classList.toggle('full',on);$('full').textContent=on?'닫기':'전체화면';view.draw()}
$('full').onclick=function(){var on=!document.body.classList.contains('full');fs(on);if(on){var r=document.documentElement.requestFullscreen;if(r)r.call(document.documentElement).catch(function(){})}else if(document.fullscreenElement)document.exitFullscreen()};
document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement)fs(false)});
$('savePng').onclick=function(){save('png')};$('saveJpg').onclick=function(){save('jpg')};
$('stSave').onclick=function(){if(CM.isDefault(S.P))return toast('저장할 보정이 아직 없어요');var n=$('stName').value.trim()||(ref&&S.auto&&ref.name)||'스타일';CM.store.put(Object.assign(pack(),{id:CM.store.id(),name:n.slice(0,30),at:Date.now()})).then(function(){$('stName').value='';toast('‘'+n+'’ 저장했어요');return styles()}).catch(fail)};
document.addEventListener('keydown',function(e){
  var i=/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)&&e.target.type!=='range';
  if((e.ctrlKey||e.metaKey)&&!i){var k=e.key.toLowerCase();if(k==='z'){e.preventDefault();go(e.shiftKey?1:-1)}else if(k==='y'){e.preventDefault();go(1)}}
  if(e.key==='Escape'&&document.body.classList.contains('full'))$('full').click()});
CM.app={S:S,view:view};
})();
