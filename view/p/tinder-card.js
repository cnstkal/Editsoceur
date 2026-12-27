/* 틴더 카드. '스와이프 체험'을 켜면 지금 그림을 원래 카드에 입혀 그대로 밀어 볼 수 있음 */
(function(){var d=VW.d,T=TD,K=d.K,W='#fff';
var post=document.getElementById('post');
VW.page({el:document.getElementById('fit')?'#fit':'#post',name:'tinder',touch:'#vPhoto',css:'.vw-flat{background-size:100% 100%!important}.vw-flat>*{opacity:0!important}',off:function(){return !!document.querySelector('.sw-on,.tsw-on,[data-swipe-on]')||window.__tdSwipe},draw:function(){
 var p=d.q('#vPhoto'),u=/url\(/.test(p.style.backgroundImage)?d.u('#vPhoto'):'',im=d.pic(u);K.rr(0,44,393,808,0,K.grad(0,44,0,852,['#a99e8c','#8d8372']));
 if(im){var z=(parseFloat(d.v('iZoom'))||100)/100,k=393*z/im.naturalWidth,w=393*z,h=im.naturalHeight*k,H=808;if(h<H*.6||h<H&&z<=1){k=H/im.naturalHeight*z;w=im.naturalWidth*k;h=H*z}K.clip(0,44,393,808,0,function(){K.c().drawImage(im,(393-w)*(parseFloat(d.v('iPosX'))||0)/100,44+(H-h)*(parseFloat(d.v('iPos'))||0)/100,w,h)})}
 K.rr(0,44,393,110,0,K.grad(0,44,0,154,['rgba(0,0,0,.42)','rgba(0,0,0,0)']));K.rr(0,360,393,492,0,K.grad(0,360,0,852,['rgba(0,0,0,0)','rgba(0,0,0,.55)','rgba(0,0,0,.94)','rgba(0,0,0,.97)']));
 T.rb(32,84,'sli',{d:1,r:17,z:18,c:W,io:{f:W,w:1}});var X=60;for(var i=0;i<4;i++){var s=d.t('#vT'+i);if(!s)continue;var w2=K.tw(s,i?15.5:15,700);if(!i){K.rr(X,67,w2+24,34,17,'rgba(20,18,20,.78)');K.txt(s,X+12,89.500,15,700,W);X+=w2+38}else{if(X+w2>345)s=d.cut(s,345-X,15.5,700);K.txt(s,X,89.5,15.5,700,i===3?'rgba(255,255,255,.45)':W);X+=w2+15}}T.rb(366,84,'bolt',{d:1,r:17,z:18,c:W,io:{f:W,w:1}});
 var y=560;if(d.shown('#vRecent')){var r=d.t('#vRecent'),rw=K.tw(r,14,700)+40;K.rr(18,y-20,rw,30,15,'#f5b921');K.txt(r,30,y,14,700,'#201400');T.q('chev',18+rw-16,y-5,13,'#201400',{w:3})}
 var n=d.cut(d.t('#vName'),250,32,800);K.txt(n,18,606,32,800,W);K.txt(d.t('#vAge'),26+K.tw(n,32,800),606,30,500,W);T.q('find',28,629,16,W,{w:2.4});K.txt(d.cut(d.t('#vLook'),270,16,500),44,634.5,16,500,W);KY.emj(d.t('#vGoalEmoji')||'💗',29,659,22);K.txt(d.cut(d.t('#vGoal'),270,17,600),48,665,17,600,W);T.rb(360,640,'up',{d:1,r:17,z:18,c:W});
 T.acts({y:750});return 852}});
/* 스와이프: 원래 카드(#post)에 지금 그림을 입힘 */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(!b||!/스와이프/.test(b.textContent))return;if(/스와이프 체험/.test(b.textContent)&&!window.__tdSwipe){try{post.style.setProperty('background-image','url('+VW.cv.toDataURL('image/jpeg',.92)+')','important')}catch(x){return}post.classList.add('vw-flat');window.__tdSwipe=1}else{window.__tdSwipe=0;setTimeout(function(){post.classList.remove('vw-flat');post.style.backgroundImage='';VW.redraw()},50)}},true)})();
