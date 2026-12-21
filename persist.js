/* 전 페이지 공통: 새로고침해도 편집 내용 유지.
   id 가 있는 입력칸(글·선택·체크·사진 파일)을 이 기기에 저장해 두고, 다시 열면 채운 뒤
   input/change 이벤트를 보내 페이지가 스스로 다시 그리게 함. 사진은 IndexedDB 에 저장.
   window.psState.get/set/del 로 페이지 코드가 직접 상태(예: 사진 목록)를 저장할 수도 있음. */
(function(){
if(window.psState)return;
var PAGE=location.pathname,KEY='ps-keep:'+PAGE,restoring=true; /* 복원이 끝나기 전에는 저장하지 않음 */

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

/* ---- 입력칸 ---- */
function fields(){
  return [].filter.call(document.querySelectorAll('input[id],textarea[id],select[id]'),function(el){
    var t=(el.type||'').toLowerCase();
    return t!=='password'&&t!=='hidden'&&t!=='button'&&t!=='submit'&&!el.closest('.spv')&&!el.hasAttribute('data-nokeep');
  });
}
function snapshot(){
  if(restoring)return;
  var o={};
  fields().forEach(function(el){
    var t=(el.type||'').toLowerCase();
    if(t==='file')return;
    o[el.id]=(t==='checkbox'||t==='radio')?{c:el.checked}:{v:el.value};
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
      jobs.push(psState.get('file:'+el.id).then(function(list){
        if(!list||!list.length||!window.DataTransfer)return;
        try{var dt=new DataTransfer();list.forEach(function(f){dt.items.add(new File([f.blob],f.name,{type:f.type}))});
          el.files=dt.files;fire(el)}catch(e){}
      }));
      return;
    }
    var s=o&&o[el.id];if(!s)return;
    if('c' in s){if(el.checked!==s.c){el.checked=s.c;fire(el)}}
    else if(el.value!==s.v){el.value=s.v;fire(el)}
  });
  Promise.all(jobs).then(function(){restoring=false},function(){restoring=false});
}

document.addEventListener('input',function(e){if(e.isTrusted)later()},true);
document.addEventListener('change',function(e){
  var el=e.target;if(!e.isTrusted||!el||!el.id)return;
  if((el.type||'').toLowerCase()==='file'){
    if(el.closest('.spv')||el.hasAttribute('data-nokeep'))return;
    var list=[].map.call(el.files||[],function(f){return{blob:f,name:f.name,type:f.type}});
    if(list.length)psState.set('file:'+el.id,list);else psState.del('file:'+el.id);
  }
  later();
},true);
/* 초기화 버튼: 저장된 사진도 지움 (글 값은 아래 스냅샷이 새 값으로 덮어씀) */
document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest&&e.target.closest('button,[role=button]');
  if(b&&(b.id==='reset'||/초기화/.test(b.textContent||''))){
    fields().forEach(function(el){if((el.type||'').toLowerCase()==='file')psState.del('file:'+el.id)});
    setTimeout(snapshot,50);
  }else setTimeout(later,0);
},true);
/* 페이지를 떠날 때(새로고침·앱 전환) 현재 값을 한 번 더 저장 */
window.addEventListener('pagehide',snapshot);
document.addEventListener('visibilitychange',function(){if(document.hidden)snapshot()});

function start(){setTimeout(restore,60)}
if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();
