(function(){
var $=function(i){return document.getElementById(i)};
var DEF={Name:'김지안',Fol:'팔로우',Time:'3일',Artist:'오늘의 노래',Song:'잔잔한 하루',muOn:true,Text:'오늘 하루도 고생 많았어요.\n따뜻한 차 한 잔 마시고 푹 쉬어요.\n\n내일은 더 좋은 일이 있을 거예요.\n다들 파이팅!!',Like:'5.7천명',L2:'5.7천개',Cmt:'190',Shr:'177',Ph:'댓글을 입력하세요...',cmOn:true,ibOn:true,
cms:[{n:'이도윤',bd:'우수 팬',t:'항상 좋은 글 감사합니다\n오늘도 힘내세요',tm:'3일',lk:'46',rp:false},{n:'한서윤',bd:'',t:'응원합니다 ^^',tm:'3일',lk:'12',rp:true}]};
var S,av=null,ph=null,cav={};
var map={Name:'vName',Fol:'vFol',Time:'vTime',Text:'vText',Like:'vLike',L2:'vL2',Cmt:'vCmt',Shr:'vShr',Ph:'vPh'};
var inputs=['Name','Time','Artist','Song','Text','L2','Cmt','Shr','Ph'];
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var thumb='<svg viewBox="0 0 24 24"><path d="M2 10h4v11H2zM8 10l4-8c2 0 3 1 3 3l-1 4h6c1.5 0 2.5 1.3 2 2.7l-2 7c-.3 1-1.2 1.8-2.3 1.8H8z"/></svg>';
var gem='<svg viewBox="0 0 24 24"><path d="M12 20 3 9l3-5h12l3 5zM3 9h18M9 9l3 11 3-11"/></svg>';
function draw(){
 for(var k in map)$(map[k]).textContent=S[k];
 $('vTitle').textContent=(S.Name||'')+'님의 게시물';
 $('vMusic').textContent=(S.Artist||'')+' · '+(S.Song||'');
 [].forEach.call(document.querySelectorAll('#folSeg button'),function(b){b.classList.toggle('on',b.dataset.v===S.Fol)});
 $('muWrap').hidden=!S.muOn;$('musicRow').hidden=!S.muOn;
 $('vAv').style.backgroundImage=av?'url('+av+')':'';
 $('vPhoto').hidden=!ph;$('vPhoto').style.backgroundImage=ph?'url('+ph+')':'';
 $('cms').hidden=!S.cmOn;$('commentBar').hidden=!S.ibOn;
 $('cmv').innerHTML=S.cms.map(function(c,i){return '<div class="cm'+(c.rp?' rp':'')+'"><div class="av"'+(cav[i]?' style="background-image:url('+cav[i]+')"':'')+'></div><div><div class="bb">'+((c.bd&&c.badgeOn)?'<div class="bd">'+gem+esc(c.bd)+'</div>':'')+'<div class="cn">'+esc(c.n)+'</div><div class="ct">'+esc(c.t)+'</div></div><div class="mt"><span>'+esc(c.tm)+'</span><span>좋아요</span><span>답글 달기</span>'+(c.lk?'<span class="n">'+esc(c.lk)+'<span class="lb">'+thumb+'</span></span>':'')+'</div></div></div>'}).join('')}
function list(){
 $('cmList').innerHTML=S.cms.map(function(c,i){return '<div class="cmi xc" data-i="'+i+'"><div class="dcr c2"><label>이름<input data-f="n" value="'+esc(c.n)+'"></label><label>시간<input data-f="tm" value="'+esc(c.tm)+'"></label></div><label>좋아요<input data-f="lk" value="'+esc(c.lk)+'"></label><label>내용<textarea data-f="t" rows="3">'+esc(c.t)+'</textarea></label>'+(c.badgeOn?'<label>배지 문구<input data-f="bd" value="'+esc(c.bd)+'"></label>':'')+'<label class="ps-addp">+ 프로필 사진<input class="ps-sr" data-f="av" type="file" accept="image/*"></label><div class="xks"><label class="xk"><input data-f="rp" type="checkbox"'+(c.rp?' checked':'')+'> 대댓글</label><label class="xk"><input data-f="badgeOn" type="checkbox"'+(c.badgeOn?' checked':'')+'> 배지</label></div><div class="ops"><button type="button" class="xb" data-a="u">↑</button><button type="button" class="xb" data-a="d">↓</button><button type="button" class="xb" data-a="x">✕ 삭제</button></div></div>'}).join('')}
$('cmList').addEventListener('input',function(e){var t=e.target,r=t.closest('.cmi'),f=t.getAttribute('data-f');if(!r||!f||f==='av')return;S.cms[r.dataset.i][f]=t.type==='checkbox'?t.checked:t.value;if(f==='badgeOn')list();draw()});
$('cmList').addEventListener('change',function(e){var t=e.target,r=t.closest('.cmi');if(!r||t.getAttribute('data-f')!=='av'||!t.files[0])return;var i=r.dataset.i,fr=new FileReader();fr.onload=function(){cav[i]=fr.result;draw()};fr.readAsDataURL(t.files[0])});
$('cmList').addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;var i=+e.target.closest('.cmi').dataset.i,j=a==='u'?i-1:i+1,p=S.cms.map(function(c,k){return[c,cav[k]]});
 if(a==='x')p.splice(i,1);else{if(j<0||j>=p.length)return;var t=p[i];p[i]=p[j];p[j]=t}S.cms=p.map(function(q){return q[0]});cav={};p.forEach(function(q,k){if(q[1])cav[k]=q[1]});list();draw()});
