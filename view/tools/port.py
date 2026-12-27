"""Edit_video 의 그리기 코드(움직임 빼고 화면만)를 view/lib 로 다시 복사한다. 쓰기: python3 -I view/tools/port.py <Edit_video 폴더>
파일 목록은 view/boot.js 의 BASE·APP 표에서 읽는다."""
import os,re,shutil,sys,json
S=sys.argv[1];D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));L=D+'/lib'
b=open(D+'/boot.js').read()
files=sorted(set(re.findall(r"[\w./-]+\.js",re.search(r'/\*LIB\*/(.*?)/\*END\*/',b,re.S).group(1))))
shutil.rmtree(L,ignore_errors=True)
for p in files:
    os.makedirs(os.path.dirname(L+'/'+p),exist_ok=True);shutil.copy(S+'/'+p,L+'/'+p)
shutil.copy(S+'/ios/mp4-muxer.min.js',L+'/ios/mp4-muxer.min.js')
# 기본 그림(가상 인물·포스터)도 같이
import glob
os.makedirs(D+'/img',exist_ok=True)
for q in glob.glob(S+'/tiktok/v/*.jpg')+glob.glob(S+'/pinterest/p/*.jpg')+glob.glob(S+'/fromm/p/*.jpg'):shutil.copy(q,D+'/img/'+os.path.basename(q))
print(len(files),'files')
# 웹툰 표지(글씨 없는 그림)와 회차 그림. Pepper&Carrot CC BY 4.0
for n in ['a-w'+str(i) for i in (22,7,1,13,3,16,6,11,23,9,14,17)]+['p7-'+str(i) for i in (13,8,6,4,2,0,1,3)]:shutil.copy(S+'/webtoon/img/'+n+'.webp',D+'/img/wt-'+n+'.webp')
shutil.copy(S+'/webtoon/CREDITS.txt',D+'/img/CREDITS-webtoon.txt')
