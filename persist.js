/* 전 페이지 공통: 새로고침해도 편집 내용 유지.
   편집 패널의 모든 입력칸(글·선택·체크·사진 파일)을 (id가 없으면 data-k·name·라벨로 구분해) 이 기기에 저장해 두고, 다시 열면 채운 뒤
   input/change 이벤트를 보내 페이지가 스스로 다시 그리게 함. 사진은 IndexedDB 에 저장.
   window.psState.get/set/del 로 페이지 코드가 직접 상태(예: 사진 목록)를 저장할 수도 있음. */
(function(){
if(window.psState)return;
var PAGE=location.pathname+(/[?&](who|k)=/.test(location.search)?location.search:''),KEY='ps-keep:'+PAGE,restoring=true,PF=/[?&]pf=1/.test(location.search); /* pf: 이어붙인 영상용 틀 안에서는 읽기만 함. 복원이 끝나기 전에는 저장하지 않음 */

/* ---- IndexedDB (사진 등 큰 데이터) ---- */
var dbp=null;
function db(){
  if(!dbp)dbp=new Promise(function(ok,no){
    if(!window.indexedDB)return no('no idb');
    var r=indexedDB.open('ps-keep',1);
    r.onupgradeneeded=function(){r.result.createObjectStore('kv')};
    r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)};
  });
  return dbp;
}
function tx(mode,fn){return db().then(function(d){return new Promise(function(ok,no){
  var t=d.transaction('kv',mode),q=fn(t.objectStore('kv'));
  t.oncomplete=function(){ok(q&&q.result)};t.onerror=function(){no(t.error)};
})})}
var psState={
  get:function(k){return tx('readonly',function(s){return s.get(PAGE+'|'+k)}).catch(function(){})},
  set:function(k,v){return tx('readwrite',function(s){return s.put(v,PAGE+'|'+k)}).catch(function(){})},
  del:function(k){return tx('readwrite',function(s){return s.delete(PAGE+'|'+k)}).catch(function(){})}
};
window.psState=psState;
/* 브라우저가 저장 공간을 임의로 지우지 않도록 요청 (지원하는 브라우저에서) */
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){})}catch(e){}

/* ---- 입력칸 ---- */
/* 입력칸 이름표: id → data-k → name → 라벨 글자, 같은 이름이 여럿이면 순번 */
var KEYS=new WeakMap();
function keyOf(el){var k=KEYS.get(el);if(k)return k;return el.id||''}
function label(el){var l=el.closest('label');return l?(l.textContent||'').replace(/\s+/g,' ').trim().slice(0,40):''}
function assign(list){var seen={};list.forEach(function(el){
  var b=el.id?el.id:(el.getAttribute('data-k')?'k:'+el.getAttribute('data-k'):el.name?'n:'+el.name:el.getAttribute('data-f')?'f:'+el.getAttribute('data-f'):'l:'+el.tagName+':'+(el.placeholder||label(el)));
  var n=seen[b]=(seen[b]||0)+1;KEYS.set(el,n>1?b+'~'+n:b)});return list}
function fields(){
  return assign([].filter.call(document.querySelectorAll('input,textarea,select'),function(el){
    var t=(el.type||'').toLowerCase();
    return t!=='password'&&t!=='hidden'&&t!=='button'&&t!=='submit'&&t!=='reset'&&t!=='search'&&!el.closest('.spv')&&!el.hasAttribute('data-nokeep');
  }));
}
function snapshot(){
  if(restoring||PF)return;
  var o={};
  fields().forEach(function(el){
    var t=(el.type||'').toLowerCase();
    if(t==='file')return;
    o[keyOf(el)]=(t==='checkbox'||t==='radio')?{c:el.checked}:{v:el.value};
  });
  try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}
}
var tm=0;function later(){clearTimeout(tm);tm=setTimeout(snapshot,300)}

function fire(el){
  el.dispatchEvent(new Event('input',{bubbles:true}));
  el.dispatchEvent(new Event('change',{bubbles:true}));
}
function restore(){
  var o;try{o=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  restoring=true;
  var els=fields(),jobs=[];
  els.forEach(function(el){
    var t=(el.type||'').toLowerCase();
    if(t==='file'){
      jobs.push(psState.get('file:'+keyOf(el)).then(function(list){
        if(!list||!list.length||!window.DataTransfer)return;
        try{var dt=new DataTransfer();list.forEach(function(f){dt.items.add(new File([f.blob],f.name,{type:f.type}))});
          el.files=dt.files;fire(el)}catch(e){}
      }));
      return;
    }
    var s=o&&o[keyOf(el)];if(!s)return;
    if('c' in s){if(el.checked!==s.c){el.checked=s.c;fire(el)}}
    else if(el.value!==s.v){el.value=s.v;fire(el)}
  });
  Promise.all(jobs).then(function(){restoring=false},function(){restoring=false});
}

document.addEventListener('input',function(e){if(e.isTrusted)later()},true);
document.addEventListener('change',function(e){
  var el=e.target;if(!e.isTrusted||!el||!/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))return;
  if((el.type||'').toLowerCase()==='file'){
    if(el.closest('.spv')||el.hasAttribute('data-nokeep'))return;
    fields();var fk=keyOf(el);if(!fk)return;
    var list=[].map.call(el.files||[],function(f){return{blob:f,name:f.name,type:f.type}});
    if(list.length)psState.set('file:'+fk,list);else psState.del('file:'+fk);
  }
  later();
},true);
/* 초기화 버튼: 저장된 사진도 지움 (글 값은 아래 스냅샷이 새 값으로 덮어씀) */
document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest&&e.target.closest('button,[role=button]');
  if(b&&(b.id==='reset'||/초기화/.test(b.textContent||''))){
    fields().forEach(function(el){if((el.type||'').toLowerCase()==='file')psState.del('file:'+keyOf(el))});
    setTimeout(snapshot,50);
  }else setTimeout(later,0);
},true);
/* 페이지를 떠날 때(새로고침·앱 전환) 현재 값을 한 번 더 저장 */
window.addEventListener('pagehide',snapshot);
document.addEventListener('visibilitychange',function(){if(document.hidden)snapshot()});

function start(){setTimeout(restore,60)}
if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();
