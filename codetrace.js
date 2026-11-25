// 코드 한 줄씩 따라가기 (코드 따라가기 애니). 3과목 C·Java·Python 코드 문제용.
// 화면: 왼쪽 코드(지금 줄 강조 + 점프 화살표), 오른쪽 변수 표(바뀐 칸 강조)·호출 순서·흔적 표·출력 창, 아래 캡션.
// 단계는 anim.js 의 스테퍼(누를 때만)를 그대로 쓰고, 반복문은 marks + jump 로 "다음 반복 ▶" 을 준다.
// 장면 데이터: { id, label, lang, code:[줄...], groups?, ptrs?, log?, jump?, steps:[{l, to?, p?, v?, del?, o?, st?, log?, m?, ex?, at?, from?, c}] }
//   l = 줄 번호(1부터, 0 = 줄 없음), to = 함께 강조할 마지막 줄, p = 줄 안에서 강조할 부분, v = 바뀐 변수, del = 사라지는 변수,
//   o = 새로 출력되는 글자, st = 호출 순서(그대로 유지됨), log = 흔적 표에 더할 한 줄, m = 반복 시작(다음 반복 ▶ 이 멈추는 곳),
//   ex = 예외 점프(빨간 화살표), at = 강조할 표의 행 이름, from = 화살표 시작 줄(-1 = 화살표 없음, 생략 = 줄을 건너뛰면 자동)
// 모든 예시의 출력은 실제로 컴파일·실행해 확인함 (확인 스크립트: window.CodeTrace.scenes 를 읽어 비교).
(function () {
  var css = document.createElement('style');
  css.textContent = [
    '.ct{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:12px;align-items:start;font-size:13px}',
    '.ct-code{position:relative;font-family:var(--f-mono,ui-monospace,Consolas,monospace);font-size:13.5px;background:var(--paper);border:1px solid var(--line);border-radius:6px;padding:6px 0;overflow-x:auto;--lh:22px}',
    '.ct-l{display:flex;height:var(--lh);line-height:var(--lh);white-space:pre;padding-right:10px;transition:background .25s}',
    '.ct-no{flex:none;width:40px;padding-right:9px;box-sizing:border-box;text-align:right;color:var(--muted);font-size:12px;user-select:none}',
    '.ct-code .ct-t{flex:none;color:var(--ink);font-size:inherit;font-family:inherit;background:none;padding:0;border:0}',
    '.ct-l.cur{background:var(--accent-soft)}',
    '.ct-l.cur .ct-no{color:var(--accent);font-weight:700}',
    '.ct-kw{color:var(--accent);font-weight:700}',
    '.ct-str{color:var(--c2);font-style:normal}',
    '.ct-cm{color:var(--muted);font-style:normal}',
    '.ct-part{background:var(--c4-soft);color:inherit;border-radius:3px;box-shadow:0 0 0 1.5px var(--c4)}',
    '.ct-arr{position:absolute;left:5px;width:9px;border:2px solid var(--c4);border-right:0;border-radius:7px 0 0 7px;pointer-events:none;transition:top .35s,height .35s,opacity .25s;box-sizing:border-box}',
    '.ct-arr::after{content:"";position:absolute;right:-8px;border:5px solid transparent;border-left:8px solid var(--c4)}',
    '.ct-arr.down::after{bottom:-6px}.ct-arr.up::after{top:-6px}',
    '.ct-arr.ex{border-color:var(--bad);border-right:0}.ct-arr.ex::after{border-color:transparent;border-left-color:var(--bad)}',
    '.ct-arr.off{opacity:0}',
    '.ct-side{display:flex;flex-direction:column;gap:8px;min-width:0}',
    '.ct-box{border:1px solid var(--line);border-radius:6px;background:var(--surface);min-width:0}',
    '.ct-h{font-size:12px;font-weight:700;color:var(--muted);padding:3px 8px;border-bottom:1px solid var(--line)}',
    '.ct-vars{display:flex;flex-wrap:wrap;gap:8px;padding:6px 8px}',
    '.ct-g{transition:opacity .3s;min-width:0}.ct-g.off{opacity:.38}',
    '.ct-gt{font-size:12px;color:var(--muted);margin-bottom:2px}',
    '.ct-tb{border-collapse:collapse;font-size:13px}',
    '.ct-tb th,.ct-tb td{border:1px solid var(--line);padding:2px 7px;text-align:center;white-space:nowrap}',
    '.ct-tb th{font-weight:600;color:var(--muted);font-size:12.5px}',
    '.ct-tb td.v{font-family:var(--f-mono,ui-monospace,Consolas,monospace);min-width:2.6em;transition:background .35s;position:relative}',
    '.ct-tb td.chg{background:var(--c4-soft);font-weight:700;box-shadow:inset 0 0 0 2px var(--c4)}',
    '.ct-tb .at{background:var(--accent-soft);color:var(--accent)}',
    '.ct-tb td.pt{outline:2px solid var(--accent);outline-offset:-2px}',
    '.ct-tb td.pt::after{content:attr(data-pt);position:absolute;right:1px;top:-1px;font-size:12px;line-height:1;color:var(--accent);font-weight:700}',
    '.ct-stk{display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:5px 8px;font-size:13px}',
    '.ct-fr{border:1px solid var(--line);border-radius:4px;padding:1px 6px;color:var(--muted)}',
    '.ct-fr.top{border-color:var(--accent);color:var(--accent);font-weight:700;background:var(--accent-soft)}',
    '.ct-sep{color:var(--muted)}',
    '.ct-log{padding:5px 8px}.ct-log .ct-tb{width:auto;min-width:60%}.ct-log tr.hid td{border-color:transparent;color:transparent;background:none}.ct-log tr.last td{background:var(--c4-soft)}',
    '.ct-out{margin:0;padding:5px 8px;font-family:var(--f-mono,ui-monospace,Consolas,monospace);font-size:13.5px;line-height:1.5;white-space:pre-wrap;word-break:break-all;color:var(--ink)}',
    '.ct-new{background:var(--ok-soft);color:var(--ok);font-weight:700;border-radius:2px}',
    '.ct-empty{color:var(--muted);font-family:var(--f-body,sans-serif);font-size:12.5px}',
    '.ct-ln{display:inline-block;font-size:12px;font-weight:700;color:var(--accent);border:1px solid var(--accent);border-radius:3px;padding:0 4px;margin-right:5px;line-height:1.35}',
    '@media (max-width:600px){.ct{grid-template-columns:minmax(0,1fr);gap:8px}.ct-code{font-size:13px;--lh:21px}.ct-no{width:36px;padding-right:7px}}'
  ].join('');
  document.head.appendChild(css);

  /* ---------- 글자 색칠 (아주 간단한 낱말 구분) ---------- */
  var KW = {
    c: 'int char float double void return if else for while do switch case break continue default struct sizeof static const',
    java: 'class extends static int void return new if else for while switch case break continue default try catch finally throw public private protected super this boolean double char',
    py: 'def class return if elif else for in while break continue True False None and or not print range self'
  };
  var KWS = {};
  Object.keys(KW).forEach(function (k) { KWS[k] = {}; KW[k].split(' ').forEach(function (w) { KWS[k][w] = 1; }); });
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function paint(s, lang) {
    var re = lang === 'py' ? /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|([A-Za-z_]\w*)/g : /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|([A-Za-z_]\w*)/g;
    var out = '', last = 0, kw = KWS[lang], m;
    while ((m = re.exec(s))) {
      out += esc(s.slice(last, m.index)); last = m.index + m[0].length;
      if (m[1]) out += '<i class="ct-cm">' + esc(m[0]) + '</i>';
      else if (m[2]) out += '<i class="ct-str">' + esc(m[0]) + '</i>';
      else if (kw[m[3]]) out += '<b class="ct-kw">' + m[0] + '</b>';
      else out += esc(m[0]);
    }
    return out + esc(s.slice(last));
  }
  function lineHtml(s, lang, part) {
    var k = part ? s.indexOf(part) : -1;
    if (k < 0) return paint(s, lang);
    return paint(s.slice(0, k), lang) + '<mark class="ct-part">' + paint(part, lang) + '</mark>' + paint(s.slice(k + part.length), lang);
  }

  /* ---------- 단계 상태를 미리 계산 (draw(i) 는 i 만 보고 그린다) ---------- */
  function build(sc) {
    var vars = {}, out = '', log = [], stack = null, prevL = 0, S = [], keys = [];
    sc.steps.forEach(function (s) {
      var chg = {};
      if (s.v) Object.keys(s.v).forEach(function (k) { vars[k] = s.v[k]; chg[k] = 1; if (keys.indexOf(k) < 0) keys.push(k); });
      (s.del || []).forEach(function (k) { delete vars[k]; });
      var o0 = out.length;
      if (s.o) out += s.o;
      if (s.log) log = log.concat([s.log]);
      if (s.st) stack = s.st;
      var from = s.from !== undefined ? s.from : (prevL && s.l && s.l !== prevL && s.l !== prevL + 1 ? prevL : -1);
      S.push({ l: s.l, to: s.to || s.l, p: s.p, vars: JSON.parse(JSON.stringify(vars)), chg: chg, out: out, o0: s.o ? o0 : out.length,
        log: log.slice(), stack: stack, from: from, ex: s.ex, at: s.at, c: s.c, m: s.m });
      if (s.l) prevL = s.l;
    });
    return { S: S, keys: keys, maxLog: log.length, maxStack: Math.max.apply(null, S.map(function (x) { return x.stack ? x.stack.length : 0; }).concat([0])) };
  }

  function gkeys(g) {
    if (g.rows) { var r = []; g.rows.forEach(function (a) { g.cols.forEach(function (b) { r.push([a + '.' + b, b]); }); }); return r; }
    return g.k.map(function (k) { return typeof k === 'string' ? [k, k] : k; });
  }
  function groupHtml(g) {
    var h = '<div class="ct-g">' + (g.t ? '<div class="ct-gt">' + g.t + '</div>' : '') + '<table class="ct-tb">';
    if (g.rows) {
      h += '<tr><th></th>' + g.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>' +
        g.rows.map(function (r) { return '<tr><th data-row="' + esc(r) + '">' + esc(r) + '</th>' + g.cols.map(function (c) { return '<td class="v" data-k="' + esc(r + '.' + c) + '"></td>'; }).join('') + '</tr>'; }).join('');
    } else if (g.row) {
      var ks = gkeys(g);
      h += '<tr>' + ks.map(function (k) { return '<th>' + esc(k[1]) + '</th>'; }).join('') + '</tr><tr>' + ks.map(function (k) { return '<td class="v" data-k="' + esc(k[0]) + '"></td>'; }).join('') + '</tr>';
    } else {
      h += gkeys(g).map(function (k) { return '<tr><th>' + esc(k[1]) + '</th><td class="v" data-k="' + esc(k[0]) + '"></td></tr>'; }).join('');
    }
    return h + '</table></div>';
  }

  function render(stage, sc) {
    var B = build(sc), lang = sc.lang;
    var groups = sc.groups || [{ t: '', k: B.keys }];
    var maxOut = Math.max.apply(null, B.S.map(function (x) { return x.out.split('\n').length; }));
    stage.innerHTML = '<div class="ct">' +
      '<div class="ct-code" aria-label="코드">' + '<div class="ct-arr off"></div>' +
      sc.code.map(function (s, k) { return '<div class="ct-l"><span class="ct-no">' + (k + 1) + '</span><code class="ct-t">' + paint(s, lang) + '</code></div>'; }).join('') + '</div>' +
      '<div class="ct-side">' +
      (B.maxStack ? '<div class="ct-box"><div class="ct-h">호출 순서 (지금 실행 중인 곳은 맨 오른쪽)</div><div class="ct-stk" style="min-height:' + (B.maxStack > 3 ? 52 : 28) + 'px"></div></div>' : '') +
      (B.keys.length ? '<div class="ct-box"><div class="ct-h">변수 (바뀐 칸은 노란 테두리)</div><div class="ct-vars">' + groups.map(groupHtml).join('') + '</div></div>' : '') +
      (sc.log ? '<div class="ct-box"><div class="ct-h">' + (sc.log.t || '흔적 표') + '</div><div class="ct-log"><table class="ct-tb"><tr>' + sc.log.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>' +
        Array.apply(null, Array(B.maxLog)).map(function () { return '<tr>' + sc.log.cols.map(function () { return '<td class="v"></td>'; }).join('') + '</tr>'; }).join('') + '</table></div></div>' : '') +
      '<div class="ct-box"><div class="ct-h">출력</div><pre class="ct-out" style="min-height:' + (maxOut * 1.5).toFixed(1) + 'em"></pre></div>' +
      '</div></div>';
    var lines = [].slice.call(stage.querySelectorAll('.ct-l')), arr = stage.querySelector('.ct-arr');
    var cells = [].slice.call(stage.querySelectorAll('.ct-vars td[data-k]')), gEls = [].slice.call(stage.querySelectorAll('.ct-g'));
    var rowHs = [].slice.call(stage.querySelectorAll('.ct-vars th[data-row]'));
    var stk = stage.querySelector('.ct-stk'), out = stage.querySelector('.ct-out');
    var logRows = [].slice.call(stage.querySelectorAll('.ct-log tr')).slice(1);
    var ptrs = sc.ptrs || [];
    var marks = []; B.S.forEach(function (x, k) { if (x.m) marks.push(k); });
    var lastPart = -1;
    return {
      n: B.S.length, marks: marks.length ? marks : null, jump: sc.jump || '다음 반복 ▶',
      draw: function (i) {
        var s = B.S[i];
        // 코드 줄
        if (lastPart >= 0) { lines[lastPart].querySelector('.ct-t').innerHTML = paint(sc.code[lastPart], lang); lastPart = -1; }
        lines.forEach(function (e, k) { e.classList.toggle('cur', s.l > 0 && k + 1 >= s.l && k + 1 <= s.to); });
        if (s.p && s.l) { lines[s.l - 1].querySelector('.ct-t').innerHTML = lineHtml(sc.code[s.l - 1], lang, s.p); lastPart = s.l - 1; }
        // 점프 화살표 (줄 높이는 CSS 변수 --lh 로 고정이라 재지 않고 계산)
        if (s.from > 0 && s.l > 0 && s.from !== s.l) {
          var a = Math.min(s.from, s.l), b = Math.max(s.from, s.l);
          arr.style.top = 'calc(6px + var(--lh) * ' + (a - 0.5) + ')';
          arr.style.height = 'calc(var(--lh) * ' + (b - a) + ')';
          arr.className = 'ct-arr ' + (s.l > s.from ? 'down' : 'up') + (s.ex ? ' ex' : '');
        } else arr.className = arr.className.replace(/\s*\boff\b/, '') + ' off';
        // 변수
        cells.forEach(function (td) {
          var k = td.dataset.k, has = Object.prototype.hasOwnProperty.call(s.vars, k);
          td.textContent = has ? s.vars[k] : '';
          td.classList.toggle('chg', !!s.chg[k] && has);
          td.classList.remove('pt'); td.removeAttribute('data-pt');
        });
        ptrs.forEach(function (p) {
          var v = s.vars[p]; if (typeof v !== 'string' || v.charAt(0) !== '→') return;
          cells.forEach(function (td) { if (td.dataset.k === v.slice(1)) { td.classList.add('pt'); td.setAttribute('data-pt', p); } });
        });
        gEls.forEach(function (g) {
          var any = [].some.call(g.querySelectorAll('td[data-k]'), function (td) { return Object.prototype.hasOwnProperty.call(s.vars, td.dataset.k); });
          g.classList.toggle('off', !any);
        });
        rowHs.forEach(function (th) { th.classList.toggle('at', th.dataset.row === s.at); });
        // 호출 순서
        if (stk) stk.innerHTML = (s.stack || []).map(function (f, k, A) { return '<span class="ct-fr' + (k === A.length - 1 ? ' top' : '') + '">' + esc(f) + '</span>'; }).join('<span class="ct-sep">→</span>');
        // 흔적 표
        logRows.forEach(function (tr, k) {
          var r = s.log[k];
          tr.classList.toggle('hid', !r); tr.classList.toggle('last', !!r && k === s.log.length - 1 && s.log.length > (i ? B.S[i - 1].log.length : 0));
          [].forEach.call(tr.children, function (td, c) { td.textContent = r ? r[c] : ' '; });
        });
        // 출력
        out.innerHTML = s.out ? esc(s.out.slice(0, s.o0)) + (s.out.length > s.o0 ? '<span class="ct-new">' + esc(s.out.slice(s.o0)) + '</span>' : '') : '<span class="ct-empty">(아직 출력 없음)</span>';
        return (s.l ? '<span class="ct-ln">' + s.l + (s.to > s.l ? '~' + s.to : '') + '줄</span>' : '') + s.c;
      }
    };
  }

  function card(title, scenes) {
    var def = {
      title: title, badge: '코드 따라가기', speed: 1900,
      init: function (stage, mode) {
        var sc = scenes[0];
        scenes.forEach(function (x) { if (x.id === mode) sc = x; });
        return render(stage, sc);
      }
    };
    if (scenes.length > 1) def.modes = scenes.map(function (x) { return [x.id, x.label]; });
    return def;
  }

  /* =====================================================================
     장면 데이터
     ===================================================================== */
  var SC = {};

  /* ---------- s3-3 데이터 타입 · 변수: 코드 읽기 첫걸음 ---------- */
  SC.first = [
    { id: 'asg', label: '변수·대입', lang: 'c',
      code: ['int a = 5;', 'int b = a + 2;', 'a = a * 3;', 'printf("%d %d", a, b);'],
      steps: [
        { l: 1, v: { a: 5 }, c: '<b>a</b> 라는 칸(변수)을 만들고 5 를 넣습니다. int 는 "정수를 담는 칸" 이라는 뜻입니다.' },
        { l: 2, v: { b: 7 }, c: '오른쪽 <b>a + 2</b> 를 먼저 계산(5 + 2 = 7)한 뒤, 왼쪽 b 칸에 넣습니다.' },
        { l: 3, v: { a: 15 }, c: '<b>=</b> 는 "같다" 가 아니라 "오른쪽을 계산해 왼쪽 칸에 넣기" 입니다. a * 3 = 15 를 a 에 다시 넣고, b 는 그대로 7.' },
        { l: 4, o: '15 7', c: '<b>%d</b> 자리에 뒤의 a, b 가 순서대로 들어가 <b>15 7</b> 이 찍힙니다.' }
      ] },
    { id: 'if', label: 'if', lang: 'c',
      code: ['int n = 7;', 'if (n % 2 == 1)', '    printf("odd");', 'else', '    printf("even");', 'printf("!");'],
      steps: [
        { l: 1, v: { n: 7 }, c: 'n = 7 로 시작합니다.' },
        { l: 2, p: 'n % 2 == 1', c: '조건을 계산합니다: 7 % 2 는 나머지 1 → 1 == 1 → <b>참</b>. 참이면 바로 아래 줄로 갑니다.' },
        { l: 3, o: 'odd', c: '참일 때의 줄: "odd" 출력.' },
        { l: 6, o: '!', c: '참이었으니 <b>else 쪽(4~5줄)은 건너뜁니다</b>. if 가 끝난 다음 줄로 가서 "!". 결과 <b>odd!</b>' }
      ] },
    { id: 'for', label: 'for', lang: 'c',
      code: ['for (int i = 0; i < 2; i++)', '    printf("%d ", i);', 'printf("end");'],
      steps: [
        { l: 1, p: 'int i = 0', v: { i: 0 }, c: 'for 의 첫 칸 <b>i = 0</b> 은 처음 한 번만. 이어서 조건 0 < 2 → 참이라 몸통으로.' },
        { l: 2, o: '0 ', m: 1, c: '몸통: i 값 0 을 출력합니다.' },
        { l: 1, p: 'i++', v: { i: 1 }, c: '몸통이 끝나면 위로 돌아가 <b>i++</b> → 1. 조건 1 < 2 참 → 다시 몸통.' },
        { l: 2, o: '1 ', m: 1, c: '1 을 출력합니다.' },
        { l: 1, p: 'i++', v: { i: 2 }, c: 'i++ → 2. 조건 2 < 2 는 <b>거짓</b> → for 를 빠져나갑니다.' },
        { l: 3, o: 'end', del: ['i'], c: 'for 다음 줄. 결과 <b>0 1 end</b>. 몸통은 2 번 돌았고, for 안에서 만든 i 칸은 for 가 끝나면 사라집니다.' }
      ] },
    { id: 'fn', label: '함수·return', lang: 'c',
      code: ['int twice(int x) {', '    return x * 2;', '}', 'int main(void) {', '    int r = twice(4);', '    printf("%d", r);', '}'],
      steps: [
        { l: 4, st: ['main'], c: '프로그램은 언제나 <b>main</b> 부터 시작합니다. 위의 twice 는 불릴 때만 실행됩니다.' },
        { l: 5, p: 'twice(4)', c: '<b>twice(4)</b> 를 부릅니다(호출). 4 를 들고 1줄로 점프합니다.' },
        { l: 1, v: { x: 4 }, st: ['main', 'twice(4)'], c: '받은 4 가 x 칸에 들어갑니다.' },
        { l: 2, c: 'x * 2 = 8 을 <b>return</b>: 이 값을 들고 부른 곳(5줄)으로 돌아갑니다.' },
        { l: 5, v: { r: 8 }, del: ['x'], st: ['main'], c: 'twice(4) 자리가 8 로 바뀌어 r = 8. 함수가 끝나면 x 칸은 사라집니다.' },
        { l: 6, o: '8', c: '출력 <b>8</b>.' }
      ] },
    { id: 'printf', label: 'printf', lang: 'c',
      code: ['int a = 2, b = 3;', 'printf("%d+%d=%d\\n", a, b, a + b);', 'printf("%d%d", a, b);'],
      steps: [
        { l: 1, v: { a: 2, b: 3 }, c: 'a = 2, b = 3.' },
        { l: 2, p: '"%d+%d=%d\\n"', o: '2+3=5\n', c: '따옴표 안은 그대로 찍고, <b>%d</b> 자리마다 뒤의 값을 순서대로(2, 3, 5) 넣습니다. <b>\\n</b> 은 줄바꿈.' },
        { l: 3, o: '23', c: '%d%d 사이에 공백이 없으니 <b>23</b> 으로 붙어 나옵니다. 띄어 쓰려면 "%d %d".' }
      ] },
    { id: 'print', label: 'Python print', lang: 'py',
      code: ['x = 4', 'print("x =", x)', 'print(x, x * 2, sep=",")', 'print(x, end=" ")', 'print("end")'],
      steps: [
        { l: 1, v: { x: 4 }, c: 'Python 은 int 같은 타입을 적지 않고(선언 없이) 바로 x = 4.' },
        { l: 2, o: 'x = 4\n', c: 'print 는 값 사이에 <b>공백 하나</b>를 넣고, 끝에 <b>줄바꿈</b>을 붙입니다.' },
        { l: 3, p: 'sep=","', o: '4,8\n', c: '<b>sep</b> 는 값 사이에 넣을 글자: 공백 대신 쉼표 → 4,8' },
        { l: 4, p: 'end=" "', o: '4 ', c: '<b>end</b> 는 끝에 붙일 글자: 줄바꿈 대신 공백 → 다음 출력이 같은 줄에 이어집니다.' },
        { l: 5, o: 'end\n', c: '같은 줄에 이어서 "end". 결과 세 줄: x = 4 / 4,8 / 4 end' }
      ] }
  ];

  /* ---------- s3-9 C ---------- */
  SC.c = [
    { id: 'for', label: 'for 합계', lang: 'c', log: { t: '흔적 표 (몸통이 끝날 때마다)', cols: ['i', 's'] },
      code: ['int i, s = 0;', 'for (i = 1; i <= 4; i++) {', '    s += i;', '}', 'printf("%d %d", i, s);'],
      steps: [
        { l: 1, v: { i: '?', s: 0 }, c: '칸 두 개를 만듭니다. s 는 0, i 는 아직 정해진 값이 없습니다(?).' },
        { l: 2, p: 'i = 1', v: { i: 1 }, c: 'for 의 첫 칸 <b>i = 1</b> 은 맨 처음 <b>한 번만</b> 실행합니다. 조건 1 <= 4 참 → 몸통으로.' },
        { l: 3, v: { s: 1 }, m: 1, log: [1, 1], c: 's += i 는 s = s + i. 0 + 1 = <b>1</b>.' },
        { l: 2, p: 'i++', v: { i: 2 }, c: '몸통 끝 → 위로 돌아가 <b>i++</b> → 2. 조건 2 <= 4 참 → 다시 몸통.' },
        { l: 3, v: { s: 3 }, m: 1, log: [2, 3], c: 's = 1 + 2 = 3.' },
        { l: 2, p: 'i++', v: { i: 3 }, c: 'i++ → 3. 3 <= 4 참.' },
        { l: 3, v: { s: 6 }, m: 1, log: [3, 6], c: 's = 3 + 3 = 6.' },
        { l: 2, p: 'i++', v: { i: 4 }, c: 'i++ → 4. 4 <= 4 도 <b>참</b> (같아도 참).' },
        { l: 3, v: { s: 10 }, m: 1, log: [4, 10], c: 's = 6 + 4 = 10.' },
        { l: 2, p: 'i++', v: { i: 5 }, c: 'i++ → 5. 5 <= 4 → <b>거짓</b>. for 를 빠져나가 5줄로.' },
        { l: 5, o: '5 10', c: '출력 <b>5 10</b>. 끝난 뒤 i 는 4 가 아니라 <b>5</b>(조건이 거짓이 된 값). 시험 단골 함정입니다.' }
      ] },
    { id: 'sw', label: 'switch', lang: 'c',
      code: ['int n = 3, r = 0;', 'switch (n) {', 'case 1: r += 1;', 'case 3: r += 3;', 'case 5: r += 5; break;', 'case 7: r += 7;', 'default: r += 100;', '}', 'printf("%d", r);'],
      steps: [
        { l: 1, v: { n: 3, r: 0 }, c: 'n = 3, r = 0 으로 시작합니다.' },
        { l: 2, p: 'switch (n)', c: 'switch 는 n 의 값(3)과 <b>같은 case 로 바로 점프</b>합니다. case 1 부터 차례로 보는 게 아닙니다.' },
        { l: 4, p: 'r += 3', v: { r: 3 }, c: '<b>case 3</b> 에서 시작: r = 0 + 3 = 3. (case 1 은 실행 안 됨)' },
        { l: 5, p: 'r += 5', v: { r: 8 }, c: 'case 3 끝에 <b>break 가 없어서</b> 아래 case 5 로 그대로 흘러내립니다(fall-through). r = 3 + 5 = 8.' },
        { l: 5, p: 'break', c: '<b>break</b> 를 만나 switch 를 바로 빠져나갑니다. case 7, default 는 실행하지 않습니다.' },
        { l: 9, o: '8', c: '출력 <b>8</b>. 만약 5줄에 break 가 없었다면 case 7(+7), default(+100)까지 흘러 115 가 됩니다.' }
      ] },
    { id: 'inf', label: '빈 조건 for', lang: 'c', log: { t: '흔적 표 (s 에 더할 때마다)', cols: ['i', 's'] },
      code: ['int i, s = 0;', 'for (i = 2; ; i += 4) {', '    if (i > 12) break;', '    s += i;', '}', 'printf("%d %d", i, s);'],
      steps: [
        { l: 1, v: { i: '?', s: 0 }, c: 's = 0, i 는 아직 값 없음.' },
        { l: 2, p: 'i = 2', v: { i: 2 }, c: 'i = 2 로 시작. 가운데 조건 칸이 <b>비어 있으면 늘 참</b>입니다. 그래서 끝내는 건 몸통 안의 break 뿐.' },
        { l: 3, p: 'i > 12', m: 1, c: '2 > 12 → 거짓. break 하지 않고 다음 줄로.' },
        { l: 4, v: { s: 2 }, log: [2, 2], c: 's = 0 + 2 = 2.' },
        { l: 2, p: 'i += 4', v: { i: 6 }, c: '위로 돌아가 i += 4 → 6. 조건 칸이 비었으니 검사 없이 몸통으로.' },
        { l: 3, p: 'i > 12', m: 1, c: '6 > 12 → 거짓.' },
        { l: 4, v: { s: 8 }, log: [6, 8], c: 's = 2 + 6 = 8.' },
        { l: 2, p: 'i += 4', v: { i: 10 }, c: 'i += 4 → 10.' },
        { l: 3, p: 'i > 12', m: 1, c: '10 > 12 → 거짓.' },
        { l: 4, v: { s: 18 }, log: [10, 18], c: 's = 8 + 10 = 18.' },
        { l: 2, p: 'i += 4', v: { i: 14 }, c: 'i += 4 → 14.' },
        { l: 3, p: 'i > 12', m: 1, c: '14 > 12 → <b>참</b>! 이번엔 break 를 실행합니다.' },
        { l: 3, p: 'break', c: '<b>break</b>: for 를 바로 빠져나갑니다. 4줄 s += i 는 이번엔 실행되지 않습니다.' },
        { l: 6, o: '14 18', c: '출력 <b>14 18</b>. i 는 break 순간의 값 14, s = 2 + 6 + 10 = 18.' }
      ] },
    { id: 'pp', label: '*p++', lang: 'c', ptrs: ['p'],
      groups: [{ t: '배열 a', row: 1, k: ['a[0]', 'a[1]', 'a[2]', 'a[3]'] }, { t: '', k: ['p', 's'] }],
      code: ['int a[4] = {3, 6, 9, 12};', 'int *p = a;', 'int s = *p++;', 's += *p++;', 's += *p;', 'printf("%d %d", s, *p);'],
      steps: [
        { l: 1, v: { 'a[0]': 3, 'a[1]': 6, 'a[2]': 9, 'a[3]': 12 }, c: '배열 a 에 3, 6, 9, 12 가 나란히 들어갑니다.' },
        { l: 2, v: { p: '→a[0]' }, c: '배열 이름 a 는 첫 칸의 주소입니다. 그래서 p 는 <b>a[0]</b> 을 가리킵니다.' },
        { l: 3, p: '*p', v: { s: 3 }, c: '<b>*p++</b> 는 두 번에 나눠 읽습니다. 먼저 지금 가리키는 값 *p(= 3)를 꺼내 s 에 넣고…' },
        { l: 3, p: 'p++', v: { p: '→a[1]' }, c: '…그다음 <b>p 를 한 칸 옮깁니다</b>(뒤에 붙은 ++). 값 3 이 4 가 되는 게 아니라 주소가 한 칸 갑니다.' },
        { l: 4, p: '*p', v: { s: 9 }, c: '이번 *p 는 a[1] = 6. s = 3 + 6 = 9.' },
        { l: 4, p: 'p++', v: { p: '→a[2]' }, c: '다시 p 를 한 칸: 이제 a[2] 를 가리킵니다.' },
        { l: 5, p: '*p', v: { s: 18 }, c: '++ 가 없으니 p 는 그대로. s = 9 + 9 = 18.' },
        { l: 6, o: '18 9', c: '출력 <b>18 9</b>. 배열 값은 하나도 안 바뀌었고, 바뀐 것은 p(가리키는 칸)와 s 뿐입니다.' }
      ] },
    { id: 'st', label: '구조체 배열', lang: 'c',
      groups: [{ t: '구조체 배열 g', rows: ['g[0]', 'g[1]', 'g[2]'], cols: ['n', 's'] }, { t: '변수', k: ['i', 't'] }],
      code: ['struct P { char n; int s; };', 'struct P g[3] = {', "  {'A', 70}, {'B', 85}, {'C', 60}", '};', 'int i, t = 0;', 'for (i = 0; i < 3; i++)', '    if (g[i].s >= 65) t += g[i].s;', 'printf("%d", t);'],
      steps: [
        { l: 1, c: 'struct P 는 <b>틀(설계도)</b>만 정합니다: 글자 n 하나 + 정수 s 하나. 아직 칸은 생기지 않습니다.' },
        { l: 2, to: 4, v: { 'g[0].n': "'A'", 'g[0].s': 70, 'g[1].n': "'B'", 'g[1].s': 85, 'g[2].n': "'C'", 'g[2].s': 60 }, c: '틀 P 로 칸 3개짜리 배열 g 를 만들고, 중괄호 값을 차례로 채웁니다. g[0] = {A, 70} …' },
        { l: 5, v: { i: '?', t: 0 }, c: 't = 0 에서 시작.' },
        { l: 6, p: 'i = 0', v: { i: 0 }, c: 'i = 0. 조건 0 < 3 참.' },
        { l: 7, p: 'g[i].s >= 65', at: 'g[0]', m: 1, c: '<b>g[i].s</b> 는 "i 번째 구조체의 s 칸" → g[0].s = 70. 70 >= 65 참.' },
        { l: 7, p: 't += g[i].s', at: 'g[0]', v: { t: 70 }, c: 't = 0 + 70 = 70.' },
        { l: 6, p: 'i++', v: { i: 1 }, c: 'i++ → 1. 1 < 3 참.' },
        { l: 7, p: 'g[i].s >= 65', at: 'g[1]', m: 1, c: 'g[1].s = 85. 85 >= 65 참.' },
        { l: 7, p: 't += g[i].s', at: 'g[1]', v: { t: 155 }, c: 't = 70 + 85 = 155.' },
        { l: 6, p: 'i++', v: { i: 2 }, c: 'i++ → 2. 2 < 3 참.' },
        { l: 7, p: 'g[i].s >= 65', at: 'g[2]', m: 1, c: 'g[2].s = 60. 60 >= 65 <b>거짓</b> → t 에 더하지 않습니다.' },
        { l: 6, p: 'i++', v: { i: 3 }, c: 'i++ → 3. 3 < 3 거짓 → for 끝.' },
        { l: 8, o: '155', c: '출력 <b>155</b> (70 + 85). 점(.)은 "구조체 안의 칸" 을 고르는 기호입니다.' }
      ] }
  ];

  /* ---------- s3-12 Java ---------- */
  SC.java = [
    { id: 'st', label: '생성자·static', lang: 'java', jump: '다음 new ▶',
      groups: [{ t: 'static: 클래스에 1칸 (공유)', k: [['Cup.total', 'total']] }, { t: '객체 ① (a)', k: [['a.my', 'my']] }, { t: '객체 ② (b)', k: [['b.my', 'my']] }, { t: '객체 ③ (c)', k: [['c.my', 'my']] }],
      code: ['class Cup {', '  static int total = 10;', '  int my = 0;', '  Cup() {', '    total++;', '    my++;', '  }', '}', '// main 안', 'Cup a = new Cup();', 'Cup b = new Cup();', 'Cup c = new Cup();', 'System.out.print(a.my + " ");', 'System.out.print(Cup.total + " " + c.my);'],
      steps: [
        { l: 2, v: { 'Cup.total': 10 }, st: ['main'], c: '<b>static</b> 변수 total 은 클래스에 딱 <b>한 칸</b>. 객체를 만들기 전부터 10 으로 있습니다.' },
        { l: 10, p: 'new Cup()', m: 1, v: { 'a.my': 0 }, from: -1, c: '<b>new</b> 는 새 객체 상자를 만듭니다. 상자마다 my 칸이 <b>따로</b> 생기고 0 으로 시작합니다.' },
        { l: 4, st: ['main', 'Cup() 생성자'], c: '<b>생성자</b> Cup() 으로 점프. 생성자는 new 할 때마다 자동으로 한 번 실행됩니다.' },
        { l: 5, v: { 'Cup.total': 11 }, c: 'total++ → 11. 공유 칸이라 하나뿐인 칸이 올라갑니다.' },
        { l: 6, v: { 'a.my': 1 }, c: 'my++ → <b>이 객체(①)의</b> my 만 1.' },
        { l: 10, p: 'Cup a', st: ['main'], c: '생성자가 끝나면 돌아와서 변수 a 가 객체 ① 을 가리킵니다.' },
        { l: 11, p: 'new Cup()', m: 1, v: { 'b.my': 0 }, c: '두 번째 new: 새 상자 ②, 그 안의 my 는 다시 0 부터.' },
        { l: 4, st: ['main', 'Cup() 생성자'], c: '생성자 다시 실행.' },
        { l: 5, v: { 'Cup.total': 12 }, c: 'total++ → 12. 같은 공유 칸이 계속 올라갑니다.' },
        { l: 6, v: { 'b.my': 1 }, c: '객체 ② 의 my 만 1. 객체 ① 의 my 는 그대로 1.' },
        { l: 11, p: 'Cup b', st: ['main'], c: 'b 가 객체 ② 를 가리킵니다.' },
        { l: 12, p: 'new Cup()', m: 1, v: { 'c.my': 0 }, c: '세 번째 new: 상자 ③.' },
        { l: 4, st: ['main', 'Cup() 생성자'], c: '생성자 실행.' },
        { l: 5, v: { 'Cup.total': 13 }, c: 'total++ → 13.' },
        { l: 6, v: { 'c.my': 1 }, c: '객체 ③ 의 my → 1.' },
        { l: 12, p: 'Cup c', st: ['main'], c: 'c 가 객체 ③ 을 가리킵니다.' },
        { l: 13, o: '1 ', c: 'a.my 는 객체 ① 의 칸 → 1.' },
        { l: 14, o: '13 1', c: '출력 <b>1 13 1</b>. static total 은 셋이 같이 쓰는 칸이라 3번 올라 13, my 는 객체마다 따로라 모두 1.' }
      ] },
    { id: 'ov', label: '오버라이딩', lang: 'java',
      groups: [{ t: '변수', k: ['o', ['ret', '돌려준 값']] }],
      code: ['class A {', '  int f() { return 2; }', '  int g() { return f() + 10; }', '}', 'class B extends A {', '  int f() { return 7; }', '}', '// main 안', 'A o = new B();', 'System.out.print(o.g());'],
      steps: [
        { l: 9, v: { o: 'B 객체' }, st: ['main'], c: '변수 타입은 A 지만 실제로 만든 상자는 <b>new B()</b>. 어느 f() 를 쓸지는 이 <b>실제 상자</b>가 정합니다.' },
        { l: 10, p: 'o.g()', c: 'o.g() 호출. B 에는 g() 가 없으니 <b>부모 A 에서 물려받은 g()</b> 를 씁니다.' },
        { l: 3, p: 'int g()', st: ['main', 'g() ─ A 에서 물려받음'], c: 'A 의 g() 안으로 들어왔습니다.' },
        { l: 3, p: 'f()', c: 'g() 안에서 f() 를 부릅니다. 여기가 A 안이라도 지금 객체는 B → <b>B 의 f()</b> 로 갑니다(오버라이딩).' },
        { l: 6, v: { ret: 7 }, st: ['main', 'g() ─ A 에서 물려받음', 'f() ─ B 것'], c: 'B 의 f() 가 <b>7</b> 을 돌려줍니다. A 의 f() (2) 는 쓰이지 않습니다.' },
        { l: 3, p: 'f() + 10', v: { ret: 17 }, st: ['main', 'g() ─ A 에서 물려받음'], c: 'g() 로 돌아와 7 + 10 = 17 을 돌려줍니다.' },
        { l: 10, o: '17', st: ['main'], c: '출력 <b>17</b>. 부모 메서드 안에서 부른 f() 도 실제 객체(B)의 f() 입니다. A 것이었다면 12.' }
      ] },
    { id: 'sp', label: 'super.f()', lang: 'java',
      groups: [{ t: '변수', k: ['o'] }],
      code: ['class A {', '  void f() { System.out.print("x"); }', '  void g() {', '    f();', '    System.out.print("y");', '  }', '}', 'class B extends A {', '  void f() {', '    System.out.print("z");', '    super.f();', '  }', '}', '// main 안', 'A o = new B();', 'o.g();'],
      steps: [
        { l: 15, v: { o: 'B 객체' }, st: ['main'], c: '실제 상자는 B 객체입니다.' },
        { l: 16, c: 'o.g(): B 에는 g() 가 없으니 부모 A 의 g() 로 갑니다.' },
        { l: 4, st: ['main', 'g() ─ A'], c: 'A 의 g() 첫 줄 f(): 실제 객체가 B 라서 <b>B 의 f()</b> 로 갑니다.' },
        { l: 10, st: ['main', 'g() ─ A', 'f() ─ B'], c: 'B 의 f() 안: 먼저 "z" 출력.', o: 'z' },
        { l: 11, p: 'super.f()', c: '<b>super.f()</b> = "부모(A)의 f() 를 일부러 부른다". 이번엔 A 의 f() 로 갑니다.' },
        { l: 2, o: 'x', st: ['main', 'g() ─ A', 'f() ─ B', 'f() ─ A (super)'], c: 'A 의 f(): "x" 출력.' },
        { l: 5, o: 'y', st: ['main', 'g() ─ A'], c: 'A 의 f() → B 의 f() 가 차례로 끝나고 g() 로 돌아와 다음 줄: "y".' },
        { l: 16, st: ['main'], c: '출력 <b>zxy</b>. 순서: 자식 f() → super 로 부모 f() → g() 의 나머지.' }
      ] },
    { id: 'ex', label: 'try·catch', lang: 'java',
      code: ['int x = 0;', 'try {', '  System.out.print("P");', '  x = 8 / x;', '  System.out.print("Q");', '} catch (ArithmeticException e) {', '  System.out.print("R");', '} finally {', '  System.out.print("S");', '}', 'System.out.print("T");'],
      steps: [
        { l: 1, v: { x: 0 }, c: 'x = 0.' },
        { l: 2, c: '<b>try</b> 블록 시작: 이 안에서 예외가 나면 남은 줄을 버리고 catch 로 갑니다.' },
        { l: 3, o: 'P', c: '"P" 출력.' },
        { l: 4, p: '8 / x', c: '8 / 0 → 정수를 0 으로 나눔 → <b>ArithmeticException</b> 예외 발생! x 에는 값이 들어가지 못합니다.' },
        { l: 6, ex: 1, p: 'catch (ArithmeticException e)', c: 'try 의 나머지(5줄 "Q")는 <b>건너뛰고</b> 예외 종류가 맞는 catch 로 점프.' },
        { l: 7, o: 'R', c: 'catch 안: "R" 출력.' },
        { l: 9, o: 'S', c: '<b>finally</b> 는 예외가 나든 안 나든 <b>항상</b> 실행: "S".' },
        { l: 11, o: 'T', c: '예외를 catch 가 처리했으니 프로그램은 계속: "T". 결과 <b>PRST</b> (Q 없음).' }
      ] }
  ];

  /* ---------- s3-13 Python ---------- */
  SC.py = [
    { id: 'wh', label: 'while·continue·break', lang: 'py', log: { t: '흔적 표 (n 마다 한 일)', cols: ['n', '한 일'] },
      code: ['n = 0', 'while True:', '    n += 1', '    if n % 3 == 0:', '        continue', '    if n > 5:', '        break', '    print(n)'],
      steps: [
        { l: 1, v: { n: 0 }, c: 'n = 0.' },
        { l: 2, c: '<b>while True</b>: 조건이 늘 참 → 끝없이 돕니다. 끝내는 것은 안쪽 <b>break</b> 뿐.' },
        { l: 3, v: { n: 1 }, m: 1, c: 'n = 1.' },
        { l: 4, p: 'n % 3 == 0', c: '1 % 3 = 1 → 거짓.' },
        { l: 6, p: 'n > 5', c: '1 > 5 → 거짓.' },
        { l: 8, o: '1\n', log: [1, '출력'], c: '1 출력 (print 는 끝에 줄바꿈).' },
        { l: 3, v: { n: 2 }, m: 1, c: '맨 아래까지 왔으니 while 로 돌아가(늘 참) n = 2.' },
        { l: 4, p: 'n % 3 == 0', c: '2 % 3 = 2 → 거짓.' },
        { l: 6, p: 'n > 5', c: '2 > 5 → 거짓.' },
        { l: 8, o: '2\n', log: [2, '출력'], c: '2 출력.' },
        { l: 3, v: { n: 3 }, m: 1, c: 'n = 3.' },
        { l: 4, p: 'n % 3 == 0', c: '3 % 3 = 0 → <b>참</b>.' },
        { l: 5, log: [3, 'continue'], c: '<b>continue</b>: 아래 줄(6~8)을 건너뛰고 바로 while 처음으로. 3 은 출력 안 됨.' },
        { l: 3, v: { n: 4 }, m: 1, c: 'n = 4.' },
        { l: 4, p: 'n % 3 == 0', c: '4 % 3 = 1 → 거짓.' },
        { l: 6, p: 'n > 5', c: '4 > 5 → 거짓.' },
        { l: 8, o: '4\n', log: [4, '출력'], c: '4 출력.' },
        { l: 3, v: { n: 5 }, m: 1, c: 'n = 5.' },
        { l: 4, p: 'n % 3 == 0', c: '5 % 3 = 2 → 거짓.' },
        { l: 6, p: 'n > 5', c: '5 > 5 → 거짓 (같으면 크지 않음).' },
        { l: 8, o: '5\n', log: [5, '출력'], c: '5 출력.' },
        { l: 3, v: { n: 6 }, m: 1, c: 'n = 6.' },
        { l: 4, p: 'n % 3 == 0', c: '6 % 3 = 0 → 참.' },
        { l: 5, log: [6, 'continue'], c: 'continue → 6 도 출력 안 됨. 그리고 <b>n > 5 검사까지 가지도 않았습니다</b>.' },
        { l: 3, v: { n: 7 }, m: 1, c: 'n = 7.' },
        { l: 4, p: 'n % 3 == 0', c: '7 % 3 = 1 → 거짓.' },
        { l: 6, p: 'n > 5', c: '7 > 5 → <b>참</b>.' },
        { l: 7, log: [7, 'break'], c: '<b>break</b>: while 을 완전히 빠져나갑니다. 7 은 출력 안 됨.' },
        { l: 0, c: '결과: 1, 2, 4, 5 가 <b>한 줄에 하나씩</b>. continue 는 "이번 회만 건너뛰기", break 는 "반복 끝내기".' }
      ] },
    { id: 'fn', label: 'def·range', lang: 'py', log: { t: '흔적 표', cols: ['i', 's'] },
      groups: [{ t: 'total() 안 (지역 변수)', k: ['n', 's', 'i'] }, { t: '바깥', k: ['r'] }],
      code: ['def total(n):', '    s = 0', '    for i in range(n + 1):', '        s += i', '    return s', '', 'r = total(4)', 'print(r)'],
      steps: [
        { l: 1, to: 5, st: ['바깥'], c: '<b>def</b> 는 함수를 <b>정의만</b> 합니다. 몸통(2~5줄)은 지금 실행하지 않고 건너뜁니다.' },
        { l: 7, p: 'total(4)', c: '여기서 total(4) 를 <b>부릅니다</b>. 4 를 들고 1줄로.' },
        { l: 1, v: { n: 4 }, st: ['바깥', 'total(4)'], c: '받은 4 가 n 에 들어갑니다.' },
        { l: 2, v: { s: 0 }, c: 's = 0.' },
        { l: 3, p: 'range(n + 1)', c: 'range(4 + 1) = range(5) → <b>0, 1, 2, 3, 4</b>. 끝 수 5 는 안 들어갑니다.' },
        { l: 3, p: 'i', v: { i: 0 }, m: 1, c: 'i = 0 (range 의 첫 수).' },
        { l: 4, v: { s: 0 }, log: [0, 0], c: 's = 0 + 0 = 0.' },
        { l: 3, p: 'i', v: { i: 1 }, m: 1, c: '다음 수 i = 1.' },
        { l: 4, v: { s: 1 }, log: [1, 1], c: 's = 0 + 1 = 1.' },
        { l: 3, p: 'i', v: { i: 2 }, m: 1, c: 'i = 2.' },
        { l: 4, v: { s: 3 }, log: [2, 3], c: 's = 1 + 2 = 3.' },
        { l: 3, p: 'i', v: { i: 3 }, m: 1, c: 'i = 3.' },
        { l: 4, v: { s: 6 }, log: [3, 6], c: 's = 3 + 3 = 6.' },
        { l: 3, p: 'i', v: { i: 4 }, m: 1, c: 'i = 4 (마지막 수).' },
        { l: 4, v: { s: 10 }, log: [4, 10], c: 's = 6 + 4 = 10.' },
        { l: 3, c: 'for 로 돌아왔지만 range 에 더 꺼낼 수가 없습니다 → for 끝.' },
        { l: 5, c: '<b>return s</b> → 10 을 들고 부른 곳(7줄)으로 돌아갑니다.' },
        { l: 7, v: { r: 10 }, del: ['n', 's', 'i'], st: ['바깥'], c: 'r = 10. 함수가 끝나면 n, s, i 칸은 사라집니다.' },
        { l: 8, o: '10\n', c: '출력 <b>10</b> (0 + 1 + 2 + 3 + 4). range(n + 1) 이라 n 까지 더해집니다.' }
      ] },
    { id: 'cls', label: 'class·self', lang: 'py',
      groups: [{ t: 'b 가 가리키는 객체 상자', k: [['b.w', 'w'], ['b.h', 'h']] }, { t: '메서드 안 (지역)', k: ['self', 'w', 'h'] }, { t: '바깥', k: ['b'] }],
      code: ['class Box:', '    def set(self, w, h):', '        self.w = w', '        self.h = h', '    def area(self):', '        return self.w * self.h', '', 'b = Box()', 'b.set(5, 3)', 'print(b.area() + 1)'],
      steps: [
        { l: 1, to: 6, st: ['바깥'], c: '<b>class</b> 는 틀만 정의합니다. def 의 몸통(3·4·6줄)은 불릴 때까지 실행되지 않습니다.' },
        { l: 8, v: { b: 'Box 객체' }, c: 'Box() 로 빈 상자(객체)를 하나 만들어 b 가 가리킵니다. 상자 안에는 아직 w, h 칸이 없습니다.' },
        { l: 9, p: 'b.set(5, 3)', c: 'b.set(5, 3) 은 Box.set(<b>b</b>, 5, 3) 과 같습니다. 점 앞의 b 가 <b>self</b> 로 들어갑니다.' },
        { l: 2, v: { self: '= b', w: 5, h: 3 }, st: ['바깥', 'set()'], c: 'self = b 상자, w = 5, h = 3.' },
        { l: 3, v: { 'b.w': 5 }, c: '<b>self.w</b> = w → <b>b 상자 안</b>에 w 칸을 만들어 5. (지역 변수 w 와는 다른 칸)' },
        { l: 4, v: { 'b.h': 3 }, c: 'self.h = h → 상자 안 h = 3.' },
        { l: 9, del: ['self', 'w', 'h'], st: ['바깥'], c: 'set() 이 끝나 지역 변수는 사라지지만, <b>b 상자 안의 w, h 는 남습니다</b>.' },
        { l: 10, p: 'b.area()', c: 'b.area() → 이번에도 self = b.' },
        { l: 6, v: { self: '= b' }, st: ['바깥', 'area()'], c: 'self.w * self.h = 5 * 3 = 15 를 돌려줍니다.' },
        { l: 10, p: 'b.area() + 1', del: ['self'], st: ['바깥'], o: '16\n', c: '15 + 1 = <b>16</b> 출력. self 는 "점 앞에 쓴 그 객체" 입니다.' }
      ] }
  ];

  /* ---------- 차시에 붙이기 (제목 앞부분은 기존 장면과 같은 길이여야 같이 보인다: anim.js forTitle) ---------- */
  window.AnimExtra = window.AnimExtra || [];
  window.AnimExtra.unshift(['데이터 타입 · 변수', card('코드 읽기 첫걸음', SC.first)]); // 이 차시의 첫 애니
  window.AnimExtra.push(['C 포인터', card('C 코드 한 줄씩 따라가기', SC.c)]);
  window.AnimExtra.push(['Java 핵심', card('Java 코드 한 줄씩 따라가기', SC.java)]);
  window.AnimExtra.push(['Python 핵심', card('Python 코드 한 줄씩 따라가기', SC.py)]);
  window.CodeTrace = { scenes: SC, build: build };
})();
