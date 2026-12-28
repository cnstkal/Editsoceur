/* 스핀스핀 질문·답변 */
(function(){var d=VW.d,K=d.K,T=K.txt,V=VW.spx;
var h=0;
function body(off,A){var g=V.g,face=(V.li('img')[0]||{}).av,y=-off,Y=152,L=V.li('qa');
 var wait=L.filter(function(q){return!q.a}).length,x=16;x+=V.chip('답변 대기 '+wait,x,112+y,wait>0)+8;V.chip('답변 완료 '+(L.length-wait),x,112+y,!wait);
 L.forEach(function(q,i){var a=A?(i<A.n?d.fade(A,i):0):1,top=Y,ch=0;K.G({a:a,dy:(1-a)*18},function(){ch=V.card(top+y,q,g('nm'),face)});if(a<=0){K.G({dy:1e5},function(){ch=V.card(top,q,g('nm'),face)})}Y+=ch+12});h=Y}
function end(){body(1e5);return h}
V.page('qa',{end:end,body:body,appear:function(){return V.li('qa').map(function(q){return(q.q+q.a).length/2})},fixed:function(b){V.head(V.g('title'));V.tabs(2,b)}})})();
