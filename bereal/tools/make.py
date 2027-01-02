#!/usr/bin/env python3
"""bereal/*.html 만들기: pieces/bereal.html 틀에 화면 목록(SCR)만 바꿔 넣는다. 그리기 파일은 pieces/lib 를 같이 쓴다.
쓰기: python3 -I bereal/tools/make.py  (저장소 맨 위에서)"""
import json,re,pathlib
R=pathlib.Path(__file__).resolve().parents[2]
T=(R/'pieces/bereal.html').read_text('utf8')
def j(k,v,**o):return dict({'jn_'+k:v if v!=k else ''},**o)
P={'feed':('피드',[('br-launch',2.7,'친구 피드','br-feed-in',{}),('br-launch',-.5,'올려야 볼 수 있는 피드','br-feed-lock',{}),('br-photo-zoom',-.7,'게시물 자세히','br-post-open',{})]),
'time':('비리얼 시간 알림',[('br-time-push',2.2,'잠금 화면 알림','br-time-push',{}),('br-time-push',2.2,'홈 화면 배너','br-time-push',{'w':'b'}),('br-time-push',-.5,'2분 카운트다운','br-countdown',{})]),
'realmoji':('RealMoji',[('br-rm-panel',2,'RealMoji 고르기','br-rm-panel',{}),('br-rm-panel',-.75,'누가 반응했는지','br-rm-list',{})]),
'comments':('댓글',[('br-cm-open',2.1,'댓글 화면','br-cm-open',{}),('br-cm-open',-.45,'댓글 쓰기','br-cm-write',{})]),
'profile':('프로필',[('br-me-in',2.4,'내 프로필','br-me-in',{}),('br-fr-list',-.75,'친구 프로필','br-fr-profile',{})]),
'memories':('추억',[('br-mem-in',2.4,'추억 달력','br-mem-in',{}),('br-mem-in',-.75,'그날의 비리얼','br-mem-day',{}),('br-mem-in',-.6,'올해의 비리얼 모음','br-recap',{})])}
for f,(n,L) in P.items():
    s={'key':'bereal-%s-pieces'%f,'name':'BeReal '+n,'anim':1,'groups':[[n,[[a,t,m,j(a,v,**o)] for a,t,m,v,o in L]]]}
    h=T.replace('src="lib/','src="../pieces/lib/').replace('BeReal 조각','BeReal '+n)
    h=re.sub(r'window\.SCR=.*?</script>',lambda _:'window.SCR='+json.dumps(s,ensure_ascii=False,separators=(',',':'))+'</script>',h,count=1,flags=re.S)
    h=re.sub(r'(<script src="\.\./kakao/studio\.js[^"]*"></script>)',r'<script src="../pagefilm.js?v=37"></script>\1',h,count=1)
    (R/'bereal'/(f+'.html')).write_text(h,'utf8');print(f)
