(function(){
var $=function(i){return document.getElementById(i)};
var Q=function(s,r){return (r||document).querySelector(s)},QA=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var LOREM='내용을 입력하세요. 내용을 입력하세요. 내용을 입력하세요. 내용을 입력하세요. 내용을 입력하세요. 내용을 입력하세요. 내용을 입력하세요. 내용을 입력하세요. 내용을 입력하세요. 내용을 입력하세요. 내용을 입력하세요. 내용을 입력하세요.';

// [그룹, 키, 이름, 여러 줄?, 기본값]
var FIELDS={
t1:[
['머리','name','신문 이름',0,'미리일보'],['머리','issue','발행 호수',0,'46번째 발행'],['머리','date','날짜',0,'20XX.01.25 (금)'],['머리','tag','부제',0,'추위를 이겨낼 가슴 따뜻한 1월 소식들'],
['메인 기사','head','헤드라인',0,'미리센터 ‘임직원 봉사’ 성황리에 마무리'],
['메인 기사','body','본문',1,'1월 임직원 봉사가 큰 호응 속에 마무리 되었습니다. 미리센터는 본 행사를 통해 지역사회와의 협력을 다질 수 있었습니다. 추후에도 지속적인 봉사를 통해 사회적 책임을 실천할 예정입니다. 이곳에 본 소식 관련 내용을 입력해 주세요.'],
['하단 기사','kick','분류',0,'사내 문화 이야기'],['하단 기사','stitle','제목',1,'경영지원팀의\n김미리 팀장\n특별 인터뷰'],
['하단 기사','sbody','본문 (두 단)',1,'오늘은 경영지원팀의 김미리 팀장을 만나 특별한 이야기를 나누어 보았습니다. 김 팀장은 조직의 원활한 운영을 돕는 경영지원팀의 중요성을 강조하며, “모든 부서가 최고의 성과를 낼 수 있도록 지원하는 것이 우리의 역할”이라고 말했습니다. 김미리 팀장은 조직 내의 조화와 성장이라는 큰 그림을 그리며, 팀의 든든한 리더로서 매 순간 최선을 다하고 있었습니다.'],
['하단 기사','by','기자 · 이메일',0,'윤미리 기자 yoon@miri.co.kr'],
['맨 아래','note','안내문',0,'페이지 내 인물사진은 샘플이미지 입니다.']
],
t2:[
['머리','b_name','신문 이름',0,'미리 뉴스'],['머리','b_url','주소',0,'www.miricanvas.com'],['머리','b_date','날짜',0,'20XX년 XX월 XX일'],
['짧은 소식','b_br1','소식 1',1,'미리몰 신상품\n인기몰이 조짐'],['짧은 소식','b_br1s','소식 1 관련기사',0,'관련기사 A3, XX면'],
['짧은 소식','b_br2','소식 2',1,"미리몰 신규 서비스 성황리에 런칭\n'만족도 98%'눈길"],['짧은 소식','b_br2s','소식 2 관련기사',0,'관련기사 A4, XX면'],
['메인 기사','b_head','헤드라인',1,"'미리몰' 신상품 인기몰이"],
['오른쪽 기사','b_side','제목',1,'미리스타일\n신규 디자인 선공개'],['오른쪽 기사','b_sideb','본문',1,LOREM+' '+LOREM.slice(0,65)],
['아래 기사 (두 단)','b_c1','제목',0,"'미리캔버스' 인기 비결은?"],['아래 기사 (두 단)','b_c1b','본문',1,LOREM+' '+LOREM+' '+LOREM],
['아래 기사 (오른쪽)','b_c3','제목',0,'편하고 즐거운 미리스타일'],['아래 기사 (오른쪽)','b_c3b','본문',1,LOREM+' '+LOREM.slice(0,109)],
['맨 아래','b_fl','왼쪽',0,'miri canvas'],['맨 아래','b_fr','오른쪽 (면)',0,'A 00']
]};
var PAPER={t1:'#e8e8e6',t2:'#eee7d8'};
var V={},tpl='t1';
var DBN='editsoceur-paper',ready=false,saveT=null;
function idb(mode,fn){
 try{var r=indexedDB.open(DBN,1);
  r.onupgradeneeded=function(){r.result.createObjectStore('kv')};
  r.onsuccess=function(){try{var tx=r.result.transaction('kv',mode);fn(tx.objectStore('kv'))}catch(e){}};
 }catch(e){}
}
function save(){
 if(!ready)return;clearTimeout(saveT);
 saveT=setTimeout(function(){
  var st={V:V,tpl:tpl,PAPER:PAPER,sl:{},sel:{},chk:{},img:{}};
  Object.keys(SL).forEach(function(k){st.sl[k]=$(k).value});
  ['iPPos','iQPos'].forEach(function(k){st.sel[k]=$(k).value});
  ['iPersonOn','iGray','iGrain'].forEach(function(k){st.chk[k]=$(k).checked});
  Object.keys(IMG).forEach(function(k){st.img[k]={raw:IMG[k].raw,pos:IMG[k].pos}});
  idb('readwrite',function(os){os.put(st,'state')});
 },400);
}
var ML={};FIELDS.t1.concat(FIELDS.t2).forEach(function(f){ML[f[1]]=!!f[3]});

/* ---------- 글자: 편집창 ⇄ 미리보기 ---------- */
function els(k){return QA('[data-k="'+k+'"]')}
function showText(k,from){
 els(k).forEach(function(e){if(e!==from&&e!==document.activeElement)e.textContent=V[k]});
 var f=$('fld_'+k);if(f&&f!==from&&f!==document.activeElement)f.value=V[k];
 save();
}
function buildFields(){
 var box=$('fields'),last='';box.innerHTML='';
 FIELDS[tpl].forEach(function(f){
  if(f[0]!==last){last=f[0];var h=document.createElement('div');h.className='np-gh';h.textContent=f[0];box.appendChild(h)}
  var l=document.createElement('label');l.appendChild(document.createTextNode(f[2]));
  var i=document.createElement(f[3]?'textarea':'input');i.id='fld_'+f[1];if(f[3])i.rows=f[1].length>4||/body|b$/.test(f[1])?6:2;
  i.value=V[f[1]];i.addEventListener('input',function(){V[f[1]]=i.value;showText(f[1],i);fit()});
  l.appendChild(i);box.appendChild(l);
 });
}
QA('.np [data-k]').forEach(function(e){
 var k=e.getAttribute('data-k');
 try{e.contentEditable='plaintext-only'}catch(_){e.contentEditable='true'}
 if(e.contentEditable!=='plaintext-only')e.contentEditable='true';
 e.spellcheck=false;
 e.addEventListener('input',function(){V[k]=e.innerText.replace(/\n$/,'');showText(k,e);fit()});
 e.addEventListener('keydown',function(ev){if(ev.key==='Enter'&&!ML[k]){ev.preventDefault();e.blur()}});
 e.addEventListener('paste',function(ev){
  var cd=ev.clipboardData;if(!cd)return;
  if([].some.call(cd.items||[],function(x){return x.kind==='file'&&/^image\//.test(x.type)}))return; // 이미지는 아래 사진 붙여넣기로
  ev.preventDefault();var t=cd.getData('text/plain');if(!ML[k])t=t.replace(/\s*\n\s*/g,' ');
  document.execCommand('insertText',false,t);
 });
 e.addEventListener('blur',function(){e.textContent=V[k]});
});

/* ---------- 사진 ---------- */
var IMG={
 photo:{tpl:'t1',cover:true,z:'iPZ',def:{x:50,y:50}},
 person:{tpl:'t1',cover:false,z:'iQZ',def:{x:50,y:100}},
 brief:{tpl:'t2',cover:true,z:'iBZ',def:{x:50,y:50}},
 main2:{tpl:'t2',cover:true,z:'iMZ',def:{x:50,y:50}}
};
var SL={iPW:748,iPH:392,iPZ:100,iQW:205,iQH:300,iQZ:100,iBZ:100,iMH:486,iMZ:100};
var OUT={iPW:['oPW','px'],iPH:['oPH','px'],iPZ:['oPZ','%'],iQW:['oQW','px'],iQH:['oQH','px'],iQZ:['oQZ','%'],iBZ:['oBZ','%'],iMH:['oMH','px'],iMZ:['oMZ','%']};
var lastImg=null;
Object.keys(IMG).forEach(function(k){var o=IMG[k];o.el=Q('[data-img="'+k+'"]');o.raw='';o.cur='';o.nat=null;o.pos={x:o.def.x,y:o.def.y}});

// html2canvas는 CSS filter를 못 그려서 흑백은 캔버스로 직접 변환
function gray(src,cb){
 if(!src||!$('iGray').checked)return cb(src);
 var im=new Image();im.onload=function(){
  var c=document.createElement('canvas'),s=Math.min(1,1800/Math.max(im.width,im.height));
  c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
  var x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);
  var d=x.getImageData(0,0,c.width,c.height),p=d.data;
  for(var i=0;i<p.length;i+=4){var g=p[i]*.299+p[i+1]*.587+p[i+2]*.114;p[i]=p[i+1]=p[i+2]=g}
  x.putImageData(d,0,0);cb(c.toDataURL('image/png'));
 };im.onerror=function(){cb(src)};im.src=src;
}
function setImg(k){
 var o=IMG[k];
 gray(o.raw,function(u){
  o.cur=u||'';o.nat=null;
  if(!u){layout();return}
  var im=new Image();im.onload=function(){o.nat={w:im.naturalWidth,h:im.naturalHeight};layout()};im.src=u;
 });
}
function geo(k){
 var o=IMG[k],n=o.nat;if(!n)return null;
 var w=o.el.offsetWidth,h=o.el.offsetHeight;if(!w||!h)return null;
 var base=o.cover?Math.max(w/n.w,h/n.h):Math.min(w/n.w,h/n.h),s=base*$(o.z).value/100;
 return{w:w,h:h,bw:n.w*s,bh:n.h*s};
}
function place(k){
 var o=IMG[k],g=geo(k),el=o.el;
 el.classList.toggle('has-img',!!(o.cur&&g));
 if(!o.cur||!g){el.style.backgroundImage='none';return}
 el.style.backgroundImage='url("'+o.cur+'")';
 el.style.backgroundSize=g.bw+'px '+g.bh+'px';
 el.style.backgroundPosition=((g.w-g.bw)*o.pos.x/100)+'px '+((g.h-g.bh)*o.pos.y/100)+'px';
}
function layout(){
 var pos=$('iPPos').value,m=Q('.np-main');
 m.classList.toggle('right',pos==='right');m.classList.toggle('top',pos==='top');
 m.style.gridTemplateColumns=pos==='top'?'':$('iPW').value+'px 1fr';
 IMG.photo.el.style.height=$('iPH').value+'px';
 var q=IMG.person.el,qw=+$('iQW').value,qp=$('iQPos').value;
 q.style.width=qw+'px';q.style.height=$('iQH').value+'px';
 q.style.left=(qp==='right'?372-qw:qp==='center'?(372-qw)/2:0)+'px';q.style.right='auto';
 q.classList.toggle('off',!$('iPersonOn').checked);
 IMG.main2.el.style.height=$('iMH').value+'px';
 for(var s in OUT)$(OUT[s][0]).textContent=$(s).value+OUT[s][1];
 Object.keys(IMG).forEach(place);fit();save();
}
function load(file,k){
 var o=IMG[k];
 if(!file){o.raw='';setImg(k);return}
 if(!/^image\//.test(file.type))return;
 var r=new FileReader();r.onload=function(){o.raw=r.result;o.pos={x:o.def.x,y:o.def.y};setImg(k)};r.readAsDataURL(file);
}
// 사진: 누르면 바꾸기, 끌면 보이는 부분 옮기기
Object.keys(IMG).forEach(function(k){
 var o=IMG[k],el=o.el,inp=$('f_'+k),st=null;
 inp.addEventListener('change',function(){load(inp.files&&inp.files[0],k)});
 el.addEventListener('pointerdown',function(e){
  lastImg=k;st={x:e.clientX,y:e.clientY,px:o.pos.x,py:o.pos.y,moved:false};
  el.setPointerCapture(e.pointerId);e.preventDefault();
 });
 el.addEventListener('pointermove',function(e){
  if(!st)return;var dx0=e.clientX-st.x,dy0=e.clientY-st.y;
  if(!st.moved&&Math.abs(dx0)+Math.abs(dy0)<6)return;st.moved=true;
  var g=geo(k);if(!g)return;
  var sc=$('fit').clientWidth/(tpl==='t1'?1280:1080),dx=dx0/sc,dy=dy0/sc,cl=function(v){return Math.max(0,Math.min(100,v))};
  if(Math.abs(g.w-g.bw)>.5)o.pos.x=cl(st.px+dx/(g.w-g.bw)*100);
  if(Math.abs(g.h-g.bh)>.5)o.pos.y=cl(st.py+dy/(g.h-g.bh)*100);
  place(k);
 });
 el.addEventListener('pointerup',function(){if(st&&!st.moved)inp.click();else save();st=null});
 el.addEventListener('pointercancel',function(){st=null});
});
// 이미지 복사 후 Ctrl+V: 마지막으로 누른 사진 칸에 (없으면 메인 사진)
document.addEventListener('paste',function(e){
 var it=[].slice.call((e.clipboardData||{}).items||[]).filter(function(x){return x.kind==='file'&&/^image\//.test(x.type)})[0];
 if(!it)return;e.preventDefault();
 var k=lastImg&&IMG[lastImg].tpl===tpl?lastImg:(tpl==='t1'?'photo':'main2');
 load(it.getAsFile(),k);
});
Object.keys(SL).concat(['iPPos','iQPos']).forEach(function(k){$(k).addEventListener('input',layout)});
$('iPersonOn').addEventListener('change',layout);

/* ---------- 템플릿 · 스타일 ---------- */
function cur(){return $(tpl)}
function style(){
 QA('.np').forEach(function(n){n.style.setProperty('--paper',$('iPaper').value);n.classList.toggle('grain',$('iGrain').checked)});
 save();
}
function setTpl(t){
 tpl=t;
 QA('.np').forEach(function(n){n.hidden=n.id!==t});
 QA('.np-tpl').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-t')===t)});
 QA('[data-tpl]').forEach(function(d){d.hidden=d.getAttribute('data-tpl')!==t});
 $('iPaper').value=PAPER[t];style();buildFields();layout();
}
QA('.np-tpl').forEach(function(b){b.onclick=function(){setTpl(b.getAttribute('data-t'))}});
$('iPaper').addEventListener('input',function(){PAPER[tpl]=$('iPaper').value;style()});
$('iGrain').addEventListener('change',style);
$('iGray').addEventListener('change',function(){Object.keys(IMG).forEach(setImg)});

function fit(){
 var box=$('fit'),n=cur(),s=box.clientWidth/(tpl==='t1'?1280:1080);
 n.style.transform='scale('+s+')';box.style.height=n.offsetHeight*s+'px';
}
function fill(){
 FIELDS[tpl].forEach(function(f){V[f[1]]=f[4];showText(f[1])});
 if(tpl==='t1'){for(var s in SL)if(/^i[PQ]/.test(s))$(s).value=SL[s];$('iPPos').value='left';$('iQPos').value='right';$('iPersonOn').checked=true}
 else{['iBZ','iMH','iMZ'].forEach(function(s){$(s).value=SL[s]})}
 Object.keys(IMG).forEach(function(k){var o=IMG[k];if(o.tpl!==tpl)return;o.raw='';o.pos={x:o.def.x,y:o.def.y};var i=$('f_'+k);i.value='';i.dispatchEvent(new Event('change'))});
 PAPER[tpl]=tpl==='t1'?'#e8e8e6':'#eee7d8';$('iPaper').value=PAPER[tpl];style();buildFields();layout();
}
$('reset').onclick=function(){if(confirm('지금 템플릿의 내용을 처음으로 되돌릴까요?'))fill()};

var tabs=QA('#seg button'),pns=QA('.ps-pn');
tabs.forEach(function(b,i){b.onclick=function(){
 tabs.forEach(function(x,j){x.classList.toggle('on',i===j)});
 pns.forEach(function(p,j){p.hidden=i!==j});
}});
$('pvBtn').onclick=function(){
 var on=document.body.classList.toggle('pvmode');
 this.textContent=on?'편집 모드':'미리보기 모드';setTimeout(layout,0);
};
$('savePng').onclick=function(){
 var n=cur(),old=n.style.transform,w=tpl==='t1'?1280:1080;
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 n.style.transform='none';n.classList.add('exporting');
 html2canvas(n,{scale:3,backgroundColor:$('iPaper').value,useCORS:true,width:w,height:n.offsetHeight}).then(function(c){
  n.style.transform=old;n.classList.remove('exporting');
  var a=document.createElement('a');a.download=(V[tpl==='t1'?'name':'b_name']||'newspaper')+'.png';a.href=c.toDataURL('image/png');a.click();
 }).catch(function(){n.style.transform=old;n.classList.remove('exporting')});
};
window.addEventListener('resize',layout);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);

// 처음: 두 템플릿 모두 기본 내용으로
FIELDS.t1.concat(FIELDS.t2).forEach(function(f){V[f[1]]=f[4];showText(f[1])});
for(var s in SL)$(s).value=SL[s];
$('iGray').checked=$('iGrain').checked=true;
setTpl('t1');
// 저장해 둔 내용이 있으면 불러오기 (새로고침해도 유지)
function restore(st){
 if(st){
  if(st.V)for(var k in st.V)if(k in V){V[k]=st.V[k];showText(k)}
  if(st.PAPER){PAPER.t1=st.PAPER.t1||PAPER.t1;PAPER.t2=st.PAPER.t2||PAPER.t2}
  for(var s in st.sl||{})if($(s))$(s).value=st.sl[s];
  for(var s2 in st.sel||{})if($(s2))$(s2).value=st.sel[s2];
  for(var c in st.chk||{})if($(c))$(c).checked=st.chk[c];
  for(var i in st.img||{})if(IMG[i]&&st.img[i]){IMG[i].raw=st.img[i].raw||'';if(st.img[i].pos)IMG[i].pos=st.img[i].pos}
  setTpl(st.tpl==='t2'?'t2':'t1');
  Object.keys(IMG).forEach(function(k){if(IMG[k].raw)setImg(k)});
 }
 ready=true;
}
var done=false,fin=function(st){if(done)return;done=true;restore(st)};
setTimeout(function(){fin(null)},1500); // 저장소를 못 쓰는 환경이면 그냥 시작
idb('readonly',function(os){var g=os.get('state');g.onsuccess=function(){fin(g.result)};g.onerror=function(){fin(null)}});
})();
