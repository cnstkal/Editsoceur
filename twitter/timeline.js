(function(){
  var $=function(i){return document.getElementById(i)};
  var T=['5초','9초','12초','16초','19초','23초','27초','31초'],X=['오늘 날씨 진짜 좋다','점심 뭐 먹지','방금 일어남','퇴근하고 싶다','커피 한 잔 하러 가야지','이 노래 너무 좋아','다들 뭐해?','오늘도 수고했어'];
  var DEF={tabs:['추천','팔로우 중'],act:'1',compose:true,t:T.map(function(t,i){return{n:'사용자',h:'@username',time:t,x:X[i],lock:true,r:'',rt:'',lk:'',vw:''}})};
  var G='#536471',
    LK='<svg width="18" height="18" viewBox="0 0 24 24"><path d="M7 10V7.500a5 5 0 0 1 10 0V10h1.500a1.500 1.500 0 0 1 1.500 1.500v8a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 19.500v-8A1.500 1.500 0 0 1 5.500 10zm2 0h6V7.500a3 3 0 0 0-6 0z"/></svg>',
    XL='<svg width="22" height="22" viewBox="0 0 24 24"><path d="M18.244 2.250h3.308l-7.227 8.260 8.502 11.240H16.170l-5.214-6.817L4.990 21.750H1.680l7.730-8.835L1.254 2.250H8.080l4.713 6.231zm-1.161 17.520h1.833L7.084 4.126H5.117z"/></svg>',
    ic=function(d){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="'+G+'" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>'},
    P=['<path d="M12 3a9 9 0 1 0 4.500 16.800L21 21l-1.200-4.500A9 9 0 0 0 12 3z"/>','<path d="m17 2.500 3.500 3.500-3.500 3.500M4 11V9.500A3.500 3.500 0 0 1 7.500 6h13M7 21.500 3.500 18 7 14.500M20 13v1.500a3.500 3.500 0 0 1-3.500 3.500h-13"/>','<path d="M12 21s-8.500-5.200-8.500-11A4.800 4.800 0 0 1 12 7.200 4.800 4.800 0 0 1 20.500 10c0 5.800-8.500 11-8.500 11z"/>','<path d="M5 20V11M10 20V4M15 20V13M20 20V8"/>','<path d="M6 3h12v18l-6-4.500L6 21z"/>','<path d="M12 15V3M7.500 7.500 12 3l4.500 4.500M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'];
  var MO='<svg width="18" height="18" viewBox="0 0 24 24" fill="#536471" style="margin-left:auto;flex:none"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';
  function ac(x){var v=[x.r,x.rt,x.lk,x.vw,'',''],h='<div class="xac">';P.forEach(function(p,i){var on=i===2&&x.liked,c=on?'#f91880':G;h+='<span'+(i===2?' data-lk="1" style="cursor:pointer"':'')+'>'+'<svg width="20" height="20" viewBox="0 0 24 24" fill="'+(on?c:'none')+'" stroke="'+c+'" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>'+(v[i]?'<em'+(on?' style="color:#f91880"':'')+'>'+esc(v[i])+'</em>':'')+'</span>'});return h+'</div>'}
  var S, STORE='editsoceur-twitter-timeline-v2';
  function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){console.warn('트위터 데이터 저장 실패',e)}}
  function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  function photoGrid(x){var ph=x.photos||[];if(!ph.length)return '';return '<div class="xpg n'+Math.min(ph.length,4)+'">'+ph.map(function(p){return '<img src="'+p+'" alt="">'}).join('')+'</div>'}
  function bgi(u){return u?"background-image:url('"+u+"')":''}
  function render(){
    for(var i=0;i<2;i++){var e=$('xT'+i);e.innerHTML=esc(S.tabs[i])+(i===0&&S.act==='0'?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#536471" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>':'');e.className='xtab'+(String(i)===S.act?' on':'')}
    var h='';S.t.forEach(function(x){h+='<div class="xw" data-li="'+S.t.indexOf(x)+'" style="flex-wrap:wrap">'+(x.rtOn&&x.rtby?'<div style="width:100%;display:flex;gap:8px;align-items:center;font:700 13px/1.2 system-ui;color:#536471;padding:0 0 6px 0">↻ '+esc(x.rtby)+' 님이 재게시함</div>':'')+(x.av?'<img class="xa" alt="" src="'+x.av+'" style="object-fit:cover">':'<i class="xa"></i>')+'<div class="xc2"><div class="xn"><b>'+esc(x.n)+'</b>'+(x.lock?LK:'')+'<span>'+esc(x.h)+' · '+esc(x.time)+'</span>'+MO+'</div><div class="xtx">'+esc(x.x)+'</div>'+photoGrid(x)+XSpin.img(x.spin)+ac(x)+'</div></div>'});
    $('xL').innerHTML=h}
  function list(){var h='';S.t.forEach(function(x,i){
    h+='<div class="xc" data-i="'+i+'"><div class="row"><label>이름<input data-f="n" value="'+esc(x.n)+'"></label><label>아이디<input data-f="h" value="'+esc(x.h)+'"></label><label>시간<input data-f="time" value="'+esc(x.time)+'"></label></div>'+
    '<label>내용<textarea data-f="x" rows="2">'+esc(x.x)+'</textarea></label><label>스핀스핀 (비우면 없음)<textarea data-f="spin" rows="2">'+esc(x.spin||'')+'</textarea></label><div class="row"><label>멘션<input data-f="r" value="'+esc(x.r)+'"></label><label class="xk"><input type="checkbox" data-f="rtOn"'+(x.rtOn?' checked':'')+'> 재게시 표시</label><label>재게시한 사람 이름<input data-f="rtby" value="'+esc(x.rtby||'')+'"></label><div class="dcr c3"><label>리트윗<input data-f="rt" value="'+esc(x.rt)+'"></label><label>마음<input data-f="lk" value="'+esc(x.lk)+'"></label><label>조회수<input data-f="vw" value="'+esc(x.vw)+'"></label></div></div>'+'<div class="row" style="align-items:center"><label class="file">프로필 사진<input type="file" accept="image/*" data-f="av"></label><label class="xk"><input type="checkbox" data-f="lock"'+(x.lock?' checked':'')+'> 자물쇠</label></div>'+
    '<div class="xph-list">'+(x.photos||[]).map(function(p,k){return '<div class="xph"><img src="'+p+'" alt=""><button type="button" class="xph-x" data-a="rp" data-k="'+k+'">✕</button></div>'}).join('')+'</div><label class="xadd">+ 사진 추가 (여러 장 가능)<input type="file" accept="image/*" multiple data-f="photos"></label>'+'<div class="row"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'});
    $('xlist').innerHTML=h}
  function set(){$('iAct').value=S.act;$('iCompose').checked=localStorage.getItem('editsoceur-twitter-compose-enabled')!=='false'}
  function load(reset){if(reset){try{localStorage.removeItem(STORE)}catch(e){} S=JSON.parse(JSON.stringify(DEF))}else{try{var saved=localStorage.getItem(STORE);S=saved?JSON.parse(saved):JSON.parse(JSON.stringify(DEF));if(!S||!Array.isArray(S.t)||!Array.isArray(S.tabs))throw new Error('invalid saved data')}catch(e){S=JSON.parse(JSON.stringify(DEF))}}set();list();render()}
  function rd(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
  function glob(){S.tabs=['추천','팔로우 중'];S.act=$('iAct').value;S.compose=$('iCompose').checked;if(window.setXCompose)window.setXCompose(S.compose);persist();render()}
  ['iCompose','iAct'].forEach(function(id){$(id).addEventListener('input',glob);$(id).addEventListener('change',glob)});
  var L=$('xlist'),ix=function(e){return +e.target.closest('.xc').dataset.i};
  L.addEventListener('input',function(e){var f=e.target.dataset.f;if(!f||e.target.type==='file'||e.target.type==='checkbox')return;S.t[ix(e)][f]=e.target.value;persist();render()});
  L.addEventListener('change',function(e){var t=e.target,f=t.dataset.f;if(!f)return;var o=S.t[ix(e)];
    if(f==='photos'){var fs=[].slice.call(t.files||[]);if(!fs.length)return;o.photos=o.photos||[];Promise.all(fs.map(function(fl){return new Promise(function(res){rd(fl,res)})})).then(function(ds){o.photos=o.photos.concat(ds);t.value='';persist();list();render()});return}
    if(t.type==='checkbox'){if(f==='rtOn')o.rtOn=t.checked;else o.lock=t.checked;persist();render()}else if(t.type==='file'&&t.files[0])rd(t.files[0],function(d){o.av=d;persist();render()})});
  L.addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=ix(e),m=S.t;
    if(a==='rp'){S.t[i].photos.splice(+e.target.dataset.k,1);persist();list();render();return}
    if(a==='x')m.splice(i,1);else if(a==='u'&&i>0){var t=m[i];m[i]=m[i-1];m[i-1]=t}else if(a==='d'&&i<m.length-1){var t2=m[i];m[i]=m[i+1];m[i+1]=t2}
    persist();list();render()});
  $('xL').addEventListener('click',function(e){var s=e.target.closest&&e.target.closest('[data-lk]');if(!s)return;var w=s.closest('.xw'),o=S.t[+w.dataset.li];if(!o)return;o.liked=!o.liked;persist();render()});
  $('addT').onclick=function(){var l=S.t[S.t.length-1]||{n:'사용자',h:'@username',lock:true};S.t.push({n:l.n,h:l.h,lock:l.lock,av:l.av,time:'1분',x:'',r:'',rt:'',lk:'',vw:''});persist();list();render()};
  $('reset').onclick=function(){load(true)};
  $('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){
      return igCapture($('xf'),{scale:8,useCORS:true,backgroundColor:'#fff',logging:false})}).then(function(c){
      c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='x-timeline.png';
        document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')
    }).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
  document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
  load(false);
  XSpin.ready(render);
})();
