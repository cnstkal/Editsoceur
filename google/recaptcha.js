(function(){
var $=function(i){return document.getElementById(i)};
var N=9,OK='건너뛰기',TH='#4a90e2';
var D={Key:'소화전',Txt:'가 있는 타일을 모두 선택하세요.\n아무것도 없으면 건너뛰기를 클릭하세요.',Th:'#4a90e2'};
var img=[],sel=[];
function load(){$('iKey').value=D.Key;$('iTxt').value=D.Txt;$('iTh').value=D.Th;img=[];sel=[];r()}
function r(){
var cap=$('cap');
cap.style.setProperty('--th',$('iTh').value);
$('vKey').textContent=$('iKey').value;$('vTxt').textContent=$('iTxt').value;$('vOk').textContent=OK;
var g=$('grid'),p=$('ph');g.innerHTML='';p.innerHTML='';
for(var i=0;i<N;i++)(function(i){
var c=document.createElement('div');c.className='c'+(sel[i]?' s':'');
var b=document.createElement('b');if(img[i])b.style.backgroundImage='url('+img[i]+')';c.appendChild(b);
c.onclick=function(){sel[i]=!sel[i];c.classList.toggle('s',sel[i])};g.appendChild(c);
var l=document.createElement('label');l.textContent=img[i]?'':i+1;if(img[i])l.style.backgroundImage='url('+img[i]+')';
var f=document.createElement('input');f.type='file';f.accept='image/*';
f.onchange=function(){if(f.files[0]){img[i]=URL.createObjectURL(f.files[0]);r()}};
l.appendChild(f);p.appendChild(l)})(i);
}
['iKey','iTxt','iTh'].forEach(function(k){$(k).addEventListener('input',r)});
$('reset').onclick=load;
$('save').onclick=function(){
var cap=$('cap'),ch=cap.parentNode,bg=ch.style.background,pd=ch.style.padding;ch.style.background='none';ch.style.padding='0';
(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){
return html2canvas(cap,{backgroundColor:null,scale:4,useCORS:true})}).then(function(cv){
ch.style.background=bg;ch.style.padding=pd;
var a=document.createElement('a');a.download='recaptcha.png';a.href=cv.toDataURL('image/png');a.click()
}).catch(function(){ch.style.background=bg;ch.style.padding=pd})};
load();
})();
