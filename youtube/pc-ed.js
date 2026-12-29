/* 유튜브 PC 홈·채널 편집칸이 같이 쓰는 조각 */
window.PCED=(function(){
  function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  /* 사진 칸(upl.js 와 같은 카드). k 는 어느 값인지 */
  function upl(label,k,v){return '<div class="upl"><div class="upl-th"><img alt=""'+(v?' src="'+esc(v)+'"':'')+'><span'+(v?' hidden':'')+'>없음</span></div><div class="upl-body"><span class="upl-label">'+label+'</span><b class="upl-name">'+(v?'사진 있음':'선택된 파일 없음')+'</b><label class="upl-btn">변경<input type="file" accept="image/*" data-img="'+k+'"></label><button class="upl-del" type="button" data-del="'+k+'">삭제</button></div></div>'}
  /* 저장 공간을 넘지 않게 긴 쪽 960px 로 줄여서 읽음 */
  function read(f,cb,max){max=max||960;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL(f.type==='image/png'?'image/png':'image/jpeg',.9))};im.onerror=function(){cb(r.result)};im.src=r.result};r.readAsDataURL(f)}
  function move(a,i,way){if(way==='x')return a.splice(i,1);var j=way==='u'?i-1:i+1;if(j<0||j>=a.length)return;var t=a[i];a[i]=a[j];a[j]=t}
  var acts='<div class="row"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div>';
  function input(label,f,v,type){return '<label>'+label+'<input data-f="'+f+'"'+(type?' type="'+type+'" min="0" max="100"':'')+' value="'+esc(v)+'"></label>'}
  function num(v){return String(v==null?'':v).replace(/^조회수\s*/,'').replace(/\s*(명|개|회)$/,'').trim()}
  function head(t){return '<b class="xh">'+esc(t)+'</b>'}
  return{head:head,esc:esc,upl:upl,read:read,move:move,acts:acts,input:input,num:num}
})();
