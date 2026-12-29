(function(){
  var $=function(i){return document.getElementById(i)},STORE='naver_profile_v2';
  var DEF={q:'이름',cat:'배우',tc:'#a8766a',tabs:['전체','프로필','수상','최근영상','필모그래피','뉴스'],act:1,ph:'',date:'2026.01.01.',
    r:[{l:'출생',v:'2000.01.01.',k:0},{l:'신체',v:'180cm',k:0},{l:'소속사',v:'○○엔터테인먼트',k:1},{l:'학력',v:'○○대학교',k:1},{l:'수상',v:'2025년 ○○ 시상식 신인상\n2025년 ○○ 시상식 베스트 액터',k:0},{l:'사이트',v:'공식홈페이지, 인스타그램, 팬카페',k:1},{l:'활동',v:'방송, 영화, 공연',k:1}]};
  var S;
  function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
  function tint(h){var m=/^#?([0-9a-f]{6})$/i.exec(h||'');if(!m)return '#fcf9f8';var n=parseInt(m[1],16),c=[n>>16,(n>>8)&255,n&255].map(function(v){return Math.round(255-(255-v)*0.08)});return '#'+c.map(function(v){return ('0'+v.toString(16)).slice(-2)}).join('')}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function val(x){return x.k?String(x.v).split(/,\s*/).map(function(p){return '<a>'+esc(p)+'</a>'}).join(', '):esc(x.v)}
  function render(){
    $('pQ').textContent=S.q;$('pT').textContent=S.q;$('pCat').textContent=S.cat;$('pf').style.setProperty('--tc',S.tc);$('pf').style.setProperty('--tcp',tint(S.tc));
    $('pTabs').innerHTML=S.tabs.map(function(t,i){return '<span'+(i+1===+S.act?' class="on"':'')+'>'+esc(t)+'</span>'}).join('');
    $('pRows').innerHTML=S.r.map(function(x){return '<div class="pro"><span class="l">'+esc(x.l)+'</span><span class="v">'+val(x)+'</span></div>'}).join('');
    $('pPh').style.backgroundImage=S.ph?'url('+S.ph+')':'';
    $('pFt').innerHTML='본인 또는 대리인이 직접 관리하는 정보입니다.\n본인참여 '+esc(S.date)+'<u>인물정보 본인참여 · 직업별 등재기준</u>'}
  function list(){$('el').innerHTML=S.r.map(function(x,i){return '<div class="it" data-i="'+i+'"><input class="lb" data-f="l" aria-label="항목명" data-nokeep value="'+esc(x.l)+'"><textarea data-f="v" rows="1" aria-label="내용" data-nokeep>'+esc(x.v)+'</textarea></div>'}).join('')}
  function acts(){$('iAct').innerHTML=S.tabs.map(function(t,i){return '<option value="'+(i+1)+'">'+esc(t||'(이름 없음)')+'</option>'}).join('');$('iAct').value=S.act}
  function tabs(){$('tl').innerHTML=S.tabs.map(function(t,i){return '<div class="it" data-i="'+i+'"><input data-nokeep aria-label="탭 이름" value="'+esc(t)+'"><button type="button" data-a="u" aria-label="위로">↑</button><button type="button" data-a="d" aria-label="아래로">↓</button><button type="button" data-a="x" aria-label="삭제">✕</button></div>'}).join('');acts()}
  /* 예전에 저장한 값: 쉼표로 적던 탭, 통째로 적던 안내문구 */
  function upgrade(){if(typeof S.tabs==='string')S.tabs=S.tabs.split(',').map(function(t){return t.trim()}).filter(Boolean);if(S.date==null){var m=/본인참여\s*([\d. ]+)/.exec(S.ft||'');S.date=m?m[1].trim():DEF.date}delete S.ft}
  function load(reset){
    if(reset){try{localStorage.removeItem(STORE)}catch(e){}S=JSON.parse(JSON.stringify(DEF))}
    else{try{var v=localStorage.getItem(STORE);S=v?JSON.parse(v):JSON.parse(JSON.stringify(DEF));if(!S||!Array.isArray(S.r))throw 0}catch(e){S=JSON.parse(JSON.stringify(DEF))}}
    upgrade();$('iQ').value=S.q;$('iCat').value=S.cat;$('iTc').value=S.tc;$('iDate').value=S.date;tabs();list();render()}
  [['iQ','q'],['iCat','cat'],['iTc','tc'],['iDate','date'],['iAct','act']].forEach(function(a){$(a[0]).addEventListener('input',function(){S[a[1]]=this.value;persist();render()})});
  $('iPh').addEventListener('change',function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){S.ph=r.result;persist();render()};r.readAsDataURL(f)});
  var L=$('el'),ix=function(e){return +e.target.closest('.it').dataset.i};
  L.addEventListener('input',function(e){var f=e.target.dataset.f;if(!f||f==='k')return;S.r[ix(e)][f]=e.target.value;persist();render()});
  $('tl').addEventListener('input',function(e){S.tabs[ix(e)]=e.target.value;acts();persist();render()});
  $('tl').addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=ix(e),m=S.tabs,cur=+S.act-1;
    if(a==='x'){if(m.length<2)return;m.splice(i,1);if(cur>i)cur--;cur=Math.min(cur,m.length-1)}else{var j=a==='u'?i-1:i+1;if(j<0||j>=m.length)return;var t=m[i];m[i]=m[j];m[j]=t;if(cur===i)cur=j;else if(cur===j)cur=i}
    S.act=cur+1;persist();tabs();render()});
  $('addT').onclick=function(){S.tabs.push('새 탭');persist();tabs();render()};
  $('reset').onclick=function(){load(true)};
  $('savePng').onclick=function(){var b=this,t=b.textContent;b.disabled=true;b.textContent='저장 중...';
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){
      return html2canvas($('pf'),{scale:4,useCORS:true,backgroundColor:'#fff',logging:false})}).then(function(c){
      c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='naver-profile.png';
        document.body.appendChild(a);a.click();a.remove();b.disabled=false;b.textContent=t},'image/png')
    }).catch(function(){b.disabled=false;b.textContent=t;alert('PNG 저장에 실패했습니다.')})};
  document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
  load(false);
})();
