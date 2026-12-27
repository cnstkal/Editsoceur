"""Edit_video 카카오톡 그리기를 kakao/lib 로 다시 복사하고 화면 페이지를 만든다 (이미지 전용).
쓰기: python3 -I kakao/tools/port.py <Edit_video 폴더>. 메뉴(index.html)·still.css·still.js 는 손대지 않는다."""
import re,os,shutil,sys
S=sys.argv[1];D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));L=D+'/lib'
html=open(S+'/kakao/index.html').read()
files=[]
def rel(src):
    p=src.split('?')[0]
    p=p[3:] if p.startswith('../') else 'kakao/'+p
    files.append(p);return p
def sub(m): return 'src="lib/%s%s"'%(rel(m[1]),m[2] or '')
html=re.sub(r'src="((?!http|lib/)[^"?]+\.js)(\?v=\d+)?"',sub,html)
shutil.rmtree(L,ignore_errors=True)
for p in files+['style.css']:
    os.makedirs(os.path.dirname(L+'/'+p),exist_ok=True);shutil.copy(S+'/'+p,L+'/'+p)
def edit(path,ps):
    s=open(path).read()
    for o,n in ps:
        assert o in s,(path,o);s=s.replace(o,n)
    open(path,'w').write(s)
# 저장 칸을 Edit_video 와 따로 (같은 주소라 섞이지 않게)
edit(L+'/ios/app.js',[("indexedDB.open('edit-video',1)","indexedDB.open('ed-kakao',1)"),("'edit-video-'+k,v","'ed-kakao-'+k,v"),("getItem('edit-video-'+k)","getItem('ed-kakao-'+k)"),
  ("'저장했어요 ✓ 편집 탭에서 이어 붙이세요'","'저장했어요 ✓'")])
edit(L+'/ios/app.js',[("if(A.tl)delete set.join;","if(A.tl)delete set.join;")]) if False else None
html=html.replace("key:'edit-video-kakao'","key:'ed-kakao'")
html=re.sub(r'<link rel="stylesheet" href="\.\./emoji/emoji\.css[^"]*"><link rel="stylesheet" href="\.\./style\.css[^"]*">',
  '<link rel="stylesheet" href="../ios26/emoji.css?v=1"><link rel="stylesheet" href="lib/style.css?v=1"><link rel="stylesheet" href="still.css?v=1">',html)
html=html.replace('<script src="lib/ios/nozoom.js?v=2"></script>','<script src="../nozoom.js?v=1"></script>')
html=re.sub(r'<header class="top">.*?</header>','<header class="top"><a class="back" href="../index.html">‹ 뒤로</a><h1>카카오톡</h1><a class="back" style="margin-left:auto" href="wide.html">채팅 16:9 ›</a></header>',html,flags=re.S)
html=html.replace('<title>카카오톡 모션 · Edit Video</title>','<title>카카오톡 화면</title>')
html=html.replace('</body></html>','<script src="still.js?v=1"></script><script src="../cache-clear.js?v=1"></script>\n</body></html>')
assert 'still.css' in html and 'wide.html' in html
# 화면마다 한 페이지 (에딧소스처럼 메뉴 → 화면)
PAGES=[('profile','sn_prof','상대 프로필'),('friends','sn_friends','친구 목록'),('chat','sn_in','채팅방'),('chats','sn_list','채팅 목록'),('myprofile','sn_moka-profile-view','내 프로필'),('noti','sn_noti','알림'),('open','sn_moka-open-home','오픈채팅'),('search','sn_moka-search','검색'),('voice','sn_call','보이스톡'),('face','sn_callv','페이스톡'),('home','sn_home','홈 화면')]
html=html.replace('<a class="back" href="../index.html">‹ 뒤로</a><h1>카카오톡</h1><a class="back" style="margin-left:auto" href="wide.html">채팅 16:9 ›</a>','<a class="back" href="index.html">‹ 뒤로</a>')
html=html.replace("html[data-x]","")
for f,k,n in PAGES:
    pre="<script>window.SCREEN=['%s','%s'];(function(){var s={};try{s=JSON.parse(localStorage.getItem('ed-kakao')||'{}')}catch(e){}s.opt=s.opt||{};s.opt.scr=SCREEN[0];s.id='ka-screen';s.tab='edit';s.v2=1;s.nc=2;try{localStorage.setItem('ed-kakao',JSON.stringify(s))}catch(e){}})()</script>\n"%(k,n)
    h=html.replace('<script src="lib/ios/app.js',pre+'<script src="lib/ios/app.js').replace('<title>카카오톡 화면</title>','<title>카카오톡 %s</title>'%n)
    assert pre in h
    open(D+'/'+f+'.html','w').write(h)
