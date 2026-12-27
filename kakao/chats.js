(function(){
  var $=function(i){return document.getElementById(i)},STORE='kakao_chats_v1';
  var D=[['소윤','사진을 보냈습니다.','11월 8일','',3,1,1,0],['하늘','ㅋㅋㅋㅋ 그거 진짜였어?','오전 9:35','',0,0,0,0],['우리반 단톡방','서연: 내일 시간표 바뀌었대 확인해봐','오전 8:01','12',2,0,0,1],['엄마','밥 먹었니? 늦지 말고 들어와','어제','1',1,0,0,0],['지우','휴~~ 다행이다 진짜','어제','',4,0,0,0],['카카오톡 선물하기','충전결제 리워드로 267P가 적립되었습니다.','어제','',4,0,0,0],['카카오톡 지갑','인증이 완료되었습니다.','어제','5',0,0,0,0]];
  var DEF={tu:'340',b2:'1',o:null,r:D.map(function(a){return{n:a[0],m:a[1],t:a[2],u:a[3],c:a[4],me:!!a[5],pin:!!a[6],mute:!!a[7],img:''}})};
  var S,PIN='<svg width="17" height="17" viewBox="0 0 24 24" fill="#a3a8ae" fill-rule="evenodd"><path d="M8 3h8l-.8 1.800V10l2.800 3v1.500h-5V21l-1 1-1-1v-6.500H6V13l2.800-3V4.800z"/></svg>',
      MU='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a3a8ae" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.500 9.500a5.500 5.500 0 0 1 9-4.200M17.500 9.500c0 4.500 2 6 2 7.500H7M10 20.500h4M4 3.500l16 17"/></svg>';
  function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var TAB='chat';
  /* 오픈채팅 처음 값. 예전 '오픈채팅' 화면에서 고친 글·사진이 있으면 이어받음 */
  function opens(){var old=null;try{old=JSON.parse(localStorage.getItem('kakao_open_v1'))}catch(e){}var v=(old&&old.v)||{},im=(old&&old.im)||{};
    return KK.OL().slice(0,7).map(function(e,i){var g=function(k,d){return v[k+i]!=null?v[k+i]:d};return{a:e[0],n:g('n',e[1]),m:g('m',e[2]),t:g('t',e[3]),p:e[5].n?String(e[5].n):'',cr:!!e[5].cr,img:im['kav'+(e[0]%20)]||''}})}
  function count(x){return Math.max(3,+x.gn||3)}   /* 단톡 인원: 3명이면 사진 3칸, 4명부터 4칸 */
  function paint(){
    var un=String(S.tu||'').trim(),n={1:un&&un!=='0'?K.T(un):0};
    if(TAB==='open'){KK.bg();S.o.forEach(function(x,i){var y=157+i*KK.CH;if(y>760)return;var e=[x.a,x.n,x.m,x.t,0,{n:x.p||'',cr:x.cr}];KK.crow(e,y,{});
        if(x.img){KV.img('kop'+i,x.img);var im=KV.pic(x.img);if(im)K.clip(15,y+10,48,48,19,function(){K.cover(im,15,y+10,48,48)})}});
      KK.oh(0,{});KK.nav(2,{b:n});return}
    var rows=S.r.map(function(x,i){KV.img('kcrv'+i,x.img);var o={pin:x.pin,mute:x.mute,me:x.me};
      if(x.g){o.n=String(count(x));o.gk=[];for(var j=0;j<Math.min(4,count(x));j++){o.gk.push('kg'+i+'_'+j);KV.img('kg'+i+'_'+j,(x.gi||[])[j]||'')}}
      return[1+(x.c%9),x.n,x.m,x.t,x.u,o,'v'+i]});
    if(S.b2)n[2]=S.b2;
    KK.chats({ls:rows,tot:un,nb:n})}
  function render(){paint.on?KV.redraw():KV.draw(paint);paint.on=1}
  function list(){
    $('el').innerHTML=S.r.map(function(x,i){var ck=function(f,l){return '<label><input type="checkbox" data-f="'+f+'"'+(x[f]?' checked':'')+'>'+l+'</label>'};
      return '<div class="pe" data-i="'+i+'"><label>이름<input data-f="n" value="'+esc(x.n)+'"></label><label>마지막 메시지<textarea data-f="m" rows="2">'+esc(x.m)+'</textarea></label>'+
      '<div class="row"><label>시간<input data-f="t" value="'+esc(x.t)+'"></label><label>안읽음(비우면 숨김)<input data-f="u" value="'+esc(x.u)+'"></label></div>'+
      '<div class="ck">'+ck('me','나')+ck('pin','고정')+ck('mute','알림끔')+ck('g','단톡')+'</div>'+
      (x.g?'<label>단톡 인원 (3명이면 사진 3칸, 4명부터 4칸)<input type="number" min="3" data-f="gn" value="'+count(x)+'"></label>'+[0,1,2,3].slice(0,Math.min(4,count(x))).map(function(j){return '<div class="row"><label class="file">단톡 사진 '+(j+1)+'<input type="file" accept="image/*" data-f="gi'+j+'"></label></div>'}).join('')
        :'<div class="row"><label class="file">사진<input type="file" accept="image/*" data-f="img"></label></div>')+
      OPS+'</div>'}).join('');
    $('ol').innerHTML=S.o.map(function(x,i){return '<div class="pe" data-i="'+i+'"><label>방 이름<input data-f="n" value="'+esc(x.n)+'"></label><label>마지막 메시지<textarea data-f="m" rows="2">'+esc(x.m)+'</textarea></label>'+
      '<div class="row"><label>시간<input data-f="t" value="'+esc(x.t)+'"></label><label>인원(비우면 숨김)<input data-f="p" value="'+esc(x.p)+'"></label></div>'+
      '<div class="ck"><label><input type="checkbox" data-f="cr"'+(x.cr?' checked':'')+'>방장 왕관</label></div>'+
      '<div class="row"><label class="file">방 사진<input type="file" accept="image/*" data-f="img"></label></div>'+OPS+'</div>'}).join('')}
  var OPS='<div class="row"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
  function load(reset){
    if(reset){try{localStorage.removeItem(STORE)}catch(e){}S=JSON.parse(JSON.stringify(DEF))}
    else{try{var v=localStorage.getItem(STORE);S=v?JSON.parse(v):JSON.parse(JSON.stringify(DEF));if(!S||!Array.isArray(S.r))throw 0}catch(e){S=JSON.parse(JSON.stringify(DEF))}}
    if(!Array.isArray(S.o))S.o=opens();$('iTU').value=S.tu;$('iB2').value=S.b2;list();render();document.dispatchEvent(new Event('upl-scan'))}
  function rd(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
  [['iTU','tu'],['iB2','b2']].forEach(function(a){$(a[0]).addEventListener('input',function(){S[a[1]]=this.value;persist();render()})});
  function ix(e){return +e.target.closest('.pe').dataset.i}
  function redo(){list();render();document.dispatchEvent(new Event('upl-scan'))}
  function wire(id,arr){var L=$(id);
    L.addEventListener('input',function(e){var t=e.target,f=t.dataset.f;if(!f||t.type==='file'||t.type==='checkbox')return;var o=arr()[ix(e)];o[f]=t.value;persist();render()});
    L.addEventListener('change',function(e){var t=e.target,f=t.dataset.f;if(!f)return;var o=arr()[ix(e)];
      if(t.type==='checkbox'){o[f]=t.checked;persist();if(f==='g')redo();else render()}
      else if(f==='gn'){o.gn=count(o);persist();redo()}
      else if(t.type==='file'&&t.files[0])rd(t.files[0],function(d){if(f==='img')o.img=d;else{o.gi=o.gi||[];o.gi[+f.slice(2)]=d}persist();render()})});
    L.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a,i=ix(e),m=arr();
      if(a==='x')m.splice(i,1);else if(a==='u'&&i>0){var t=m[i];m[i]=m[i-1];m[i-1]=t}else if(a==='d'&&i<m.length-1){var t2=m[i];m[i]=m[i+1];m[i+1]=t2}
      persist();redo()})}
  wire('el',function(){return S.r});wire('ol',function(){return S.o});
  $('addR').onclick=function(){S.r.push({n:'이름',m:'',t:'어제',u:'',c:0,me:false,pin:false,mute:false,img:''});persist();redo()};
  $('addO').onclick=function(){S.o.push({a:10+S.o.length%10,n:'방 이름',m:'',t:'어제',p:'',cr:false,img:''});persist();redo()};
  /* 오픈채팅 탭을 누르면 미리보기도 오픈채팅 화면 */
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ps-seg button');if(!b)return;var t=b.textContent==='오픈채팅'?'open':b.textContent==='채팅'?'chat':null;if(!t||t===TAB)return;TAB=t;KV.redraw()});
  $('reset').onclick=function(){load(true)};
  $('savePng').onclick=function(){KV.png(TAB==='open'?'kakao-open':'kakao-chats',this)};
  document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
  load(false);
})();
