(function(){
  /* 상대 프로필·내 프로필은 저장 칸과 입력칸이 따로이고, '누구 프로필'로 골라 고치고 그림 */
  var $=function(i){return document.getElementById(i)},WHO='kakao_profile_who',ME=false,P=[];
  function def(me){return{name:me?'하루':'사노민지로',bg:'#79828d',bgImg:'',pa:'',dOn:false,dDate:'',dName:'',ddX:68,ddY:19,ddScale:1,g:[]}}
  var S;
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function paint(){var u=ME?0:1;KV.img('kpb0',S.bgImg);KV.img('kav'+u,S.pa);
    KK.prof(u,{n:S.name,st:'',nog:1});
    if(S.post!==false)posts(KV.anim)}
  /* 게시물 칸: 끄면 통째로 사라지고, 사진이 없는 자리는 회색 모양만.
     영상(an): 등장 = 판이 위로 올라오고 사진이 한 화면에 안 들어오면 이어서 스크롤. 퇴장 = 올라간 판이 도로 내려감 */
  var TOPY=108,STEP=161,IN=.6,MOVE=.8;
  function plan(n,inn,out){var rows=Math.ceil(Math.max(n,3)/3),dist=Math.max(0,rows*STEP+14-(852-TOPY-28)),sc=dist&&inn?Math.max(1.2,dist/280):0,
      end=inn?IN+MOVE+(sc?.6+sc+1:1.4):1,total=end+(out?MOVE+.6:0);
    return{dist:dist,sc:sc,end:end,sec:Math.round(total*30)/30}}
  function ease(k){k=Math.min(1,Math.max(0,k));return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2}
  function posts(an){var n=S.g.length,u=0,e=0,off=0;
    if(an){u=an.u;var p=plan(n,an.inn,an.out);
      e=an.inn?1-Math.pow(1-Math.min(1,Math.max(0,(u-IN)/MOVE)),3):1;
      off=p.sc?p.dist*ease((u-2)/p.sc):0;
      if(an.out){var back=1-ease((u-p.end)/MOVE);e*=back;off*=back}}
    var y=752+(TOPY-752)*e;
    if(e>0)K.rr(0,y,393,900-y,26,'rgba(52,62,82,'+.95*e+')');
    K.rr(0,y,393,900-y,26,'rgba(255,255,255,'+.24*(1-e)+')','rgba(255,255,255,.35)',.8);K.rr(179,y+12,35,4,2,'rgba(255,255,255,.75)');
    K.clip(0,y+26,393,852-y-26,0,function(){for(var i=0,m=an?Math.max(n,3):3;i<m;i++){(function(i){var d=S.g[i],im=d&&KV.pic(d),X=16+(i%3)*121,Y=y+28+Math.floor(i/3)*STEP-off;
      if(Y>852||Y+159<0)return;if(im)K.clip(X,Y,119,159,10,function(){K.cover(im,X,Y,119,159)});else K.rr(X,Y,119,159,10,'#d9dce1')})(i)}});
    /* 터치 표시(기본 꺼짐): 판을 잡고 올리고, 사진을 밀고, 도로 내림 */
    if(an&&window.TOUCH){var g=K.c(),c=function(v){return Math.min(1,Math.max(0,v))},m=c(p.end&&an.out?(u-p.end)/MOVE:0);
      if(an.inn)TOUCH.dot(g,196.5,y+24,Math.min(c((u-IN+.25)/.16),c((IN+MOVE*.6-u)/.16)));
      if(p.sc)TOUCH.scroll(g,{u:u,a:2,T:p.sc,off:p.dist*ease((u-2)/p.sc)},393,700,TOPY);
      if(an.out)TOUCH.dot(g,196.5,y+24,Math.min(c((u-p.end+.25)/.16),c((.75-m)/.2)))}}
  /* MP4: 누르면 사진을 다 읽은 뒤 만듦. 미리보기 창에서 등장·퇴장을 고름 */
  function video(){if(S.post===false)return{err:"'게시물 칸'이 숨겨져 있어요. '보이기'로 바꿔 주세요."};
    var g=S.g.slice(),me=ME;
    return{modes:true,
      make:function(inn,out){return{sec:plan(g.length,inn,out).sec,name:(me?'kakao-myprofile':'kakao-profile')+'-posts-'+(inn?'in':'')+(out?'out':''),anim:function(u){return{u:u,inn:inn,out:out}}}},
      ready:new Promise(function(ok){var t=Date.now();(function w(){if(g.every(function(d){return KV.pic(d)})||Date.now()-t>6000)ok();else setTimeout(w,60)})()})}}
  function render(){paint.on?KV.redraw():KV.draw(paint);paint.on=1}
  function rd(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
  [false,true].forEach(function(me){
    var x=me?'_me':'',STORE=me?'kakao_myprofile_v1':'kakao_profile_v2',o={};
    function persist(){try{localStorage.setItem(STORE,JSON.stringify(o.S))}catch(e){}}
    function show(){if(S&&ME===me){S=o.S;render()}}
    function list(){
      $('elG'+x).innerHTML=o.S.g.map(function(d,i){return '<div style="display:flex;align-items:center;gap:10px;margin:0 0 10px;padding:8px;border:1px solid #e5e5e5;border-radius:12px"><img src="'+d+'" alt="" style="width:48px;height:48px;object-fit:cover;border-radius:8px"><span style="flex:1;font-size:13px">사진 '+(i+1)+'</span><button type="button" class="ghost" data-i="'+i+'" style="width:auto;margin:0;padding:0 12px">삭제</button></div>'}).join('')}
    o.load=function(reset){
      if(reset){try{localStorage.removeItem(STORE)}catch(e){}o.S=def(me)}
      else{try{var v=localStorage.getItem(STORE);o.S=v?JSON.parse(v):def(me);if(!o.S||!Array.isArray(o.S.g))throw 0}catch(e){o.S=def(me)}}
      $('iName'+x).value=o.S.name;$('iPost'+x).value=o.S.post===false?'off':'';$('postBox'+x).hidden=o.S.post===false;list();show()};
    $('iPost'+x).addEventListener('change',function(){o.S.post=this.value!=='off';$('postBox'+x).hidden=!o.S.post;persist();show()});
    $('iName'+x).addEventListener('input',function(){o.S.name=this.value;persist();show()});
    [['iBgImg','bgImg'],['iPa','pa']].forEach(function(q){
      $(q[0]+x).addEventListener('change',function(){if(this.files[0])rd(this.files[0],function(d){o.S[q[1]]=d;persist();show()})});
      $(q[0]+x+'_del').addEventListener('click',function(){o.S[q[1]]='';$(q[0]+x).value='';if(window.psState)psState.del('file:'+q[0]+x);persist();show()})});
    $('iG'+x).addEventListener('change',function(){var fs=[].slice.call(this.files),n=0;fs.forEach(function(f){rd(f,function(d){o.S.g.push(d);if(++n===fs.length){persist();list();show()}})})});
    $('elG'+x).addEventListener('click',function(e){var i=e.target.dataset.i;if(i==null)return;o.S.g.splice(+i,1);persist();list();show()});
    P[me?1:0]=o});
  function pick(me){ME=me;S=P[me?1:0].S;$('iWho').value=me?'me':'';
    [].forEach.call(document.querySelectorAll('[data-who]'),function(d){d.hidden=(d.getAttribute('data-who')==='me')!==me});
    try{localStorage.setItem(WHO,me?'me':'')}catch(e){}render()}
  $('iWho').addEventListener('change',function(){pick(this.value==='me')});
  VIDEO(video);
  $('reset').onclick=function(){P[ME?1:0].load(true)};
  $('savePng').onclick=function(){KV.png(ME?'kakao-myprofile':'kakao-profile',this)};
  document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
  P[0].load(false);P[1].load(false);
  var w='';try{w=localStorage.getItem(WHO)||''}catch(e){}
  var wq=/[?&]who=(me|other)/.exec(location.search);pick(wq?wq[1]==='me':w==='me');
})();
