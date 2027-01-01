/* 맛보기 사진(강아지·고양이·토끼, 출처 CREDITS.txt)과 얼굴 자리, 미리 오려 둔 자리 p/m*.png */
(function(){const SP=window.SP,B=[[.36,.19,.3,.27],[.41,.32,.25,.28],[.4,.15,.32,.35],[.3,.34,.32,.44],[.42,.36,.28,.21],[.3,.27,.3,.33],[.62,.28,.28,.32],[.45,.2,.23,.28],[.42,.17,.32,.21],[.3,.36,.24,.34]];
SP.SM=B.map((b,i)=>({id:'s'+(i+1),f:[{x:b[0],y:b[1],w:b[2],h:b[3],k:[]}]}));
const im=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
SP.loadSm=ids=>Promise.all(SP.SM.filter(s=>!ids||ids.includes(s.id)).map(async s=>{if(SP.IM[s.id])return;const n=s.id.slice(1),[a,b]=await Promise.all([im('p/s'+n+'.jpg'),im('p/m'+n+'.png')]);if(!a)return;const c=SP.mk(a.naturalWidth,a.naturalHeight);c.getContext('2d').drawImage(a,0,0);let m=null;if(b){m=SP.mk(b.naturalWidth,b.naturalHeight);const g=m.getContext('2d');g.drawImage(b,0,0);const d=g.getImageData(0,0,m.width,m.height);for(let i=0;i<d.data.length;i+=4){d.data[i+3]=Math.max(0,Math.min(255,(d.data[i]-60)*1.7));d.data[i]=d.data[i+1]=d.data[i+2]=255}g.putImageData(d,0,0)}SP.IM[s.id]={c,w:c.width,h:c.height,f:s.f,m}}));
/* 샘플 갤러리: 배치와 꾸밈 묶음 */
SP.GAL=[
{t:'2000년 여덟 컷',ly:'s8',fl:'flash',ds:['leaf','look','maraca','mono','wall','march','mag','stitch'],p:['s4','s9','s1','s8','s3','s6','s5','s10'],dt:'2004.02.14'},
{t:'형광펜 낙서',ly:'g4',ds:['smile','minty','hallo','rain'],p:['s9','s4','s1','s8'],dt:'2004.10.05'},
{t:'내 스티커 수첩',ly:'nt',ds:['nite','cream','hotp','look','sky','minty','twins','smile','party','rain','cream','zebra','hearts','leop','mag','saku','zebra','lacy','heartm'],p:['s9','s4','s1','s8','s3','s10','s5','s6','s2','s7'],dt:'2004.01.31'},
{t:'수첩 미니',ly:'nm',mx:'mini',p:['s9','s4','s1','s8','s6','s3','s10','s5','s7','s2'],dt:'2003.12.19',bk:'k'},
{t:'계절 한 바퀴',ly:'g6',ds:['saku','sea','hallo','xmas','val','birth'],p:['s10','s5','s1','s4','s9','s3'],dt:'2004.12.25'},
{t:'단짝 네 컷',ly:'v4',ds:['zebra','girlz','hearts','leop'],p:['s4','s9','s1','s8'],dt:'2004.05.23'}];
SP.mkS=o=>{const S={id:'',fm:o.fm||'',top:1,ly:o.ly,pr:'auto',n:o.n||0,mx:o.mx||'all',ds:o.ds||(o.fm?SP.FR[o.fm].ds:null),sd:0,cut:1,bk:o.bk||'b',bd2:0,fl:o.fl||'ppo',st:o.st==null?.85:o.st,pf:{},fx:{},ph:o.p.slice(),cells:[],it:[],dt:o.dt||''},z=SP.S;SP.S=S;SP.fill();SP.S=z;return S}})();
