# 개인 소장 기출 PDF(정답 표시된 교사용) → 로컬 전용 문제 파일 (local/qbank-local.js)
# 사용: python tools/pdf2qbank.py [PDF 폴더]   (기본: ~/Downloads)
# 결과 파일은 이 컴퓨터의 로컬 서버에서만 쓰이고, build.py 는 local/ 을 공개 페이지에 넣지 않는다.
import os, re, sys, json, glob, base64, unicodedata
import fitz  # PyMuPDF

SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser('~/Downloads')
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(HERE, 'local', 'qbank-local.js')
REPORT = os.path.join(HERE, 'local', 'import-report.json')
OPT = '①②③④'
OPT_ON = '❶❷❸❹'
CIRC = '①②③④⑤⑥⑦⑧⑨⑩❶❷❸❹❺'
CODE_HINT = re.compile(r'(#include|printf|scanf|System\.out|public |class |def |print\(|for\s*\(|while\s*\(|int |char |return |\{|\};?$|==|\+\+|import )')
NOISE = re.compile(r'(comcbt|전자문제집|최강 자격증|기출문제 및 해설집|CBT 앱|CBT란|종이 문제집|모의고사, 오답|PC 버전|교사용/학생용|오답 및 오탈자|에서 확인하세요|◐.*◑)')

def lines_of(page):
    w = page.rect.width
    out = []
    for b in page.get_text('dict')['blocks']:
        if b.get('type') != 0:
            continue
        for l in b['lines']:
            t = ''.join(s['text'] for s in l['spans'])
            if not t.strip():
                continue
            x0, y0, x1, y1 = l['bbox']
            col = 0 if x0 < w / 2 - 5 else 1
            out.append({'t': t, 'col': col, 'y0': y0, 'y1': y1, 'x0': x0, 'x1': x1})
    out.sort(key=lambda r: (r['col'], round(r['y0'], 1), r['x0']))
    return out

WORD_END = set('은는을를의에와과도만며면될할때것및등가이')
def join_text(parts):
    # PDF 줄바꿈은 단어 중간에서도 끊기므로 기본은 붙여 쓴다. 단, 앞 줄이 조사·어미로 끝나면 띄운다.
    s = ''
    for p in parts:
        p = p.rstrip('\n')
        if not s: s = p.strip(); continue
        if s.endswith(' '): s += p.lstrip(); continue
        q = p.strip()
        if s and q and s[-1] in WORD_END and '가' <= q[0] <= '힣': s += ' ' + q
        else: s += q
    return re.sub(r'\s+', ' ', s).strip()

TAIL = re.compile(r'\s*(\d과목\s*:.*|전자문제집.*|최강 자격증.*|종이 문제집.*|기출문제 및 해설집.*|교사용/학생용.*|오답 및 오탈자.*)$')
def clean(t):
    t = unicodedata.normalize('NFKC', t)
    return TAIL.sub('', t).strip()
ACC = re.compile(r'(\d(?:\s*,\s*\d)+)\s*번이\s*정답\s*처리')
def accepted(q):
    if re.search(r'모두\s*정답\s*처리', q): return [0, 1, 2, 3]
    m = ACC.search(q)
    return [int(x) - 1 for x in re.findall(r'\d', m.group(1))] if m else None

