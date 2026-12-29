(function(){
  var $=function(i){return document.getElementById(i)},STORE='editsoceur-youtube-detail-pc-v1',S;
  var DEF={th:'',pf:'',ti:'예뻐서 죄송합니다',cn:'윤호짱',sb:'32만',lk:'3.2만',vw:'323만회',ag:'3시간 전',ds:'죄송합니다',more:'',cm:'18,832',chips:'모두,내 검색결과,*윤호짱 제공,관련 콘텐츠,추천,최근에 업로드된 동영상',
    c:[{n:'@wjdbqjwe',ag:'2시간 전',t:'지금 사과 영상 찍는데 예쁜 척 하는 건가요? 자숙하세요',l:'1만',r:'',av:''},{n:'@푸도동',ag:'3시간 전',t:'조용히 좀 하세요 얼굴 보는데 집중이 안되잖아요',l:'9.3천',r:'',av:''},{n:'@bura_soba',ag:'38분 전',t:'아부라소바 맛집 ㅊㅊ 좀',l:'1.2천',r:'',av:''},{n:'@남자민수',ag:'2시간 전',t:'5:16 잘나왔네여',l:'4.3천',r:'',av:''},{n:'@최광식',ag:'3시간 전',t:'안녕하세요! 도덕 수업 선플 달기 활동을 하고 있는 초등학교 6학년입니다. 윤호짱님 개예뻐요.',l:'5천',r:'',av:''}],
    r:[['27년간 귀여우면 생기는 일','320만','3개월 전'],['골반통신: 이상 감지 모드','18만','4일 전'],['안댄는것은안돼는것.','43만','2주일 전'],['예쁘면 다냐?','457만','6개월 전'],['내가 그걸 모를까','97만','2개월 전'],['고무짜기','36만','1일 전'],['처음에는 장난으로 좋아했는데','77만','3개월 전']].map(function(x){return {t:x[0],c:'윤호짱',vw:x[1],ag:x[2],d:'',th:''}})};
  function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  var UC=new Map();function U(u){if(!u||String(u).slice(0,5)!=='data:')return u;var c=UC.get(u);if(c)return c;try{var i=u.indexOf(','),meta=u.slice(5,i),raw=/;base64/.test(meta)?atob(u.slice(i+1)):decodeURIComponent(u.slice(i+1)),a=new Uint8Array(raw.length);for(var k=0;k<raw.length;k++)a[k]=raw.charCodeAt(k);c=URL.createObjectURL(new Blob([a],{type:meta.split(';')[0]}))}catch(e){c=u}UC.set(u,c);return c}
  function bg(u){return u?"background-image:url('"+esc(U(u))+"')":''}
  var I={
    menu:'<svg width="26" height="26" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    s:'<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m21 21-5-5"/></svg>',
    mic:'<svg width="24" height="24" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    bell:'<svg width="28" height="28" viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 6 3 7 3 7H3s3-1 3-7M10 20h4"/></svg>',
    bl:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 6 3 7 3 7H3s3-1 3-7"/></svg>',
    up:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M7 10v11H3V10zM7 10l4-7a2 2 0 0 1 2 2v3h6a2 2 0 0 1 2 2l-2 8a2 2 0 0 1-2 2H7"/></svg>',
    dn:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M17 14V3h4v11zM17 14l-4 7a2 2 0 0 1-2-2v-3H5a2 2 0 0 1-2-2l2-8a2 2 0 0 1 2-2h10"/></svg>',
    sh:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M15 4l6 6-6 6M21 10H10a7 7 0 0 0-7 7v3"/></svg>',
    cl:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M9 4h6l1 3h3v13H5V7h3z"/><path d="M12 10v6M9 13h6"/></svg>',
    sv:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 3h14v18l-7-5-7 5z"/></svg>',
    more:'<svg width="24" height="24" viewBox="0 0 24 24" style="fill:#0f0f0f;stroke:none"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
    chk:'<svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#606060" stroke="none"/><path d="m8 12 3 3 5-6" stroke="#fff" stroke-width="2.5"/></svg>',
    cv:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    sort:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M3 6h18M6 12h12M10 18h4"/></svg>',
    dots:'<svg width="24" height="24" viewBox="0 0 24 24" style="fill:#0f0f0f;stroke:none"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
    tri:'<svg width="10" height="10" viewBox="0 0 24 24" style="fill:#0f0f0f;stroke:none;display:inline-block"><path d="M3 8l9 9 9-9z"/></svg>',
    thumb:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 10v11H3V10zM7 10l4-7a2 2 0 0 1 2 2v3h6a2 2 0 0 1 2 2l-2 8a2 2 0 0 1-2 2H7"/></svg>'
  };
  function tx(t){return esc(t).replace(/(\d{1,2}:\d{2})/g,'<span style="color:#065fd4">$1</span>')}
  function chips(){return String(S.chips||'').split(',').map(function(s){return s.trim()}).filter(Boolean).map(function(s){var on=s[0]==='*';return '<span class="c'+(on?' on':'')+'">'+esc(on?s.slice(1):s)+'</span>'}).join('')}
  function render(){
    var h='<div class="vd" style="'+bg(S.th)+'"></div><div class="ti">'+esc(S.ti)+'</div>';
    h+='<div class="ch"><div class="pf" style="'+bg(S.pf)+'"></div><div class="nm"><b>'+esc(S.cn)+(S.vf?'<svg class="vf" viewBox="0 0 24 24" style="fill:#606060;stroke:none"><path d="M12 2 14.4 4.300 17.700 4.100 18.500 7.300 21.400 9 20 12l1.400 3-2.900 1.700-.8 3.200-3.300-.2L12 22l-2.400-2.300-3.300.2-.8-3.200L2.600 15 4 12 2.600 9l2.900-1.700.8-3.200 3.300.2z"/><path d="m8 12.200 2.700 2.700L16.200 9.400" style="fill:none;stroke:#fff;stroke-width:2.200"/></svg>':'')+'</b><span>구독자 '+esc(String(S.sb||'').replace(/\s*명$/,''))+'명</span></div>'+(S.ss==='on'?'<div class="sb sbon">'+I.bl+I.cv+'</div>':'<div class="sbk">구독</div>')+
      '<div class="acts"><div class="pill">'+I.up+esc(S.lk)+'<i></i>'+I.dn+'</div><div class="pill round">'+I.sh+'</div><div class="pill round">'+I.more+'</div></div></div>';
    h+='<div class="ds"><b>조회수 '+esc(S.vw)+'&nbsp;&nbsp;'+esc(S.ag)+'</b><br>'+esc(S.ds)+(S.more?'<span class="more">'+esc(S.more)+'</span>':'')+'</div>';
    h+='<div class="cm"><h4>댓글 '+esc(S.cm)+'개<span>'+I.sort+'정렬 기준</span></h4>';
    S.c.forEach(function(c){h+='<div class="c1'+(c.r?' hr':'')+'"><div class="pf" style="'+bg(c.av)+'"></div><div class="b"><div class="h"><b>'+esc(c.n)+'</b>'+esc(c.ag)+'</div><div class="t">'+tx(c.t)+'</div><div class="l"><span>'+I.thumb+esc(c.l)+'</span><span>'+I.dn+'</span><span class="rp">답글</span></div>'+(c.r?'<div class="rr">'+(/^[\d.,]+[천만]?$/.test(String(c.r).trim())?'답글 '+esc(c.r)+'개':esc(c.r))+'<svg viewBox="0 0 24 24" style="width:24px;height:24px;stroke-width:2.4"><path d="M5 9l7 7 7-7"/></svg></div>':'')+'</div><div class="dots">'+I.dots+'</div></div>'});
    h+='</div>';if(S.ro!==false){h+='<div class="rl"><div class="rc">'+chips()+'</div>';
    S.r.forEach(function(r){h+='<div class="ri"><div class="th" style="'+bg(r.th)+'">'+(r.d?'<span class="dur">'+esc(r.d)+'</span>':'')+'</div><div><div class="tx">'+esc(r.t)+'</div><div class="m">'+esc(r.c)+'<br>조회수 '+esc(r.vw)+'회 · '+esc(r.ag)+'</div></div></div>'});}
    h+='</div>';
    $('pf').innerHTML=h;
    fit()}
  function list(){var c='',r='';S.c.forEach(function(x,i){c+='<div class="xc" data-i="'+i+'" data-k="c"><div class="row"><label>이름<input data-f="n" value="'+esc(x.n)+'"></label><label>시간<input data-f="ag" value="'+esc(x.ag)+'"></label></div><label>내용<textarea rows="3" data-f="t">'+esc(x.t)+'</textarea></label><div class="row"><label>좋아요<input data-f="l" value="'+esc(x.l)+'"></label><label>답글 수(비우면 숨김)<input data-f="r" value="'+esc(x.r)+'"></label></div><label>프로필 사진<input type="file" accept="image/*" data-f="av"></label><div class="row"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'});
    S.r.forEach(function(x,i){r+='<div class="xc" data-i="'+i+'" data-k="r"><div class="row"><label>제목<input data-f="t" value="'+esc(x.t)+'"></label><label>채널<input data-f="c" value="'+esc(x.c)+'"></label></div><div class="row"><label>길이<input data-f="d" value="'+esc(x.d)+'"></label><label>조회수<input data-f="vw" value="'+esc(x.vw)+'"></label><label>시기<input data-f="ag" value="'+esc(x.ag)+'"></label></div><label>썸네일 사진<input type="file" accept="image/*" data-f="th"></label><div class="row"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'});
    $('xc').innerHTML=c;$('xr').innerHTML=r}
  function save(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
  var PT=0;function persist(){clearTimeout(PT);PT=setTimeout(save,400)}addEventListener('pagehide',save);document.addEventListener('visibilitychange',function(){if(document.hidden)save()});
  function W(){return S&&S.ro===false?1380:1920}
  function fit(){var w=W();$('pf').style.width=w+'px';var k=Math.min(1,$('pw').clientWidth/w);$('pf').style.transform='scale('+k+')';$('pf').style.height='auto';$('pf').style.overflow='visible';var base=$('pf').getBoundingClientRect().top,bottom=Math.max(1080,$('pf').scrollHeight);$('pf').querySelectorAll('*').forEach(function(el){var r=el.getBoundingClientRect();bottom=Math.max(bottom,(r.bottom-base)/k)});var h=Math.max(1080,bottom+40);$('pf').style.height=h+'px';$('pw').style.height=h*k+'px'}
  function set(){$('iTi').value=S.ti;$('iCn').value=S.cn;$('iSb').value=S.sb;$('iLk').value=S.lk;$('iVw').value=S.vw;$('iAg').value=S.ag;$('iDs').value=S.ds;$('iCm').value=S.cm;$('iCh').value=S.chips;$('iRo').checked=S.ro!==false;seg();$('iVf').checked=!!S.vf;}
  function seg(){[].forEach.call(document.querySelectorAll('#sbSeg button'),function(b){b.classList.toggle('on',(S.ss==='on')===(b.dataset.v==='on'))})}
  function load(r){if(r)try{localStorage.removeItem(STORE)}catch(e){}try{var s=!r&&localStorage.getItem(STORE);S=s?JSON.parse(s):JSON.parse(JSON.stringify(DEF));if(!Array.isArray(S.c))throw 0}catch(e){S=JSON.parse(JSON.stringify(DEF))}['chips','pf'].forEach(function(k){if(S[k]==null)S[k]=DEF[k]});if(S.ss==null)S.ss='off';if(S.vf==null)S.vf=false;if(S.st==null)S.st='구독';if(S.ro==null)S.ro=true;set();list();render()}
  var TX={iTi:'ti',iCn:'cn',iSb:'sb',iLk:'lk',iVw:'vw',iAg:'ag',iDs:'ds',iCm:'cm',iCh:'chips'};
  Object.keys(TX).forEach(function(id){$(id).addEventListener('input',function(){S[TX[id]]=this.value;persist();render()})});
  function rf(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)}
  $('iPf').addEventListener('change',function(){if(this.files[0])rf(this.files[0],function(d){S.pf=d;persist();render()})});
$('iPf_del').onclick=function(){S.pf=''; $('iPf').value=''; persist(); render();};
  $('iTh').addEventListener('change',function(){if(this.files[0])rf(this.files[0],function(d){S.th=d;persist();render()})});
$('iTh_del').onclick=function(){S.th=''; $('iTh').value=''; persist(); render();};
  function box(k){return function(e){var f=e.target.dataset.f,i=+e.target.closest('.xc').dataset.i,o=S[k][i];if(!f)return;if(e.target.type==='file'){if(e.target.files[0])rf(e.target.files[0],function(d){o[f]=d;persist();render()});return}o[f]=e.target.value;persist();render()}}
  $('xc').addEventListener('input',box('c'));$('xr').addEventListener('input',box('r'));
  $('xr').addEventListener('change',box('r'));
  function clk(k){return function(e){var a=e.target.closest('[data-a]');if(!a)return;var i=+a.closest('.xc').dataset.i,m=S[k],t;
    if(a.dataset.a==='x')m.splice(i,1);else if(a.dataset.a==='u'&&i>0){t=m[i];m[i]=m[i-1];m[i-1]=t}else if(a.dataset.a==='d'&&i<m.length-1){t=m[i];m[i]=m[i+1];m[i+1]=t}
    persist();list();render()}}
  $('xc').addEventListener('click',clk('c'));$('xr').addEventListener('click',clk('r'));
  $('addC').onclick=function(){S.c.push({n:'@user',ag:'1일 전',t:'댓글입니다',l:'1',r:'',av:''});persist();list();render()};
  $('addR').onclick=function(){S.r.push({t:'임시 추천 영상 제목입니다',c:'임시 채널',vw:'1만',ag:'1일 전',d:'',th:''});persist();list();render()};
  [].forEach.call(document.querySelectorAll('#sbSeg button'),function(b){b.onclick=function(){S.ss=b.dataset.v;seg();persist();render()}});$('iVf').addEventListener('change',function(){S.vf=this.checked;persist();render()});
  $('iRo').addEventListener('change',function(){S.ro=this.checked;persist();render()});
  $('reset').onclick=function(){load(true)};
  $('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
    var pf=$('pf'),tf=pf.style.transform;pf.style.transform='none';
    (document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){return html2canvas($('pf'),{windowWidth:W()+200,scale:Math.min(4,Math.sqrt(16e6/(W()*$('pf').offsetHeight))),width:W(),height:$('pf').offsetHeight,useCORS:true,backgroundColor:'#fff',logging:false})}).then(function(c){pf.style.transform=tf;
      c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='youtube-detail-pc.png';document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t})
    }).catch(function(){pf.style.transform=tf;b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
  addEventListener('resize',fit);
  load(false);
})();
