/* 옛 저장 값 잇기: 전에 따로 있던 모션의 id 를 지금 모션과 동작으로 옮김. 모든 모션 파일 다음에 불러옴 */
(function(){const M=K.MOVE=K.MOVE||{},P='ka-',D={'photo-pick':'room-attach','photo-view':'media-view','drawer-open':'drawer','room-notice':'notice','profile-me':'profile-view','profile-photo-change':'profile-edit','voice-buttons':'voice','face-buttons':'face','search-all':'search','push-banner':'push'};
Object.keys(D).forEach(a=>{const c=K.clips.find(c=>c.id===P+D[a]);M[P+a]=()=>[c.id,{[c.act]:''}]});
K.clips.forEach(c=>c.act&&c.opts.find(q=>q.k===c.act).l.forEach(e=>{if(e[0])M[P+e[0]]=()=>[c.id,{[c.act]:e[0]}]}));
/* 고른 동작이 옛 id 로 저장된 것 */
try{const k='edit-video-kakao',s=localStorage.getItem(k),n=s&&s.replace(/("jn_\w+":")(ig|ka)-/g,'$1');if(n&&n!==s)localStorage.setItem(k,n)}catch(e){}
/* 전의 '어디서 시작할까요' 값은 맨 앞 장면 줄로 */
try{const k='edit-video-kakao',s=JSON.parse(localStorage.getItem(k)||'null'),o=s&&s.opt;if(o&&o.tst!=null){if(o.tst)o.talk=[{id:'s0',k:o.tst==='n'?'sn_noti':'sn_in',w:0}].concat(o.talk||KK.TKR.def(o.rg==='g'));delete o.tst;localStorage.setItem(k,JSON.stringify(s))}}catch(e){}
/* 합치거나 뺀 모션의 옛 id */
const T=(k,l)=>l.split(' ').forEach(i=>M['ka-'+i]=k),t=o=>()=>['ka-room-talk',o||{}],ro=(k,o)=>t({talk:[Object.assign({id:'m1',k,w:0},o)]});
T(t(),'room-history room-send room-receive room-read room-burst room-date room-keyboard msg-reply photo-preview emoticon-send');T(t({rg:'g'}),'group-open group-mention');
M['ka-video-send']=ro('v');M['ka-file-send']=o=>ro('f',Object.assign({x:'회의 자료.pdf',sz:'2.4MB'},o.fs==='x'?{er:1}:{}))();M['ka-share-cards']=o=>ro(...(o.cd==='c'?['con',{x:'준호'}]:o.cd==='e'?['cal',{x:'파스타 먹는 날',dt:'12월 24일 (목) 오후 7:00',pl:'서울역 1번 출구'}]:['map',{x:'서울역 1번 출구'}]))();M['ka-group-vote']=ro('vo',{x:'저녁 메뉴 정하기',l:'파스타, 김치찌개'});
M['ka-msg-react']=o=>['ka-msg-hold',{bd:'y',rx:o.rx||''}];M['ka-msg-select']=()=>['ka-msg-delete',{dm:'s'}];M['ka-friends-hide-block']=o=>['ka-friends-menu',{mk:o.hb==='b'?'b':'h'}];T(()=>['ka-chats-open',{}],'chats-new-message chats-badge');M['ka-voice-timer']=()=>['ka-voice',{}];
M['ka-chats-edit']=o=>['ka-chats-open',{jn_cl:/swipe|menu|leave/.test(o.jn_ce)?o.jn_ce:''}];T(()=>['ka-chats-open',{jn_cl:''}],'chats-pin chats-mute');
/* 뺀 연출(고정·알림)이 저장돼 있으면 지움 */
try{const k='edit-video-kakao',s=localStorage.getItem(k),n=s&&s.replace(/("jn_cl":")([^"]*)"/g,(a,h,v)=>h+v.split(',').filter(x=>!/^chats-(pin|mute)$/.test(x)).join(',')+'"');if(n&&n!==s)localStorage.setItem(k,n)}catch(e){}
/* 대화방이 나오는 모션에 배경 고르기 */
const B=['ka-room-','ka-msg-','ka-drawer','ka-notice','ka-photo-','ka-video-','ka-voice-message','ka-attach','ka-group-'];K.clips.forEach(c=>{if(c.f<3||c.f>5)return;const o=c.opts,add=l=>l.some(q=>q.k==='cbg')?l:l.concat([KK.bgOpt]);c.opts=add(o);const s=c.shown;c.shown=()=>add(s?s():o)});
})();
/* 대화방이 나오는 모션은 채팅하기와 같은 줄 편집 칸을 씀 */
(function(){const Q=KK.TKR,ed=(g,n)=>({k:g?'gtalk':'talk',n,type:'ui',ui:(v,save,h)=>Q.ui(v,save,h,g,()=>Q.from(g))}),
 ONE=['ka-room-open','ka-room-attach','ka-media-view','ka-msg-hold','ka-msg-delete','ka-msg-edit','ka-msg-capture','ka-drawer','ka-call-start','ka-voice','ka-face','ka-search','ka-push'],GRP=['ka-drawer','ka-notice','ka-room-settings','ka-push'];
 K.clips.forEach(c=>{const one=ONE.includes(c.id),g=GRP.includes(c.id);if(!one&&!g)return;const add=[];if(one)add.push(ed(false,g?'1:1 대화 (위에서부터 차례대로)':'대화 (위에서부터 차례대로)'));if(g)add.push(ed(true,'단톡 대화 (위에서부터 차례대로)'));
  const o=c.opts,s=c.shown,m=c.mine;c.opts=o.concat(add);c.shown=()=>(s?s():o).filter(q=>q.k!=='talk'&&q.k!=='gtalk').concat(add);
  c.mine=t=>{if(m&&m(t))return true;const z=x=>String(x||'').replace(/\s/g,''),v=z(t);if(!v)return false;return[0,1].some((grp,i)=>{if(i===0&&!one||i===1&&!g)return false;const r=(O=>Array.isArray(O)?O:Q.from(i===1))((K.O.opt||{})[i?'gtalk':'talk']);return r.some(x=>{const y=z(x.x);return y&&(y.includes(v)||v.length>1&&y.includes(v.slice(0,-1)))})})}})})();
/* 알림 배너·홈 화면도 수정 탭에서 따로 묶이게 이름표를 남김 */
(function(){const b=PH.ban,w=window.HM&&HM.wall;PH.ban=function(k){if(k>.003)KS.v='알림';return b.apply(this,arguments)};if(w)HM.wall=function(){KS.v='홈 화면';return w.apply(this,arguments)}})();
