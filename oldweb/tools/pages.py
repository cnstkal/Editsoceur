#!/usr/bin/env python3
"""하두리·다모임·옛 네이버·블라인드 화면 페이지 만들기. 화면 목록은 아래 P 에 적는다.
   python3 -I oldweb/tools/pages.py <Edit_video 폴더>   (port.py 다음에)"""
import json, pathlib, re, sys
src = pathlib.Path(sys.argv[1]).resolve()
R = pathlib.Path(__file__).resolve().parents[2]
SKIP = ('nozoom', 'prores', 'mp4-muxer', 'sound', 'seq', 'edit.js', 'app.js')
V = '1'
M = {'mp4': 1}
# (파일, 앱, 이름, 직접 써보기, 뒤로, SCR 설정, 묶음). 시각이 음수면 길이에 대한 비율
P = [
 ('haduri/index.html', 'haduri', '하두리', 'haduri/live.html', '../index.html', dict(pc=1, fast=1, frame=1), [
  ('메인·촬영', [('hd-open', 4.6, '하두리 메인'), ('hd-shot', -.8, '캠 촬영')]),
  ('사진', [('hd-view', 1, '사진첩'), ('hd-view', -.85, '사진 보기·댓글'), ('hd-deco', -.85, '사진 꾸미기')]),
  ('채팅·게시판', [('hd-cam', -.85, '화상채팅', {'fix': 1}), ('hd-post', -.95, '게시판')])]),
 ('damoim/index.html', 'damoim', '다모임', 'damoim/live.html', '../index.html', dict(pc=1, fast=1, frame=1), [
  ('첫 화면·학교', [('dm-home', -.6, '첫 화면'), ('dm-class', -.9, '우리 반 게시판')]),
  ('꾸미기', [('dm-style', -.9, '아이스타일'), ('dm-dress', -.7, '아바타')]),
  ('대화·동영상', [('dm-msn', -.9, '메신저', {'fix': 1}), ('dm-chat', -.9, '채팅방'), ('dm-movie', -.8, '동영상')])]),
 ('naverold/index.html', 'naverold', '옛 네이버', 'naverold/live.html', '../index.html', dict(pc=1, fast=1, frame=1), [
  ('첫 화면·검색', [('nv-home', -.6, '첫 화면'), ('nv-search', -.8, '검색 결과')]),
  ('지식iN·카페·블로그', [('nv-kin', -.8, '지식iN'), ('nv-cafe', -.9, '카페'), ('nv-blog', -.95, '블로그')]),
  ('메일·뉴스', [('nv-mail', -.8, '메일'), ('nv-news', -.5, '뉴스 기사')])]),
 ('blind/app.html', 'blind', '블라인드', 'blind/live.html', 'index.html', dict(pc=1, anim=1, fast=1), [
  ('홈·글', [('bl-scroll', 0, '홈 피드'), ('bl-open', -1, '글 상세'), ('bl-comment', -.95, '댓글 쓰기'), ('bl-write', 4, '글쓰기')]),
  ('회사', [('bl-corp', -.95, '회사 홈'), ('bl-review', -.95, '기업 리뷰'), ('bl-salary', -.95, '연봉 비교')]),
  ('알림', [('bl-alarm', -.95, '알림')])]),
 ('blind/pc.html', 'blind', '블라인드 PC', 'blind/pc.html', 'index.html', dict(pc=1, fast=1), [
  ('PC', [('bl-pc-home', -.95, 'PC 홈'), ('bl-pc-post', -.95, 'PC 글·댓글')])]),
]
T = (R / 'yahoo/index.html').read_text('utf8')
for f, app, name, live, back, cfg, groups in P:
    s = dict(key=app + ('-pc' if f.endswith('pc.html') else ''), name=name, anim=0)
    s.update(cfg)
    s['groups'] = [[g, [[q[0], q[1], q[2], dict(M, **(q[3] if len(q) > 3 else {}))] for q in L]] for g, L in groups]
    js = []
    for u in re.findall(r'<script src="([^"]+)"', (src / app / 'index.html').read_text('utf8')):
        u = u.split('?')[0]
        if any(k in u for k in SKIP):
            continue
        js.append('../oldweb/lib/%s?v=2' % (u[3:] if u.startswith('../') else app + '/' + u))
        if u.endswith('ios/kit.js'):
            js.append('../buddy/lib/one.js?v=1')
            if app == 'blind':
                js.append('../ios26/pre.js?v=2')
        if u.endswith('live/retromo.js'):
            js.append('../oldweb/noframe.js?v=1')
    if cfg.get('anim'):
        js.append('../oldweb/crop.js?v=' + V)
    js = ['../oldweb/img.js?v=' + V] + js + ['../oldweb/ready.js?v=' + V]
    h = T.replace('야후! 코리아', name).replace('href="../index.html">‹ 뒤로', 'href="%s">‹ 뒤로' % back)
    h = re.sub(r'<script src="\.\./oldweb/lib/ios/kit\.js.*?</script>\n(?=<script>window\.SCR)', lambda _: ''.join('<script src="%s"></script>' % u for u in js) + '\n', h, count=1, flags=re.S)
    h = re.sub(r'window\.SCR=.*?;\n', lambda _: 'window.SCR=' + json.dumps(s, ensure_ascii=False, separators=(',', ':')) + ';\n', h, count=1)
    if app == 'haduri':
        h = h.replace('<style>', '<style>@font-face{font-family:HDJua;src:url(../oldweb/font/HDJua.woff2);font-weight:400 700}@font-face{font-family:HDPen;src:url(../oldweb/font/Gaegu-Bold.woff2)}', 1)
        h = h.replace("document.fonts.load('700 13px Galmuri11','가A')", "document.fonts.load('700 13px Galmuri11','가A'),document.fonts.load('700 20px HDJua','가A'),document.fonts.load('20px HDPen','가A')")
    if app == 'blind':
        h = re.sub(r'<style>@font-face.*?(?=body\.studio)', '<style>', h, count=1)
        if cfg.get('anim'):
            h = h.replace('.sc-stage canvas{width:100%;height:auto!important}', '')
        h = re.sub(r'/\* 도트 글꼴.*?</script>', lambda _: '</script>\n<script src="../ios26/shell.js?v=23"></script><script src="../kakao/studio.js"></script>', h, count=1, flags=re.S)
    h = h.replace('shell.js?v=22', 'shell.js?v=23')
    h = h.replace('<script src="../cache-clear.js?v=9"></script>', '<script src="../cache-clear.js?v=9"></script><script src="../try.js?v=2" data-a="%s"></script>' % live)
    (R / f).parent.mkdir(exist_ok=True)
    (R / f).write_text(h, 'utf8')
    print(f)
