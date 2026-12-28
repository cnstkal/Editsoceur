#!/usr/bin/env python3
"""Edit_video 의 키보드·챗GPT 모션 앱(영상 버전)을 그대로 가져옴. 챗GPT 도 같은 ios·emoji·audio 를 써서 keyboard/chatgpt 에 둠. 쓰는 법: python3 -I keyboard/tools/port.py <Edit_video 폴더>"""
import os,re,shutil,sys,glob
S=sys.argv[1]; D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for d in ('keys','faceid','home','island','control','calls','emoji','audio','ios','chatgpt','maps','safari','popup','insta','youtube','naver','fromm'): shutil.rmtree(D+'/'+d,ignore_errors=True)
for d in ('emoji','audio'): shutil.copytree(S+'/'+d,D+'/'+d)
FILES=['style.css','faceid/base.js','home/base.js','island/base.js','island/acts.js','control/base.js','calls/base.js','keys/index.html','keys/fixed.js','keys/base.js','keys/a.js','keys/b.js','keys/zz-old.js']
FILES+=['ios/'+f for f in ('nozoom.js','kit.js','prores.js','mp4-muxer.min.js','sound-map.js','sound.js','seq.js','edit.js','seq-ui.js','app.js')]
for f in FILES:
    os.makedirs(os.path.dirname(D+'/'+f),exist_ok=True); shutil.copy(S+'/'+f,D+'/'+f)
# 챗GPT: 화면이 부르는 파일을 index.html 에서 그대로 읽어 옴
G=open(S+'/chatgpt/index.html',encoding='utf-8').read()
FILES=['chatgpt/index.html']+[os.path.normpath('chatgpt/'+m) for m in re.findall(r'<script src="([^"?]+)',G)]
for f in FILES:
    os.makedirs(os.path.dirname(D+'/'+f),exist_ok=True); shutil.copy(S+'/'+f,D+'/'+f)
# 두 사이트가 같은 주소(cnstkal.github.io)를 쓰므로 저장 이름을 따로 씀
for f in glob.glob(D+'/*/*.js')+[D+'/keys/index.html',D+'/chatgpt/index.html']:
    if f.endswith('.min.js'): continue
    t=open(f,encoding='utf-8').read()
    if 'edit-video' in t: open(f,'w',encoding='utf-8').write(t.replace('edit-video','editsource-kb'))
# 메뉴로 돌아가기, 직접 써보기 없음, 영상은 미리보기 뒤에 저장
f=D+'/keys/index.html'; t=open(f,encoding='utf-8').read()
for a,b in (('<a class="back" href="../index.html">‹ 뒤로</a>','<a class="back" href="../../index.html">‹ 뒤로</a>'),
            ('<a class="back" style="margin-left:auto" href="../phone/live.html?app=keys">직접 써보기 ›</a>',''),
            ('<meta charset="UTF-8">','<meta charset="UTF-8"><script src="../../save-name.js"></script>'),
            ('</body>','<script src="../../save-preview.js?v=4"></script>\n</body>')):
    assert a in t,a; t=t.replace(a,b,1)
open(f,'w',encoding='utf-8').write(t)
f=D+'/chatgpt/index.html'; t=open(f,encoding='utf-8').read()
for a,b in (('<a class="back" href="../index.html">‹ 뒤로</a>','<a class="back" href="../../chatgpt/index.html">‹ 뒤로</a>'),
            ('<a class="back" style="margin-left:auto" href="live.html">직접 써보기 ›</a>',''),
            ('<meta charset="UTF-8">','<meta charset="UTF-8"><script src="../../save-name.js"></script>'),
            ('</body>','<script src="../../save-preview.js?v=4"></script><script src="../../try.js?v=2" data-a="chatgpt/live.html"></script>\n</body>')):
    assert a in t,a; t=t.replace(a,b,1)
open(f,'w',encoding='utf-8').write(t)
