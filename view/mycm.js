/* 내 댓글(사용자 요청): 댓글 화면에 '내 댓글' 칸을 만들고, 영상에서는 키보드로 직접 쳐서 등록하거나(add) 등록 직전에 지움(del).
   view.js 다음, p/화면.js 앞에 불러옴. 내 댓글은 원래 미리보기에 그릴 때만 잠깐 끼워 넣었다가 뺌(저장 값은 localStorage mycm-화면) */
(function(){
var tag=document.querySelector('script[data-v]'),V=tag&&tag.getAttribute('data-v'),VW=window.VW;
var one=function(e,s){return e.querySelector(s)},set=function(e,s,v){var a=one(e,s);if(a)a.textContent=v},del=function(e,s){[].forEach.call(e.querySelectorAll(s),function(a){a.remove()})};
function bg(e,u){if(!e)return;e.innerHTML='';e.style.backgroundImage=u?'url("'+u+'")':'';e.style.backgroundSize='cover';e.style.backgroundPosition='center'}
function texts(e){return[].filter.call(e.childNodes,function(n){return n.nodeType===3&&n.textContent.trim()})}
function stamp(sep){var t=new Date(),p=function(n){return('0'+n).slice(-2)};return p(t.getMonth()+1)+sep+p(t.getDate())+' '+p(t.getHours())+':'+p(t.getMinutes())}
/* list 댓글 줄, reply 답글 표시, hdr 영상에서 고정할 머리 높이(0 이면 첫 댓글 위까지), cut 댓글 아래 원래 입력칸 높이 */
var APP={
 'insta-comments':{hdr:61,btn:'게시',c:'#0095f6',list:'#list .cm',fill:function(e,m){e.querySelector('.hd').childNodes[0].textContent=m.n;del(e,'.hd svg');set(e,'.hd small','방금');set(e,'.tx',m.t);del(e,'.more');var lk=one(e,'.lk');if(lk){lk.classList.remove('on','liked');texts(lk).forEach(function(x){x.textContent=''})}var a=one(e,'.av');a.classList.remove('ring');bg(a,m.p)}},
 'youtube-comments':{hdr:0,btn:'등록',c:'#065fd4',list:'#mL .mi',fill:yt},'youtube-detail':{hdr:0,btn:'등록',c:'#065fd4',list:'.dcl .mi',fill:yt},
 'fb-post':{hdr:67,btn:'게시',c:'#0866ff',list:'#cmv .cm',reply:'rp',fill:function(e,m){var n=one(e,'.cn');n.textContent=m.n;set(e,'.ct',m.t);var s=e.querySelectorAll('.mt > span:not(.n)');if(s[0])s[0].textContent='방금';del(e,'.mt .n');del(e,'.bd');bg(one(e,'.av'),m.p)}},
 'every-post':{hdr:68,btn:'등록',c:'#c62917',list:'#pL > *',reply:'rp',fill:function(e,m){var b=one(e,'.cr b');b.textContent=m.n;b.classList.remove('w');set(e,'.cb',m.t);var c=one(e,'.ct');if(c){c.textContent=stamp('/');c.setAttribute('data-lk','0')}}},
 'dc-post':{hdr:100,btn:'등록',c:'#3b4890',list:'.dc-cl > li',reply:'re',fill:function(e,m){set(e,'.who b',m.n);set(e,'.who span','');set(e,'p',m.t);set(e,'time',stamp('.'))}},
 'commu-daum-post':{hdr:100,btn:'등록',c:'#d40304',list:'#cms li',fill:function(e,m){e.setAttribute('data-n',m.n);e.setAttribute('data-t',stamp('.').slice(6));e.setAttribute('data-me','0');e.setAttribute('data-re','0');e.textContent=m.t}},
 'commu-qoo':{hdr:52,btn:'등록',c:'#334c6b',list:'#comments .cm',fill:function(e,m,i){set(e,'.nm b',i+'. '+m.n);var d=new Date();set(e,'.nm span',d.getFullYear()+'-'+stamp('-').slice(0,5));set(e,'.tx',m.t)}},
 'commu-ins':{hdr:96,btn:'등록',c:'#14bf68',list:'#comments .cm',fill:function(e,m){set(e,'.nm',m.n);set(e,'.tx',m.t);set(e,'.tm','방금 전');e.style.setProperty('--d','0')}},
 'weverse-post':{hdr:67,btn:'등록',c:'#14b8b6',list:'#in > .cm',fill:function(e,m){var n=one(e,'.nm');n.childNodes[0].textContent=m.n+' ';del(e,'.nm svg');set(e,'.dtt','방금');set(e,'.tx',m.t);del(e,'.cd > svg');var cd=one(e,'.cd');cd.classList.remove('a');var s=e.querySelectorAll('.mt span');[].forEach.call(s,function(x){texts(x).forEach(function(t){t.textContent=''})});bg(one(e,'.av'),m.p)}},
 'tiktok-comments':{hdr:58,cut:84,btn:'게시',c:'#fe2c55'}};
function yt(e,m){var h=one(e,'.mh'),t=texts(h);if(t[0])t[0].textContent='@'+m.n.replace(/^@/,'');if(t[1])t[1].textContent='방금';set(e,'.mt',m.t);del(e,'.mr');var k=one(e,'.ma');if(k)[].forEach.call(k.querySelectorAll('span:not(.mlk):not(.mdk)'),function(s){s.textContent=''});var a=one(e,'.mav');bg(a,m.p);if(!m.p)a.textContent=m.n.slice(0,1)}
var A=VW&&APP[V];if(!A)return;
var KEY='mycm-'+V,S={n:'나',p:'',l:[]},show=null;try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
function keep(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
/* 댓글마다 이름을 적으면 다른 사람이 치는 것(그때 사진은 기본) */
function who(c){return String(c.n||'').trim()||S.n||'나'}
function pic(c){return who(c)===(S.n||'나')?S.p:''}
/* 지금 보일 내 댓글: 평소엔 '등록하기'만, 영상에서는 앞에서 show 개 */
function mine(){var l=S.l.filter(function(c){return c.end!=='del'&&c.t.trim()});return(show==null?l:l.slice(0,show)).map(function(c){return{n:who(c),t:c.t,p:pic(c)}})}
function insert(){var add=[];if(!A.list)return add;var all=[].slice.call(document.querySelectorAll(A.list));if(!all.length)return add;
  var base=all.filter(function(e){return !A.reply||!e.classList.contains(A.reply)}).pop()||all[all.length-1],box=all[all.length-1].parentNode,at=all[all.length-1].nextSibling,n=all.length;
  mine().forEach(function(m){var e=base.cloneNode(true);if(A.reply)e.classList.remove(A.reply);e.removeAttribute('id');A.fill(e,m,++n);box.insertBefore(e,at);add.push(e)});return add}
if(V==='tiktok-comments'){var tt=window.TTCMPAGE;window.TTCMPAGE=function(){var o=tt();o.list=o.list.concat(mine().map(function(m){return{n:m.n,t:m.t,time:'방금',l:'0',rpl:'',pic:m.p,img:''}}));return o}}
var page=VW.page;VW.page=function(p){var draw=p.draw;p.draw=function(d){var add=insert(),r;try{r=draw.call(this,d)}finally{add.forEach(function(e){e.remove()});if(add.length&&VW.hush)VW.hush()}return r};A.P=p;return page.call(this,p)};

/* ── 편집칸 ── */
function el(t,a,h){var e=document.createElement(t);for(var k in a||{})e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;return e}
function panel(){var side=document.querySelector('.ps-side');if(!side)return;
  var box=el('div',{'class':'mycm'}),st=el('style',{},'.mycm{margin:14px 0}:where(.mycm label){display:flex;align-items:center;gap:12px;margin:6px 0;font-size:13px;font-weight:700}:where(.mycm input,.mycm select){flex:1;min-width:0;height:40px;border:1px solid #e3e5e9;border-radius:10px;padding:0 10px;font:inherit;background:#fff}html body .ps-side:not(#_) .mycm label:not(#_):not(#__){width:100%!important;max-width:none!important;justify-self:stretch!important;align-self:stretch!important}.mycm h4{margin:0 0 8px;font-size:14px}.mycm .it{background:#f7f8fa;border-radius:14px;padding:10px 12px;margin-bottom:8px}.mycm button.mb{width:100%;height:44px;border:0;border-radius:12px;background:#fde8ef;color:#d6336c;font:inherit;font-weight:700;cursor:pointer;margin:0 0 8px}.mycm button.go{background:#e8457a;color:#fff}');
  document.head.appendChild(st);
  function render(){box.innerHTML='';box.appendChild(el('h4',{},'내 댓글 (영상에서 직접 치기)'));
    var me=el('label',{},'내 이름'),mi=el('input',{type:'text'});mi.value=S.n;mi.oninput=function(){S.n=mi.value;keep();VW.redraw()};me.appendChild(mi);box.appendChild(me);
    if(V!=='every-post'&&V!=='dc-post'&&V!=='commu-daum-post'&&V!=='commu-qoo'&&V!=='commu-ins'){var ph=el('label',{},'내 사진'),f=el('input',{type:'file',accept:'image/*',id:'mycmPh'});f.onchange=function(){var x=f.files[0];if(!x){S.p='';keep();VW.redraw();return}var u=URL.createObjectURL(x),im=new Image();im.onload=function(){var k=Math.min(1,200/Math.max(im.width,im.height)),c=el('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.p=c.toDataURL('image/jpeg',.9);URL.revokeObjectURL(u);keep();VW.redraw()};im.src=u};ph.appendChild(f);box.appendChild(ph)}
    S.l.forEach(function(c,i){var it=el('div',{'class':'it'}),w=el('label',{},'이름'),wi=el('input',{type:'text',placeholder:'비우면 내 이름'}),a=el('label',{},'댓글'),t=el('input',{type:'text'}),b=el('label',{},'치고 나서'),s=el('select',{},'<option value="add">등록하기</option><option value="del">지우기</option>'),x=el('button',{type:'button','class':'mb'},'✕ 삭제');
      t.value=c.t;t.oninput=function(){c.t=t.value;keep();VW.redraw()};a.appendChild(t);s.value=c.end||'add';s.onchange=function(){c.end=s.value;keep();VW.redraw()};b.appendChild(s);wi.value=c.n||'';wi.oninput=function(){c.n=wi.value;keep();VW.redraw()};w.appendChild(wi);it.appendChild(w);x.onclick=function(){S.l.splice(i,1);keep();render();VW.redraw()};it.appendChild(a);it.appendChild(b);it.appendChild(x);box.appendChild(it)});
    var add=el('button',{type:'button','class':'mb'},'+ 내 댓글 추가');add.onclick=function(){S.l.push({t:'',end:'add'});keep();render()};box.appendChild(add);
    if(S.l.length){var go=el('button',{type:'button','class':'mb go'},'댓글 치는 영상 저장');go.onclick=function(){film().catch(function(e){console.error(e);alert('영상을 만들지 못했어요. '+(e.message||''))})};box.appendChild(go)}}
  render();
  var pn=side.querySelector('.ps-pn[data-t="댓글"]'),acts=side.querySelector('.ps-acts,.ps-savers');
  if(pn)pn.appendChild(box);else if(acts)acts.parentNode.insertBefore(box,acts);else side.appendChild(box)}

/* ── 영상: 댓글 끝까지 내려간 뒤 키보드로 치고 등록/지우기 ── */
var W=393,VH=1920*393/1080,BAR=58;
function ease(x){x=Math.max(0,Math.min(1,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function wait(t){return new Promise(function(r){setTimeout(r,t)})}
async function snaps(n){var out=[],k;for(k=0;k<=n;k++){show=k;var q=VW.snap(1080);await wait(250);q=VW.snap(1080);if(!q)throw new Error('16:9에서는 안 돼요.');
    if(q.W!==393){throw new Error('9:16에서만 돼요.')}
    var ys=q.its.filter(function(i){return i.e>i.y}),end=A.cut?q.H-A.cut:ys.length?Math.max.apply(null,ys.map(function(i){return i.e}))-q.TOP+10:q.H,hdr=A.hdr||(ys.length?ys[0].y-q.TOP:60);
    var s=q.c.width/393,px=q.c.getContext('2d').getImageData(3,Math.max(0,Math.min(q.c.height-1,Math.round((end-3)*s))),1,1).data;
    out.push({c:q.c,end:end,hdr:hdr,bg:'rgb('+px[0]+','+px[1]+','+px[2]+')'})}
  show=null;VW.redraw();return out}
function plan(shots,speed){var rate={slow:8,mid:12,fast:18}[speed],seg=[],t=.8,k=0;
  var scroll=Math.max(0,shots[0].end-(VH-BAR));var T0=t,sd=scroll?Math.min(2.6,.5+scroll/350):0;t+=sd+.3;
  S.l.filter(function(c){return c.t.trim()}).forEach(function(c){var ks=KY.strokes(c.t),o={p:pic(c),t:c.t,ks:ks,end:c.end||'add',chars:Array.from(c.t),a:t,k:k};
    o.up=t+.25;o.ty=o.up+.45;o.te=o.ty+ks.length/rate;t=o.te+.6;
    if(o.end==='del'){o.da=t;o.de=t+o.chars.length*.09*12/rate;o.down=o.de+.35}else{o.press=t;o.down=t+.3;k++}
    t=o.down+1.2;o.b=t;seg.push(o)});
  return{seg:seg,sec:t+1,T0:T0,sd:sd,rate:rate}}
function frame(ctx,shots,P,u){var s=ctx.canvas.width/393,o=null,i;for(i=0;i<P.seg.length;i++)if(u>=P.seg[i].a)o=P.seg[i];
  var kb=0,text='',k=0,typing=false,pressed=0,hits={},sh=0,fade=1,prevEnd=null;
  if(o){kb=ease((u-o.up)/.35)*(1-ease((u-o.down)/.35));k=o.k;
    if(u>=o.ty&&u<o.te){var r=KY.ty(u,o.ty,o.ks,P.rate);text=r.s;hits=r.h||{};sh=r.sh}else if(u>=o.te)text=o.t;
    if(o.end==='del'){if(u>=o.da){var left=Math.max(0,o.chars.length-Math.floor((u-o.da)/((o.de-o.da)/o.chars.length))-(u<o.de?1:0));text=o.chars.slice(0,u>=o.de?0:left).join('');if(u<o.de)hits={del:1}}}
    else{pressed=u>=o.press&&u<o.down;if(u>=o.down){k=o.k+1;text='';fade=ease((u-o.down)/.45);prevEnd=shots[o.k].end}}
    typing=u>=o.up&&u<o.down}
  var q=shots[k],end=prevEnd==null?q.end:prevEnd+(q.end-prevEnd)*fade,cut=(window.KEYSUG?KEYSUG.cut():0),kh=(KY.KH-cut)*kb,bot=BAR+kh;
  var off=Math.max(0,end-(VH-bot));if(!o||u<o.a)off*=1;off*=P.sd?ease((u-P.T0)/P.sd):1;
  var O=K.O;O.dark=A.P.dark?!!A.P.dark(VW.d):false;O.key=false;O.nokb=false;
  K.render(ctx,{id:'mc',box:[393,852],full:1,dur:1,own:true,hold:null,draw:function(){var g=K.c(),hdr=q.hdr,is=q.c.width/393;g.setTransform(s,0,0,s,0,0);
    K.rr(0,0,393,VH,0,q.bg);
    var h=Math.min(end-hdr-off,VH-hdr-bot);if(h>0)g.drawImage(q.c,0,(hdr+off)*is,q.c.width,h*is,0,hdr,393,h);
    if(prevEnd!=null&&fade<1){var y=prevEnd-off;if(y<VH-bot)K.G({a:1-fade},function(){K.rr(0,y-8,393,VH-bot-y+8,0,q.bg)})}
    g.drawImage(q.c,0,0,q.c.width,hdr*is,0,0,393,hdr);
    var d=O.dark,y0=VH-bot;K.rr(0,y0,393,bot,0,d?'#161618':'#fff');K.rr(0,y0,393,.8,0,d?'#333':'#e4e4e8');
    VW.d.av(o&&u<o.b?o.p:S.p,28,y0+29,16);K.rr(52,y0+10,267,38,19,d?'#2a2b2f':'#f1f2f4');
    var vis=text,tw=K.tw(vis,15,400);while(tw>236&&vis){vis=Array.from(vis).slice(1).join('');tw=K.tw(vis,15,400)}
    if(text)K.txt(vis,68,y0+34.5,15,400,d?'#fff':'#111');else if(!typing)K.txt('댓글 추가…',68,y0+34.5,15,400,'#9a9aa2');
    if(typing&&(u*2|0)%2===0)K.rr(68+(text?tw+1:0),y0+19,1.6,20,0,'#2f7cf6');
    K.G({a:text?1:.4},function(){K.rr(327,y0+12,56,34,17,A.c);if(pressed)K.rr(327,y0+12,56,34,17,'rgba(0,0,0,.25)');VW.d.mid(A.btn,355,y0+34,14,700,'#fff')});
    if(kh>0){if(window.KEYSUG)KEYSUG.fit=1;KY.kb(VH-kh-cut,{hits:hits,sh:sh,tx:text,full:o&&o.t})};
    if(window.TOUCH){if(P.sd)TOUCH.scroll(g,{u:u,a:P.T0,T:P.sd,off:Math.max(0,shots[0].end-(VH-BAR))*ease((u-P.T0)/P.sd)},393,VH-hdr-BAR,hdr);P.seg.forEach(function(v){TOUCH.hit(g,u,v.up,150,VH-BAR+29);if(v.press!=null)TOUCH.hit(g,u,v.press,355,VH-BAR-KY.KH+cut+29)})}}},0,{exit:false,bg:'#fff'})}
async function film(){var list=S.l.filter(function(c){return c.t.trim()});if(!list.length){alert('댓글을 적어 주세요.');return}
  if(V==='youtube-detail'){var cl=document.querySelector('#cList'),df=document.querySelector('#df');if(cl&&cl.hidden&&!/cmode/.test(df.className)){alert('\'다음 영상 끄고 댓글 창\'을 먼저 켜 주세요.');return}}
  if(A.list&&!document.querySelector(A.list)){alert('원래 댓글을 하나 이상 남겨 두세요.');return}
  var shots=await snaps(list.filter(function(c){return c.end!=='del'}).length);
  var speed='mid';try{speed=localStorage.getItem('mycm-speed')||'mid'}catch(e){}
  var btn='flex:1;height:44px;border:0;border-radius:12px;font:inherit;font-weight:700;cursor:pointer;';
  var box=el('div',{'class':'mycm-pv',style:'position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.75)'},
    '<div style="width:min(380px,100%);max-height:100%;overflow:auto;padding:14px;border-radius:18px;background:#fff;color:#17171a"><canvas width="443" height="788" style="display:block;margin:0 auto;max-width:100%;max-height:62vh;border-radius:10px"></canvas><p style="margin:8px 0;text-align:center;font-size:13px;color:#6f6f76"></p><div class="r" style="display:flex;gap:6px">'+
    [['slow','느리게'],['mid','보통'],['fast','빠르게']].map(function(o){return'<button type="button" data-s="'+o[0]+'" style="'+btn+'">'+o[1]+'</button>'}).join('')+'</div><div class="r" style="display:flex;gap:8px;margin-top:10px"><button type="button" class="c" style="'+btn+'background:#f2f3f5">닫기</button><button type="button" class="s" style="'+btn+'background:#e8457a;color:#fff">영상 저장</button></div></div>');
  document.body.appendChild(box);var cv=box.querySelector('canvas'),x=cv.getContext('2d'),info=box.querySelector('p'),P,raf=0,t0=0;
  function paint(){[].forEach.call(box.querySelectorAll('[data-s]'),function(b){var on=b.getAttribute('data-s')===speed;b.style.background=on?'#17171a':'#f2f3f5';b.style.color=on?'#fff':'#222'})}
  function step(now){t0=t0||now;var u=((now-t0)/1000)%(P.sec+.6);frame(x,shots,P,Math.min(u,P.sec));raf=requestAnimationFrame(step)}
  function play(){cancelAnimationFrame(raf);P=plan(shots,speed);t0=0;paint();info.textContent='영상 길이 약 '+P.sec.toFixed(1)+'초';raf=requestAnimationFrame(step)}
  box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var s=b.getAttribute('data-s');
    if(s){speed=s;try{localStorage.setItem('mycm-speed',s)}catch(z){}play();return}
    if(b.className==='c'){cancelAnimationFrame(raf);box.remove();return}
    cancelAnimationFrame(raf);var all=box.querySelectorAll('button');[].forEach.call(all,function(o){o.disabled=true});
    encode(shots,P,info).then(function(){box.remove()},function(err){console.error(err);alert('저장하지 못했어요. '+(err.message||''));[].forEach.call(all,function(o){o.disabled=false});play()})});
  play()}
async function encode(shots,P,info){if(!window.VideoEncoder)throw new Error('이 브라우저는 MP4 저장이 안 돼요.');
  if(!window.Mp4Muxer)await new Promise(function(r,n){var s=el('script');s.src=window.VIEW_ROOT+'lib/ios/mp4-muxer.min.js';s.onload=r;s.onerror=n;document.head.appendChild(s)});
  var c=el('canvas');c.width=1080;c.height=1920;var x=c.getContext('2d'),bad,mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:1080,height:1920,frameRate:30},fastStart:'in-memory'}),
    en=new VideoEncoder({output:function(a,m){mux.addVideoChunk(a,m)},error:function(e){bad=e}});en.configure({codec:'avc1.640033',width:1080,height:1920,bitrate:18e6,framerate:30});
  var N=Math.round(P.sec*30),i;for(i=0;i<N;i++){if(bad)throw bad;frame(x,shots,P,i/30);var f=new VideoFrame(c,{timestamp:Math.round(i*1e6/30),duration:33333});en.encode(f,{keyFrame:i%30===0});f.close();if(i%4===0){info.textContent='만드는 중 '+Math.round(i/N*100)+'%';await wait(0)}while(en.encodeQueueSize>6)await wait(4)}
  await en.flush();en.close();mux.finalize();var a=el('a');a.href=URL.createObjectURL(new Blob([mux.target.buffer],{type:'video/mp4'}));a.download=V+'-comment.mp4';document.body.appendChild(a);a.spvDone=1;a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',panel);else panel();
})();
