#!/usr/bin/env python3
"""Edit_video 의 모션 앱(영상 버전)을 그대로 가져옴. 쓰는 법: python3 -I motion/tools/port.py <Edit_video 폴더>
키보드·아이폰·맥(desk)·카메라·롤리팝폰이 ios·emoji·audio 를 같이 쓰므로 모두 motion/ 아래에 둔다."""
import os,re,shutil,sys,glob
S=sys.argv[1]; D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 앱: (돌아갈 곳, 직접 써보기 주소 또는 '')
APPS={'keys':('../../index.html',''),
      'iphone':('../../index.html','iphone/live.html'),
      'desk':('../../index.html','desk/live.html'),
      'camera':('../../index.html',''),
      'lollipop':('../../index.html','./live.html')}
for d in os.listdir(D):
    if d!='tools': shutil.rmtree(D+'/'+d) if os.path.isdir(D+'/'+d) else os.remove(D+'/'+d)
for d in ('emoji','audio'): shutil.copytree(S+'/'+d,D+'/'+d)
def take(f):
    os.makedirs(os.path.dirname(D+'/'+f) or D,exist_ok=True); shutil.copy(S+'/'+f,D+'/'+f)
for f in ('style.css','ios/nozoom.js'): take(f)
for app in APPS:
    G=open(f'{S}/{app}/index.html',encoding='utf-8').read()
    take(app+'/index.html')
    for m in re.findall(r'<script src="([^"?]+)',G): take(os.path.normpath(app+'/'+m))
    # 앱 전용 모양 파일과 거기서 부르는 글꼴
    for m in re.findall(r'<link rel="stylesheet" href="([^":?]+)["?]',G):
        c=os.path.normpath(app+'/'+m); take(c)
        if c.startswith(app+'/'):
            for u in re.findall(r'url\(([^):]+)\)',open(S+'/'+c,encoding='utf-8').read()): take(os.path.normpath(app+'/'+u.strip('\'"')))
# 직접 써보기까지 이 저장소에 두는 앱(주소가 ./ 로 시작)
for app in [a for a in APPS if APPS[a][1].startswith('./')]:
    G=open(f'{S}/{app}/live.html',encoding='utf-8').read(); take(app+'/live.html')
    for m in re.findall(r'(?:src|href)="([^":?]+\.(?:js|css))',G): take(os.path.normpath(app+'/'+m))
shutil.copytree(S+'/soundcloud/a',D+'/soundcloud/a')
# 화면이 그릴 때 불러오는 그림·글꼴 폴더
for d in ('blind/img','fromm/p','live/p','pinterest/p','tiktok/v','buddy/font'):
    if os.path.isdir(S+'/'+d): shutil.copytree(S+'/'+d,D+'/'+d,dirs_exist_ok=True)
# 두 사이트가 같은 주소(cnstkal.github.io)를 쓰므로 저장 이름을 따로 씀
for f in glob.glob(D+'/**/*.js',recursive=True)+[D+'/'+a+'/index.html' for a in APPS]+glob.glob(D+'/*/live.html'):
    if f.endswith('.min.js'): continue
    t=open(f,encoding='utf-8').read()
    if 'edit-video' in t: open(f,'w',encoding='utf-8').write(t.replace('edit-video','editsource-kb'))
a=f'{D}/audio/index.html'; t=open(a,encoding='utf-8').read()
open(a,'w',encoding='utf-8').write(t.replace('href="../index.html">‹ 뒤로','href="../../index.html">‹ 뒤로'))
# 메뉴로 돌아가기, 직접 써보기는 '직접 체험하기' 단추로, 영상은 미리보기 뒤에 저장
for app,(back,live) in APPS.items():
    f=f'{D}/{app}/index.html'; t=open(f,encoding='utf-8').read()
    t,n=re.subn(r'<a class="back" href="\.\./index\.html">‹ 뒤로</a>',f'<a class="back" href="{back}">‹ 뒤로</a>',t,count=1); assert n,app
    t=re.sub(r'<a class="back" style="margin-left:auto"[^>]*>[^<]*</a>','',t)
    tail='<script src="../../save-preview.js?v=4"></script>'
    if live: tail+=f'<script src="../../try.js?v=2" data-a="{live}"></script>'
    t=t.replace('<meta charset="UTF-8">','<meta charset="UTF-8"><script src="../../save-name.js"></script>',1).replace('</body>',tail+'\n</body>',1)
    open(f,'w',encoding='utf-8').write(t)
for f in glob.glob(D+'/*/live.html'):
    t=open(f,encoding='utf-8').read()
    t=t.replace('href="../index.html">‹ 뒤로','href="../../index.html">‹ 뒤로').replace('모션 ›','영상 만들기 ›').replace('· Edit Video','· 에딧소스')
    open(f,'w',encoding='utf-8').write(t)
# 마우스 화살표 크기(이 저장소의 cursor.js)
for f in glob.glob(D+'/**/*.html',recursive=True):
    t=open(f,encoding='utf-8').read()
    u,k=re.subn(r'(<script src="[^"]*nozoom\.js[^"]*"></script>)',r'\1<script src="%s?v=2"></script>'%os.path.relpath(os.path.dirname(D)+'/cursor.js',os.path.dirname(f)),t,count=1)
    if k and 'cursor.js' not in t: open(f,'w',encoding='utf-8').write(u)
# 터치 표시 크기(이 저장소의 touch.js). 켜고 끄기는 원래 있는 '손가락 터치 표시'
for p,a,b in (('ios/kit.js?v=2','17*lerp(1.3,1,k)','17*(window.TOUCH?TOUCH.k():1)*lerp(1.3,1,k)'),('ios/seq.js?v=2','x.arc(X,Y,21*s,0,7)','x.arc(X,Y,21*(window.TOUCH?TOUCH.k():1)*s,0,7)')):
    t=open(D+'/'+p,encoding='utf-8').read(); assert a in t,p; open(D+'/'+p,'w',encoding='utf-8').write(t.replace(a,b))
for f in glob.glob(D+'/*/index.html'):
    t=open(f,encoding='utf-8').read()
    if 'id="oTouch"' in t and 'touch.js' not in t: open(f,'w',encoding='utf-8').write(re.sub(r'(<script src=")([^"]*)cursor\.js([^"]*"></script>)',r'\1\2cursor.js\3\1\2touch.js?v=1"></script>\1\2keysug.js?v=1"></script>',t,count=1))
