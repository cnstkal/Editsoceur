/* 저장 파일명 공통 처리: 이름_YYYYMMDD-HHmmss-SSS.확장자 (겹침 방지) */
(function(){
if(window.__saveName)return;
var last=0;
function stamp(name){
  var t=Math.max(Date.now(),last+1);last=t; /* 같은 밀리초에 연속 저장해도 다른 값 */
  var d=new Date(t),z=function(n,l){return String(n).padStart(l||2,'0')};
  var s=d.getFullYear()+z(d.getMonth()+1)+z(d.getDate())+'-'+z(d.getHours())+z(d.getMinutes())+z(d.getSeconds())+'-'+z(d.getMilliseconds(),3);
  name=String(name||'download');
  var m=name.match(/\.[A-Za-z0-9]{1,5}$/),ext=m?m[0]:'';
  return name.slice(0,name.length-ext.length)+'_'+s+ext;
}
window.__saveName=stamp;
/* <a download> : 원래 이름을 기억해 두고 저장할 때마다 새로 붙임 */
function rename(a){
  if(!a||!a.hasAttribute||!a.hasAttribute('download'))return;
  var cur=a.getAttribute('download');
  if(cur!==a.__stamped)a.__base=cur;
  var base=a.__base;
  if(!base){ /* 이름 없는 download 속성 */
    var u=(a.getAttribute('href')||'').split(/[?#]/)[0];
    base=/^(blob|data):/.test(u)?'download':u.split('/').pop();
  }
  a.__stamped=stamp(base);
  a.setAttribute('download',a.__stamped);
}
var P=HTMLAnchorElement.prototype,click=P.click,busy=false;
/* 코드에서 a.click() (문서에 붙이지 않은 링크 포함) */
P.click=function(){rename(this);busy=true;try{return click.apply(this,arguments)}finally{busy=false}};
/* 사용자가 직접 누르는 링크 */
document.addEventListener('click',function(e){
  if(!busy&&e.target&&e.target.closest)rename(e.target.closest('a[download]'));
},true);
/* 공유(저장) 시트로 보내는 파일 */
if(navigator.share){
  var share=navigator.share.bind(navigator);
  navigator.share=function(data){
    if(data&&data.files&&data.files.length){
      var d={},k;for(k in data)d[k]=data[k];
      d.files=Array.prototype.map.call(data.files,function(f){return new File([f],stamp(f.name),{type:f.type,lastModified:f.lastModified})});
      data=d;
    }
    return share(data);
  };
}
})();
