# fill-*.json 수정안(카드 글 원본 바꾸기)을 차례로 적용한다. 각 old 는 파일 안에 정확히 1번 있어야 한다.
# 사용: python tools/apply_fills.py  → 원본 백업은 tools/_fill_backup/ 에 남김
import os, json, glob, shutil
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bk = os.path.join(here, 'tools', '_fill_backup')
os.makedirs(bk, exist_ok=True)
ok = skip = 0
for pf in sorted(glob.glob(os.path.join(here, 'fill-*.json'))):
    for i, p in enumerate(json.load(open(pf, encoding='utf-8'))):
        f = os.path.join(here, p['file'])
        if not os.path.exists(os.path.join(bk, p['file'])):
            shutil.copy(f, os.path.join(bk, p['file']))
        s = open(f, encoding='utf-8', newline='').read()   # 줄바꿈(CRLF/LF) 그대로
        old, new = p['old'], p['new']
        if s.count(old) != 1:
            # 수정안의 줄바꿈을 파일 방식에 맞춰 다시 시도
            nl = '\r\n' if '\r\n' in s else '\n'
            old2 = old.replace('\r\n', '\n').replace('\n', nl)
            if s.count(old2) == 1:
                old, new = old2, new.replace('\r\n', '\n').replace('\n', nl)
        n = s.count(old)
        if n != 1:
            print('SKIP', os.path.basename(pf), i, p['file'], 'count', n, repr(old[:50]))
            skip += 1
            continue
        open(f, 'w', encoding='utf-8', newline='').write(s.replace(old, new, 1))
        ok += 1
print('applied', ok, 'skipped', skip)
