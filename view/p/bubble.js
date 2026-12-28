/* 버블 화면: Edit_video 버블 그림(view/lib/bubble/screens.js)을 그대로 씀. 영상은 화면이 하나씩 올라오는 모습 */
window.BUPAGE=function(id){var d=VW.d,K=d.K,X=BU,FRZ=9;
 function draw(t){var v=BUV(),O=K.O;v.text.forEach(function(p){O.edit[p[0]]=O.edit['~'+p[0]]=p[1]===''?' ':p[1]});
  var keep=O.img;O.img=Object.assign({},keep,v.img);var ap=FO.seq(t,.25,.07);
  if(id==='list')X.list({ap:ap});else if(id==='profile'){K.bc='#fff';X.prof({ap:ap})}else if(id==='ticket')X.shop({ap:ap});else if(id==='alarm')X.alarms({ap:ap});
  else{K.rr(0,0,393,860,0,'#dcd9e6');if(v.img.bg)d.img(v.img.bg.src,0,44,393,808,0);X.ann(t,.2,{})}
  K.bc=null;O.img=keep}
 VW.page({el:'#snap',name:'bubble-'+id,min:808,video:function(){return{sec:id==='anniv'?4.5:3,at:function(u){return{u:u}}}},draw:function(){var a=d.anim;draw(a&&a.u!=null?a.u:FRZ);return 852}})};