def html_esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def parse(path):
    name = os.path.basename(path)
    m = re.search(r'(\d{4})(\d{2})(\d{2})', name)
    date = '%s-%s-%s' % m.groups()
    doc = fitz.open(path)
    items, cur, expect = [], None, 1
    for pno, page in enumerate(doc):
        cols = {0: (0, page.rect.width / 2), 1: (page.rect.width / 2, page.rect.width)}
        for L in lines_of(page):
            t = L['t']
            if NOISE.search(t):
                # 100번 뒤의 사이트 안내·정답표는 문제가 아니다: 여기서 읽기를 멈춘다
                if expect > 100: cur = None
                continue
            if expect > 100 and re.match(r'^\s*(\d{1,3}|[①②③④])\s*$', t):
                cur = None
                continue
            mq = re.match(r'^\s*(\d{1,3})\.\s*(.*)$', t)
            if mq and int(mq.group(1)) == expect and expect <= 100:
                cur = {'n': expect, 'stem': [mq.group(2)], 'stemL': [L], 'opts': [[], [], [], []], 'ans': -1,
                       'page': pno, 'col': L['col'], 'top': L['y0'], 'optTop': None, 'optPage': None, 'last': None}
                items.append(cur); expect += 1
                continue
            if not cur:
                continue
            # 보기 마커로 쪼개기 (한 줄에 보기 두 개가 올 수 있음)
            pieces = re.split('([' + OPT + OPT_ON + '])', t)
            if any(p and p in OPT + OPT_ON for p in pieces):
                lead = pieces[0]
                if lead.strip() and cur['last'] is not None:
                    cur['opts'][cur['last']].append(lead)
                for i in range(1, len(pieces), 2):
                    mk, body = pieces[i], pieces[i + 1] if i + 1 < len(pieces) else ''
                    k = (OPT + OPT_ON).index(mk) % 4
                    if mk in OPT_ON:
                        cur['ans'] = k
                    cur['opts'][k].append(body); cur['last'] = k
                    if cur['optTop'] is None:
                        cur['optTop'] = L['y0']; cur['optPage'] = pno; cur['optCol'] = L['col']
            elif cur['last'] is not None:
                cur['opts'][cur['last']].append(t)
            else:
                cur['stem'].append(t); cur['stemL'].append(L)
    # 끝 정답표로 교차 확인
    tail = doc[len(doc) - 1].get_text()
    table = {}
    nums = re.findall(r'^\s*(\d{1,3})\s*$', tail, re.M)
    marks = re.findall(r'^\s*([①②③④])\s*$', tail, re.M)
    # 정답표는 10개 번호 다음 10개 동그라미 순서
    toks = re.findall(r'^\s*(\d{1,3}|[①②③④])\s*$', tail, re.M)
    buf_n = []
    for tk in toks:
        if tk not in OPT:
            buf_n.append(int(tk))
        else:
            if buf_n:
                table[buf_n.pop(0)] = OPT.index(tk)
    return date, doc, items, table

def col_bounds(page, col):
    # 단(column)의 위·아래 끝: 머리말/꼬리말(사이트 안내 문구)을 뺀 실제 본문 범위
    w, h = page.rect.width, page.rect.height
    top, bot = 40, h - 30
    for L in lines_of(page):
        if NOISE.search(L['t']):
            if L['y1'] < h / 3: top = max(top, L['y1'] + 2)
            elif L['y0'] > h * 2 / 3: bot = min(bot, L['y0'] - 2)
    return top, bot

def clip_png(page, col, y0, y1):
    w = page.rect.width
    x0, x1 = (20, w / 2 - 4) if col == 0 else (w / 2 + 4, w - 20)
    pix = page.get_pixmap(clip=fitz.Rect(x0, y0, x1, y1), matrix=fitz.Matrix(2.2, 2.2))
    return 'data:image/png;base64,' + base64.b64encode(pix.tobytes('png')).decode()

def stem_image(doc, it):
    # 문제 문장과 첫 보기 사이에 빈 공간(그림·표·코드 박스)이 크면 그 영역을 그림으로 잘라 넣는다.
    # 박스가 다음 단/다음 쪽으로 넘어간 경우는 두 조각으로 자른다.
    if it['optTop'] is None:
        return None
    last = it['stemL'][-1]
    lp, lc = it['page'], last['col']
    if it['optPage'] == lp and it.get('optCol') == lc:
        if it['optTop'] - last['y1'] < 18:
            return None
        return [clip_png(doc[lp], lc, last['y1'] + 1, it['optTop'] - 1)]
    parts = []
    top, bot = col_bounds(doc[lp], lc)
    if bot - last['y1'] > 18:
        parts.append(clip_png(doc[lp], lc, last['y1'] + 1, bot))
    op, oc = it['optPage'], it.get('optCol')
    top2, _ = col_bounds(doc[op], oc)
    if it['optTop'] - top2 > 18:
        parts.append(clip_png(doc[op], oc, top2, it['optTop'] - 1))
    return parts or None

