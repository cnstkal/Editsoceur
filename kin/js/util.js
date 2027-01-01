/* 도구: 요소 만들기, 시간·숫자, 아이콘, 글 정리, 사진·파일 보관 */
(function(){
const h=K.h=(t,a,...c)=>{const[tg,...cl]=t.split('.'),[tag,id]=tg.split('#');const e=document.createElement(tag||'div');if(id)e.id=id;if(cl.length)e.className=cl.join(' ');
 if(a&&(typeof a!=='object'||a.nodeType||Array.isArray(a))){c.unshift(a);a=null}
 for(const k in a||{}){const v=a[k];if(v==null||v===false)continue;if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='html')e.innerHTML=v;else if(k==='class')e.className+=' '+v;else if(k in e&&k!=='list'&&k!=='style'&&!k.startsWith('aria'))e[k]=v;else e.setAttribute(k,v===true?'':v)}
 const add=x=>{if(x==null||x===false||x===true)return;if(Array.isArray(x))x.forEach(add);else e.append(x.nodeType?x:String(x))};c.forEach(add);return e};
K.num=n=>Math.round(n||0).toLocaleString('ko-KR');
K.man=n=>n>=10000?(n/10000).toFixed(1).replace(/\.0$/,'')+'만':K.num(n);
K.ago=t=>{const s=(Date.now()-t)/1000;if(s<60)return'방금 전';if(s<3600)return Math.floor(s/60)+'분 전';if(s<86400)return Math.floor(s/3600)+'시간 전';if(s<7*86400)return Math.floor(s/86400)+'일 전';return K.day(t)};
K.day=t=>{const d=new Date(t),p=n=>String(n).padStart(2,'0');return`${d.getFullYear()}.${p(d.getMonth()+1)}.${p(d.getDate())}.`};
K.esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
K.p2h=s=>s.split('\n').map(l=>`<p>${K.esc(l)||'<br>'}</p>`).join('');
K.size=n=>n>1048576?(n/1048576).toFixed(1)+'MB':Math.max(1,Math.round(n/1024))+'KB';

/* 아이콘(선 그림) */
const I={
search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 1.5h-15z"/><path d="M10 21h4"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
back:'<path d="M20 12H4.5M11 5.5 4.5 12l6.5 6.5"/>',more:'<g fill="currentColor" stroke="none"><circle cx="12" cy="5.5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="18.500" r="1.5"/></g>',
up:'<path d="M7.500 10.500 11 3.500c1.800 0 2.600 1.200 2.300 3L12.800 9.500h5.400c1.300 0 2.100 1.100 1.800 2.300l-1.500 6.400c-.3 1.100-1.100 1.800-2.300 1.800H7.500zM7.500 10.500H4v9.500h3.500"/>',
down:'<path d="M16.500 13.500 13 20.500c-1.800 0-2.600-1.200-2.300-3l.5-3H5.800c-1.300 0-2.100-1.100-1.800-2.300l1.500-6.400C5.800 4.700 6.600 4 7.800 4h8.700zM16.500 13.500H20V4h-3.500"/>',
cm:'<path d="M12 4.500c-4.700 0-8.500 3-8.500 6.800 0 2.300 1.400 4.300 3.600 5.500L6.500 20.500l4-2.600c.5.100 1 .1 1.500.1 4.700 0 8.500-3 8.500-6.700S16.700 4.500 12 4.500z"/>',
share:'<path d="M13 5H5v14h14v-5"/><path d="M15 4.500h5v5M20 4.500l-8.500 8"/>',mark:'<path d="M6.500 4h11v16L12 15.800 6.500 20z"/>',pen:'<path d="m5 19 .8-3.800L16.200 4.800l3 3L8.800 18.200zM14 7l3 3"/>',
img:'<rect x="3.500" y="5" width="17" height="14" rx="1.500"/><circle cx="8.500" cy="10" r="1.500"/><path d="m4 17 5-4 3.500 2.500L16 11.500l4.500 4"/>',file:'<path d="m19 11-7.500 7.500a4.200 4.200 0 0 1-6-6L13 5a2.800 2.800 0 0 1 4 4l-7.500 7.500a1.400 1.400 0 0 1-2-2L14 8"/>',
link:'<path d="M10 14a3.800 3.800 0 0 0 5.400 0l3.200-3.200a3.800 3.800 0 0 0-5.400-5.400L12 6.600"/><path d="M14 10a3.800 3.800 0 0 0-5.400 0l-3.200 3.200a3.800 3.800 0 0 0 5.400 5.400l1.200-1.200"/>',
right:'<path d="m9 5 7 7-7 7"/>',dn:'<path d="m6 9 6 6 6-6"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',heart:'<path d="M12 19.500C6 15.500 3.500 12.500 3.500 9.200A4.500 4.500 0 0 1 12 7.200a4.500 4.500 0 0 1 8.500 2c0 3.300-2.500 6.300-8.500 10.300z"/>',
home:'<path d="M4 11 12 4l8 7v9h-5.500v-5h-5v5H4z"/>',info:'<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 8v.2"/>',re:'<path d="M19.500 12a7.500 7.500 0 1 1-2.200-5.300M19.500 3.500v4h-4"/>',clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.500h4"/>',user:'<circle cx="12" cy="8.500" r="4"/><path d="M4.500 20c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>',
lift:'<path d="M5 4.500h14M12 20V8.500M6.500 13.500 12 8l5.500 5.500"/>',lock:'<rect x="5" y="10.500" width="14" height="9.500" rx="1.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>',list:'<path d="M8 6.500h12M8 12h12M8 17.500h12M4 6.500h.1M4 12h.1M4 17.500h.1"/>',
bag:'<path d="M4 8h16v11H4zM9 8V5.500h6V8M4 12.500h16"/>',cap:'<path d="M2.500 9.500 12 5l9.500 4.500L12 14z"/><path d="M6.500 11.500V16c3 2.500 8 2.500 11 0v-4.500M21.500 9.500V15"/>',coin:'<ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.700 3.100 3 7 3s7-1.300 7-3V7M5 12v5c0 1.700 3.100 3 7 3s7-1.300 7-3v-5"/>',talk:'<path d="M4 5h16v11h-9l-4 3.500V16H4zM8.500 9h7M8.500 12h4"/>',moon:'<path d="M19 14.500A7.800 7.800 0 0 1 9.500 5 7.800 7.800 0 1 0 19 14.500z"/>',cards:'<rect x="4" y="6" width="9" height="14" rx="1"/><path d="m10 6 1-2.500 9 2.800-4 12-3-1"/>',road:'<path d="M9 4 5 20M15 4l4 16M12 5v3M12 11v3M12 17v3"/>',
shr:'<path d="M10 5.500H3.500v14h15V15"/><path d="M8 15c.5-4.500 3.500-6.800 8-7V4.500l5.500 5.300L16 15v-3.500c-3.500 0-6 .8-8 3.500z"/>',left:'<path d="m15 5-7 7 7 7"/>',edit:'<path d="M4 19.500 5 15.500 15.500 4.300a1.900 1.900 0 0 1 2.700 0l.5.500a1.900 1.900 0 0 1 0 2.700L8 18.500zM13.500 20h7.500"/>',nbox:'<rect x="3" y="3" width="18" height="18" rx="4"/><path fill="currentColor" stroke="none" d="M8 8h2.800l2.500 3.700V8H16v8h-2.800l-2.500-3.700V16H8z"/>',eq:'<path d="M2.500 9h19M2.500 15h19"/>',
gear:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="m10.200 2-.5 2.700-1.700.7-2.300-1.500-2.500 2.500 1.500 2.300-.7 1.700-2.700.5v3.500l2.700.5.7 1.700-1.500 2.300 2.500 2.500 2.300-1.500 1.700.7.5 2.700h3.500l.5-2.700 1.700-.7 2.300 1.500 2.500-2.500-1.500-2.300.7-1.700 2.700-.5v-3.500l-2.700-.5-.7-1.700 1.500-2.300-2.500-2.500-2.300 1.500-1.700-.7-.5-2.700zM12 8a4.600 4.600 0 1 1 0 9.200A4.600 4.600 0 0 1 12 8z"/>',
cmf:'<path fill="currentColor" stroke="none" d="M12 3C6.200 3 2 6.300 2 10.700s4.200 7.800 9.800 7.800l.7 3.500 5-4.300c2.800-1.300 4.500-3.800 4.500-7C22 6.300 17.800 3 12 3z"/>',bellf:'<path fill="currentColor" stroke="none" d="M12 1.500c-4.600 0-7.500 3.200-7.500 7.500v7L2 19.500h7.200a2.900 2.900 0 0 0 5.600 0H22L19.500 16V9c0-4.300-2.900-7.500-7.500-7.500z"/>',fwd:'<path fill="currentColor" stroke="none" d="M14 4.500 22.500 12 14 19.500v-4.700c-5-.1-8.700 1-12 4.700C3 13 7 9.400 14 9z"/>',
upf:'<path fill="currentColor" stroke="none" d="M8.500 10.500 11.500 2.500c2.300 0 3.600 1.500 3.200 3.800L14.200 9H19c1.700 0 2.700 1.300 2.400 2.900l-1.500 7.300a2.800 2.800 0 0 1-2.800 2.300H8.500zM2.500 11.500h4v10h-2.500a1.500 1.500 0 0 1-1.500-1.500z"/>',downf:'<path fill="currentColor" stroke="none" d="M15.500 13.500l-3 8c-2.300 0-3.600-1.500-3.200-3.800l.5-2.700H5c-1.700 0-2.700-1.300-2.400-2.900l1.500-7.300a2.800 2.800 0 0 1 2.800-2.300h8.600zM21.500 12.500h-4v-10H20A1.500 1.500 0 0 1 21.500 4z" transform="matrix(-1 0 0 1 24 0)"/>',
wa:'<g fill="currentColor" stroke="none"><path d="m10.500 7.200 4 2.300-4.800 8.300-3.600 2-.4-4.300z"/><path d="m11.100 6.100.5-.9a2.300 2.300 0 0 1 4 2.300l-.5.900z"/></g><path stroke-width="1.100" d="m14.700 19.500 2.500-5.800 2.500 5.800M15.600 17.800h3.200"/>',wq:'<g fill="currentColor" stroke="none"><path d="m10.500 7.200 4 2.300-4.800 8.300-3.600 2-.4-4.300z"/><path d="m11.100 6.100.5-.9a2.300 2.300 0 0 1 4 2.300l-.5.900z"/></g><circle cx="17.200" cy="16.700" r="2.500" stroke-width="1.100"/><path stroke-width="1.100" d="m18 17.700 1.800 1.800"/>',
star:'<path fill="currentColor" d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z"/>'};
K.ic=(n,s,f)=>h('span.ic',{html:`<svg viewBox="0 0 24 24" width="${s||20}" height="${s||20}" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${I[n]}</svg>`});

/* 편집기 글에서 안전한 것만 남김 */
const OK=new Set(['P','DIV','BR','B','STRONG','I','EM','U','SPAN','FONT','A','IMG','UL','OL','LI']);
K.clean=html=>{const d=new DOMParser().parseFromString('<body>'+html,'text/html').body;
 const walk=n=>{for(const c of[...n.childNodes]){if(c.nodeType===3)continue;if(c.nodeType!==1){c.remove();continue}
  if(['SCRIPT','STYLE','IFRAME','OBJECT','SVG','MATH','TEMPLATE','NOSCRIPT'].includes(c.tagName.toUpperCase())){c.remove();continue}
  walk(c);if(!OK.has(c.tagName)){c.replaceWith(...c.childNodes);continue}
  const keep={};if(c.tagName==='A'){const u=c.getAttribute('href')||'';if(/^https?:\/\//i.test(u)){keep.href=u;keep.target='_blank';keep.rel='noopener noreferrer'}}
  if(c.tagName==='IMG'){const i=c.getAttribute('data-i');if(!/^\w+$/.test(i||'')){c.remove();continue}keep['data-i']=i}
  if(c.tagName==='FONT'){for(const k of['color','size']){const v=c.getAttribute(k);if(v&&/^[#\w]+$/.test(v))keep[k]=v}}
  const col=c.style&&c.style.color;for(const a of[...c.attributes])c.removeAttribute(a.name);for(const k in keep)c.setAttribute(k,keep[k]);if(col&&c.tagName==='SPAN')c.style.color=col}};
 walk(d);return d.innerHTML};
K.text=html=>{const d=new DOMParser().parseFromString(html.replace(/<\/(p|div|li)>|<br>/g,'$&\n'),'text/html').body;return d.textContent.replace(/\u00a0/g,' ').replace(/\n{2,}/g,'\n').trim()};

/* 사진·파일은 이 기기의 IndexedDB 에만 둠 */
let db;const open=()=>db||(db=new Promise((r,j)=>{const q=indexedDB.open('kin-sim',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=()=>{db=null;j(q.error)}}));
const tx=async(m,f)=>{const d=await open();return new Promise((r,j)=>{const t=d.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>r(q.result);t.onerror=()=>j(t.error)})};
const id=()=>'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),url={};
K.F={put:async b=>{const i=id();await tx('readwrite',s=>s.put(b,i));return i},get:i=>tx('readonly',s=>s.get(i)),clear:()=>tx('readwrite',s=>s.clear()),
 url:async i=>url[i]||(url[i]=K.F.get(i).then(b=>b?URL.createObjectURL(b):(delete url[i],''))),
 pic:async file=>{const b=await createImageBitmap(file).catch(()=>null);if(!b)throw Error('사진을 읽지 못했어요. JPG나 PNG로 넣어 주세요.');
  const r=Math.min(1,1400/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*r;c.height=b.height*r;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);return K.F.put(await new Promise(r=>c.toBlob(r,'image/jpeg',.88)))}};
K.pics=e=>{e.querySelectorAll('img[data-i]').forEach(async i=>{if(i.src)return;i.alt=i.alt||'첨부 사진';const u=await K.F.url(i.dataset.i).catch(()=>'');if(u)i.src=u;else i.replaceWith(h('span.nopic','사진을 찾을 수 없습니다'))});return e};
K.setImg=(im,s)=>{if(!s)return;if(/^\w+$/.test(s))K.F.url(s).then(u=>{if(u)im.src=u});else im.src=s};
})();
