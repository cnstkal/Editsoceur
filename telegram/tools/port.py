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
