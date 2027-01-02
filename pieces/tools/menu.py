"""조각 목록(pieces/index.html)을 만들고 앱 목록·첫 화면에 카드를 넣는다: python3 -I pieces/tools/menu.py"""
import pathlib, re
root = pathlib.Path(__file__).resolve().parents[2]
# 앱: (이름, 아이콘, 앱 목록 폴더 또는 None)
APPS = [('insta', '인스타그램', 'instagram.png', 'instagram'), ('x', '트위터(X)', 'twitter.jpg', 'twitter'),
        ('tiktok', '틱톡', 'tiktok.png', 'tiktok'), ('facebook', '페이스북', 'facebook.png', 'facebook'),
        ('tinder', '틴더', 'tinder.png', None), ('fromm', '프롬', 'fromm.png', 'fromm'), ('bubble', '버블', 'bubble.png', 'bubble'),
        ('weverse', '위버스', 'weverse.png', 'weverse'), ('everytime', '에브리타임', 'everytime.png', 'everytime'),
        ('discord', '디스코드', 'discord.png', 'discord'), ('kakao', '카카오톡', 'kakao.png', 'kakao'),
        ('buddy', '버디버디', 'buddy.svg', None), ('zoom', '줌', 'zoom.png', None), ('google', '구글', 'google.png', 'google'),
        ('naver', '네이버', 'naver.png', 'naver'), ('kin', '지식iN', 'kin.png', 'kin'),
        ('netflix', '넷플릭스', 'netflix.png', 'netflix'), ('soundcloud', '사운드클라우드', 'soundcloud.png', 'soundcloud'),
        ('spotify', '스포티파이', 'spotify.jpg', 'spotify'), ('youtube', '유튜브', 'youtube.png', 'youtube'), ('pinterest', '핀터레스트', 'pinterest.png', 'pinterest'),
        ('notes', '메모', 'memo.jpg', None), ('safari', 'Safari', None, None), ('daangn', '당근', 'daangn.png', 'daangn'),
        ('bereal', 'BeReal', 'bereal.png', None), ('cyworld', '싸이월드', 'cyworld.svg', None)]
OTHER = [('../call/pieces.html', '전화', 'call.jpg'), ('../ios26/music-pieces.html', '음악', 'music.png'),
         ('../ios26/map-pieces.html', '지도', 'map.jpg'), ('../ios26/calendar-pieces.html', '캘린더', 'calendar.jpg')]
def card(href, name, icon, pre):
    return '<a class="btn" href="%s"><img class="i" src="%sicons/%s?v=2" alt=""><div><b>%s</b></div></a>' % (href, pre, icon or 'safari.svg', name)
if not (root / 'icons' / 'safari.svg').exists():
    (root / 'icons' / 'safari.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="21" fill="#fff"/><circle cx="48" cy="48" r="36" fill="#1e90ff"/><path d="M66 30 53 53 43 43Z" fill="#ff3b30"/><path d="M30 66 43 43 53 53Z" fill="#fff"/></svg>\n')
head = (root / 'call' / 'index.html').read_text(encoding='utf-8')
head = head[:head.index('<main>')].replace('<title>전화</title>', '<title>조각 모음</title>')
cards = [card(a + '.html', n + ' 조각', i, '../') for a, n, i, _ in APPS] + [card(h, n + ' 조각', i, '../') for h, n, i in OTHER]
(root / 'pieces' / 'index.html').write_text(head + '<main>\n<a class="back" href="../index.html">‹ 뒤로</a>\n<h1>조각 모음</h1>\n<nav class="list">\n'
    + '\n'.join(cards) + '\n</nav>\n</main>\n<script src="../cache-clear.js?v=11"></script></body></html>\n', encoding='utf-8')
for app, name, icon, folder in APPS:
    if not folder:
        continue
    p = root / folder / 'index.html'
    s = p.read_text(encoding='utf-8')
    if '../pieces/' in s:
        continue
    assert s.count('</nav>') == 1, folder
    p.write_text(s.replace('</nav>', card('../pieces/%s.html' % app, name + ' 조각', icon, '../') + '\n</nav>'), encoding='utf-8')
p = root / 'index.html'
s = p.read_text(encoding='utf-8')
if 'pieces/index.html' not in s:
    a = s.index('<a class="btn" href="etc/index.html">')
    s = s[:a] + '<a class="btn" href="pieces/index.html"><img class="i" src="icons/etc.svg?v=2" alt=""><div><b>조각 모음</b><span>모든 앱의 따로 쓰는 조각</span></div></a>\n' + s[a:]
    s = s.replace('"etc/index.html":"기타 도구",', '"etc/index.html":"기타 도구",\n    "pieces/index.html":"조각 부품 로고 아이콘 말풍선 카드 알림",')
    p.write_text(s, encoding='utf-8')
