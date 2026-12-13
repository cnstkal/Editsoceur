/* 전 페이지 공통: 오른쪽 상단 "캐시삭제" 버튼. 서비스워커 해제 + Cache Storage 비우기 후 새로고침.
   localStorage/sessionStorage 는 건드리지 않음(편집 중인 내용 보존). 캡처(html2canvas)에서는 제외됨. */
(function(){
  if(window.__ccLoaded)return; window.__ccLoaded=true;
  function add(){
    var b=document.createElement("button");
    b.type="button";b.textContent="캐시삭제";b.setAttribute("data-html2canvas-ignore","true");
    b.style.cssText="position:fixed;top:10px;right:10px;z-index:2147483647;height:32px;padding:0 12px;border:0;border-radius:10px;background:#e8457a;color:#fff;font:600 13px/1 -apple-system,'Pretendard',sans-serif;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.18)";
    b.onclick=async function(){
      b.disabled=true;b.textContent="삭제 중…";
      try{
        if("serviceWorker" in navigator){var rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(function(r){return r.unregister()}))}
        if(window.caches){var ks=await caches.keys();await Promise.all(ks.map(function(k){return caches.delete(k)}))}
      }catch(e){console.error(e)}
      location.reload();
    };
    document.documentElement.appendChild(b);
  }
  if(document.body)add(); else document.addEventListener("DOMContentLoaded",add);
})();
