/* 커브 편집칸: 눌러서 점 추가, 끌어서 옮기기, 바깥으로 끌면 삭제 */
(function(){
var CM=window.CM,clamp=CM.clamp,COL={rgb:'#17181c',r:'#e23b3b',g:'#1f9d48',b:'#2f62e0'};
CM.Curve=function(cv,o){
  var me=this,ch='rgb',P=null,hist=null,drag=-1,S=300;me.sel=-1;
  var c=cv.getContext('2d'),d=Math.min(3,window.devicePixelRatio||1);cv.width=cv.height=S*d;
  var X=function(x){return 10+x*(S-20)},Y=function(y){return S-10-y*(S-20)};
  me.set=function(p,h){P=p;hist=h;if(me.sel>=P.curve[ch].length)me.sel=-1;paint()};
  me.channel=function(k){ch=k;me.sel=-1;paint()};
  me.remove=function(){var a=P.curve[ch];if(me.sel>0&&me.sel<a.length-1){a.splice(me.sel,1);me.sel=-1;paint();o.input();o.commit()}};
  me.reset=function(){P.curve[ch]=[[0,0],[1,1]];me.sel=-1;paint();o.input();o.commit()};
  function paint(){
    c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,S,S);c.fillStyle='#f2f3f5';c.fillRect(0,0,S,S);
    if(hist){['r','g','b'].forEach(function(k,i){if(ch!=='rgb'&&ch!==k)return;var h=hist[i],m=Math.max.apply(0,h.slice(1,63))||1;c.beginPath();c.moveTo(X(0),Y(0));h.forEach(function(v,j){c.lineTo(X(j/63),Y(Math.min(1,v/m)*.75))});c.lineTo(X(1),Y(0));c.globalAlpha=.16;c.fillStyle=COL[k];c.fill();c.globalAlpha=1})}
    c.strokeStyle='#d9dbe0';c.lineWidth=1;c.beginPath();for(var i=0;i<=4;i++){c.moveTo(X(i/4),Y(0));c.lineTo(X(i/4),Y(1));c.moveTo(X(0),Y(i/4));c.lineTo(X(1),Y(i/4))}c.stroke();
    if(!P)return;
    ['rgb','r','g','b'].filter(function(k){return k!==ch}).concat(ch).forEach(function(k){var a=P.curve[k],on=k===ch;if(!on&&a.length===2&&a[0][1]===0&&a[1][1]===1)return;var f=CM.spline(a);c.beginPath();for(var i=0;i<=100;i++)c[i?'lineTo':'moveTo'](X(i/100),Y(clamp(f(i/100),0,1)));c.globalAlpha=on?1:.35;c.strokeStyle=COL[k];c.lineWidth=on?2.5:1.5;c.stroke();c.globalAlpha=1});
    P.curve[ch].forEach(function(q,i){c.beginPath();c.arc(X(q[0]),Y(q[1]),i===me.sel?7:5,0,7);c.fillStyle=i===me.sel?COL[ch]:'#fff';c.fill();c.lineWidth=2;c.strokeStyle=COL[ch];c.stroke()});
  }
  function at(e){var r=cv.getBoundingClientRect();return [((e.clientX-r.left)/r.width*S-10)/(S-20),(S-10-(e.clientY-r.top)/r.height*S)/(S-20)]}
  cv.addEventListener('pointerdown',function(e){
    if(!P)return;e.preventDefault();cv.setPointerCapture(e.pointerId);var q=at(e),a=P.curve[ch],b=-1,bd=e.pointerType==='touch'?.085:.05;
    a.forEach(function(p,i){var z=Math.hypot(p[0]-q[0],p[1]-q[1]);if(z<bd){bd=z;b=i}});
    if(b<0&&a.length<16){var x=clamp(q[0],.01,.99);b=a.findIndex(function(p){return p[0]>x});if(b>0){a.splice(b,0,[x,clamp(q[1],0,1)]);o.input()}else b=-1}
    me.sel=drag=b;paint();
  });
  cv.addEventListener('pointermove',function(e){
    if(drag<0)return;var q=at(e),a=P.curve[ch],n=a.length-1,i=drag;
    if(i>0&&i<n&&(q[0]<-.12||q[0]>1.12||q[1]<-.12||q[1]>1.12)){a.splice(i,1);drag=me.sel=-1;paint();o.input();o.commit();return}
    a[i][0]=Math.round(clamp(q[0],i?a[i-1][0]+.01:0,i<n?a[i+1][0]-.01:1)*1e3)/1e3;a[i][1]=Math.round(clamp(q[1],0,1)*1e3)/1e3;paint();o.input();
  });
  ['pointerup','pointercancel'].forEach(function(t){cv.addEventListener(t,function(){if(drag>=0){drag=-1;o.commit()}})});
};
})();
