# gap-sN-*.{html,json} 결과를 index.html 에 합친다:
#  - 각 과목 카드를 출제기준 순서(order)로 재배치하고 새 카드를 넣음
#  - 두문자 암기 섹션 맨 앞에 '출제기준 대조표 (2027)' 카드 생성 (세세항목 → 차시 링크)
#  - gap 퀴즈·장면 스크립트 태그 추가
# 사용: python tools/integrate_gaps.py   (index.html 은 index-before-gaps.html 로 백업)
import os, re, json, shutil, html as H
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda f: os.path.join(here, f)
if not os.path.exists(P('index-before-gaps.html')):
    shutil.copy(P('index.html'), P('index-before-gaps.html'))
# 항상 합치기 전 원본에서 다시 만든다 (검수로 gap 파일이 바뀌어도 다시 돌릴 수 있게)
src = open(P('index-before-gaps.html'), encoding='utf-8').read()
std = json.load(open(P('standard-2027.json'), encoding='utf-8'))

def cards_in(text):
    parts = re.split(r'\n(?=<div class="card">)', text)
    return [p.strip() for p in parts if p.strip().startswith('<div class="card">')]
title = lambda c: re.search(r'<h3>([^<]*)', c).group(1).strip()

secs = {}
for m in re.finditer(r'<section class="subj" id="(s\d)">(.*?)</section>', src, re.S):
    body = m.group(2); g = body.index('<div class="grid">') + len('<div class="grid">')
    secs[m.group(1)] = {'head': body[:body.index('<div class="grid">')], 'cards': cards_in(body[g:body.rindex('</div>')])}
pool = {}
for k in ['s1', 's2', 's3', 's4']:
    for c in secs[k]['cards']: pool[title(c)] = c
maps = {}
for n in range(1, 5):
    f = P('gap-s%d-cards.html' % n)
    if os.path.exists(f):
        for c in cards_in(open(f, encoding='utf-8').read()):
            t = title(c)
            assert t not in pool, '중복 제목: ' + t
            pool[t] = c
    maps[n] = json.load(open(P('gap-s%d-map.json' % n), encoding='utf-8'))

# 제목 앞부분 겹침 검사 (차시·퀴즈·장면 연결이 제목 접두사로 이뤄지므로)
# 확인 끝난 쌍 (2026-11-25): 문제 topic → 가장 짧은 제목(quiz.js·cbt.js·study.js), 장면 → 가장 긴 접두사(anim.js forTitle),
# 카드 찾기 → DOM 순서 첫 카드(짧은 쪽이 먼저). 그래서 '객체지향' 문제·장면이 SOLID 차시로 새지 않는다.
SAFE = {('객체지향', '객체지향 설계 원칙 SOLID')}
ts = sorted(pool)
for a in ts:
    for b in ts:
        if a != b and b.startswith(a) and (a, b) not in SAFE:
            print('경고: 제목 접두사 겹침', a, '<', b)

used = set(); new_secs = {}
for n in range(1, 5):
    order = maps[n]['order']
    miss = [t for t in order if t not in pool]
    assert not miss, ('order 에 없는 카드', n, miss)
    new_secs['s%d' % n] = [pool[t] for t in order]
    used.update(order)
left = [t for t in pool if t not in used]
assert not left, ('어느 과목에도 안 들어간 카드', left)

# 섹션 설명: 주요항목 이름
for n in range(1, 5):
    subj = std['subjects'][n - 1]
    desc = ' · '.join(mm['name'] for mm in subj['main'])
    secs['s%d' % n]['head'] = re.sub(r'<p>.*?</p>', '<p>' + H.escape(desc) + '</p>', secs['s%d' % n]['head'], count=1, flags=re.S)

# 대조표 카드 (차시 번호는 재배치 후 순서)
cid = {}
for n in range(1, 5):
    for i, c in enumerate(new_secs['s%d' % n]): cid[title(c)] = 's%d-%d' % (n, i + 1)
rows = []
uncovered = []
for n in range(1, 5):
    subj = std['subjects'][n - 1]; mp = maps[n]['items']; part = maps[n].get('partial', {})
    rows.append('<tr class="std-subj"><th colspan="3">%d과목 %s (%d문항)</th></tr>' % (n, subj['name'], subj['q']))
    for mm in subj['main']:
        for sb in mm['sub']:
            for it in sb['items']:
                links = mp.get(it) or []
                if not links: uncovered.append((n, it))
                a = ' '.join('<a href="#%s">%s</a>' % (cid[t], H.escape(t)) for t in links if t in cid)
                note = ' <small class="std-part">일부: %s</small>' % H.escape(part[it]) if it in part else ''
                rows.append('<tr><td>%s › %s</td><td>%s</td><td>%s%s</td></tr>' % (H.escape(mm['name']), H.escape(sb['name']), H.escape(it), a or '<b class="std-miss">미포함</b>', note))
