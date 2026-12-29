(function(){
S.png='soundcloud-search.png';
S.init=function(){S.D={q:'ateez',theme:'white',
  pf:[{n:'ATEEZ',img:'',f:''}],
  tr:[{top:'1',t:'Drip',a:'ATEEZ',p:'65.6K',d:'4:19',img:''},{top:'',t:'Golden Hour: Pt.5 Ateez - BAD,...',a:'ATEEZ',p:'262.2K',d:'14:58',img:''}]}};
S.init();
S.css='*{box-sizing:border-box;margin:0;letter-spacing:-.02em}button,input{font-family:inherit}html,body{height:100%;background:#121212;color:#fff;font-family:Pretendard,-apple-system,"Apple SD Gothic Neo",Arial,sans-serif;overflow:hidden}'+
'.screen{position:relative;height:100%;display:flex;flex-direction:column;padding-top:24px}'+
'.search{display:flex;align-items:center;gap:12px;margin:14px 16px 0;height:36px;padding:0 10px;border-radius:18px;background:#303030}'+
'.search input{flex:1;min-width:0;background:none;border:0;outline:0;color:#fff;font:inherit;font-size:17px}'+
'.clr{width:20px;height:20px;border-radius:50%;border:0;background:#8a8a8a;color:#222;font-size:11px;font-weight:700}'+
'.cats{display:flex;margin-top:28px;overflow-x:auto;scrollbar-width:none}'+
'.cats a{padding:8px 24px 10px;flex:none;font-weight:600;font-size:15px;color:#9a9a9a;border-bottom:2px solid transparent}.cats a.on{color:#fff;border-color:#fff}'+
'.scroll{flex:1;overflow-y:auto;padding:0 16px;scrollbar-width:none}'+
'h2{display:flex;justify-content:space-between;align-items:baseline;font-size:26px;margin:28px 0 18px}h2 a{font-size:15px;color:#aaa;font-weight:600}'+
'.row{display:flex;gap:14px;align-items:flex-start;margin:0 -16px 14px;padding:12px 16px;border-radius:2px;transition:background-color .12s ease;-webkit-tap-highlight-color:transparent;cursor:pointer}.row.selected{background:#2d2d2d}'+
'.art{width:64px;height:64px;border-radius:7px;flex:none;border:1px solid #333;background:#000;overflow:hidden}.art-img{display:block;width:100%;height:100%;object-fit:contain;image-rendering:auto}'+
'.gold{background:linear-gradient(135deg,#f7a1d6,#ff7fc4,#f5b6e0);border:0}.gold .art-img{object-fit:contain}'+
'.info{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.info b{font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.art-n{font-size:17px;color:#aaa}.meta{font-size:15px;color:#999}.dots{color:#aaa;font-size:10px;letter-spacing:2px;align-self:center;margin-right:6px;font-style:normal}'+
'.profiles{display:flex;justify-content:space-between;gap:8px}.p{width:104px;display:flex;flex-direction:column;align-items:center;gap:12px}'+
'.av{width:104px;height:104px;border-radius:50%;border:2px solid #444;flex:none;overflow:hidden}.av-img{display:block;width:100%;height:100%;object-fit:cover;image-rendering:auto}'+
'.a1{background-color:#1c1c1c;background-image:linear-gradient(160deg,#e0368a 0 10%,#1c1c1c 11% 60%,#3a8bff 61% 64%,#1c1c1c 65%)}.a2{background-color:#14202a}.a3{background-image:linear-gradient(#7d84c4,#c9d3ea 55%,#3f58a8)}'+
'.p b{font-size:16px;white-space:nowrap;max-width:104px;overflow:hidden;text-overflow:ellipsis}'+
'.p button{background:#fff;color:#000;border:0;border-radius:20px;width:72px;height:38px;font-weight:700;font-size:15px}#empty{color:#888;margin-top:40px;text-align:center}'+
'.nav{position:absolute;left:0;right:0;bottom:0;display:flex;background:#222;padding:12px 0 calc(12px + env(safe-area-inset-bottom));font-size:12px;color:#888;border-top:1px solid #1a1a1a}'+
'.nav div{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;position:relative}.nav svg{width:26px;height:26px}.nav .sel{color:#fff}'+
'.dot{position:absolute;top:-2px;left:55%;width:9px;height:9px;border-radius:50%;background:#ff4a00}';
S.js="" +
"var q=document.getElementById('q');document.getElementById('clear').onclick=function(){q.value='';q.focus();};"+
"var cats=document.querySelectorAll('.cats a');cats.forEach(function(a){a.onclick=function(){cats.forEach(function(x){x.classList.remove('on')});a.classList.add('on');"+
"var t=a.textContent.toLowerCase(),n=0;document.querySelectorAll('section').forEach(function(s){var show=t=='all'||s.dataset.s==t;s.hidden=!show;if(show)n++;});document.getElementById('empty').hidden=n>0;};});";
var e=S.esc;
function photo(i,cls,alt){return i?'<img class="'+cls+'" src="'+e(i)+'" alt="'+e(alt||'')+'">':''}
function row(x,c,selected){return '<div class="row'+(selected?' selected':'')+'"><div class="art '+c+'">'+photo(x.img,'art-img',x.t)+'</div><div class="info"><b>'+e(x.t)+'</b><span class="art-n">'+e(x.a)+'</span><span class="meta">▶ '+e(x.p)+' · '+e(x.d)+'</span></div><i class="dots">•••</i></div>'}
S.view=function(){var D=S.D,cl=['a1','a2','a3'],top=D.tr.filter(function(x){return x.top}),rest=D.tr.filter(function(x){return !x.top});
 return '<div class="screen"><div class="search"><input id="q" value="'+e(D.q)+'"><button id="clear" class="clr">✕</button></div><div class="scroll">'+
 (top.length?'<section><h2>Top Result</h2>'+top.map(function(x){return row(x,'')}).join('')+'</section>':'')+
 '<section><h2>Profiles</h2>'+D.pf.map(function(p,i){return '<div class="p"><div class="av '+cl[i%3]+'">'+photo(p.img,'av-img',p.n)+'</div><b>'+e(p.n)+'</b></div>'}).join('')+'</section>'+
 (rest.length?'<section><h2>Tracks</h2>'+rest.map(function(x){return row(x,'gold')}).join('')+'</section>':'')+
 '<p id="empty" hidden></p></div></div>'};
S.panels=[
 {t:'기본',build:function(el){S.text(el,'검색창 문구',S.D,'q');S.sel(el,'테마',S.D,'theme',[['white','화이트'],['black','블랙']])}},
 {t:'인물',build:function(el){
   S.D.pf.forEach(function(p,i){S.box(el,'인물 '+(i+1),function(b){
     S.file(b,'인물 사진',p,'img');S.text(b,'이름',p,'n');S.sel(b,'팔로우 버튼',p,'f',[['','팔로우'],['1','팔로잉']]);
     S.btn(b,'인물 삭제',function(){S.D.pf.splice(i,1);S.build();S.render()})})});
   S.btn(el,'+ 인물 추가',function(){S.D.pf.push({n:'새 인물',img:'',f:''});S.build();S.render()},'add')}},
 {t:'곡',build:function(el){
   S.D.tr.forEach(function(x,i){S.box(el,'곡 '+(i+1),function(b){
     S.sel(b,'구역',x,'top',[['1','탑 리절트'],['','트랙스']]);S.text(b,'곡 제목',x,'t');S.text(b,'아티스트',x,'a');S.text(b,'재생수',x,'p');S.text(b,'시간',x,'d');S.file(b,'앨범 커버',x,'img');
     S.btn(b,'곡 삭제',function(){S.D.tr.splice(i,1);S.build();S.render()})})});
   S.btn(el,'+ 곡 추가',function(){S.D.tr.push({top:'',t:'새 곡',a:'ATEEZ',p:'0',d:'3:00',img:''});S.build();S.render()},'add')}}
];
S.start();
})();
