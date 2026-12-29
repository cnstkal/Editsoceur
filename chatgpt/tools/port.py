"""Edit_video 의 챗GPT 그리기 파일을 chatgpt/lib 로 다시 복사한다(손으로 고치지 않음).
   python3 -I chatgpt/tools/port.py <Edit_video 폴더>"""
import pathlib, shutil, sys
src = pathlib.Path(sys.argv[1]).resolve()
lib = pathlib.Path(__file__).resolve().parents[1] / 'lib'
FILES = ['ios/kit', 'chatgpt/fixed', 'faceid/base', 'home/base', 'island/base', 'island/acts', 'control/base', 'calls/base',
         'keys/base', 'maps/base', 'safari/base', 'safari/parts', 'popup/base', 'insta/base', 'youtube/art', 'naver/art',
         'fromm/art', 'fromm/base', 'chatgpt/art', 'chatgpt/m/base', 'chatgpt/m/screens']
shutil.rmtree(lib, ignore_errors=True)
for f in FILES:
    (lib / f).parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(src / (f + '.js'), lib / (f + '.js'))
    print('<script src="lib/%s.js?v=1"></script>' % f)
