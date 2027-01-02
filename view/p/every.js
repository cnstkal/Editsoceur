/* 에브리타임 공용 */
VW.d.kebab=function(x,y,c,s){s=s||1;[-7,0,7].forEach(function(i){VW.d.K.cir(x,y+i*s,2*s,c)})};
/* 에타 화면 공용. o={el,name,head(w),body(y,w)→끝 y,foot(B,w),fh 아래 막대 높이} */
VW.d.epage=function(o){var d=VW.d,K=d.K,end=0,TOP=112;
 function wide(){return d.v('iR')==='16:9'}function W(){return wide()?720:393}function H(){return wide()?405:(VW.d.VH||393*16/9)}
 VW.page({el:o.el,name:o.name,wide:true,scroll:true,dir:true,
  get w(){return W()},get min(){return wide()?405:808},get vh(){return H()},get vw(){return wide()?1920:1080},
  video:function(){var dist=Math.max(0,end+16+(o.fh||0)-(44+H())),q=d.scroll(dist);return d.dir()==='up'?{sec:q.sec,at:function(u){return{off:dist-q.at(u).off}}}:q},
  draw:function(){var c=document.getElementById('vwCv');if(c)c.style.maxWidth=wide()?'720px':'390px';var w=W(),an=d.anim,B;K.rr(0,0,w,20000,0,'#fff');o.head(w);
   if(an){B=44+H();K.clip(0,TOP,w,B-TOP-(o.fh||0),0,function(){K.G({dy:-an.off},function(){o.body(TOP,w)})})}
   else{end=o.body(TOP,w);B=Math.max(wide()?449:852,end+(o.fh||0)+6)}
   if(o.foot)o.foot(B,w);return B}})};
