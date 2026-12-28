/* 옛 저장 값 잇기: 전에 따로 있던 모션의 id 를 지금 모션과 동작으로 옮김. 모든 모션 파일 다음에 불러옴 */
(function(){const M=K.MOVE=K.MOVE||{},P='ig-',D={'feed-scroll':'feed','post-carousel':'post-view','story-open':'story-view','story-like':'story-act','story-create':'story-make','reel-scroll':'reel-view','reel-like':'reel-act','reel-create':'reel-make','create-multi':'make-pick','create-filter':'make-edit','create-caption':'make-info','create-post':'make-post','comment-panel':'cmt-open','comment-write':'cmt-write','comment-like':'cmt-act','dm-list':'dm-lists','dm-photo':'dm-attach','dm-react':'dm-press','dm-info':'dm-room','profile-scroll':'pf-view','profile-follow':'pf-follow','profile-edit':'pf-edit','search-type':'find','explore-scroll':'explore','activity-new':'activity','settings-open':'settings','asset-heart':'asset-hearts-all','asset-comment':'asset-bubble','asset-story-ring':'asset-story'};
Object.keys(D).forEach(a=>{const c=K.clips.find(c=>c.id===P+D[a]);M[P+a]=()=>[c.id,{[c.act]:''}]});
K.clips.forEach(c=>c.act&&c.opts.find(q=>q.k===c.act).l.forEach(e=>{if(e[0])M[P+e[0]]=()=>[c.id,{[c.act]:e[0]}]}));
/* 고른 동작이 옛 id 로 저장된 것 */
try{const k='edit-video-insta',s=localStorage.getItem(k),n=s&&s.replace(/("jn_\w+":")(ig|ka)-/g,'$1');if(n&&n!==s)localStorage.setItem(k,n)}catch(e){}
/* 순서: 자주 쓰는 것부터 */
const F=['ig-feed','ig-tab-swipe','ig-post-react','ig-post-view','ig-post-menu','ig-post-share'],C=K.clips,i=C.filter(c=>F.includes(c.id)).sort((a,b)=>F.indexOf(a.id)-F.indexOf(b.id));i.forEach(c=>C.splice(C.indexOf(c),1));C.unshift(...i);
})();
