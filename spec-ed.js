/* 칸 표(SPEC)로 만드는 편집칸. 페이지의 main.js 가 SPEC_ED({db 저장 이름, def 처음 값, spec 칸 표}) 로 부르고, 그림은 window.SPV(값)를 봄.
   spec = [[탭, [칸…]]…]. 칸: ['t'글 'a'긴 글 's'켜고 끄기 'p'사진 'o'고르기, 값 이름, 이름표, 고를 것] / ['l', 목록 값, 더하기 단추, 새 것, [칸…]] */
window.SPEC_ED=function(Q){
var $=function(i){return document.getElementById(i)},PF=/[?&]pf=1/.test(location.search),PAGE=document.body.dataset.p,S,DB=null,DEF=Q.def,SPEC=Q.spec;
function copy(v){return JSON.parse(JSON.stringify(v))}
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
/* 사진을 많이 넣어도 남도록 IndexedDB 에 화면마다 저장 */
function open(cb){try{var r=indexedDB.open(Q.db,1);r.onupgradeneeded=function(){r.result.createObjectStore('kv')};r.onsuccess=function(){DB=r.result;var g=DB.transaction('kv').objectStore('kv').get(PAGE);g.onsuccess=function(){cb(g.result)};g.onerror=function(){cb()}};r.onerror=function(){cb()}}catch(e){cb()}}
var stamp=0;function render(){window.SPV=S;$('cap').dataset.v=++stamp;if(DB&&!PF)DB.transaction('kv','readwrite').objectStore('kv').put(S,PAGE)}
function field(f,x){var k=f[1],v=x[k],l=f[2];
  if(f[0]==='t')return '<label>'+l+'<input data-f="'+k+'" value="'+esc(v)+'" autocomplete="off"></label>';
  if(f[0]==='a')return '<label>'+l+'<textarea data-f="'+k+'" rows="2">'+esc(v)+'</textarea></label>';
  if(f[0]==='s')return '<div class="ps-tg"><span>'+l+'</span><label class="sw"><input type="checkbox" data-f="'+k+'"'+(v?' checked':'')+'><i></i></label></div>';
  if(f[0]==='o')return '<label>'+l+'<select data-f="'+k+'">'+f[3].map(function(o){var a=Array.isArray(o)?o:[o,o];return '<option value="'+a[0]+'"'+(a[0]===v?' selected':'')+'>'+a[1]+'</option>'}).join('')+'</select></label>';
  return '<div class="upl" data-keep><div class="upl-th"><img alt=""'+(v?' src="'+v+'"':'')+'><span'+(v?' hidden':'')+'>없음</span></div><div class="upl-body"><span class="upl-label">'+l+'</span><b class="upl-name">'+(v?'넣은 사진':'선택된 파일 없음')+'</b><div class="upl-acts"><label class="upl-btn">변경<input type="file" accept="image/*" data-f="'+k+'"></label><button type="button" class="upl-del" data-clear="'+k+'">삭제</button></div></div></div>'}
function block(f){if(f[0]!=='l')return '<div data-one="'+f[1]+'">'+field(f,S)+'</div>';
  return '<div data-list="'+f[1]+'">'+S[f[1]].map(function(x,i){return '<div class="xc" data-i="'+i+'">'+f[4].map(function(q){return field(q,x)}).join('')+'<div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'}).join('')+'</div><button type="button" class="addc" data-add="'+f[1]+'">'+f[2]+'</button>'}
var ed=document.querySelector('.editor'),bar=document.querySelector('.ps-seg');
function fill(){[].forEach.call(ed.children,function(p,i){p.innerHTML=SPEC[i][1].map(block).join('')})}
SPEC.forEach(function(t,i){var p=document.createElement('div');p.className='ps-pn';p.dataset.t=t[0];p.hidden=!!i;ed.append(p);
  var b=document.createElement('button');b.type='button';b.textContent=t[0];if(!i)b.className='on';b.onclick=function(){[].forEach.call(ed.children,function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c){c.classList.toggle('on',c===b)})};bar.append(b)});
function shrink(file){return new Promise(function(ok){var u=URL.createObjectURL(file),m=new Image();m.onload=function(){var k=Math.min(1,1180/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=Math.round(m.width*k);c.height=Math.round(m.height*k);var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.88))};m.onerror=function(){URL.revokeObjectURL(u);alert('사진을 열지 못했어요.');ok('')};m.src=u})}
function at(t){var c=t.closest('.xc');return c?S[c.parentNode.dataset.list][+c.dataset.i]:S}
ed.addEventListener('input',function(e){var t=e.target,k=t.dataset.f;if(!k||t.type==='file')return;at(t)[k]=t.type==='checkbox'?+t.checked:t.value;render()});
ed.addEventListener('change',function(e){var t=e.target,k=t.dataset.f;if(t.type!=='file'||!t.files[0])return;var x=at(t);shrink(t.files[0]).then(function(u){if(u){x[k]=u;fill();render()}})});
ed.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var D=b.dataset;
  if(D.clear)at(b)[D.clear]='';else if(D.add){var f;SPEC.forEach(function(t){t[1].forEach(function(q){if(q[0]==='l'&&q[1]===D.add)f=q})});S[D.add].push(copy(f[3]))}
  else if(D.a){var c=b.closest('.xc'),m=S[c.parentNode.dataset.list],i=+c.dataset.i,j=D.a==='u'?i-1:i+1;if(D.a==='x')m.splice(i,1);else{if(j<0||j>=m.length)return;var q=m[i];m[i]=m[j];m[j]=q}}else return;
  fill();render()});
$('reset').onclick=function(){S=copy(DEF);fill();render()};
S=copy(DEF);window.SPV=S;
/* 저장해 둔 값을 읽은 뒤에 그림(pagefilm.js 가 기다림) */
window.PREADY=new Promise(function(ok){open(function(v){if(v)Object.keys(DEF).forEach(function(k){if(k in v)S[k]=v[k]});fill();render();ok()})});
};