std_card = ('<div class="card"><h3>출제기준 대조표 (2027)</h3>\n<p>큐넷 공식 출제기준(정보처리기사 2027.1.1~2029.12.31, 2026.10.01 게시)의 필기 <b>세세항목</b>마다 이 페이지의 어느 차시에서 배우는지 연결했습니다. 차시 이름을 누르면 이동합니다.</p>\n'
            '<div class="tbl std-tbl"><table><tr><th>주요항목 › 세부항목</th><th>세세항목</th><th>차시</th></tr>\n' + '\n'.join(rows) + '\n</table></div></div>')
# 두문자 섹션: 기존 대조표 카드가 있으면 교체
s6 = secs['s6']['cards']
s6 = [c for c in s6 if title(c) not in ('출제기준 대조표 (2027)', '학습 계획')]
plan_card = ('<div class="card"><h3>학습 계획</h3>\n<p>시험일을 넣으면 기출에 자주 나온 차시부터 하루 분량을 나눠 드립니다. '
             '계획과 진도는 이 기기 브라우저에 저장됩니다(계정 서버가 있을 때는 로그인하면 폰·PC가 합쳐집니다).</p>\n<div id="plan-root"></div></div>')
new_secs['s6'] = [plan_card, std_card] + s6

out = []
for k in ['s1', 's2', 's3', 's4', 's6']:
    out.append('<section class="subj" id="%s">%s<div class="grid">\n\n%s\n\n</div>\n</section>' % (k, secs[k]['head'], '\n\n'.join(new_secs[k])))
start = src.index('<section class="subj" id="s1">'); end = src.index('</section>', src.index('<section class="subj" id="s6">')) + len('</section>')
src = src[:start] + '\n\n'.join(out) + src[end:]

# 스크립트 태그
add = ''.join('<script src="gap-s%d-quiz.js?v=10"></script>\n<script src="gap-s%d-scenes.js?v=10"></script>\n' % (n, n) for n in range(1, 5) if os.path.exists(P('gap-s%d-quiz.js' % n)))
if 'gap-s1-quiz.js' not in src:
    src = src.replace('<script src="local/qbank-local.js', add + '<script src="local/qbank-local.js', 1)
if 'account.js' not in src:
    src = src.replace('<script src="app.js', '<script src="account.js?v=12"></script>\n<script src="app.js', 1)
if 'progress.js' not in src:  # 동기화 병합 규칙(account.js 앞) + 학습 기록(account.js 뒤)
    src = src.replace('<script src="account.js', '<script src="sync-merge.js?v=1"></script>\n<script src="account.js', 1)
    src = src.replace('<script src="app.js', '<script src="progress.js?v=1"></script>\n<script src="app.js', 1)
for n in range(1, 5):
    f = 'applied-s%d.js' % n
    if os.path.exists(P(f)) and f not in src:
        src = src.replace('<script src="local/qbank-local.js', '<script src="%s?v=14"></script>\n<script src="local/qbank-local.js' % f, 1)
if 'visual.js' not in src:
    tags = ''.join('<script src="visual-%s.js?v=17"></script>\n' % k for k in ('1a', '1b', '2', '3', '4') if os.path.exists(P('visual-%s.js' % k)))
    src = src.replace('<script src="cbt.js', tags + '<script src="visual.js?v=18"></script>\n<script src="cbt.js', 1)
if 'ui.js' not in src:
    src = src.replace('<script src="quiz.js', '<script src="ui.js?v=14"></script>\n<script src="quiz.js', 1)
if 'study.js' not in src:
    src = src.replace('<script src="quiz.js', '<script src="freq.js?v=12"></script>\n<script src="local/freq-ids.js?v=12"></script>\n<script src="study.js?v=12"></script>\n<script src="quiz.js', 1)
if 'glossary.js' not in src:  # 용어 풀이 툴팁: 사전(glossary-N.js) 다음에 화면 스크립트
    tags = ''.join('<script src="glossary-%d.js?v=1"></script>\n' % k for k in (1, 2, 3, 4) if os.path.exists(P('glossary-%d.js' % k)))
    src = src.replace('</body>', tags + '<script src="glossary.js?v=1"></script>\n</body>', 1)
open(P('index.html'), 'w', encoding='utf-8').write(src)
print({k: len(v) for k, v in new_secs.items()}, 'uncovered', uncovered)
