"""Edit_video 의 '교체용 부품'을 조각 페이지로 다시 가져온다(pieces/lib 와 pieces/<앱>.html 은 손으로 고치지 않음).
   1) python3 -I pieces/tools/port.py <Edit_video 폴더>
      list.json(앱별 조각 목록)은 tools/scan.js 로 다시 뽑는다."""
import json, pathlib, re, shutil, sys, html
src = pathlib.Path(sys.argv[1]).resolve()
root = pathlib.Path(__file__).resolve().parents[2]
out = root / 'pieces'
data = json.loads((out / 'tools' / 'list.json').read_text(encoding='utf-8'))
NAMES = {'bereal': 'BeReal', 'bubble': '버블', 'buddy': '버디버디', 'chatgpt': 'ChatGPT', 'cyworld': '싸이월드',
         'daangn': '당근', 'discord': '디스코드', 'everytime': '에브리타임', 'facebook': '페이스북', 'fromm': '프롬',
         'google': '구글', 'insta': '인스타그램', 'kakao': '카카오톡', 'kin': '지식iN', 'naver': '네이버', 'netflix': '넷플릭스',
         'notes': '메모', 'pinterest': '핀터레스트', 'safari': 'Safari', 'soundcloud': '사운드클라우드',
         'spotify': '스포티파이', 'youtube': '유튜브', 'tiktok': '틱톡', 'tinder': '틴더', 'weverse': '위버스', 'x': '트위터(X)', 'zoom': '줌'}
SKIP = ('nozoom', 'prores', 'mp4-muxer', 'ios/sound', 'ios/seq', 'edit.js', 'app.js', 'zz-old')
# 앱마다 그림을 받는 부름(각 index.html 의 것과 같게)
BOOT = {a: v + '.ready()' for a, v in dict(daangn='DX', discord='DM', google='GX', netflix='NX', pinterest='PI',
                                            soundcloud='SC', spotify='PX', zoom='ZM', kin='KINP').items()}
page_src = (src / 'buddy' / 'index.html').read_text(encoding='utf-8')
BOOT['buddy'] = 'BD.ready(' + page_src[page_src.index(",n='") + 3:page_src.index(";\nwindow.APP")] + ')'
FONT = '<style>@font-face{font-family:Galmuri11;src:url(../buddy/font/Galmuri11.woff2);font-weight:400}@font-face{font-family:Galmuri11;src:url(../buddy/font/Galmuri11-Bold.woff2);font-weight:700}</style>'
BOOT['cyworld'] = "Promise.all([document.fonts.load('13px Galmuri11','가A'),document.fonts.load('700 13px Galmuri11','가A')])"
shutil.rmtree(out / 'lib', ignore_errors=True)
tpl = (out / 'tools' / 'page.html').read_text(encoding='utf-8')
for app, info in data.items():
    tags = []
    for u in info['scripts']:
        p = u.split('?')[0]
        rel = p[3:] if p.startswith('../') else app + '/' + p
        if any(s in '/' + rel for s in SKIP):
            continue
        (out / 'lib' / rel).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy(src / rel, out / 'lib' / rel)
        tags.append('<script src="lib/%s?v=1"></script>' % rel)
    groups = []
    for c in info['clips']:
        items = []
        for it in c['items']:
            t = it['parts'][1] if it.get('parts') else round(it['dur'] * .45, 2)
            o = {'mov': 1}
            if c['k']:
                o[c['k']] = it['v']
            items.append([it.get('id', c['id']), t, it['n'], o])
        groups.append([c['name'], items])
    # 이 저장소에만 있는 조각(Edit_video 에 부품 묶음이 없는 앱)
    tags += ['<script src="%s?v=1"></script>' % f for f in info.get('local', [])]
    name = NAMES[app] + ' 조각'
    scr = {'key': app + '-pieces', 'name': name, 'anim': 1, 'groups': groups}
    page = tpl.replace('{{NAME}}', html.escape(name)).replace('{{LIBS}}', '\n'.join(tags))
    if app in BOOT:
        boot = '<script>window.PREADY=%s</script>' % BOOT[app]
        page = page.replace('<script>window.SCR=', boot + '\n<script>window.SCR=')
    if app in ('cyworld', 'buddy'):
        page = page.replace('</head>', FONT + '</head>')
    page = page.replace('{{SCR}}', json.dumps(scr, ensure_ascii=False, separators=(',', ':')))
    if app in 'bereal bubble daangn everytime facebook fromm google insta kakao naver netflix notes pinterest safari soundcloud spotify tiktok tinder weverse x youtube'.split(): page = re.sub(r'(<script src="\.\./)cursor\.js([^"]*"></script>)', r'\g<0>\1touch.js?v=1"></script>\1keysug.js?v=1"></script>', page, count=1)  # 폰 화면은 터치 표시
    (out / (app + '.html')).write_text(page, encoding='utf-8')
want = out / 'tools' / 'assets.txt'
if want.exists():
    for line in want.read_text().split('\n'):
        if line:
            a, b = line.split()
            (root / b).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(src / a, root / b)
print(len(data), '앱')
