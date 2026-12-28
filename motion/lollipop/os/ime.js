/* 글자 넣기: 천지인(1ㅣ 2ㆍ 3ㅡ), 영문, 숫자. 아직 정해지지 않은 획을 tk에 모아 두고 그때그때 한글로 맞춘다 */
(function(){
const {D,g}=LP,CH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JU='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',JO=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const DB={'ㄱㅅ':'ㄳ','ㄴㅈ':'ㄵ','ㄴㅎ':'ㄶ','ㄹㄱ':'ㄺ','ㄹㅁ':'ㄻ','ㄹㅂ':'ㄼ','ㄹㅅ':'ㄽ','ㄹㅌ':'ㄾ','ㄹㅍ':'ㄿ','ㄹㅎ':'ㅀ','ㅂㅅ':'ㅄ'};
const VM={'i':'ㅣ','i.':'ㅏ','i..':'ㅑ','i.i':'ㅐ','i..i':'ㅒ','.i':'ㅓ','..i':'ㅕ','.ii':'ㅔ','..ii':'ㅖ','.-':'ㅗ','..-':'ㅛ','.-i':'ㅚ','.-i.':'ㅘ','.-i.i':'ㅙ','-':'ㅡ','-.':'ㅜ','-..':'ㅠ','-.i':'ㅟ','-..i':'ㅝ','-..ii':'ㅞ','-i':'ㅢ','.':'ㆍ','..':'ㆍㆍ'};
const KC={4:'ㄱㅋㄲ',5:'ㄴㄹ',6:'ㄷㅌㄸ',7:'ㅂㅍㅃ',8:'ㅅㅎㅆ',9:'ㅈㅊㅉ',0:'ㅇㅁ'},ST={1:'i',2:'.',3:'-'},KE={1:'.,?!@1',2:'abc2',3:'def3',4:'ghi4',5:'jkl5',6:'mno6',7:'pqrs7',8:'tuv8',9:'wxyz9',0:"0-~'"};
/* 자모 줄 → 글자 */
function comp(tk){let out='',c='',v='',j='';const put=()=>{if(c&&v)out+=String.fromCharCode(0xAC00+CH.indexOf(c)*588+JU.indexOf(v)*28+JO.indexOf(j?(j.length>1?DB[j]:j):''));else out+=c+v;c=v=j=''};
  for(const t of tk){if(t.s!=null||t.w){const w=t.w||VM[t.s];if(j){/* 받침이 다음 글자의 첫소리로 */const m=j.slice(-1);j=j.slice(0,-1);put();c=m}else if(v)put();if(w[0]==='ㆍ'){put2(w)}else v=w}
    else{const q=t.g[t.i];if(!c&&!v)c=q;else if(c&&!v){put();c=q}else if(!c&&v){put();c=q}else if(!j&&JO.includes(q))j=q;else if(j.length===1&&DB[j+q])j+=q;else{put();c=q}}}
  function put2(w){const a=c;c='';out+=a+w}
  put();return out}
LP.comp=comp;
/* 나랏글: 실물 자판에 적힌 방식(* 획추가, # 쌍자음) */
const ZC={1:'ㄱ',2:'ㄴ',4:'ㄹ',5:'ㅁ',7:'ㅅ',8:'ㅇ'},ZA=['ㄱㅋ','ㄴㄷㅌ','ㅁㅂㅍ','ㅅㅈㅊ','ㅇㅎ','ㅏㅑ','ㅓㅕ','ㅗㅛ','ㅜㅠ'],ZD=['ㄱㄲ','ㄷㄸ','ㅂㅃ','ㅅㅆ','ㅈㅉ'],ZI={'ㅏ':'ㅐ','ㅑ':'ㅒ','ㅓ':'ㅔ','ㅕ':'ㅖ','ㅘ':'ㅙ','ㅗ':'ㅚ','ㅝ':'ㅞ','ㅜ':'ㅟ','ㅡ':'ㅢ'};
function ez(e,k){const l=e.tk[e.tk.length-1],v=l&&l.w,rot=T=>{const c=v||(l&&l.g&&l.g[l.i]),r=T.find(q=>q.includes(c));if(!r)return;const n=r[(r.indexOf(c)+1)%r.length];if(v)l.w=n;else{l.g=n;l.i=0}};
  if(k==='*')rot(ZA);else if(k==='#')rot(ZD);else if(ZC[k])e.tk.push({k,g:ZC[k],i:0});
  else if(k==='3'){if(v==='ㅏ')l.w='ㅓ';else if(v==='ㅓ')l.w='ㅏ';else if(v==='ㅗ')l.w='ㅘ';else if(v==='ㅜ')l.w='ㅝ';else e.tk.push({w:'ㅏ'})}
  else if(k==='6'){if(v==='ㅗ')l.w='ㅜ';else if(v==='ㅜ')l.w='ㅗ';else e.tk.push({w:'ㅗ'})}
  else if(k==='9'){if(v&&ZI[v])l.w=ZI[v];else e.tk.push({w:'ㅣ'})}
  else if(k==='0')e.tk.push({w:'ㅡ'})}
class Ed{constructor(v,o){o=o||{};this.v=v||'';this.c=this.v.length;this.tk=[];this.max=o.max||999;this.num=o.num;this.m=o.num?3:(o.m||0);this.at=0;this.lk=0}
  text(){return this.v.slice(0,this.c)+this.cur()+this.v.slice(this.c)}
  cur(){return this.tk.length?(this.tk[0].e?this.tk[0].g[this.tk[0].i]:comp(this.tk)):''}
  fix(){const s=this.cur().replace(/ㆍ/g,'');this.tk=[];this.lk=0;if(s){this.v=this.v.slice(0,this.c)+s+this.v.slice(this.c);this.c+=s.length}}
  put(s){this.fix();if(this.bytes()+Ed.b(s)>this.max)return false;this.v=this.v.slice(0,this.c)+s+this.v.slice(this.c);this.c+=s.length;return true}
  static b(s){let n=0;for(const c of s)n+=c.charCodeAt(0)>127?2:1;return n}
  bytes(){return Ed.b(this.text())}
  del(){if(this.tk.length){const l=this.tk[this.tk.length-1];if(l.s&&l.s.length>1)l.s=l.s.slice(0,-1);else this.tk.pop();return}if(this.c>0){const n=/[\uDC00-\uDFFF]/.test(this.v[this.c-1])?2:1;this.v=this.v.slice(0,this.c-n)+this.v.slice(this.c);this.c-=n}}
  mode(){return['가','ab','AB','12'][this.m]}
  /* 글자에 관한 단추면 true */
  key(k){const T=performance.now(),slow=T-this.at>1100;
    if(k==='clr'){if(!this.text())return false;this.del();return true}
    if(k==='left'){this.fix();this.c=Math.max(0,this.c-1);return true}
    if(k==='right'){if(this.tk.length)this.fix();else if(this.c<this.v.length)this.c++;else if(!this.num)this.put(' ');return true}
    if(this.num){if(/^[0-9*#]$/.test(k)){this.put(k);return true}return false}
    if(LP.S&&LP.S.set.ez&&!this.m&&/^[0-9*#]$/.test(k)){this.at=T;const b=this.tk.map(t=>Object.assign({},t));ez(this,k);if(this.bytes()>this.max)this.tk=b;return true}
    if(k==='*'){this.fix();this.m=(this.m+1)%4;return true}
    if(k==='#'){this.put(' ');return true}
    if(!/^\d$/.test(k))return false;this.at=T;
    if(this.m===3){this.put(k);return true}
    const bak=this.tk.map(t=>Object.assign({},t)),l=this.tk[this.tk.length-1];
    if(this.m){const z=this.m===2?KE[k].toUpperCase():KE[k];if(l&&l.k===k&&!slow)l.i=(l.i+1)%z.length;else{this.fix();this.tk=[{e:1,k,g:z,i:0}]}}
    else if(ST[k]){if(l&&l.s!=null&&VM[l.s+ST[k]])l.s+=ST[k];else this.tk.push({s:ST[k]})}
    else if(l&&l.k===k&&!slow)l.i=(l.i+1)%KC[k].length;
    else this.tk.push({k,g:KC[k],i:0});
    /* 길어지면 앞쪽은 정해 둠 */
    if(this.bytes()>this.max){this.tk=bak;LP.sn&&LP.sn.fx('err')}
    return true}
  long(k){if(k==='clr'){this.v='';this.c=0;this.tk=[];return true}if(/^\d$/.test(k)&&this.m!==3){this.tk.length&&this.del2();this.put(k);return true}return false}
  del2(){const l=this.tk[this.tk.length-1];if(l.s&&l.s.length>1)l.s=l.s.slice(0,-1);else this.tk.pop()}
  /* 칸 안에 그리기. 커서와 고치는 글자 밑줄 */
  draw(x,y,w,rows,on,z){z=z||16;const lh=z+6,a=this.v.slice(0,this.c),m=this.cur(),s=this.text(),P=[];let cx=0,cy=0,i=0;const pos=a.length+m.length;let L=[[]];for(const h of s){const q=D.w(h,z);if(h==='\n'||cx+q>w){cy++;cx=0;L.push([])}P[i]=[cx,cy];if(h!=='\n'){L[cy].push([h,cx,i>=a.length&&i<pos]);cx+=q}i+=h.length}P[i]=[cx,cy];const c=P[pos]||[0,0],o=Math.max(0,c[1]-rows+1);
    L.slice(o,o+rows).forEach((l,r)=>l.forEach(q=>{D.tx(q[0],x+q[1],y+r*lh+z,z,'#1d2128');if(q[2]&&on)D.r(x+q[1],y+r*lh+z+2,D.w(q[0],z),1.500,LP.th().f)}));if(on&&(LP.sim||Math.floor(LP.t*2)%2===0))D.r(x+c[0],y+(c[1]-o)*lh+1,1.500,z+2,LP.th().f);return L.length}}
LP.Ed=Ed;
/* 기호·이모티콘 판 */
const SY=['. , ? ! ~ ^ @ # % & * ( ) - _ + = / : ; \' " ♥ ♡ ★ ☆ ♪ ♬ ○ ● ◎ ◇ ◆ □ ■ △ ▲ ▽ ▼ → ← ↑ ↓ ※ § ℃'.split(' '),['^^','^^;','^_^','^o^','*^^*','ㅋㅋ','ㅎㅎ','ㅠㅠ','ㅜㅜ','-_-','-_-;','>_<','T_T','@_@','=_=','(^0^)/','(-.-)Zz','OTL','ㅇㅇ','ㄳ','ㅊㅋ','♡.♡','~♪','>ㅁ<']];
LP.syms=(ed,p)=>{let i=0;p=p||0;const n=()=>p?3:6;LP.pop={draw(){D.r(0,0,240,374,'rgba(10,20,30,.25)');D.panel(6,150,228,218);D.tx(p?'이모티콘':'기호',18,172,16,LP.th().b,'left',1);D.tx('# 바꾸기',222,171,12,'#5a666d','right');const c=n(),w=216/c;SY[p].forEach((s,j)=>{const x=12+(j%c)*w,y=180+Math.floor(j/c)*22.500;if(j===i)D.bar(x+1,y,w-2,21,4);D.tx(s,x+w/2,y+16,p?12:16,j===i?'#fff':'#262b33','center')});LP.soft('바꾸기','넣기','닫기')},
  key(k){const c=n(),N=SY[p].length;if(k==='left')i=(i+N-1)%N;else if(k==='right')i=(i+1)%N;else if(k==='up')i=i-c<0?i:i-c;else if(k==='down')i=i+c>=N?i:i+c;else if(k==='#'||k==='ml'){p=1-p;i=0}else if(k==='ok'){ed.put(SY[p][i]);LP.close()}else if(k==='mr'||k==='clr')LP.close();return true}};LP.dirty=1};
/* ── 여러 칸 쓰기 화면. fs: {n 이름, k 열쇠, ty tx·num·pick·time·date·tog·days, a 고를 것, rows} ── */
LP.form=(t,fs,val,done,extra)=>{const V=Object.assign({},val),E={};fs.forEach(f=>{if(f.ty==='tx'||f.ty==='num')E[f.k]=new LP.Ed(V[f.k]||'',{num:f.ty==='num',max:f.max||40})});let sub=0;
return LP.go({t,i:0,o:0,V,E,sk(){return[extra||E[fs[this.i].k]&&!E[fs[this.i].k].num?'메뉴':'','저장','취소']},
 draw(){LP.bg();const f0=fs[this.i];LP.title(t,E[f0.k]&&!E[f0.k].num?'['+E[f0.k].mode()+']':'');let y=52;const hs=fs.map(f=>f.rows?20+f.rows*22+12:50);let tot=0,o=0;for(let j=0;j<=this.i;j++)tot+=hs[j];while(tot>318){tot-=hs[o++]}
  for(let j=o;j<fs.length&&y+hs[j]<376;j++){const f=fs[j],on=j===this.i,h=hs[j]-22;D.tx(f.n,12,y+12,12,on?LP.th().b:LP.th().d,'left',on);D.rr(8,y+17,222,h,5,'#fffefb');g.strokeStyle=on?LP.th().a:'#c8ced6';g.lineWidth=on?2:1;g.stroke();const v=V[f.k],by=y+17+h/2+6;
   if(E[f.k])E[f.k].draw(15,y+21,206,f.rows||1,on);
   else if(f.ty==='pick'||f.ty==='tog'){const s=f.ty==='tog'?(v?'켜짐':'꺼짐'):f.a()[v]||f.a()[0];D.tx(D.cut(s,170,16),119,by,16,'#1d2128','center');if(on){D.tx('◀',14,by-1,12,LP.th().a);D.tx('▶',224,by-1,12,LP.th().a,'right')}}
   else if(f.ty==='days')LP.WD.forEach((d,q)=>{const x=28+q*30.500,yy=y+17+h/2;if(v.includes(q))D.rr(x-11,yy-10,22,20,5,LP.th().a);if(on&&q===sub){D.rr(x-12,yy-11,24,22,6);g.strokeStyle=LP.th().f;g.lineWidth=2;g.stroke()}D.tx(d,x,yy+6,16,v.includes(q)?'#fff':q===0?'#e0405c':q===6?'#2f6fd0':'#555','center')});
   else if(f.ty==='time'||f.ty==='date'){const P=f.ty==='time'?v.split(':'):v.split('-'),U=f.ty==='time'?['시','분']:['년','월','일'];let x=20;P.forEach((p,q)=>{const w=D.w(p,16);if(on&&q===sub%P.length)D.bar(x-4,by-16,w+8,21,4);D.tx(p,x,by,16,on&&q===sub%P.length?'#fff':'#1d2128');x+=w+6;D.tx(U[q],x,by,16,'#5a666d');x+=24})}
   y+=hs[j]}},
 step(f,d){const v=V[f.k];if(f.ty==='time'){let [h,m]=v.split(':').map(Number);sub%2?m=(m+d+60)%60:h=(h+d+24)%24;V[f.k]=LP.p2(h)+':'+LP.p2(m)}else{const [y,m,q]=v.split('-').map(Number),s=sub%3;let dt;if(s===2)dt=new Date(y,m-1,q+d);else{dt=new Date(y+(s===0?d:0),m-1+(s===1?d:0),1);dt.setDate(Math.min(q,new Date(dt.getFullYear(),dt.getMonth()+1,0).getDate()))}V[f.k]=LP.ymd(dt)}},
 key(k){const f=fs[this.i],e=E[f.k],td=f.ty==='time'||f.ty==='date';
  if(k==='up'||k==='down'){if(e)e.fix();this.i=(this.i+(k==='up'?fs.length-1:1))%fs.length;sub=0;this.ds=''}
  else if(k==='ok'){Object.keys(E).forEach(q=>{E[q].fix();V[q]=E[q].text()});const r=done(V);if(typeof r==='string')LP.alert(r,0,'x')}
  else if(k==='mr'){LP.back()}
  else if(k==='ml'){if(e&&!e.num)LP.menu([['한/영/숫자',()=>{e.fix();e.m=(e.m+1)%4}],['기호',()=>LP.syms(e)],['이모티콘',()=>LP.syms(e,1)],['모두 지우기',()=>e.long('clr')]].concat(extra?extra(this):[]));else if(extra)LP.menu(extra(this))}
  else if(e){return e.key(k)||(k==='clr'?false:true)}
  else if(f.ty==='pick'&&(k==='left'||k==='right')){const n=f.a().length;V[f.k]=((V[f.k]||0)+(k==='left'?n-1:1))%n;f.see&&f.see(V[f.k])}
  else if(f.ty==='tog'&&(k==='left'||k==='right'))V[f.k]=V[f.k]?0:1;
  else if(f.ty==='days'){if(k==='left')sub=(sub+6)%7;else if(k==='right')sub=(sub+1)%7;else if(k==='#'||k==='*'||k==='5'){V[f.k]=V[f.k].includes(sub)?V[f.k].filter(q=>q!==sub):V[f.k].concat(sub).sort()}else if(/^[1-7]$/.test(k)){sub=k-1;V[f.k]=V[f.k].includes(sub)?V[f.k].filter(q=>q!==sub):V[f.k].concat(sub).sort()}else return false}
  else if(td&&(k==='left'||k==='right')){const n=f.ty==='time'?2:3;sub=(sub+(k==='left'?n-1:1))%n;this.ds=''}
  else if(td&&(k==='*'||k==='#'))this.step(f,k==='*'?-1:1);
  else if(td&&/^\d$/.test(k)){/* 숫자를 이어 누르면 그 칸이 채워짐 */const n=f.ty==='date'&&sub%3===0?4:2,P=V[f.k].split(f.ty==='time'?':':'-');this.ds=(this.ds||'')+k;if(this.ds.length<n){P[sub%P.length]=this.ds.padStart(n,'0');if(f.ty==='time')V[f.k]=P.join(':')}else{const q=+this.ds;this.ds='';if(f.ty==='time'){if(q<(sub%2?60:24)){P[sub%2]=LP.p2(q);V[f.k]=P.join(':');sub=1-sub%2}}else{const s=sub%3;if(s===0?q>1900&&q<2100:s===1?q>0&&q<13:q>0&&q<32){P[s]=s?LP.p2(q):String(q);const mx=new Date(+P[0],+P[1],0).getDate();P[2]=LP.p2(Math.min(+P[2],mx));V[f.k]=P.join('-');sub=(s+1)%3}}}}
  else return false},
 long(k){const e=E[fs[this.i].k];return e?e.long(k):false},off(){fs.forEach(f=>f.stop&&f.stop())}})};
/* 글 하나만 쓰는 화면 */
LP.write=(t,v,max,done,rows)=>LP.form(t,[{n:'내용',k:'v',ty:'tx',rows:rows||12,max}],{v},V=>done(V.v));
})();
