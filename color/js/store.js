/* 스타일 보관: 이 기기의 IndexedDB(edit-color). 사용자가 '저장'을 누른 것만 들어간다. 사진 원본은 저장하지 않는다. */
(function(){
var CM=window.CM,db;
function open(){return db||(db=new Promise(function(ok,no){var r=indexedDB.open('edit-color',1);r.onupgradeneeded=function(){r.result.createObjectStore('styles',{keyPath:'id'})};r.onsuccess=function(){ok(r.result)};r.onerror=function(){db=null;no(r.error)}}))}
function tx(m,f){return open().then(function(d){return new Promise(function(ok,no){var t=d.transaction('styles',m),r=f(t.objectStore('styles'));t.oncomplete=function(){ok(r.result)};t.onerror=t.onabort=function(){no(t.error)}})})}
CM.store={all:function(){return tx('readonly',function(s){return s.getAll()}).then(function(a){return a.sort(function(x,y){return y.at-x.at})})},
 put:function(o){return tx('readwrite',function(s){return s.put(o)})},del:function(id){return tx('readwrite',function(s){return s.delete(id)})},
 id:function(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}};
})();
