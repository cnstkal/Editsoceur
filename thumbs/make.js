/* '화면'·'영상' 탭의 카드 그림 만들기: 저장소 폴더에서 서버를 켠 뒤 node thumbs/make.js http://localhost:8765/ [앱] */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const base=process.argv[2]||'http://localhost:8765/',only=process.argv[3];
const src=fs.readFileSync(path.join(__dirname,'../pagefilm.js'),'utf8'),B=l=>l.map(q=>({k:q[0],n:q[1],p:q[2],id:q[3]}));
const APPS=new Function('B',src.slice(src.indexOf('var APPS={'),src.indexOf('var PATH='))+';return APPS')(B);
const jobs=Object.keys(APPS).filter(a=>!only||only.split(',').includes(a)).flatMap(a=>APPS[a].map(s=>({a,s})));
const br=await chromium.launch();let n=0;
await Promise.all([...Array(8)].map(async()=>{while(jobs.length){const {a,s}=jobs.shift(),c=await br.newContext({viewport:{width:1200,height:900}}),p=await c.newPage(),er=[];
  p.on('pageerror',e=>er.push(e.message));if(process.env.NOCDN)await p.route(/^https:/,r=>{const u=r.request().url(),f=process.env.NOCDN+(/html-to-image/.test(u)?'/html-to-image.js':'/html2canvas.min.js');return /html2canvas|html-to-image/.test(u)&&fs.existsSync(f)?r.fulfill({path:f,contentType:'text/javascript'}):r.abort()});
  try{await p.goto(base+encodeURIComponent(a.split('/')[0])+'/'+encodeURI(s.p)+(s.p.includes('?')?'&':'?')+'pf=1',{waitUntil:'load'});await p.waitForFunction(()=>window.PFOPEN,{timeout:10000});
    const r=await Promise.race([p.evaluate(async id=>{const r=await PFOPEN(id),f=await r.frame(r.sec*.7),c=document.createElement('canvas'),w=f.width<f.height?200:320;c.width=w;c.height=Math.round(w*f.height/f.width);c.getContext('2d').drawImage(f,0,0,c.width,c.height);return{u:c.toDataURL('image/webp',.82),sec:r.sec,w:f.width,h:f.height}},s.id),new Promise((_,j)=>setTimeout(()=>j(new Error('timeout')),40000))]);
    fs.writeFileSync(path.join(__dirname,a.replace('/','-')+'-'+s.k+'.webp'),Buffer.from(r.u.split(',')[1],'base64'));n++;console.log(a,s.k,r.sec.toFixed(1),r.w+'x'+r.h,er.join('|').slice(0,160))
  }catch(e){console.log('FAIL',a,s.k,e.message.slice(0,200),er.join('|').slice(0,200))}await c.close()}}));
await br.close();console.log(n)})();
