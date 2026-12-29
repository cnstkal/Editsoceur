(function(){
var $=function(i){return document.getElementById(i)},STORE='editsoceur-music-play-v1';
var DEF={iA:'Blue Avenue',iT:'Night Drive',iBig:'',iLen:'3:34',iVol:'40',iFrom:'1:10',iTo:'1:20',art:''},S;
function persist(){try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}}
function fill(){for(var k in DEF)if(k!=='art')$(k).value=S[k];$('mp').dataset.art=S.art}
function load(reset){if(reset){try{localStorage.removeItem(STORE)}catch(e){}}var v=null;try{v=JSON.parse(localStorage.getItem(STORE))}catch(e){}S=Object.assign({},DEF,v||{});fill()}
Object.keys(DEF).forEach(function(k){if(k==='art')return;['input','change'].forEach(function(n){$(k).addEventListener(n,function(){S[k]=this.value;persist();if(window.VW)VW.redraw()})})});
$('iArt').addEventListener('change',function(){var f=this.files[0];function put(u){S.art=u;$('mp').dataset.art=u;persist()}if(!f){put('');return}var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);put(c.toDataURL('image/jpeg',.92))};im.src=r.result};r.readAsDataURL(f)});
$('reset').onclick=function(){load(true)};
load(false);
})();
