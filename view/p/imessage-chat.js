/* 아이메시지 대화: Edit_video ios 앱의 말풍선(K.msg)·유리 알약·입력창 */
(function(){
var d=VW.d,K=d.K,GR='#34c759',B='#007aff';
function ratio(img){return img&&img.naturalWidth?img.naturalHeight/img.naturalWidth:1.2}
function who(){var mf=d.q('#mf');return{ios:mf.classList.contains('ios'),nm:d.t('#mNm'),cnt:d.t('#mCnt'),av:d.u('#mAv')}}
function items(){var w=who(),P=K.O&&{sub:'#8e8e93',ink:'#000'},out=[],prev=null;
  d.all('#mL > *').forEach(function(e){var c=e.classList,me=c.contains('r')||c.contains('rd'),g=prev===null?0:prev===me?3:10;
    if(c.contains('tm')){var b=d.g(e,'b'),t=e.textContent.replace(b,'').trim();out.push({h:26,g:8,draw:function(y){var W=K.tw(b,11.5,700)+(b?4:0)+K.tw(t,11.5,500),x=196.5-W/2;if(b){K.txt(b,x,y+17,11.5,700,P.sub);x+=K.tw(b,11.5,700)+4}K.txt(t,x,y+17,11.5,500,P.sub)}});prev=null;return}
    if(c.contains('rd')){out.push({h:14,g:4,me:1,draw:function(y){d.right(e.textContent,375,y+11,11.5,600,P.sub)}});prev=null;return}
    if(c.contains('b')){var s=e.textContent,z=K.bub(s,280),tail=c.contains('t');out.push({h:z.h,g:g,me:me,draw:function(y){K.msg(s,me?1:0,me?381:12,y,{max:280,tail:tail?1:0,f:me&&!w.ios?GR:null})}});prev=me;return}
    var ims=[].slice.call(e.querySelectorAll('img'));if(!ims.length)return;
    ims.forEach(function(i,n){var u=i.src,im=d.pic(u),W=200,H=Math.min(300,W*ratio(im));out.push({h:H,g:n?4:g,me:me,draw:function(y){d.img(u,me?377-W:16,y,W,H,18)}})});prev=me});
  return out}
VW.page({el:'.ps-frame',name:'imessage',off:function(){return d.v('iRatio')!=='phone'},vbtn:'#anim',
  video:function(){var l=items();if(!l.length)return{err:'넣은 대화가 없어요.'};var st=d.steps(l.map(function(){return 14}));return{sec:st.sec,at:st.at}},
  draw:function(){var w=who(),P=K.O;
    return d.chat({items:items(),top:136,bot:62,pad:12,
      bg:function(b){K.rr(-2,-2,397,b+4,0,'#fff')},
      head:function(){K.glass(12,56,Math.max(56,34+K.tw(w.cnt,15,600)+16),38,19,.1);K.line([[31,68],[24,75],[31,82]],'#000',2.4);if(w.cnt)K.txt(w.cnt,40,80,15,600,'#000');
        d.av(w.av,196.5,72,26,{no:function(){K.cir(196.5,72,26,K.grad(0,46,0,98,['#a5b1d8','#7b86b8']));d.mid(w.nm.charAt(0),196.5,81,24,600,'#fff')}});
        var W=K.tw(w.nm,13,600)+32;K.glass(196.5-W/2,100,W,24,12,.1);d.mid(w.nm,192.5,117,13,600,'#000');K.ic('chev',196.5+W/2-11,112,9,'#8e8e93',3);
        K.line([[0,134],[393,134]],'rgba(60,60,67,.18)',1)},
      foot:function(Y){K.glass(10,Y+10,38,38,19,.1);K.ic('plus',29,Y+29,18,'#8e8e93',2.2);K.field(56,Y+10,327,'',w.ios?'iMessage':'문자 메시지 · RCS');K.ic('mic',364,Y+29,18,'#8e8e93',2)}})}});
})();
