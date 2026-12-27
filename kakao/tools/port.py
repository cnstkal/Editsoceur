"""Edit_video 의 카카오톡 그리기 코드를 kakao/lib 로 다시 복사한다. 편집칸과 화면 페이지는 손대지 않는다.
쓰기: python3 -I kakao/tools/port.py <Edit_video 폴더>"""
import os,re,shutil,sys
S=sys.argv[1];D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));L=D+'/lib'
html=open(S+'/kakao/index.html').read()
files=[]
for s in re.findall(r'<script src="([^"]+)"',html):
    p=s.split('?')[0];p=p[3:] if p.startswith('../') else 'kakao/'+p
    # 영상·저장·편집 도구는 가져오지 않음
    if not re.search(r'nozoom|prores|muxer|sound|seq|edit\.js|app\.js',p): files.append(p)
shutil.rmtree(L,ignore_errors=True)
for p in files:
    os.makedirs(os.path.dirname(L+'/'+p),exist_ok=True);shutil.copy(S+'/'+p,L+'/'+p)
# 영상 저장에 쓰는 두 파일 (kakao/video.js)
for p in ('ios/prores.js','ios/mp4-muxer.min.js'): shutil.copy(S+'/'+p,L+'/'+p)
open(D+'/lib.list','w').write('\n'.join(files)+'\n')
