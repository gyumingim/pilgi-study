# index.html + css/js 를 한 파일로 합쳐 공개 링크용 페이지를 만든다.
# 사용: python build.py  → ../정보처리기사_필기_정리.html
# local/ (개인 소장 기출) 은 넣지 않는다.
import os, re
here = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(here, f), encoding='utf-8').read()
h = rd('index.html')
for t in ['<!doctype html>\n', '<html lang="ko">\n', '<head>\n', '<meta charset="utf-8">\n',
          '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n',
          '</head>\n', '<body>\n', '</body>\n', '</html>\n']:
    h = h.replace(t, '', 1)
# 스타일시트 링크 → 인라인 <style>
h = re.sub(r'<link rel="stylesheet" href="((?:app|visual|theme|p1)\.css)\?v=\d+">', lambda m: '<style>\n' + rd(m.group(1)) + '</style>', h)
def inline(m):
    f = m.group(1).split('?')[0]
    if f.startswith('local/'):
        return ''  # 개인 소장 기출은 공개 페이지에 넣지 않음
    p = os.path.join(here, f)
    return '<script>\n' + rd(f) + '</script>' if os.path.exists(p) else ''
h = re.sub(r'<script src="([^"]+)"></script>', inline, h)
out = os.path.join(here, '..', '정보처리기사_필기_정리.html')
open(out, 'w', encoding='utf-8').write(h)
print('built', len(h), 'bytes')
