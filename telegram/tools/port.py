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

# 말풍선(사용자 요청): 실제 텔레그램 사진에 맞춘 tools/bubble.js 로 바꿔 넣는다
p = lib / 'telegram/m/base.js'
t = p.read_text(encoding='utf-8')
def swap(old, new):
    global t
    assert t.count(old) == 1, '원본 코드가 바뀜, port.py 를 맞춰야 함: ' + old
    t = t.replace(old, new)
a = t.index('const msz=')
b = t.index('const DM=', a)
t = t[:a] + (root / 'telegram/tools/bubble.js').read_text(encoding='utf-8') + t[b:]
swap("n.day?10:3)", "n.day?6:3)")                      # 말풍선 사이
swap("R('t3','a','x',", "R('t3','a','q',")             # 기본 대화에 답장(인용) 하나
swap("'좋아, 역 앞에서 보자!')", "T('좋아, 역 앞에서 보자!'))")   # 입력칸이 생기게
swap("'여기 분위기 좋더라')", "T('여기 분위기 좋더라'))")
# 말풍선 여백 16 에 맞춰 길게 누르기 메뉴·공감도 같이 옮김
swap("x:10+Z[i].w/2,", "x:16+Z[i].w/2,")
swap("{glass(10,y-58,300,46);RX.forEach((e,i)=>emo(e,34+i*42,", "{glass(16,y-58,300,46);RX.forEach((e,i)=>emo(e,40+i*42,")
swap("x:30,y:my},()=>{glass(10,my,", "x:30,y:my},()=>{K.c().translate(6,0);glass(10,my,")
swap("G({s:k,x:44,y:P[j]+z.h+4},()=>{", "G({s:k,x:44,y:P[j]+z.h+4},()=>{K.c().translate(6,0);")
p.write_text(t, encoding='utf-8')
# 비밀대화 숫자·사라지는 효과
p = lib / 'telegram/m/m1.js'
t = p.read_text(encoding='utf-8')
swap("m.me?383-Z[i].w-20:10+Z[i].w+20", "m.me?377-Z[i].w-20:16+Z[i].w+20")
swap("(m.me?383-Z[i].w:10)", "(m.me?377-Z[i].w:16)")
p.write_text(t, encoding='utf-8')