def main():
    files = sorted(glob.glob(os.path.join(SRC, '정보처리기사*(교사용).pdf')))
    allq, report = [], []
    for f in files:
        date, doc, items, table = parse(f)
        old = date < '2020-06-01'   # 2020년 개편 전: 과목 구성이 다름
        bad = []
        for idx, it in enumerate(items):
            opts = [clean(join_text(o)) for o in it['opts']]
            stem_lines = it['stem']
            codeish = sum(1 for s in stem_lines[1:] if CODE_HINT.search(s)) >= 2
            if codeish:
                q = html_esc(join_text(stem_lines[:1]))
                code = '\n'.join(s.rstrip() for s in stem_lines[1:])
            else:
                q = html_esc(clean(join_text(stem_lines))); code = ''
            img = stem_image(doc, it)
            if any(not o for o in opts):
                # 보기가 그림이면 문제 전체 영역을 그림으로 넣고 보기 글자는 번호만 남긴다
                nxt = items[idx + 1] if idx + 1 < len(items) else None
                page = doc[it['page']]; w = page.rect.width
                bottom = nxt['top'] - 2 if nxt and nxt['page'] == it['page'] and nxt['col'] == it['col'] else page.rect.height - 40
                x0, x1 = (20, w / 2 - 4) if it['col'] == 0 else (w / 2 + 4, w - 20)
                rect = fitz.Rect(x0, it['stemL'][-1]['y1'] + 1, x1, bottom)
                img = ['data:image/png;base64,' + base64.b64encode(page.get_pixmap(clip=rect, matrix=fitz.Matrix(2.2, 2.2)).tobytes('png')).decode()]
                opts = [o or '(그림의 %s)' % OPT[k] for k, o in enumerate(opts)]
            ans = it['ans']
            tab = table.get(it['n'])
            problems = []
            if ans < 0: problems.append('정답 표시 없음')
            if tab is not None and ans >= 0 and tab != ans: problems.append('정답표와 다름(%d vs %d)' % (ans + 1, tab + 1))
            if ans < 0 and tab is not None: ans = tab
            if any(not o for o in opts): problems.append('빈 보기')
            if problems: bad.append({'n': it['n'], 'p': problems})
            if ans < 0:
                continue
            s = (it['n'] - 1) // 20 + 1
            allq.append({'id': 'g%s-%03d' % (date, it['n']), 's': s, 'topic': '', 'exam': date, 'old': old, 'n': it['n'],
                         'q': q, 'code': code, 'img': img, 'o': [html_esc(o) for o in opts], 'a': ans,
                         'e': '기출 %s %d번. 정답 %s.' % (date, it['n'], OPT[ans]), 'flag': problems})
            acc = accepted(allq[-1]['q'])
            if acc:
                allq[-1]['acc'] = acc
                allq[-1]['e'] = '기출 %s %d번. 확정 답안에서 %s 모두 정답 처리.' % (date, it['n'], ', '.join(OPT[k] for k in acc))
        report.append({'file': os.path.basename(f), 'date': date, 'parsed': len(items), 'table': len(table), 'issues': bad})
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8') as fp:
        fp.write('// 개인 소장 PDF에서 변환한 로컬 전용 문제. 공개 페이지에 넣지 말 것.\n(function(){window.QBank=window.QBank||[];window.QBank.push.apply(window.QBank,')
        json.dump(allq, fp, ensure_ascii=False)
        fp.write(');})();\n')
    with open(REPORT, 'w', encoding='utf-8') as fp:
        json.dump(report, fp, ensure_ascii=False, indent=1)
    for r in report:
        print(r['date'], 'parsed', r['parsed'], 'table', r['table'], 'issues', len(r['issues']))
    print('total', len(allq), 'images', sum(1 for q in allq if q['img']), 'code', sum(1 for q in allq if q['code']))

main()
