(function(){
var $=function(i){return document.getElementById(i)};
var DEF={inName:'Megan',inInfo:'home',acName:'Zoe Taylor',start:'00:08',py:50,px:50,z:100,ay:50,ax:50,az:100,bg:null,pfp:null,apfp:null,land:false};
var S=Object.assign({},DEF),post=$('post'),fit=$('fit'),scr='in',secs=8,tmr=null,mute=false,spk=false,imgs={};
// segmented tabs (same pattern as tinder.js)
var ed=document.querySelector('.editor'),g=[].slice.call(ed.querySelectorAll(':scope > .ps-pn')),bar=document.createElement('div');
bar.className='ps-seg';g.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p.getAttribute('data-t');if(!i)b.className='on';b.onclick=function(){g.forEach(function(x,j){x.hidden=j!==i});[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===i)});show(i?'ac':'in')};bar.appendChild(b)});ed.parentNode.insertBefore(bar,ed);
// keypad dots icon
var d='';for(var r=0;r<3;r++)for(var c=0;c<3;c++)d+='<circle cx="'+(6+c*6)+'" cy="'+(6+r*6)+'" r="2"/>';$('dots').innerHTML=d;
var ap=document.createElement('img');ap.className='pfp';ap.id='vAPfp';ap.alt='';ap.style.cssText='top:400px;width:240px;height:240px;margin-left:-120px';$('sAc').appendChild(ap);
function W(){return S.land?2096:1180}function H(){return S.land?1180:2096}
function fitIt(){var w=W(),h=H();post.classList.toggle('land',S.land);fit.style.aspectRatio=w+'/'+h;fit.style.height='auto';var s=fit.clientWidth/w;post.style.transform='scale('+s+')';fit.style.height=(h*s)+'px'}
function bake(src,w,h,px,py,z){var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.imageSmoothingQuality='high';var sc=Math.max(w/src.width,h/src.height)*z/100,dw=src.width*sc,dh=src.height*sc;x.drawImage(src,-(dw-w)*px/100,-(dh-h)*py/100,dw,dh);return c}
function render(){
$('vInName').textContent=S.inName;$('vInInfo').textContent=S.inInfo;$('vAcName').textContent=S.acName;
var bg=$('vBg');if(imgs.bg){var t=bake(imgs.bg,S.land?64:36,S.land?36:64,S.px,S.py,S.z);bg.style.backgroundImage='url('+t.toDataURL()+')';bg.style.backgroundSize='100% 100%';}else{bg.style.backgroundImage='';bg.style.backgroundSize=''}
var p=$('vPfp');if(imgs.pfp){p.src=bake(imgs.pfp,400,400,50,50,100).toDataURL();p.style.display='block'}else p.style.display='none';
if(imgs.apfp){ap.src=bake(imgs.apfp,400,400,S.ax,S.ay,S.az).toDataURL();ap.style.display='block'}else ap.style.display='none';
fitIt()}
function mmss(n){return ('0'+Math.floor(n/60)).slice(-2)+':'+('0'+n%60).slice(-2)}
function parse(v){var m=/^(\d+):(\d{1,2})$/.exec(v);return m?+m[1]*60+ +m[2]:8}
function tick(){$('vTimer').textContent=mmss(secs)}
function startT(){clearInterval(tmr);tick();tmr=setInterval(function(){secs++;tick()},1000)}
function show(w){scr=w;$('sIn').classList.toggle('off',w!=='in');$('sAc').classList.toggle('off',w!=='ac');if(w==='ac'&&!tmr)startT();if(w==='in'){clearInterval(tmr);tmr=null}
[].forEach.call(bar.children,function(c,j){c.classList.toggle('on',j===(w==='ac'?1:0))});g.forEach(function(x,j){x.hidden=j!==(w==='ac'?1:0)})}
function toast(id,t){var e=$(id);e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('show')},1600)}
// slide to answer
var kn=$('knob'),sl=$('slider'),drag=false,x0=0,max=0;
function sc(){return fit.clientWidth/W()}
kn.addEventListener('pointerdown',function(e){drag=true;x0=e.clientX;max=sl.offsetWidth-kn.offsetWidth-20;kn.setPointerCapture(e.pointerId);kn.style.transition='none'});
kn.addEventListener('pointermove',function(e){if(!drag)return;var dx=Math.max(0,Math.min(max,(e.clientX-x0)/sc()));kn.style.left=(10+dx)+'px';$('sTxt').style.opacity=1-dx/max*1.6});
function up(e){if(!drag)return;drag=false;var dx=(parseFloat(kn.style.left)||10)-10;kn.style.transition='left .25s';if(dx>max*.7){kn.style.left=(10+max)+'px';secs=parse(S.start);setTimeout(function(){show('ac');kn.style.left='10px';$('sTxt').style.opacity=1},200)}else{kn.style.left='10px';$('sTxt').style.opacity=1}}
kn.addEventListener('pointerup',up);kn.addEventListener('pointercancel',up);
// quick actions
function sheet(id){$(id).hidden=false}
$('bRemind').onclick=function(){sheet('shR')};$('bMsg').onclick=function(){sheet('shM')};
[].forEach.call(document.querySelectorAll('.sheet button'),function(b){b.onclick=function(){var sh=b.parentNode;sh.hidden=true;if(!b.classList.contains('x')){toast('toast',sh.id==='shR'?'Reminder set: '+b.textContent:'Message sent');setTimeout(function(){secs=8},0)}}});
// active controls
$('bMute').onclick=function(){mute=!mute;this.classList.toggle('on',mute)};
$('bSpk').onclick=function(){spk=!spk;this.classList.toggle('on',spk)};
['bAdd','bFt','bCon'].forEach(function(id){$(id).onclick=function(){toast('toast2',id==='bAdd'?'Add call':id==='bFt'?'FaceTime unavailable':'Contacts')}});
var keys=[['1',''],['2','ABC'],['3','DEF'],['4','GHI'],['5','JKL'],['6','MNO'],['7','PQRS'],['8','TUV'],['9','WXYZ'],['*',''],['0','+'],['#','']];
keys.forEach(function(k){var b=document.createElement('button');b.innerHTML=k[0]+(k[1]?'<small>'+k[1]+'</small>':'');b.onclick=function(){var t=$('kd').textContent.trim();$('kd').textContent=(t+k[0]).slice(-14)};$('kk').appendChild(b)});
$('bKey').onclick=function(){$('kd').innerHTML='&nbsp;';$('kp').hidden=false};$('kh').onclick=function(){$('kp').hidden=true};
$('bEnd').onclick=function(){toast('toast2','Call Ended');setTimeout(function(){$('kp').hidden=true;show('in')},900)};
// editor inputs
[['iInName','inName'],['iInInfo','inInfo'],['iAcName','acName']].forEach(function(a){$(a[0]).oninput=function(){S[a[1]]=this.value;render()}});
$('iStart').onchange=function(){S.start=this.value;secs=parse(this.value);tick()};
[['iPy','py'],['iPx','px'],['iZ','z'],['iAy','ay'],['iAx','ax'],['iAz','az']].forEach(function(a){$(a[0]).oninput=function(){S[a[1]]=+this.value;render()}});
[['iBg','bg'],['iPfp','pfp'],['iAPfp','apfp']].forEach(function(a){$(a[0]).onchange=function(){var f=this.files[0];if(!f)return;var u=URL.createObjectURL(f),im=new Image();im.onload=function(){imgs[a[1]]=im;render()};im.src=u}});
$('iRatio').onchange=function(){S.land=this.value==='l';render()};
function fill(){$('iInName').value=S.inName;$('iInInfo').value=S.inInfo;$('iAcName').value=S.acName;$('iStart').value=S.start;[['iPy','py'],['iPx','px'],['iZ','z'],['iAy','ay'],['iAx','ax'],['iAz','az']].forEach(function(a){$(a[0]).value=S[a[1]]});$('iRatio').value=S.land?'l':'p'}
$('reset').onclick=function(){S=Object.assign({},DEF);imgs={};['iBg','iPfp','iAPfp'].forEach(function(i){$(i).value=''});secs=8;mute=spk=false;$('bMute').classList.remove('on');$('bSpk').classList.remove('on');fill();show('in');render()};
$('savePng').onclick=function(){var o=post.style.transform;post.style.transform='none';var wasOff=[];html2canvas(post,{scale:2,width:W(),height:H(),backgroundColor:'#000',useCORS:true,windowWidth:W(),windowHeight:H()}).then(function(c){post.style.transform=o;var a=document.createElement('a');a.download='phone-'+(scr==='in'?'incoming':'active')+(S.land?'-16x9':'-9x16')+'.png';a.href=c.toDataURL('image/png');a.click()}).catch(function(e){post.style.transform=o;console.error(e);alert('PNG export failed.')})};
window.addEventListener('resize',fitIt);fill();render();
})();