$('addCm').onclick=function(){S.cms.push({n:'새 댓글',bd:'',t:'댓글 내용',tm:'방금',lk:'',rp:false});S.cmOn=true;$('iCmOn').checked=true;list();draw()};
function load(){S=JSON.parse(JSON.stringify(DEF));av=ph=null;cav={};
 inputs.forEach(function(k){$('i'+k).value=S[k]});
 $('iMuOn').checked=S.muOn;$('iCmOn').checked=S.cmOn;$('iIbOn').checked=S.ibOn;
 ['iAv','iPhoto'].forEach(function(i){$(i).value=''});list();draw()}
inputs.forEach(function(k){$('i'+k).addEventListener('input',function(){S[k]=this.value;draw()})});
[].forEach.call(document.querySelectorAll('#folSeg button'),function(b){b.onclick=function(){S.Fol=b.dataset.v;draw()}});
$('iMuOn').onchange=function(){S.muOn=this.checked;draw()};
$('iIbOn').onchange=function(){S.ibOn=this.checked;draw()};
$('iCmOn').onchange=function(){S.cmOn=this.checked;draw()};
function rd(id,cb){$(id).onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){cb(r.result);draw()};r.readAsDataURL(f)}}
rd('iAv',function(v){av=v});rd('iPhoto',function(v){ph=v});
$('reset').onclick=load;
$('pvBtn').onclick=function(){var on=document.body.classList.toggle('pvmode');this.textContent=on?'편집 모드':'미리보기 모드';fit()};
var shot=$('shot'),fr=shot.parentNode;
function fit(){var w=fr.clientWidth;shot.style.zoom=w?w/393:1}
if(window.ResizeObserver)new ResizeObserver(fit).observe(fr);window.addEventListener('resize',fit);
$('savePng').onclick=function(){
 var btn=this,z=shot.style.zoom,oldText=btn.textContent;
 btn.disabled=true;btn.textContent='저장 중...';shot.style.zoom=1;
 var w=shot.scrollWidth,h=shot.scrollHeight;
 var scale=Math.min(5,16000/Math.max(w,h),Math.sqrt(80000000/(w*h)));
 scale=Math.max(1,scale);
 html2canvas(shot,{scale:scale,useCORS:true,allowTaint:false,backgroundColor:'#fff',imageTimeout:20000,logging:false,windowWidth:Math.max(document.documentElement.clientWidth,w),windowHeight:Math.max(document.documentElement.clientHeight,h),scrollX:0,scrollY:0}).then(function(c){
  return new Promise(function(resolve,reject){
   if(!c.toBlob){try{resolve(c.toDataURL('image/png'))}catch(e){reject(e)}return}
   c.toBlob(function(blob){if(blob)resolve(blob);else reject(new Error('PNG encoding failed'))},'image/png');
  });
 }).then(function(data){
  var url=typeof data==='string'?data:URL.createObjectURL(data),a=document.createElement('a');
  a.download='facebook-new.png';a.href=url;document.body.appendChild(a);a.click();a.remove();
  if(typeof data!=='string')setTimeout(function(){URL.revokeObjectURL(url)},30000);
 }).catch(function(err){console.error('Facebook PNG export failed:',err);alert('PNG 저장에 실패했습니다. 이미지 크기를 확인한 뒤 다시 시도해 주세요.')})
 .finally(function(){shot.style.zoom=z;btn.disabled=false;btn.textContent=oldText});
};
var ed=document.querySelector('.editor'),g=[].slice.call(ed.querySelectorAll(':scope > .ps-pn')),bar=document.createElement('div');bar.className='ps-seg';
g.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.getAttribute('data-t');if(!i)b.className='on';b.onclick=function(){g.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)})};bar.appendChild(b)});
ed.parentNode.insertBefore(bar,ed);
load();fit();
})();
