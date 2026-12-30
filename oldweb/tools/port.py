"""Edit_video 의 싸이월드·야후·천리안·하두리·다모임·옛 네이버·블라인드 그리기 파일을 oldweb/lib 로 다시 복사한다(손으로 고치지 않음).
   python3 -I oldweb/tools/port.py <Edit_video 폴더>
   그림(commu 등)은 화면이 요청하는 것을 assets 목록에 적는다."""
import pathlib, re, shutil, sys
src = pathlib.Path(sys.argv[1]).resolve()
root = pathlib.Path(__file__).resolve().parents[2]
lib = root / 'oldweb' / 'lib'
SKIP = ('nozoom', 'prores', 'mp4-muxer', 'sound', 'seq', 'edit.js', 'app.js')
shutil.rmtree(lib, ignore_errors=True)
for app in ('cyworld', 'yahoo', 'chollian', 'haduri', 'damoim', 'naverold', 'blind', 'pc2004'):
    html = (src / app / 'index.html').read_text(encoding='utf-8')
    for u in re.findall(r'<script src="([^"]+)"', html):
        p = u.split('?')[0]
        if any(s in p for s in SKIP):
            continue
        rel = p[3:] if p.startswith('../') else app + '/' + p
        (lib / rel).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy(src / rel, lib / rel)
(root / 'oldweb' / 'font').mkdir(exist_ok=True)
for f in ('NeoDunggeunmo.woff2', 'OFL.md'):
    shutil.copy(src / 'chollian' / 'font' / f, root / 'oldweb' / 'font' / f)
for a, b in (('haduri/font/jua-korean-400-normal.woff2', 'HDJua.woff2'), ('lollipop/font/Gaegu-Bold.woff2', 'Gaegu-Bold.woff2')):
    shutil.copy(src / a, root / 'oldweb' / 'font' / b)
want = root / 'oldweb' / 'tools' / 'assets.txt'
if want.exists():
    for rel in want.read_text().split():
        (root / rel).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy(src / rel, root / rel)
