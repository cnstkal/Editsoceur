/* 버디버디 친구 목록 화면의 '기본'·'친구' 탭(사용자 요청). shell.js 가 문구를 만든 뒤 부른다. 값은 S.buddy 에 저장 */
window.SCRP=(function(){
var FACE=[['on','온라인'],['away','자리비움'],['busy','다른용무중'],['call','통화중'],['study','공부중'],['eat','식사중'],['lack','애정결핍'],['boy','남친구함'],['girl','여친구함']],
ACT=[['talk','대화하기'],['note','쪽지 보내기'],['info','친구 정보 보기'],['lock','친구 차단'],['trash','친구 삭제']];
function init(S){if(S.buddy)return;var d=BD.defaults(),old=function(v){return S.edit[v]!=null?S.edit[v]:v};
  d.groups=d.groups.map(old);d.friends.forEach(function(f){f.n=old(f.n);f.m=old(f.m)});S.buddy=d}
function el(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e}
function input(name,v,fn,num){var l=el('label','',name),i=el('input');i.value=v==null?'':v;i.setAttribute('data-nokeep','');if(num)i.inputMode='numeric';i.oninput=function(){if(num)i.value=i.value.replace(/\D/g,'').slice(0,4);fn(i.value)};l.append(i);return l}
function select(name,list,v,fn){var l=el('label','',name),s=el('select');s.setAttribute('data-nokeep','');list.forEach(function(p){var o=el('option','',p[1]);o.value=p[0];s.append(o)});s.value=String(v);s.onchange=function(){fn(s.value)};l.append(s);return l}
function check(name,v,fn){var l=el('label','xk'),i=el('input');i.type='checkbox';i.checked=!!v;i.setAttribute('data-nokeep','');i.onchange=function(){fn(i.checked)};l.append(i,' '+name);return l}
function panel(api){var cur=api.cur,box=api.texts,fr=document.getElementById('friends');if(!fr)return;fr.innerHTML='';
  var on=cur.c.id==='bd-main-open';
  setTimeout(function(){[].forEach.call(document.querySelectorAll('.ps-seg button'),function(b){if(b.textContent==='친구')b.hidden=api.now().c.id!=='bd-main-open'})},60);
  if(!on)return;var hint=box.querySelector('.sc-hint');if(hint)hint.remove();
  var D=api.S.buddy,O=api.S.opt[cur.k]=api.S.opt[cur.k]||{},set=function(o,k,again){return function(v){o[k]=v;api.keep();if(again)api.fields();api.later()}};
  var names=D.friends.map(function(f,i){return[String(i),f.n||'(이름 없음)']});
  box.append(input('새 쪽지 개수',D.nw,set(D,'nw'),1),input('접속 인원',D.cnt,set(D,'cnt'),1));
  /* 켜는 칸과 딸린 칸은 한 회색 네모에(사용자 요청) */
  function group(title,list){var w=el('div','bd-box');list.forEach(function(x){if(x)w.append(x)});box.append(el('h4','',title),w)}
  group('광고',[check('광고 보이기',D.ad,set(D,'ad',1)),D.ad&&input('광고 제목',D.adT,set(D,'adT')),D.ad&&input('광고 문구',D.adS,set(D,'adS'))]);
  group('상태 바꾸기',[check('상태 바꾸기',O.st,set(O,'st',1)),O.st&&select('바꿀 상태',FACE.slice(1).concat([['off','비접속']]),O.sv||'away',set(O,'sv'))]);
  group('친구 오른쪽 클릭',[check('오른쪽 클릭',O.cx,set(O,'cx',1)),O.cx&&select('친구',names,O.cf||0,set(O,'cf')),O.cx&&select('고를 메뉴',ACT,O.ca||'talk',set(O,'ca'))]);
  group('영상',[check('마우스 커서',O.cur!==false,set(O,'cur'))]);
  /* 친구 탭 */
  D.groups.forEach(function(g,n){var row=input('그룹 '+(n+1),g,function(v){D.groups[n]=v;api.keep();api.later()});fr.append(row);
    if(D.groups.length>1){var del=el('button','xb','✕ 그룹 '+(n+1)+' 삭제');del.type='button';del.onclick=function(){D.groups.splice(n,1);D.friends.forEach(function(f){if(f.g===n)f.g=0;else if(f.g>n)f.g--});api.keep();api.fields();api.later()};if(n>2)fr.append(del)}});
  var ag=el('button','addc','+ 그룹 추가');ag.type='button';ag.onclick=function(){D.groups.push('새 그룹');api.keep();api.fields();api.later()};fr.append(ag);
  D.friends.forEach(function(f,i){var c=el('div','xc');
    var row=el('div','dcr c2'),on=el('label','bd-on'),ck=el('input');
    row.append(select('그룹',D.groups.map(function(g,n){return[String(n),g]}),f.g,function(v){f.g=+v;api.keep();api.later()}),select('얼굴',FACE,f.face,set(f,'face')));
    ck.type='checkbox';ck.checked=!!f.on;ck.setAttribute('data-nokeep','');ck.onchange=function(){f.on=ck.checked;api.keep();api.later()};on.append(el('span','','접속중'),ck);
    c.append(row,input('이름',f.n,set(f,'n')),input('소개글',f.m,set(f,'m')),on);
    var x=el('button','xb','✕ 삭제');x.type='button';x.onclick=function(){D.friends.splice(i,1);O.cf=0;api.keep();api.fields();api.later()};c.append(x);fr.append(c)});
  var add=el('button','addc','+ 친구 추가');add.type='button';add.onclick=function(){D.friends.push({g:0,n:'새 친구',m:'',face:'on',on:true});api.keep();api.fields();api.later()};fr.append(add)}
panel.init=init;return panel})();
