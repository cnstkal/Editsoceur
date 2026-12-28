"""Edit_video 의 텔레그램 그리기 파일을 telegram/lib 로 다시 복사한다(손으로 고치지 않음).
   python3 -I telegram/tools/port.py <Edit_video 폴더>
   새 파일이 생기면 telegram/index.html 의 script 줄도 맞춘다."""
import pathlib, re, shutil, sys
src = pathlib.Path(sys.argv[1]).resolve()
root = pathlib.Path(__file__).resolve().parents[2]
lib = root / 'telegram' / 'lib'
SKIP = ('nozoom', 'prores', 'mp4-muxer', 'sound', 'ios/seq', 'edit.js', 'app.js')
shutil.rmtree(lib, ignore_errors=True)
html = (src / 'telegram' / 'index.html').read_text(encoding='utf-8')
for u in re.findall(r'<script src="([^"]+)"', html):
    p = u.split('?')[0]
    if any(s in p for s in SKIP):
        continue
    rel = p[3:] if p.startswith('../') else 'telegram/' + p
    (lib / rel).parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(src / rel, lib / rel)
    print('<script src="lib/%s?v=1"></script>' % rel)

# 말풍선 꼬리(사용자 요청): 원본은 꼬리를 따로 그려 둥근 모서리와 사이가 벌어짐. 꼬리 쪽 말풍선을 한 모양으로 그림
p = lib / 'telegram/m/base.js'
t = p.read_text(encoding='utf-8')
a = t.index('const tail=')
b = t.index('const checks=', a)
tail = ('''const tail=(x,y,w,h,me,c)=>{const g=K.c(),r=17,B=y+h;g.save();if(!me){g.translate(2*x+w,0);g.scale(-1,1)}g.fillStyle=c;g.beginPath();'''
        '''g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,B,r);g.lineTo(x+w,B-11);g.bezierCurveTo(x+w,B-5,x+w+3,B-2,x+w+7,B-1);g.quadraticCurveTo(x+w+8,B,x+w+6,B);'''
        '''g.arcTo(x,B,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();g.fill();g.restore()};\n''')
t = t[:a] + tail + t[b:]
old = 'if(end)tail(me?x+z.w:x,y+z.h,me);rr(x,y,z.w,z.h,17,c);'
assert old in t, '말풍선 그리는 코드가 바뀜: port.py 를 맞춰야 함'
p.write_text(t.replace(old, 'if(end)tail(x,y,z.w,z.h,me,c);else rr(x,y,z.w,z.h,17,c);'), encoding='utf-8')
