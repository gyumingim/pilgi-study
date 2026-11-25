// 개념별 단계 애니메이션. 각 정의는 init(stage, mode) → { n, draw(i) → 설명 } 형태.
(function () {
  var uid = 0;
  function nid() { return 'a' + (++uid); }
  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }

  /* ---------- 폰: 그림이 화면보다 넓을 때 ---------- */
  // 움직임(톡 튀어나오기 등)이 끝난 뒤에 잰다: 잠깐 넓어지는 순간에 안내문이 붙어 남지 않게
  function followFocus(stage) {
    clearTimeout(stage._ff);
    stage._ff = setTimeout(function () { followNow(stage); }, 700);
  }
  function followNow(stage) {
    var h = stage.querySelector('.swipe-hint');
    if (stage.scrollWidth <= stage.clientWidth + 4) { if (h) h.remove(); return; }
    if (!h) {
      h = document.createElement('span'); h.className = 'swipe-hint'; h.textContent = '← 그림을 옆으로 밀어서 보세요 →';
      stage.insertBefore(h, stage.firstChild);
    }
    // 이번 단계에서 강조된 요소가 보이게 가로 위치를 맞춘다
    var el = stage.querySelector('svg .cur, svg .on, svg .sel, svg .active, svg .hl, svg .new, svg [class*="-on"], svg [class*="-cur"], .cur, .on');
    if (!el || !el.getBoundingClientRect) return;
    var r = el.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    var center = r.left + r.width / 2 - sr.left + stage.scrollLeft;
    var target = Math.max(0, Math.min(stage.scrollWidth - stage.clientWidth, center - stage.clientWidth / 2));
    stage.scrollTo({ left: target, behavior: 'smooth' });
  }

  /* ---------- 폰: 그림을 화면 폭에 맞추고 글자만 읽을 만큼 키우기 ----------
     520 폭 그림을 ~360px 에 맞추면 13 단위 글자가 9px 로 작아진다.
     그래서 폰에서는 SVG 글자마다 13px 이 되도록 키우되, 어느 단계에서든 원래 없던 겹침
     (같은 단계에 보이는 다른 글자·도형)이나 자기 상자 밖 넘침이 생기면 그만큼 덜 키운다.
     단계별 위치는 움직임을 잠시 끄고 모든 단계를 그려 본 뒤 재고, 현재 단계로 되돌린다.
     데스크톱(601px 이상)은 건드리지 않는다. */
  var PHONE = window.matchMedia ? window.matchMedia('(max-width:600px)') : { matches: false };
  var TARGET_PX = 13, MIN_PX = 12, MAX_F = 1.7, GROUP_SPREAD = 1.25;
  function rr(e) { var r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }
  // 글자 상자는 줄 높이(약 1.45em)가 아니라 한글 글자 모양만큼만 본다 (위 18%, 아래 12% 는 빈 줄 간격)
  function rt(e) { var r = rr(e), t = r.t + r.h * 0.18, b = r.b - r.h * 0.12; r.t = t; r.b = b; r.h = b - t; return r; }
  // 선분(사선 화살표 등)이 상자를 지나는 길이 × 3 (선 두께) — 상자 전체로 보면 사선 옆 글자를 괜히 막는다
  function segOv(seg, b) {
    var x0 = seg[0], y0 = seg[1], dx = seg[2] - x0, dy = seg[3] - y0, t0 = 0, t1 = 1;
    var P = [-dx, dx, -dy, dy], Q = [x0 - b.l, b.r - x0, y0 - b.t, b.b - y0];
    for (var i = 0; i < 4; i++) {
      if (P[i] === 0) { if (Q[i] < 0) return 0; continue; }
      var u = Q[i] / P[i];
      if (P[i] < 0) { if (u > t1) return 0; if (u > t0) t0 = u; } else { if (u < t0) return 0; if (u < t1) t1 = u; }
    }
    return (t1 - t0) * Math.sqrt(dx * dx + dy * dy) * 3;
  }
  function lineSeg(e) {
    var m = e.getScreenCTM(); if (!m) return null;
    var a = ['x1', 'y1', 'x2', 'y2'].map(function (k) { return e[k].baseVal.value; });
    return [m.a * a[0] + m.c * a[1] + m.e, m.b * a[0] + m.d * a[1] + m.f, m.a * a[2] + m.c * a[3] + m.e, m.b * a[2] + m.d * a[3] + m.f];
  }
  function shOv(x, r) { return x.seg ? segOv(x.seg, padR(r, 1.5, 1.5)) : ov(r, x.r); }
  // 상자 안 글자: 상자 테두리에서 (원래 띄어 있던 만큼, 최대 3px) 안쪽에 머물게. 원래 넘쳐 있었으면 그만큼만 허용
  function inPad(c, r0) {
    function s(g, m) { return g < 0 ? -g + 0.5 : -Math.min(m, g); }
    return { l: s(r0.l - c.l, 3), r: s(c.r - r0.r, 3), t: s(r0.t - c.t, 1.5), b: s(c.b - r0.b, 1.5) };
  }
  function ov(a, b) { var w = Math.min(a.r, b.r) - Math.max(a.l, b.l), h = Math.min(a.b, b.b) - Math.max(a.t, b.t); return w > 0 && h > 0 ? w * h : 0; }
  function padR(a, mx, my) { return { l: a.l - mx, r: a.r + mx, t: a.t - my, b: a.b + my, w: a.w + 2 * mx, h: a.h + 2 * my }; }
  function hit(a, b, pad) { return a.l < b.r - pad && a.r > b.l + pad && a.t < b.b - pad && a.b > b.t + pad; }
  function inside(a, c, s) { return a.l >= c.l - s.l && a.r <= c.r + s.r && a.t >= c.t - s.t && a.b <= c.b + s.b; }
  function contains(c, r, vt) { return c.l <= r.l + 2 && c.r >= r.r - 2 && c.t <= r.t + vt && c.b >= r.b - vt; }
  function vis(e, top) {
    var op = 1;
    for (var n = e; n && n !== top; n = n.parentNode) {
      var cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden') return 0;
      op *= +cs.opacity;
    }
    return op;
  }
  function restoreText(stage) {
    [].forEach.call(stage.querySelectorAll('[data-fs0]'), function (t) { t.style.fontSize = t.dataset.fs0 === '-' ? '' : t.dataset.fs0; t.removeAttribute('data-fs0'); });
    [].forEach.call(stage.querySelectorAll('[data-tl]'), function (t) { t.removeAttribute('textLength'); t.removeAttribute('lengthAdjust'); t.removeAttribute('data-tl'); });
    [].forEach.call(stage.querySelectorAll('[data-vb0]'), function (v) { v.setAttribute('viewBox', v.getAttribute('data-vb0')); v.removeAttribute('data-vb0'); });
  }
  // 글자를 f 배 키웠을 때의 상자 (정렬 기준점과 글자 기준선을 지킨다). wf = 폭 배율
  function grown(o, r, f, wf) {
    var w = r.w * wf * (wf > 1.001 ? 1.04 : 1), h = r.h * f, l; // 글자 폭은 크기에 딱 비례하지 않아 4% 여유
    if (o.anchor === 'end') l = r.r - w; else if (o.anchor === 'middle') l = (r.l + r.r) / 2 - w / 2; else l = r.l;
    var t, b;
    if (o.mid) { var c = (r.t + r.b) / 2; t = c - h / 2; b = c + h / 2; }
    else { var base = r.t + r.h * 0.85; t = base - h * 0.85; b = base + h * 0.15; }
    return { l: l, r: l + w, t: t, b: b, w: w, h: h };
  }
  function growText(stage, inst, cur, single) {
    restoreText(stage);
    if (!PHONE.matches) return;
    var n = !single && inst && inst.n > 1 && inst.n <= 40 ? inst.n : 0;
    // 0) 그림 좌우의 빈 여백을 잘라 그림을 조금 더 크게 (모든 단계에서 그려지는 범위 + 여유 8)
    //    장면 SVG 하나만 있는 무대에서만 (HTML 을 겹쳐 놓은 장면은 위치가 어긋나므로 제외)
    var only = [].filter.call(stage.children, function (c) { return !c.classList.contains('swipe-hint'); });
    var csvg = only.length === 1 && only[0].tagName.toLowerCase() === 'svg' && only[0].classList.contains('svg') ? only[0] : null;
    var vb0 = csvg && csvg.viewBox && csvg.viewBox.baseVal;
    if (vb0 && vb0.width) {
      var lo = Infinity, hi = -Infinity, okc = true;
      var ub = function () { try { var b = csvg.getBBox(); if (b.width) { lo = Math.min(lo, b.x); hi = Math.max(hi, b.x + b.width); } } catch (e) { okc = false; } };
      if (n) {
        stage.classList.add('fit-measure');
        for (var j0 = 0; j0 < n && okc; j0++) { inst.draw(j0); if (!csvg.isConnected) okc = false; else ub(); }
        inst.draw(cur); inst.draw(cur);
        stage.offsetWidth; stage.classList.remove('fit-measure');
      } else ub();
      if (okc && csvg.isConnected && hi > lo) {
        var x0 = Math.max(vb0.x, lo - 8), x1 = Math.min(vb0.x + vb0.width, hi + 8);
        if (x1 - x0 < vb0.width * 0.97) {
          csvg.setAttribute('data-vb0', csvg.getAttribute('viewBox'));
          csvg.setAttribute('viewBox', x0.toFixed(1) + ' ' + vb0.y + ' ' + (x1 - x0).toFixed(1) + ' ' + vb0.height);
        }
      }
    }    var P = [];
    [].forEach.call(stage.querySelectorAll('svg'), function (svg) {
      if (svg.parentElement.closest('svg')) return; // 바깥 svg 만
      var box = rr(svg), vb = svg.viewBox && svg.viewBox.baseVal;
      if (!box.w || !vb || !vb.width) return;
      var k = box.w / vb.width;
      var T = [].slice.call(svg.querySelectorAll('text')).filter(function (t) { t.setAttribute('data-g', ''); return t.textContent.trim(); }).map(function (t) {
        var cs = getComputedStyle(t), fs = parseFloat(cs.fontSize) || 12, dy = t.getAttribute('dy') || '';
        return {
          el: t, fs: fs, px: fs * k, f: 1, wf: 1, st: [], why: '', svg: svg,
          anchor: cs.textAnchor, mid: /central|middle/.test(cs.dominantBaseline || '') || /^0?\.[2-4]\d*em$/.test(dy),
          subs: [].slice.call(t.querySelectorAll('tspan')).filter(function (s) { return s.style.fontSize || s.getAttribute('font-size'); }).map(function (s) { return { el: s, fs: parseFloat(getComputedStyle(s).fontSize) || fs }; })
        };
      });
      if (!T.length) return;
      var S = [].slice.call(svg.querySelectorAll('rect,circle,ellipse,path,line,polygon,polyline,image,use')).filter(function (s) { return !s.closest('defs,marker,clipPath,mask,pattern,symbol'); }).map(function (s) { return { el: s, st: [] }; });
      P.push({ svg: svg, box: box, k: k, T: T, S: S });
    });
    if (!P.length) return;
    // 단계마다 위치·보임 재기
    var steps = [], broken = false;
    function snap(j) {
      P.forEach(function (p) {
        p.T.forEach(function (o) { o.st[j] = { r: rt(o.el), v: vis(o.el, p.svg.parentNode), tx: o.el.textContent }; });
        p.S.forEach(function (s) { var r = rr(s.el); s.st[j] = { r: r, v: r.w || r.h ? vis(s.el, p.svg.parentNode) : 0, seg: s.el.tagName.toLowerCase() === 'line' ? lineSeg(s.el) : null }; });
      });
      steps.push(j);
    }
    if (n) {
      stage.classList.add('fit-measure');
      for (var j = 0; j < n && !broken; j++) {
        inst.draw(j);
        broken = P.some(function (p) { return !p.svg.isConnected || p.T.some(function (o) { return !o.el.isConnected; }); });
        if (!broken) snap(j);
      }
      inst.draw(cur); inst.draw(cur);
      stage.offsetWidth; // 현재 단계 상태를 확정한 뒤 움직임을 다시 켠다
      stage.classList.remove('fit-measure');
      if (broken) return growText(stage, inst, cur, true); // 단계가 그림을 새로 그리는 장면: 현재 단계만 본다
    } else snap(0);
    P.forEach(function (p) {
      var box = p.box, G = [];
      p.T.forEach(function (o) {
        if (o.px >= TARGET_PX - 0.05) return;
        o.fMax = Math.min(MAX_F, TARGET_PX / o.px);
        o.chk = [];
        steps.forEach(function (j) {
          var s0 = o.st[j]; if (!s0.r.w || s0.v < 0.05) return;
          var r0 = s0.r, vt = r0.h * 0.3, cont = null;
          // 자기 상자: 이 단계에 보이고 원래 글자를 통째로 품은 도형 중 가장 작은 것
          p.S.forEach(function (s) { var c = s.st[j]; if (c.v >= 0.05 && contains(c.r, r0, vt) && (!cont || c.r.w * c.r.h < cont.r.w * cont.r.h)) cont = c; });
          o.chk.push({
            j: j, r0: r0,
            sv: { l: Math.max(0, box.l - r0.l) + 1, r: Math.max(0, r0.r - box.r) + 1, t: Math.max(0, box.t - r0.t) + 1, b: Math.max(0, r0.b - box.b) + 1 },
            cont: cont && cont.r,
            slack: cont && inPad(cont.r, r0),
            // 같은 단계에 보이는 글자·도형과 겹침이 원래보다 늘면 안 된다 (원래 0 이면 새로 겹치면 안 됨). a0 = 원래 겹친 넓이
            oth: p.T.filter(function (q) { var a = q.st[j]; return q !== o && a.v >= 0.05 && a.r.w; }).map(function (q) { return { q: q, a0: ov(r0, padR(q.st[j].r, 2, 0.5)) }; }), // 글자끼리는 2px 띄운다
            shp: p.S.filter(function (s) { var a = s.st[j]; return a.v >= 0.05 && a !== cont && !(a.r.l <= r0.l && a.r.r >= r0.r && a.r.t <= r0.t && a.r.b >= r0.b); }).map(function (s) { var a = s.st[j].r, m = 1.5, x = { r: { l: a.l - m, r: a.r + m, t: a.t - m, b: a.b + m }, seg: s.st[j].seg, el: s.el }; x.a0 = shOv(x, r0); return x; }) // 선 두께만큼 여유
          });
        });
        if (!o.chk.length) return;
        o.fixedTx = steps.every(function (j) { return o.st[j].tx === o.st[steps[0]].tx; });
        G.push(o);
      });
      function fits(o, f, wf) {
        return o.chk.every(function (c) {
          var r = grown(o, c.r0, f, wf);
          if (!inside(r, box, c.sv)) { o.why = 'svg'; return false; }
          if (c.cont && !inside(r, c.cont, c.slack)) { o.why = 'box'; return false; }
          if (c.oth.some(function (x) { return ov(r, padR(grown(x.q, x.q.st[c.j].r, x.q.f, x.q.wf), 2, 0.5)) > x.a0 * 1.15 + 1; })) { o.why = 'text'; return false; }
          if (c.shp.some(function (x) { var h = shOv(x, r) > x.a0 * 1.15 + 1; if (h) o.why = 'shape:' + x.el.tagName + (x.r.w < 6 || x.r.h < 6 ? '-thin' : ''); return h; })) return false;
          return true;
        });
      }
      // 같은 모양의 글자(같은 크기·클래스·색)가 한 줄(가로) 또는 한 칸(세로)에 나란히 있으면 한 묶음으로 같이 키운다
      // (한 줄의 이름표가 제각각 커지지 않게)
      G.forEach(function (o, idx) {
        var e = o.el, c = o.chk[0].r0;
        o.key = o.fs.toFixed(2) + '|' + (e.getAttribute('class') || '') + '|' + (e.getAttribute('fill') || e.style.fill || '') + '|' + getComputedStyle(e).fontWeight;
        o.ax = o.anchor === 'end' ? c.r : o.anchor === 'middle' ? (c.l + c.r) / 2 : c.l; o.ay = (c.t + c.b) / 2; o.gi = idx;
      });
      function root(o) { while (G[o.gi] !== o) o = G[o.gi]; return o; }
      G.forEach(function (a, x) {
        for (var y = x + 1; y < G.length; y++) {
          var b = G[y];
          if (a.key === b.key && (Math.abs(a.ay - b.ay) < 2 || Math.abs(a.ax - b.ax) < 2)) { var ra = root(a), rb = root(b); if (ra !== rb) rb.gi = G.indexOf(ra); }
        }
      });
      var groups = {}, GL = [];
      G.forEach(function (o) { var r = root(o), id = G.indexOf(r); if (!groups[id]) { groups[id] = []; GL.push(groups[id]); } groups[id].push(o); });
      // 모든 묶음을 조금씩 함께 키운다 (먼저 키운 글자가 자리를 다 차지하지 않게). 하나라도 막히면 그 묶음은 멈춘다.
      var live = GL.slice(), STEP = 0.05;
      for (var round = 0; round < 16 && live.length; round++) {
        live = live.filter(function (g) {
          var f = Math.min(g[0].fMax, g[0].f + STEP);
          var f0 = g[0].f;
          g.forEach(function (o) { o.f = o.wf = f; }); // 묶음끼리도 서로 새 크기로 비교
          if (!g.every(function (o) { return fits(o, f, f); })) { g.forEach(function (o) { o.f = o.wf = f0; }); return false; }
          return f < g[0].fMax - 1e-3;
        });
      }
      // 묶음이 멈춘 뒤에도 자리가 남는 글자는 혼자 조금 더 키운다 (같은 줄 글자와 너무 달라 보이지 않게 묶음 크기의 GROUP_SPREAD 배까지)
      var solo = G.filter(function (o) { o.fCap = Math.min(o.fMax, o.f * (window.__spread || GROUP_SPREAD)); return o.f < o.fCap - 1e-3; });
      for (round = 0; round < 16 && solo.length; round++) {
        solo = solo.filter(function (o) {
          var f = Math.min(o.fCap, o.f + STEP), f0 = o.f;
          o.f = o.wf = f;
          if (!fits(o, f, f)) { o.f = o.wf = f0; return false; }
          return f < o.fCap - 1e-3;
        });
      }
      // 그래도 12px 이 안 되는 글자(옆자리가 꽉 찬 경우): 폭은 그대로 두고 높이만 더 키워 살짝 좁은 글꼴처럼 (폭 최대 18% 줄임)
      G.forEach(function (o) {
        if (o.px * o.f >= MIN_PX - 0.05 || !o.fixedTx || o.el.children.length || o.el.hasAttribute('textLength') || !o.el.getComputedTextLength) return;
        var f1 = o.f;
        for (var f2 = Math.min(o.fMax, f1 / 0.82, MIN_PX / o.px + 0.02); f2 > f1 + 0.03; f2 -= 0.04) {
          o.f = f2;
          if (fits(o, f2, o.wf)) { o.cond = true; return; }
        }
        o.f = f1;
      });
      G.forEach(function (o) {
        if (o.f > 1) {
          o.el.dataset.fs0 = o.el.style.fontSize || '-';
          if (o.cond) {
            o.el.style.fontSize = (o.fs * o.wf).toFixed(2) + 'px';
            var w = o.el.getComputedTextLength();
            if (w) { o.el.setAttribute('lengthAdjust', 'spacingAndGlyphs'); o.el.setAttribute('textLength', w.toFixed(2)); o.el.setAttribute('data-tl', ''); }
            else o.f = o.wf;
          }
          o.el.style.fontSize = (o.fs * o.f).toFixed(2) + 'px';
          o.subs.forEach(function (s) { s.el.dataset.fs0 = s.el.style.fontSize || '-'; s.el.style.fontSize = (s.fs * o.f).toFixed(2) + 'px'; });
        }
        if (window.__fitDbg && o.px * o.f < MIN_PX) window.__fitDbg.push([o.el.textContent.trim().slice(0, 10), +o.px.toFixed(1), +(o.px * o.f).toFixed(1), o.why]);
      });
    });
  }
  function watchFit(stage, get) {
    var lastW = -1;
    function run() { var w = stage.clientWidth; if (!w || w === lastW) return; lastW = w; var g = get(); growText(stage, g[0], g[1]); if (stage._capFit) stage._capFit(); }
    stage._fit = function () { lastW = -1; run(); };
    if (window.ResizeObserver) new ResizeObserver(run).observe(stage);
    else window.addEventListener('resize', run);
  }

  /* ---------- 엔진 공통 스타일 (app.css 는 다른 작업이 쓰므로 여기서 넣는다) ---------- */
  (function () {
    var css = document.createElement('style');
    css.textContent = '.anim-capm,.anim-capm *{transition:none !important;animation-play-state:paused !important}' +
      '.anim-ctl button[data-a=next]{background:var(--accent);color:var(--on-c,var(--surface));border-color:var(--accent);font-weight:700;min-width:6.5em}' +
      '.anim-ctl button[data-a=next]:disabled{background:var(--surface);color:var(--muted);border-color:var(--line)}' +
      '.anim-ctl button[data-a=jump]{border-color:var(--accent);color:var(--accent);font-weight:700}' +
      '.anim-ctl button.play{min-width:0;color:var(--muted);border-color:var(--line);background:none}' +
      '.anim-ctl button.spd{color:var(--muted);border-color:var(--line);background:none}' +
      '.bar.pv{background:var(--c4);color:var(--on-c,var(--surface))}' +
      '.nf-d{display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;margin-bottom:10px}.nf-d .nf-dep{width:auto;flex:0 1 auto}' +
      '.sqr{display:flex;flex-direction:column;gap:12px;align-items:center}' +
      '.sqr-q{font-family:var(--f-mono);font-size:.875rem;border:1.5px solid var(--line);border-radius:6px;padding:6px 10px;background:var(--surface);max-width:100%;overflow-x:auto}' +
      '.sqr-q>div{padding:1px 6px;border-radius:4px;white-space:nowrap;transition:background .3s}' +
      '.sqr-q>div.on{background:var(--accent-soft);color:var(--accent);font-weight:700}' +
      '.sqr-t{border-collapse:collapse;font-size:.875rem;min-width:180px;margin:0}' +
      '.sqr-t th,.sqr-t td{border:1px solid var(--line);padding:4px 12px;text-align:center}' +
      '.sqr-t th{background:var(--paper)}' +
      '.sqr-t tr.out td{opacity:.35;text-decoration:line-through}' +
      '.sqr-t tr.g0 td{background:var(--c2-soft)}.sqr-t tr.g1 td{background:var(--c4-soft)}.sqr-t tr.g2 td{background:var(--ok-soft)}' +
      '.sqr-t tr.new td{background:var(--accent-soft);font-weight:700}' +
      '.sqr-t i{color:var(--muted)}' +
      '.sqr-two{display:flex;gap:16px;flex-wrap:wrap;justify-content:center;align-items:flex-start}' +
      '.sq-box.sqq-bad{background:var(--bad-soft);color:var(--bad);border-color:var(--bad);box-shadow:0 0 0 3px var(--bad-soft)}' +
      '@media (max-width:600px){.anim:not(.ia) .anim-stage{cursor:pointer}.anim-ctl button[data-a=next]{padding:7px 14px;font-size:.875rem}}';
    document.head.appendChild(css);
  })();

  /* ---------- 검사: 폰 폭에서 12px 미만 글자 (주소에 ?fontcheck 를 붙이면 콘솔에 경고) ---------- */
  function smallText(root) {
    var out = [];
    [].forEach.call(root.querySelectorAll('text, .anim-stage *'), function (e) {
      if (!e.textContent.trim()) return;
      var own = e.tagName.toLowerCase() === 'text' || [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
      if (!own) return;
      var r = e.getBoundingClientRect(); if (!r.width) return;
      var cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') return;
      if (vis(e, root) < 0.05) return; // 이 단계에 안 보이는 글자(투명)는 세지 않는다
      var px = parseFloat(cs.fontSize);
      if (e instanceof SVGElement) { var m = e.getScreenCTM(); if (!m) return; px *= Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)); }
      if (px < MIN_PX - 0.05) out.push(px.toFixed(1) + 'px ' + e.textContent.trim().slice(0, 24));
    });
    return out;
  }
  var FONTCHECK = /[?&]fontcheck/.test(location.search);

  /* ---------- 공통 컨트롤 ---------- */
  function mount(def) {
    var el = document.createElement('div');
    el.className = 'anim';
    var modes = def.modes ? '<div class="anim-modes" role="group" aria-label="보기 ' + def.modes.length + '가지"><span class="anim-modes-l">보기 ' + def.modes.length + '가지:</span>' + def.modes.map(function (m, i) {
      return '<button type="button" data-m="' + m[0] + '" aria-pressed="' + (i === 0) + '">' + m[1] + '</button>';
    }).join('') + '</div>' : '';
    if (def.pic) el.className += ' pic';
    el.innerHTML = '<div class="anim-head"><span class="anim-badge">' + (def.badge || (def.pic ? '그림으로 이해' : def.interactive ? '직접 해보기' : '애니메이션')) + '</span><b>' + def.title + '</b>' + modes + '</div><div class="anim-stage"></div>' +
      (def.interactive ? '' : '<div class="anim-cap" aria-live="polite"></div>' + (def.modes ? '<div class="anim-nextmode" hidden><button type="button"></button></div>' : '') + '<div class="anim-ctl"><button type="button" data-a="first" aria-label="처음으로">⏮ 처음</button><button type="button" data-a="prev">◀ 이전</button><button type="button" data-a="play" class="play">▶ 재생</button><button type="button" data-a="next">다음 ▶</button><button type="button" data-a="jump" hidden></button><button type="button" data-a="last" aria-label="마지막 단계로">끝 ⏭</button><button type="button" data-a="speed" class="spd" aria-label="재생 속도">1×</button><span class="cnt"></span></div>');
    var stage = el.querySelector('.anim-stage');
    // 폰: 그림은 화면 폭에 맞춰 보이고, 작은 글자가 안 보이면 「크게 보기」로 넓혀 옆으로 밀어 본다
    if (!def.interactive) {
      var zb = document.createElement('button');
      zb.type = 'button'; zb.className = 'anim-zoom'; zb.setAttribute('aria-pressed', 'false'); zb.textContent = '크게 보기 ⤢';
      zb.addEventListener('click', function () {
        var on = !el.classList.contains('zoom');
        el.classList.toggle('zoom', on);
        zb.setAttribute('aria-pressed', on ? 'true' : 'false');
        zb.textContent = on ? '화면에 맞추기 ⤡' : '크게 보기 ⤢';
        if (!on) stage.scrollLeft = 0;
      });
      el.querySelector('.anim-head').appendChild(zb);
    }
    watchFit(stage, function () { return [inst, i]; });
    if (def.interactive) {
      el.classList.add('ia');
      def.interactive(stage);
      return { el: el, play: function () {}, stop: function () {}, reset: function () {} };
    }
    var cap = el.querySelector('.anim-cap'), cnt = el.querySelector('.cnt'), bJump = el.querySelector('[data-a=jump]'), caps = [];
    var bPrev = el.querySelector('[data-a=prev]'), bNext = el.querySelector('[data-a=next]'), bPlay = el.querySelector('[data-a=play]');
    var mode = def.modes ? def.modes[0][0] : null, inst = null, i = 0, timer = null, fast = false;
    var nextBox = el.querySelector('.anim-nextmode'), nextBtn = nextBox && nextBox.querySelector('button');
    function setup() {
      stop(); stage.innerHTML = ''; inst = def.init(stage, mode); i = 0;
      // 캡션 높이: 모든 단계 캡션 중 가장 긴 것에 맞춰 고정 (단계마다 아래 버튼이 들썩이지 않게)
      caps = [];
      if (inst.n <= 60) {
        stage.classList.add('anim-capm');
        for (var j = 0; j < inst.n; j++) caps.push(inst.draw(j) || '');
        inst.draw(0); stage.offsetWidth;
        stage.classList.remove('anim-capm');
      }
      capFit();
      bJump.hidden = !inst.marks; bJump.textContent = inst.jump || def.jump || '다음 묶음 ▶';
      draw(); stage._fit();
    }
    function capFit() {
      cap.style.minHeight = '';
      if (!caps.length || !cap.clientWidth) return;
      var keep = cap.innerHTML, mx = 0;
      caps.forEach(function (c) { cap.innerHTML = c; mx = Math.max(mx, cap.offsetHeight); });
      cap.innerHTML = keep; cap.style.minHeight = mx + 'px';
    }
    stage._capFit = capFit;
    function nextMark() { var m = inst.marks || []; for (var q = 0; q < m.length; q++) if (m[q] > i) return m[q]; return inst.n - 1; }
    var refit = null;
    function draw() {
      cap.innerHTML = inst.draw(i) || '';
      // 단계가 SVG 글자를 새로 그렸으면 움직임이 끝난 뒤 다시 맞춘다
      if (PHONE.matches && stage.clientWidth && stage.querySelector('svg text:not([data-g])')) { clearTimeout(refit); refit = setTimeout(stage._fit, 750); }
      followFocus(stage);
      cnt.textContent = (i + 1) + ' / ' + inst.n;
      bPrev.disabled = i === 0; bNext.disabled = i >= inst.n - 1; bJump.disabled = i >= inst.n - 1;
      if (FONTCHECK && PHONE.matches) setTimeout(function () { var sm = smallText(stage); if (sm.length) console.warn('[anim 작은 글자] ' + def.title + ' ' + (i + 1) + '단계:', sm.join(' | ')); }, 900);
      // 마지막 단계: 다음 보기(탭)가 있으면 큰 버튼으로 알려 준다 (누르면 탭만 바뀜, 자동 재생 없음)
      if (nextBox) {
        var k = modeIdx() + 1, show = i >= inst.n - 1 && k < def.modes.length;
        nextBox.hidden = !show;
        if (show) { nextBtn.dataset.m = def.modes[k][0]; nextBtn.textContent = '다음 보기: ' + def.modes[k][1] + ' →'; }
      }
    }
    function modeIdx() { for (var q = 0; q < def.modes.length; q++) if (def.modes[q][0] === mode) return q; return 0; }
    function setMode(m) {
      [].forEach.call(el.querySelectorAll('.anim-modes button[data-m]'), function (x) { x.setAttribute('aria-pressed', x.dataset.m === m ? 'true' : 'false'); });
      mode = m; setup(); // 단계는 1단계에 멈춰 둔다 (그림 속 CSS 움직임은 그대로)
    }
    function to(k) { i = Math.max(0, Math.min(inst.n - 1, k)); draw(); }
    function stop() { if (timer) clearInterval(timer); timer = null; bPlay.textContent = '▶ 재생'; bPlay.setAttribute('aria-pressed', 'false'); }
    function play() {
      if (!inst) setup();
      if (i >= inst.n - 1) to(0);
      stop();
      timer = setInterval(function () { if (i >= inst.n - 1) { stop(); return; } to(i + 1); }, (def.speed || 1300) / (fast ? 2 : 1));
      bPlay.textContent = '❚❚ 멈춤'; bPlay.setAttribute('aria-pressed', 'true');
    }
    el.querySelector('.anim-ctl').addEventListener('click', function (e) {
      var a = e.target.closest('button'); if (!a) return;
      var act = a.dataset.a;
      if (act === 'play') { timer ? stop() : play(); return; }
      if (act === 'speed') { fast = !fast; a.textContent = fast ? '2×' : '1×'; if (timer) { stop(); play(); } return; }
      stop();
      if (act === 'first') to(0);
      if (act === 'prev') to(i - 1);
      if (act === 'next') to(i + 1);
      if (act === 'last') to(inst.n - 1);
      if (act === 'jump') to(nextMark());
    });
    // 폰: 그림을 탭하면 다음 단계 (버튼·입력 칸은 제외, 마지막 단계면 그대로)
    stage.addEventListener('click', function (e) {
      if (!PHONE.matches || e.target.closest('button,a,input,select,textarea,label,[data-notap]')) return;
      if (i >= inst.n - 1) return;
      stop(); to(i + 1);
    });
    if (def.modes) el.querySelector('.anim-modes').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-m]'); if (!b) return;
      setMode(b.dataset.m);
    });
    if (nextBtn) nextBtn.addEventListener('click', function () {
      setMode(nextBtn.dataset.m);
      var t = el.querySelector('.anim-modes button[aria-pressed="true"]'); if (t) t.focus({ preventScroll: true });
    });
    setup();
    return { el: el, play: play, stop: stop, reset: function () { setup(); } };
  }

  /* ---------- 순서 사다리 (여러 곳에서 재사용) ---------- */
  function ladder(title, items, o) {
    o = o || {};
    return {
      title: title, speed: o.speed || 1600, lad: true,
      init: function (stage) {
        stage.innerHTML = '<div class="lad' + (o.stairs ? ' stairs' : '') + '">' + items.map(function (it, j) {
          return '<div class="lad-item" style="--j:' + j + '"><span class="lad-no">' + (j + 1) + '</span>' + it[0] + '</div>';
        }).join(o.stairs ? '' : '<span class="lad-arr" aria-hidden="true">→</span>') + '</div>' +
          (o.scale ? '<div class="lad-scale"><span>' + o.scale[0] + '</span><div class="lad-bar"><i></i></div><span>' + o.scale[1] + '</span></div>' : '');
        var els = [].slice.call(stage.querySelectorAll('.lad-item')), mark = stage.querySelector('.lad-bar i');
        return {
          n: items.length, draw: function (i) {
            els.forEach(function (e, j) { e.classList.toggle('done', j < i); e.classList.toggle('cur', j === i); e.classList.toggle('todo', j > i); });
            if (mark) mark.style.left = (i / (items.length - 1) * 100) + '%';
            return '<b>' + items[i][0] + '</b> · ' + items[i][1];
          }
        };
      }
    };
  }

  var D = {};

  D.waterfall = ladder('폭포수 모델: 위에서 아래로 한 단계씩', [
    ['타당성 검토', '만들 가치가 있는지 따져 봅니다.'], ['계획', '일정과 비용을 정합니다.'], ['요구 분석', '무엇을 만들지 정리합니다.'],
    ['설계', '어떻게 만들지 구조를 잡습니다.'], ['구현', '코드를 작성합니다.'], ['시험', '테스트로 결함을 찾습니다.'],
    ['유지보수', '운영하면서 고칩니다. 폭포처럼 앞 단계로 되돌아가기 어렵습니다.']], { stairs: true, speed: 1200 });

  D.req = ladder('요구사항 개발 프로세스', [
    ['도출', '이해관계자에게서 요구를 찾아냅니다 (인터뷰, 브레인스토밍, 프로토타이핑).'],
    ['분석', '충돌·누락을 정리하고 범위를 정합니다 (DFD, 자료사전).'],
    ['명세', '요구를 문서로 정확하게 적습니다 (정형: 수학 기호 / 비정형: 자연어).'],
    ['확인', '제대로 적혔는지 검토합니다 (인스펙션, 워크스루, 동료 검토).']]);

  D.coupling = ladder('결합도: 모듈끼리 얼마나 얽혀 있나', [
    ['자료', '값(데이터)만 주고받습니다. 가장 느슨하고 좋습니다.'], ['스탬프', '배열·레코드 같은 자료구조를 통째로 넘깁니다.'],
    ['제어', '플래그 같은 제어 신호로 상대 모듈의 동작을 바꿉니다.'], ['외부', '외부에 선언된 변수를 참조합니다.'],
    ['공통', '전역 변수를 여러 모듈이 함께 씁니다.'], ['내용', '다른 모듈의 내부를 직접 참조·수정합니다. 가장 강하고 나쁩니다.']],
    { scale: ['약함 (좋음)', '강함 (나쁨)'] });

  D.cohesion = ladder('응집도: 모듈 안의 요소가 얼마나 한 가지 일에 모였나', [
    ['기능', '하나의 기능만 합니다. 가장 좋습니다.'], ['순차', '앞 활동의 출력이 다음 활동의 입력이 됩니다.'],
    ['교환(통신)', '같은 입력·출력 데이터를 쓰는 활동끼리 모였습니다.'], ['절차', '정해진 순서대로 실행되는 활동끼리 모였습니다.'],
    ['시간', '같은 시기에 실행되는 것끼리 (초기화 모듈).'], ['논리', '비슷한 성격끼리 묶었습니다.'], ['우연', '서로 관련이 없습니다. 가장 나쁩니다.']],
    { scale: ['강함 (좋음)', '약함 (나쁨)'] });

  D.scm = ladder('형상 관리 절차', [
    ['형상 식별', '관리할 산출물을 정하고 이름·번호를 붙입니다.'], ['버전 제어', '바뀐 이력을 버전으로 남깁니다.'],
    ['형상 통제', '변경 요청을 형상통제위원회(CCB)가 검토·승인하고 기준선에 반영합니다.'],
    ['형상 감사', '기준선이 제대로 바뀌었는지 검토합니다.'], ['형상 기록', '바뀐 내용을 기록하고 보고합니다.']]);

  D.dbdesign = ladder('DB 설계 순서', [
    ['요구 분석', '사용자 요구를 모아 요구 명세서를 만듭니다.'], ['개념적 설계', 'E-R 다이어그램을 그립니다. 어떤 DBMS를 쓸지와 무관합니다.'],
    ['논리적 설계', '테이블 구조로 바꾸고 정규화합니다. 특정 DBMS 모델에 맞춥니다.'],
    ['물리적 설계', '저장 구조, 인덱스, 접근 경로를 정합니다.'], ['구현', 'DDL로 실제 DB를 만듭니다.']]);

  D.sqlorder = ladder('SELECT 문이 실제로 처리되는 순서', [
    ['FROM', '어느 테이블에서 가져올지 정합니다.'], ['WHERE', '조건에 맞는 행만 남깁니다.'], ['GROUP BY', '같은 값끼리 그룹으로 묶습니다.'],
    ['HAVING', '그룹 단위 조건(집계 조건)으로 거릅니다.'], ['SELECT', '보여줄 열을 고릅니다. 쓰는 순서와 처리 순서가 다릅니다.'], ['ORDER BY', '마지막에 정렬합니다.']]);

  D.cmmi = ladder('CMMI 성숙도 5단계', [
    ['초기', '정해진 프로세스가 없고 개인 능력에 기댑니다.'], ['관리', '프로젝트별로 기본 관리 규칙이 있습니다.'],
    ['정의', '조직 전체 표준 프로세스를 정의합니다.'], ['정량적 관리', '프로세스를 숫자로 측정하고 관리합니다.'], ['최적화', '측정 결과로 계속 개선합니다.']], { stairs: true });

  /* ---------- 스택 · 큐 ---------- */
  D.stack = {
    title: '스택(LIFO)과 큐(FIFO) 비교', speed: 1500,
    init: function (stage) {
      var ops = [['in', 'A'], ['in', 'B'], ['in', 'C'], ['out'], ['in', 'D'], ['out'], ['out']];
      stage.innerHTML = '<div class="sq"><div class="sq-col"><div class="sq-lbl">스택 <small>위(Top)에서만 넣고 뺌</small></div><div class="sq-stack"></div></div>' +
        '<div class="sq-col"><div class="sq-lbl">큐 <small>뒤로 넣고 앞으로 뺌</small></div><div class="sq-qwrap"><span class="sq-end">Front<br>삭제</span><div class="sq-queue"></div><span class="sq-end">Rear<br>삽입</span></div></div></div>';
      var st = stage.querySelector('.sq-stack'), qu = stage.querySelector('.sq-queue');
      return {
        n: ops.length + 1, draw: function (i) {
          var s = [], q = [], last = null, oS = null, oQ = null;
          for (var k = 0; k < i; k++) { var o = ops[k]; if (o[0] === 'in') { s.push(o[1]); q.push(o[1]); } else { oS = s.pop(); oQ = q.shift(); } last = o; }
          var lin = last && last[0] === 'in', lout = last && last[0] === 'out';
          st.innerHTML = s.map(function (v, j) { return '<div class="sq-box' + (lin && j === s.length - 1 ? ' new' : '') + '">' + v + '</div>'; }).join('') + (lout ? '<div class="sq-box gone up">' + oS + '</div>' : '');
          qu.innerHTML = (lout ? '<div class="sq-box gone left">' + oQ + '</div>' : '') + q.map(function (v, j) { return '<div class="sq-box' + (lin && j === q.length - 1 ? ' new' : '') + '">' + v + '</div>'; }).join('');
          if (i === 0) return '빈 상태에서 시작합니다. 같은 순서로 넣고 빼면 무엇이 다른지 보세요.';
          if (lin) return '<b>' + last[1] + '</b> 넣기. 스택은 Push, 큐는 Enqueue. 둘 다 끝에 쌓입니다.';
          return '꺼내기. 스택은 마지막에 넣은 <b>' + oS + '</b>가 나오고(LIFO), 큐는 처음 넣은 <b>' + oQ + '</b>가 나옵니다(FIFO).';
        }
      };
    }
  };

  /* ---------- 커버리지: if (x>0 || y>0) 흐름도와 체크표 ---------- */
  D.cov = {
    title: '커버리지: if (x>0 || y>0) print("A")', speed: 2200,
    init: function (stage) {
      // 단계마다 시험 입력 (x>0, y>0 를 1/0 로)
      var ST = [
        ['구문(문장)', [], '흐름도와 체크표입니다. <b>||</b> = 또는(하나만 참이어도 참), <b>&amp;&amp;</b> = 그리고(둘 다 참이어야 참).'],
        ['구문(문장)', [[1, 1]], '<b>구문 커버리지</b>: 모든 문장을 한 번씩 실행. (1,1) 하나면 print까지 지나가 <b>1개</b>로 충분합니다.'],
        ['결정(분기)', [[1, 1], [0, 0]], '<b>결정 커버리지</b>: if 전체가 참·거짓 한 번씩. (1,1) 참 + (0,0) 거짓 = <b>2개</b>. 두 갈래 길이 모두 켜졌습니다.'],
        ['조건', [[1, 0], [0, 1]], '<b>조건 커버리지</b>: x>0, y>0 각각 참·거짓 한 번씩. (1,0)·(0,1)이면 조건은 다 채우지만 결과가 둘 다 참이라 <b>거짓 분기를 안 지남 → 결정 커버리지는 미충족</b>.'],
        ['조건/결정', [[1, 1], [0, 0]], '<b>조건/결정</b>: 조건도 결정도 모두 참·거짓 한 번씩. (1,1)+(0,0) = <b>2개</b>.'],
        ['MC/DC', [[1, 0], [0, 1], [0, 0]], '<b>MC/DC</b>: 각 조건이 <b>혼자서</b> 결과를 바꾸는지. (1,0)→(0,0)은 x만 바꿔 참→거짓, (0,1)→(0,0)은 y만 바꿔 참→거짓 = <b>3개</b>.'],
        ['다중 조건', [[1, 1], [1, 0], [0, 1], [0, 0]], '<b>다중 조건</b>: 조건 조합 전부 2² = <b>4개</b>. 정리: 구문 1 · 결정 2 · 조건 2 · 조건/결정 2 · MC/DC 3 · 다중 4.']
      ];
      var id = nid(), s = '';
      s += '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--muted)"/></marker></defs>';
      // 흐름도
      s += '<rect x="60" y="8" width="100" height="28" rx="14" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/><text x="110" y="27" text-anchor="middle" font-size="14">시작</text>';
      s += '<path class="cv-e" data-e="in" d="M110 36 V58" stroke-width="3" fill="none" marker-end="url(#' + id + ')"/>';
      s += '<path d="M110 60 L190 98 L110 136 L30 98 Z" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/><text x="110" y="103" text-anchor="middle" font-size="14" font-weight="700" font-family="var(--f-mono)">x&gt;0 || y&gt;0</text>';
      s += '<path class="cv-e" data-e="T" d="M110 136 V162" stroke-width="3" fill="none" marker-end="url(#' + id + ')"/><text x="120" y="154" font-size="13" font-weight="700" fill="var(--ok)">참</text>';
      s += '<rect class="cv-p" x="60" y="164" width="100" height="30" rx="4" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/><text x="110" y="184" text-anchor="middle" font-size="14" font-family="var(--f-mono)">print("A")</text>';
      s += '<path class="cv-e" data-e="T2" d="M110 194 V214" stroke-width="3" fill="none" marker-end="url(#' + id + ')"/>';
      s += '<path class="cv-e" data-e="F" d="M190 98 H222 V230 H162" stroke-width="3" fill="none" marker-end="url(#' + id + ')"/><text x="200" y="90" font-size="13" font-weight="700" fill="var(--bad)">거짓</text>';
      s += '<rect x="60" y="216" width="100" height="28" rx="14" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/><text x="110" y="235" text-anchor="middle" font-size="14">끝</text>';
      // 시험 입력 표
      s += '<text x="250" y="24" font-size="15" font-weight="700" class="cv-name" fill="var(--accent)"></text>';
      s += '<text x="250" y="48" font-size="13" fill="var(--muted)">입력</text><text x="330" y="48" font-size="13" fill="var(--muted)" text-anchor="middle">x&gt;0</text><text x="385" y="48" font-size="13" fill="var(--muted)" text-anchor="middle">y&gt;0</text><text x="450" y="48" font-size="13" fill="var(--muted)" text-anchor="middle">결과</text>';
      for (var r = 0; r < 4; r++) s += '<g class="cv-row" style="transition:opacity .3s"><text x="250" y="' + (72 + r * 22) + '" font-size="14" font-family="var(--f-mono)" class="cv-in"></text><text x="330" y="' + (72 + r * 22) + '" text-anchor="middle" font-size="14" font-weight="700" class="cv-x"></text><text x="385" y="' + (72 + r * 22) + '" text-anchor="middle" font-size="14" font-weight="700" class="cv-y"></text><text x="450" y="' + (72 + r * 22) + '" text-anchor="middle" font-size="14" font-weight="700" class="cv-r"></text></g>';
      // 체크표
      var CK = [['문장 전부', 'st'], ['참 분기', 'dT'], ['거짓 분기', 'dF'], ['x 참', 'xT'], ['x 거짓', 'xF'], ['y 참', 'yT'], ['y 거짓', 'yF']];
      CK.forEach(function (c, k) {
        var x = 250 + (k % 3) * 88, y = 150 + Math.floor(k / 3) * 33;
        s += '<g class="cv-ck" data-k="' + c[1] + '"><rect x="' + x + '" y="' + y + '" width="82" height="27" rx="13" stroke-width="2"/><text x="' + (x + 41) + '" y="' + (y + 19) + '" text-anchor="middle" font-size="13" font-weight="700">' + c[0] + '</text></g>';
      });
      stage.innerHTML = '<svg viewBox="0 0 520 250" class="svg" role="img" aria-label="커버리지 흐름도">' + s + '</svg>';
      var E = {}, rows = [].slice.call(stage.querySelectorAll('.cv-row')), cks = [].slice.call(stage.querySelectorAll('.cv-ck')), nm = stage.querySelector('.cv-name'), pr = stage.querySelector('.cv-p');
      [].forEach.call(stage.querySelectorAll('.cv-e'), function (e) { E[e.getAttribute('data-e')] = e; });
      function TF(v) { return v ? '참' : '거짓'; }
      return {
        n: ST.length, draw: function (i) {
          var t = ST[i][1], got = {};
          t.forEach(function (c) { var d = c[0] || c[1]; got[d ? 'dT' : 'dF'] = 1; got[c[0] ? 'xT' : 'xF'] = 1; got[c[1] ? 'yT' : 'yF'] = 1; if (d) got.st = 1; });
          nm.textContent = i ? ST[i][0] + ' 커버리지 · 시험 ' + t.length + '개' : '조건 2개를 || 로 묶은 if';
          rows.forEach(function (g, r) {
            var c = t[r]; g.style.opacity = c ? 1 : 0;
            if (!c) return;
            var d = c[0] || c[1];
            g.querySelector('.cv-in').textContent = '(' + c[0] + ', ' + c[1] + ')';
            g.querySelector('.cv-x').textContent = TF(c[0]); g.querySelector('.cv-x').setAttribute('fill', c[0] ? 'var(--ok)' : 'var(--bad)');
            g.querySelector('.cv-y').textContent = TF(c[1]); g.querySelector('.cv-y').setAttribute('fill', c[1] ? 'var(--ok)' : 'var(--bad)');
            g.querySelector('.cv-r').textContent = TF(d); g.querySelector('.cv-r').setAttribute('fill', d ? 'var(--ok)' : 'var(--bad)');
          });
          var lit = { 'in': t.length > 0, T: !!got.dT, T2: !!got.dT, F: !!got.dF };
          Object.keys(E).forEach(function (k) { E[k].setAttribute('stroke', lit[k] ? (k === 'F' ? 'var(--bad)' : k === 'in' ? 'var(--accent)' : 'var(--ok)') : 'var(--line)'); E[k].setAttribute('stroke-width', lit[k] ? 4.5 : 3); });
          pr.setAttribute('fill', got.st ? 'var(--ok-soft)' : 'var(--surface)');
          cks.forEach(function (g) {
            var on = !!got[g.getAttribute('data-k')], rc = g.querySelector('rect');
            rc.setAttribute('fill', i === 0 ? 'var(--surface)' : on ? 'var(--ok-soft)' : 'var(--bad-soft)');
            rc.setAttribute('stroke', i === 0 ? 'var(--line)' : on ? 'var(--ok)' : 'var(--bad)');
          });
          return ST[i][2];
        }
      };
    }
  };

  /* ---------- ARQ: 프레임 3을 잃었을 때 세 방식 비교 ---------- */
  D.arq = {
    title: 'ARQ: 3번 프레임을 잃었을 때', speed: 1800,
    modes: [['sw', 'Stop-and-Wait'], ['gbn', 'Go-Back-N'], ['sr', 'Selective-Repeat']],
    init: function (stage, m) {
      // [종류 f(프레임)/a(ACK)/n(NAK), 이름, 출발 시각, 도착 시각, 단계, 잃음]
      var E = {
        sw: [['f', '1', 0, 1, 1], ['a', 'ACK1', 1, 2, 1], ['f', '2', 2, 3, 2], ['a', 'ACK2', 3, 4, 2], ['f', '3', 4, 5, 3, 1], ['f', '3', 7, 8, 4], ['a', 'ACK3', 8, 9, 4], ['f', '4', 9, 10, 5], ['a', 'ACK4', 10, 11, 5]],
        gbn: [['f', '1', 0, 2, 1], ['f', '2', 1, 3, 1], ['f', '3', 2, 4, 1, 1], ['f', '4', 3, 5, 1], ['a', 'ACK1', 2, 4, 2], ['a', 'ACK2', 3, 5, 2], ['n', 'NAK3', 5, 7, 3], ['f', '3', 7, 9, 4], ['f', '4', 8, 10, 4], ['a', 'ACK3', 9, 11, 5], ['a', 'ACK4', 10, 12, 5]],
        sr: [['f', '1', 0, 2, 1], ['f', '2', 1, 3, 1], ['f', '3', 2, 4, 1, 1], ['f', '4', 3, 5, 1], ['a', 'ACK1', 2, 4, 2], ['a', 'ACK2', 3, 5, 2], ['n', 'NAK3', 5, 7, 3], ['f', '3', 7, 9, 4], ['a', 'ACK3', 9, 11, 5], ['a', 'ACK4', 10, 12, 5]]
      }[m];
      var NOTE = {
        sw: [[5, 'R', '못 받음'], [6, 'S', '시간 초과', 3]],
        gbn: [[5, 'R', '4 버림(순서 틀림)', 2], [9, 'R', '3·4 다시 받음', 4]],
        sr: [[5, 'R', '4 보관 (버퍼)', 2], [9, 'R', '3·4 차례로 전달', 4]]
      }[m];
      var C = {
        sw: ['송신 쪽(왼쪽)이 수신 쪽(오른쪽)으로 프레임 1~4를 보냅니다. 3번이 가는 길에 사라집니다.',
          '<b>Stop-and-Wait</b>: 1개 보내고 ACK가 올 때까지 기다립니다. 1 → ACK1.',
          '2 → ACK2. 한 번에 하나뿐이라 선로가 대부분 비어 있습니다.',
          '3을 보냈지만 잃었습니다. ACK가 오지 않아 <b>시간 초과</b>까지 기다립니다.',
          '시간 초과 후 3을 <b>다시</b> 보내고 ACK3을 받습니다.',
          '4 → ACK4. 정리: 보낸 프레임 <b>5번</b>(1·2·3·3·4), 하지만 매번 기다려 가장 느립니다.'],
        gbn: ['송신 쪽(왼쪽)이 수신 쪽(오른쪽)으로 프레임 1~4를 보냅니다. 3번이 가는 길에 사라집니다.',
          '<b>Go-Back-N</b>: ACK를 기다리지 않고 창(윈도우) 크기만큼 1·2·3·4를 연달아 보냅니다. 3이 사라집니다.',
          '수신 쪽은 1·2에 ACK. 3이 빠졌으니 뒤따라 온 <b>4는 순서가 어긋나 버립니다</b>.',
          '수신 쪽이 "3부터 다시"를 알립니다 (NAK3, 또는 송신 쪽 시간 초과).',
          '송신 쪽은 <b>3부터 뒤 전부</b>(3·4)를 다시 보냅니다.',
          'ACK3·ACK4. 정리: 보낸 프레임 <b>6번</b>(1·2·3·4·3·4). 오류 난 것부터 뒤를 모두 재전송.'],
        sr: ['송신 쪽(왼쪽)이 수신 쪽(오른쪽)으로 프레임 1~4를 보냅니다. 3번이 가는 길에 사라집니다.',
          '<b>Selective-Repeat</b>: Go-Back-N처럼 1·2·3·4를 연달아 보냅니다. 3이 사라집니다.',
          '수신 쪽은 1·2에 ACK. 뒤따라 온 <b>4는 버리지 않고 보관</b>합니다.',
          '빠진 3만 다시 달라고 알립니다 (NAK3).',
          '송신 쪽은 <b>3만</b> 다시 보냅니다.',
          'ACK3·ACK4. 정리: 보낸 프레임 <b>5번</b>(1·2·3·4·3). 오류 난 것만 재전송 → 수신 쪽에 버퍼가 필요.']
      }[m];
      var SX = 100, RX = 360, Y = function (t) { return 52 + t * 15; }, id = nid(), s = '';
      s += '<defs>' + ['c2', 'ok', 'bad'].map(function (c) { return '<marker id="' + id + c + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--' + c + ')"/></marker>'; }).join('') + '</defs>';
      s += '<text x="' + SX + '" y="22" text-anchor="middle" font-weight="700" font-size="15" fill="var(--ink)">송신</text><text x="' + RX + '" y="22" text-anchor="middle" font-weight="700" font-size="15" fill="var(--ink)">수신</text>';
      s += '<line x1="' + SX + '" y1="32" x2="' + SX + '" y2="240" stroke="var(--line)" stroke-width="3"/><line x1="' + RX + '" y1="32" x2="' + RX + '" y2="240" stroke="var(--line)" stroke-width="3"/>';
      E.forEach(function (e) {
        var f = e[0] === 'f', x0 = f ? SX : RX, x1 = f ? RX : SX, y0 = Y(e[2]), y1 = Y(e[3]), col = e[0] === 'f' ? 'var(--c2)' : e[0] === 'a' ? 'var(--ok)' : 'var(--bad)';
        if (e[5]) { x1 = (SX + RX) / 2; y1 = (y0 + y1) / 2; }
        var lx = x0 + (x1 - x0) * (f ? 0.22 : 0.3), ly = y0 + (y1 - y0) * (f ? 0.22 : 0.3) - 5;
        s += '<g class="arq-e" data-st="' + e[4] + '" style="transition:opacity .4s"><line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="' + col + '" stroke-width="2.5"' + (e[5] ? '' : ' marker-end="url(#' + id + (e[0] === 'f' ? 'c2' : e[0] === 'a' ? 'ok' : 'bad') + ')"') + (e[0] === 'f' ? '' : ' stroke-dasharray="6 3"') + '/>' +
          '<text x="' + lx + '" y="' + ly + '" text-anchor="middle" font-size="14" font-weight="700" fill="' + col + '">' + e[1] + '</text>' +
          (e[5] ? '<path d="M' + (x1 - 9) + ' ' + (y1 - 9) + ' l18 18 M' + (x1 + 9) + ' ' + (y1 - 9) + ' l-18 18" stroke="var(--bad)" stroke-width="3.5"/>' : '') + '</g>';
      });
      NOTE.forEach(function (n) {
        var x = n[1] === 'S' ? SX - 10 : RX + 10;
        s += '<g class="arq-e" data-st="' + (n[3] || 3) + '" style="transition:opacity .4s"><text x="' + x + '" y="' + (Y(n[0]) + 5) + '" text-anchor="' + (n[1] === 'S' ? 'end' : 'start') + '" font-size="13" font-weight="700" fill="var(--bad)">' + n[2] + '</text></g>';
      });
      var sent = E.filter(function (e) { return e[0] === 'f'; }).length;
      s += '<g class="arq-e" data-st="5"><text x="230" y="258" text-anchor="middle" font-size="14" font-weight="700" fill="var(--accent)">보낸 프레임 ' + sent + '번</text></g>';
      stage.innerHTML = '<svg viewBox="0 0 560 266" class="svg" role="img" aria-label="ARQ 시퀀스">' + s + '</svg>';
      var G = [].slice.call(stage.querySelectorAll('.arq-e'));
      return {
        n: C.length, draw: function (i) {
          G.forEach(function (g) { var k = +g.getAttribute('data-st'); g.style.opacity = i === 0 ? 0 : k <= i ? (k === i ? 1 : 0.45) : 0; });
          if (i === C.length - 1) G.forEach(function (g) { g.style.opacity = 1; });
          return C[i];
        }
      };
    }
  };

  /* ---------- SELECT: 표 한 장이 절마다 바뀌는 모습 · 서브쿼리 · LEFT JOIN 행 수 ---------- */
  D.sqlrun = {
    title: '표 한 장으로 보는 SELECT', speed: 1900,
    modes: [['run', '처리 순서'], ['sub', '서브쿼리'], ['left', 'LEFT JOIN 행 수']],
    init: function (stage, m) {
      function tb(head, rows) {
        return '<table class="sqr-t"><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.map(function (r) {
          return '<tr class="' + (r.c || '') + '">' + r.v.map(function (v) { return '<td>' + (v === null ? '<i>NULL</i>' : v) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</table>';
      }
      function sqlBox(lines) { return '<div class="sqr-q">' + lines.map(function (l) { return '<div>' + l + '</div>'; }).join('') + '</div>'; }
      var S = [];
      if (m === 'run') {
        var R0 = [['김', '컴공', 90], ['이', '컴공', 70], ['박', '전자', 85], ['최', '전자', 60], ['정', '기계', 95], ['한', '전자', 95]];
        var Q = ['SELECT 학과, AVG(점수) AS 평균', 'FROM 학생', 'WHERE 점수 &gt;= 70', 'GROUP BY 학과', 'HAVING COUNT(*) &gt;= 2', 'ORDER BY 평균 DESC;'];
        var H = ['이름', '학과', '점수'];
        var all = R0.map(function (r) { return { v: r }; });
        var wh = R0.map(function (r) { return { v: r, c: r[2] < 70 ? 'out' : '' }; });
        var grp = [[0, 1], [2, 5], [4]];
        var gRows = function (hv) { var o = []; grp.forEach(function (g, gi) { g.forEach(function (k) { o.push({ v: R0[k], c: 'g' + gi + (hv && g.length < 2 ? ' out' : '') }); }); }); return o; };
        S = [
          [[1], tb(H, all), '① <b>FROM</b> 학생: 표 전체 6행을 가져옵니다. 쓰는 순서는 SELECT가 먼저지만 처리는 FROM부터.'],
          [[2], tb(H, wh), '② <b>WHERE</b> 점수 &gt;= 70: 행 단위로 거릅니다. 60점인 최가 빠져 5행.'],
          [[3], tb(H, gRows(false)), '③ <b>GROUP BY</b> 학과: 같은 학과끼리 묶습니다. 컴공 2명 · 전자 2명 · 기계 1명.'],
          [[4], tb(H, gRows(true)), '④ <b>HAVING</b> COUNT(*) &gt;= 2: 그룹 단위로 거릅니다(집계 조건은 WHERE가 아니라 HAVING). 1명뿐인 기계가 빠집니다.'],
          [[0], tb(['학과', '평균'], [{ v: ['컴공', '(90+70)/2 = 80'] }, { v: ['전자', '(85+95)/2 = 90'] }]), '⑤ <b>SELECT</b> 학과, AVG(점수): 그룹마다 한 줄로 계산합니다.'],
          [[5], tb(['학과', '평균'], [{ v: ['전자', 90], c: 'new' }, { v: ['컴공', 80] }]), '⑥ <b>ORDER BY</b> 평균 DESC: 마지막에 큰 것부터 정렬. (기본값은 ASC)'],
          [[1, 2, 3, 4, 0, 5], tb(['학과', '평균'], [{ v: ['전자', 90] }, { v: ['컴공', 80] }]), '처리 순서: <b>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</b>. 쓰는 순서와 다릅니다.']
        ];
        stage.innerHTML = '<div class="sqr">' + sqlBox(Q) + '<div class="sqr-tw"></div></div>';
      } else if (m === 'sub') {
        var R1 = [['김', 90], ['이', 70], ['박', 85], ['최', 60], ['정', 95], ['한', 95]];
        var Q2 = ['SELECT 이름 FROM 학생', 'WHERE 점수 &gt; (', '&nbsp;&nbsp;SELECT AVG(점수) FROM 학생', ');'];
        var avg = R1.reduce(function (s, r) { return s + r[1]; }, 0) / R1.length;
        S = [
          [[], tb(['이름', '점수'], R1.map(function (r) { return { v: r }; })), '바깥 쿼리 안에 괄호로 든 쿼리 = <b>서브쿼리</b>. 어느 쪽부터 실행될까요?'],
          [[2], tb(['이름', '점수'], R1.map(function (r) { return { v: r, c: 'g0' }; })), '① <b>안쪽 먼저</b>: 평균 = (90+70+85+60+95+95)/6 = 495/6 = <b>' + avg + '</b>'],
          [[0, 1], tb(['이름', '점수'], R1.map(function (r) { return { v: r, c: r[1] > avg ? 'new' : 'out' }; })), '② <b>바깥에 대입</b>: WHERE 점수 &gt; ' + avg + ' → 김·박·정·한 4행.'],
          [[0, 1, 2, 3], tb(['이름'], R1.filter(function (r) { return r[1] > avg; }).map(function (r) { return { v: [r[0]] }; })), '③ 결과: 평균보다 높은 4명. 정리: <b>안쪽 먼저 계산 → 그 값을 바깥 조건에 넣기</b>.']
        ];
        stage.innerHTML = '<div class="sqr">' + sqlBox(Q2) + '<div class="sqr-tw"></div></div>';
      } else {
        var L = [['김'], ['이'], ['박'], ['최']], Rt = [['김', 'DB'], ['김', 'OS'], ['박', 'DB']];
        var Q3 = ['SELECT * FROM 학생 S', 'LEFT JOIN 수강 C ON S.이름 = C.이름;'];
        var two = function (lt, rt) { return '<div class="sqr-two">' + lt + rt + '</div>'; };
        var pair = [{ v: ['김', 'DB'], c: 'g0' }, { v: ['김', 'OS'], c: 'g0' }, { v: ['박', 'DB'], c: 'g1' }];
        S = [
          [[], two(tb(['학생.이름'], L.map(function (r) { return { v: r }; })), tb(['수강.이름', '과목'], Rt.map(function (r) { return { v: r }; }))), '왼쪽 학생 4행, 오른쪽 수강 3행. LEFT JOIN 결과는 몇 행일까요?'],
          [[1], two(tb(['학생.이름'], L.map(function (r, k) { return { v: r, c: k === 0 ? 'g0' : k === 2 ? 'g1' : '' }; })), tb(['수강.이름', '과목'], Rt.map(function (r, k) { return { v: r, c: k < 2 ? 'g0' : 'g1' }; }))), '짝 찾기: 김은 수강 2건과 짝(<b>2행</b>), 박은 1건(<b>1행</b>). 한 행이 여러 번 짝지으면 그만큼 늘어납니다.'],
          [[1], tb(['이름', '과목'], pair), 'INNER JOIN이면 짝지어진 행만: <b>3행</b>. 이·최는 사라집니다.'],
          [[0, 1], tb(['이름', '과목'], pair.concat([{ v: ['이', null], c: 'new' }, { v: ['최', null], c: 'new' }])), 'LEFT JOIN은 짝 없는 왼쪽 행도 남기고 오른쪽 열을 <b>NULL</b>로: 3 + 2 = <b>5행</b>.'],
          [[0, 1], tb(['이름', '과목'], pair.concat([{ v: ['이', null] }, { v: ['최', null] }])), '정리: <b>LEFT JOIN 행 수 = 짝지어진 행 수 + 짝 없는 왼쪽 행 수</b>. 왼쪽 행 수(4)보다 많아질 수도 있습니다.']
        ];
        stage.innerHTML = '<div class="sqr">' + sqlBox(Q3) + '<div class="sqr-tw"></div></div>';
      }
      var q = [].slice.call(stage.querySelectorAll('.sqr-q > div')), tw = stage.querySelector('.sqr-tw');
      return {
        n: S.length, draw: function (i) {
          q.forEach(function (d, k) { d.classList.toggle('on', S[i][0].indexOf(k) > -1); });
          tw.innerHTML = S[i][1];
          return S[i][2];
        }
      };
    }
  };

  /* ---------- 스택: 이 출력 순서가 가능한가 ---------- */
  D.stackq = {
    title: '스택 출력 순서 판정: 1 2 3 4 를 차례로 넣을 때', speed: 1400,
    modes: [['ok', '2 4 3 1 ?'], ['no', '3 1 2 4 ?']],
    init: function (stage, m) {
      var want = m === 'ok' ? [2, 4, 3, 1] : [3, 1, 2, 4], F = [], inq = [1, 2, 3, 4], st = [], out = [], k;
      function snap(msg, hl, bad) { F.push({ inq: inq.slice(), st: st.slice(), out: out.slice(), msg: msg, hl: hl, bad: !!bad }); }
      snap('넣는 순서는 1 → 2 → 3 → 4 로 고정. 아무 때나 꺼낼(Pop) 수 있습니다. 목표 출력: <b>' + want.join(' ') + '</b>');
      for (k = 0; k < want.length; k++) {
        var w = want[k], ok = true;
        while (st[st.length - 1] !== w) {
          if (!inq.length || st.indexOf(w) > -1) { ok = false; break; }
          var v = inq.shift(); st.push(v);
          snap('<b>' + jo(w, '를', '을') + '</b> 내보내려면 맨 위에 와야 합니다 → ' + v + ' Push', 'st');
        }
        if (!ok) {
          snap('<b>' + jo(w, '가', '이') + '</b> 필요한데 맨 위는 <b>' + st[st.length - 1] + '</b>. ' + jo(w, '는', '은') + ' 그 밑에 깔려 있어 먼저 꺼낼 수 없습니다 → <b>불가능한 순서</b>.', 'st', true);
          break;
        }
        st.pop(); out.push(w);
        snap('맨 위가 <b>' + w + '</b> → Pop 해서 출력', 'out');
      }
      if (out.length === want.length) snap('목표 <b>' + jo(want.join(' '), '를', '을') + '</b> 다 만들었습니다 → <b>가능한 순서</b>. 판정 요령: 꺼낼 값이 이미 들어가 있다면 반드시 맨 위여야 합니다.');
      else F[F.length - 1].msg += ' 판정 요령: 이미 들어간 값은 맨 위에 있을 때만 나옵니다.';
      stage.innerHTML = '<div class="sq"><div class="sq-col"><div class="sq-lbl">넣을 차례 <small>왼쪽부터</small></div><div class="sq-queue sqq-in" style="min-width:180px"></div>' +
        '<div class="sq-lbl" style="margin-top:6px">출력 <small>목표 ' + want.join(' ') + '</small></div><div class="sq-queue sqq-out" style="min-width:180px"></div></div>' +
        '<div class="sq-col"><div class="sq-lbl">스택 <small>위(Top)에서만</small></div><div class="sq-stack sqq-st"></div></div></div>';
      var ei = stage.querySelector('.sqq-in'), es = stage.querySelector('.sqq-st'), eo = stage.querySelector('.sqq-out');
      function bx(v, cls) { return '<div class="sq-box' + (cls ? ' ' + cls : '') + '">' + v + '</div>'; }
      return {
        n: F.length, draw: function (i) {
          var f = F[i];
          ei.innerHTML = f.inq.map(function (v) { return bx(v); }).join('');
          es.innerHTML = f.st.map(function (v, j) { return bx(v, f.hl === 'st' && j === f.st.length - 1 ? (f.bad ? 'sqq-bad' : 'new') : ''); }).join('');
          eo.innerHTML = f.out.map(function (v, j) { return bx(v, f.hl === 'out' && j === f.out.length - 1 ? 'new' : ''); }).join('');
          return f.msg;
        }
      };
    }
  };

  /* ---------- 트리 순회 ---------- */
  D.trav = {
    title: '이진 트리 순회', speed: 1100, modes: [['pre', '전위'], ['in', '중위'], ['post', '후위']],
    init: function (stage, m) {
      var P = { A: [250, 40], B: [140, 116], C: [360, 116], D: [80, 194], E: [200, 194], F: [420, 194] };
      var E = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'F']];
      var KID = { A: ['B', 'C'], B: ['D', 'E'], C: [null, 'F'], D: [null, null], E: [null, null], F: [null, null] }, PAR = { B: 'A', C: 'A', D: 'B', E: 'B', F: 'C' };
      var ord = { pre: 'ABDECF', 'in': 'DBEACF', post: 'DEBFCA' }[m].split('');
      var rule = { pre: 'Root → Left → Right', 'in': 'Left → Root → Right', post: 'Left → Right → Root' }[m];
      function sub(k) { if (!k) return []; return [k].concat(sub(KID[k][0]), sub(KID[k][1])); }
      // 방문 이유 (왜 지금 이 노드인가)
      function why(k) {
        var l = KID[k][0], r = KID[k][1], leaf = !l && !r;
        var p = PAR[k], isR = p && KID[p][1] === k, isL = p && KID[p][0] === k;
        if (m === 'pre') return (!p ? 'Root인 <b>' + k + '</b>부터 방문' : isL ? p + ' 다음은 왼쪽: <b>' + k + '</b> 방문' : p + (KID[p][0] ? '의 왼쪽을 다 끝냈으니' : '는 왼쪽이 없어') + ' 오른쪽: <b>' + k + '</b> 방문') +
          (leaf ? ' (자식 없음)' : p ? ' → ' + k + ' 서브트리도 Root인 ' + k + '부터, 다음은 ' + (l ? '왼쪽 ' + l : '오른쪽 ' + r) : ' → 다음은 왼쪽 ' + l);
        if (m === 'in') return l ? '<b>' + k + '</b>의 왼쪽 서브트리(' + sub(l).join('') + ')를 다 봤으니 Root인 ' + k + ' 방문' + (r ? ' → 다음은 오른쪽 ' + r : '')
          : (isR ? p + ' 다음은 오른쪽 ' + k + ': <b>' + k + '</b>는 왼쪽 자식이 없어 바로 방문' : leaf ? '왼쪽 끝까지 내려옴: <b>' + k + '</b>는 왼쪽 자식이 없어 바로 방문' : '<b>' + k + '</b>는 왼쪽 자식이 없어 Root인 ' + k + ' 먼저 방문') + (r ? ' → 다음은 오른쪽 ' + r : '');
        return leaf ? '<b>' + k + '</b>는 자식이 없어 바로 방문' : '<b>' + k + '</b>의 ' + (l ? '왼쪽(' + sub(l).join('') + ')' : '') + (l && r ? '·' : '') + (r ? '오른쪽(' + sub(r).join('') + ')' : '') + ' 서브트리를 다 봤으니 마지막에 Root인 ' + k + ' 방문';
      }
      // 폰(배율 0.76): 순서 숫자·서브트리 이름표를 17 단위로 (12px 이상)
      var PH = PHONE.matches, FS = PH ? ' style="font-size:17px"' : '', LY = PH ? 18 : 14;
      stage.innerHTML = '<svg viewBox="0 0 500 230" class="svg" role="img" aria-label="이진 트리">' +
        '<rect class="tsub" rx="14" fill="none" stroke="var(--c4)" stroke-width="2.5" stroke-dasharray="7 5" style="transition:x .45s,y .45s,width .45s,height .45s,opacity .3s"/>' +
        '<text class="tsubl" font-size="13" font-weight="700" fill="var(--c4)" style="transition:opacity .3s' + (PH ? ';font-size:17px' : '') + '"></text>' + E.map(function (e) {
        return '<line x1="' + P[e[0]][0] + '" y1="' + P[e[0]][1] + '" x2="' + P[e[1]][0] + '" y2="' + P[e[1]][1] + '" class="edge"/>';
      }).join('') + Object.keys(P).map(function (k) {
        return '<g class="tnode" data-k="' + k + '" transform="translate(' + P[k][0] + ',' + P[k][1] + ')"><circle r="21"/><text class="lbl" dy="5">' + k + '</text><text class="ord" x="24" y="-16"' + FS + '></text></g>';
      }).join('') + '</svg><div class="trav-out"></div>';
      var nodes = {}, box = stage.querySelector('.tsub'), bl = stage.querySelector('.tsubl');
      [].forEach.call(stage.querySelectorAll('.tnode'), function (g) { nodes[g.dataset.k] = g; });
      var out = stage.querySelector('.trav-out');
      function frame(k) {
        var ks = sub(k), xs = ks.map(function (q) { return P[q][0]; }), ys = ks.map(function (q) { return P[q][1]; });
        var x0 = Math.min.apply(null, xs) - 30, x1 = Math.max.apply(null, xs) + 30, y0 = Math.min.apply(null, ys) - 30, y1 = Math.max.apply(null, ys) + 30;
        box.setAttribute('x', x0); box.setAttribute('y', y0); box.setAttribute('width', x1 - x0); box.setAttribute('height', y1 - y0);
        bl.setAttribute('x', x0 + 4); bl.setAttribute('y', y0 - 4 < LY ? y0 + LY : y0 - 4); bl.textContent = k + ' 서브트리';
      }
      return {
        n: ord.length + 1, draw: function (i) {
          Object.keys(nodes).forEach(function (k) {
            var idx = ord.indexOf(k), g = nodes[k];
            g.classList.toggle('vis', idx < i); g.classList.toggle('cur', idx === i - 1);
            g.querySelector('.ord').textContent = idx < i ? idx + 1 : '';
          });
          out.innerHTML = '방문 순서 <b>' + (ord.slice(0, i).join(' ') || '…') + '</b>';
          if (i === 0) { frame('A'); bl.textContent = '전체 = A 서브트리'; return '규칙: <b>' + rule + '</b>. 서브트리마다 같은 규칙을 되풀이하고, 왼쪽 서브트리를 통째로 끝낸 뒤 오른쪽으로 갑니다.'; }
          var k = ord[i - 1];
          // 테두리: 지금 노드가 자식이 있으면 그 서브트리, 잎이면 부모의 서브트리 (어느 서브트리 안에서 움직이는지)
          frame(KID[k][0] || KID[k][1] ? k : PAR[k]);
          return i + '번째: ' + why(k) + '.';
        }
      };
    }
  };

  /* ---------- 중위 → 후위 ---------- */
  D.postfix = {
    title: '중위식 → 후위식 변환 (스택 사용)', speed: 1600,
    init: function (stage) {
      var toks = 'A*(B+C)-D'.split(''), pr = { '+': 1, '-': 1, '*': 2, '/': 2 }, F = [], st = [], out = [];
      F.push({ k: -1, st: [], out: [], msg: '왼쪽부터 한 글자씩 읽습니다. 피연산자는 바로 출력, 연산자와 괄호는 스택에 넣습니다.' });
      toks.forEach(function (c, k) {
        var msg, popped = [];
        if (/[A-Z]/.test(c)) { out.push(c); msg = '피연산자 <b>' + c + '</b> → 바로 출력'; }
        else if (c === '(') { st.push(c); msg = '<b>(</b> → 스택에 넣기'; }
        else if (c === ')') { while (st.length && st[st.length - 1] !== '(') { var x = st.pop(); out.push(x); popped.push(x); } st.pop(); msg = '<b>)</b> → ( 가 나올 때까지 꺼내서 출력: ' + popped.join(' '); }
        else {
          while (st.length && st[st.length - 1] !== '(' && pr[st[st.length - 1]] >= pr[c]) { var y = st.pop(); out.push(y); popped.push(y); }
          st.push(c);
          msg = popped.length ? '<b>' + c + '</b>: 스택 위의 ' + popped.join(' ') + ' 우선순위가 같거나 높아서 먼저 출력하고 ' + c + ' 넣기' : '연산자 <b>' + c + '</b> → 스택에 넣기';
        }
        F.push({ k: k, st: st.slice(), out: out.slice(), msg: msg });
      });
      var rest = []; while (st.length) { var z = st.pop(); out.push(z); rest.push(z); }
      F.push({ k: toks.length, st: [], out: out.slice(), msg: '끝. 스택에 남은 ' + rest.join(' ') + ' 를 꺼내 출력 → 후위식 <b>' + out.join(' ') + '</b>' });
      stage.innerHTML = '<div class="pf"><div><div class="pf-l">입력</div><div class="pf-toks">' + toks.map(function (t) { return '<span class="tok">' + t + '</span>'; }).join('') +
        '</div><div class="pf-l">출력 (후위식)</div><div class="pf-out"></div></div><div><div class="pf-l">스택</div><div class="pf-stack"></div></div></div>';
      var tk = [].slice.call(stage.querySelectorAll('.tok')), po = stage.querySelector('.pf-out'), ps = stage.querySelector('.pf-stack');
      var prevOut = 0;
      return {
        n: F.length, draw: function (i) {
          var f = F[i];
          tk.forEach(function (e, j) { e.classList.toggle('cur', j === f.k); e.classList.toggle('done', j < f.k); });
          var before = i > 0 ? F[i - 1].out.length : 0;
          po.innerHTML = f.out.map(function (c, j) { return '<span class="chip' + (j >= before ? ' new' : '') + '">' + c + '</span>'; }).join('');
          ps.innerHTML = f.st.map(function (c) { return '<div class="sq-box sm">' + c + '</div>'; }).join('') || '<span class="muted">비어 있음</span>';
          prevOut = f.out.length;
          return f.msg;
        }
      };
    }
  };

  /* ---------- 정렬 ---------- */
  // 받침에 맞는 조사: jo(8, '와', '과') → '8과'. 숫자는 읽는 소리(일·이·삼…)로 판단
  function jo(w, noB, hasB) {
    var c = String(w).slice(-1), code = c.charCodeAt(0), b;
    if (/[0-9]/.test(c)) b = '0136789'.indexOf(c) > -1 && c !== '9';
    else if (code >= 0xAC00 && code <= 0xD7A3) b = (code - 0xAC00) % 28 !== 0;
    else b = false;
    return w + (b ? hasB : noB);
  }
  D.sort = {
    title: '정렬이 진행되는 모습', speed: 850, jump: '이 회전 끝으로 ▶',
    modes: [['bubble', '버블'], ['selection', '선택'], ['insertion', '삽입'], ['quick', '퀵']],
    init: function (stage, m) {
      var a = [5, 2, 8, 1, 6, 3], n = a.length, F = [], sorted = {}, marks = [];
      function push(cmp, msg, swap, pv) { F.push({ arr: a.slice(), cmp: cmp || [], swap: !!swap, pv: pv == null ? -1 : pv, sorted: Object.assign({}, sorted), msg: msg }); }
      function mark(msg) { push([], msg); marks.push(F.length - 1); }
      function arrTxt(fix) { return '[' + a.map(function (v, p) { return fix && fix(p) ? '<b>' + v + '</b>' : v; }).join(' ') + ']'; }
      function sw(i, j) { var t = a[i]; a[i] = a[j]; a[j] = t; }
      push([], m === 'quick' ? '정렬 전: 5 2 8 1 6 3 · 퀵 정렬 = 피벗을 골라 작은 쪽·큰 쪽으로 <b>분할</b>을 반복합니다.' : '정렬 전: 5 2 8 1 6 3 · 버블·선택·삽입은 <b>O(n²)</b> = 자료가 10배면 일은 약 100배.');
      var i, j;
      if (m === 'bubble') {
        for (i = 0; i < n - 1; i++) {
          for (j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
              push([j, j + 1], '이웃한 ' + jo(a[j], '와', '과') + ' ' + a[j + 1] + ' 비교');
              sw(j, j + 1); push([j, j + 1], '앞이 더 커서 자리 바꿈', true);
            } else push([j, j + 1], '이웃한 ' + jo(a[j], '와', '과') + ' ' + a[j + 1] + ' 비교 → 앞이 작아 <b>그대로 둠</b>');
          }
          sorted[n - 1 - i] = 1;
          mark((i + 1) + '회전 끝: ' + arrTxt(function (p) { return sorted[p]; }) + ' 남은 것 중 가장 큰 ' + jo(a[n - 1 - i], '가', '이') + ' 맨 뒤에 확정');
        }
      } else if (m === 'selection') {
        for (i = 0; i < n - 1; i++) {
          var mi = i;
          for (j = i + 1; j < n; j++) { push([mi, j], '지금까지 최솟값 ' + jo(a[mi], '와', '과') + ' ' + a[j] + ' 비교' + (a[j] < a[mi] ? ' → ' + jo(a[j], '가', '이') + ' 새 최솟값' : '')); if (a[j] < a[mi]) mi = j; }
          if (mi !== i) { sw(i, mi); push([i, mi], '최솟값 ' + jo(a[i], '를', '을') + ' ' + (i + 1) + '번째 자리로 교환', true); }
          sorted[i] = 1;
          mark((i + 1) + '회전 끝: ' + arrTxt(function (p) { return sorted[p]; }) + ' ' + (i + 1) + '번째 자리 확정' + (mi === i ? ' (이미 제자리라 <b>그대로 둠</b>)' : ''));
        }
      } else if (m === 'insertion') {
        sorted[0] = 1;
        for (i = 1; i < n; i++) {
          j = i;
          if (a[j - 1] > a[j]) {
            push([j - 1, j], jo(a[j], '를', '을') + ' 앞쪽 정렬된 부분의 알맞은 자리에 끼워 넣기');
            while (j > 0 && a[j - 1] > a[j]) { sw(j - 1, j); push([j - 1, j], jo(a[j], '가', '이') + ' 더 커서 한 칸 뒤로 밀림', true); j--; }
          } else push([j - 1, j], jo(a[j], '는', '은') + ' 앞의 ' + a[j - 1] + '보다 커서 <b>그대로 둠</b>');
          for (var k = 0; k <= i; k++) sorted[k] = 1;
          mark('앞의 ' + (i + 1) + '개 정렬 완료: ' + arrTxt(function (p) { return p <= i; }));
        }
      } else {
        // 퀵 정렬: 맨 끝 값을 피벗으로, 작은 것은 왼쪽 묶음으로 보낸 뒤 피벗을 경계에 놓는다
        var qs = function (lo, hi) {
          if (lo > hi) return;
          if (lo === hi) { sorted[lo] = 1; return; }
          var pv = a[hi], st = lo;
          push([hi], '구간 ' + arrTxt(function (p) { return p >= lo && p <= hi; }) + ' · 맨 끝 <b>' + jo(pv, '를', '을') + ' 피벗</b>으로 고릅니다.', false, hi);
          for (var q = lo; q < hi; q++) {
            if (a[q] < pv) { if (q !== st) { sw(q, st); push([st, q], a[st] + ' &lt; ' + pv + ' → 왼쪽 묶음으로 보냄', true, hi); } else push([q], a[q] + ' &lt; ' + pv + ' → 왼쪽 묶음 (제자리)', false, hi); st++; }
            else push([q], a[q] + ' ≥ ' + pv + ' → 오른쪽에 둠', false, hi);
          }
          sw(st, hi); sorted[st] = 1;
          mark('<b>분할</b>: 피벗 ' + jo(pv, '를', '을') + ' 경계로 → 왼쪽은 모두 작고 오른쪽은 모두 큼. ' + arrTxt(function (p) { return p === st; }));
          qs(lo, st - 1); qs(st + 1, hi);
        };
        qs(0, n - 1);
      }
      range(n).forEach(function (p) { sorted[p] = 1; });
      if (m === 'quick') {
        push([], '정렬 완료: ' + a.join(' ') + ' · 퀵 정렬은 평균 <b>O(n log n)</b>.');
        push([], '최악: 이미 정렬된 [1 2 3 5 6 8]에서 맨 끝 8을 피벗으로 잡으면 왼쪽 5개 | 오른쪽 0개. 한 번에 하나씩만 줄어 <b>O(n²)</b>.', false, n - 1);
        F[F.length - 1].cmp = [0, 1, 2, 3, 4];
      } else push([], '정렬 완료: ' + a.join(' ') + ' · 버블·선택·삽입 모두 평균 <b>O(n²)</b> (10배 자료 → 약 100배 일)');
      marks.push(F.length - 1);
      stage.innerHTML = '<div class="bars">' + [1, 2, 3, 5, 6, 8].map(function (v) { return '<div class="bar" data-v="' + v + '" style="height:' + (v / 8 * 82 + 12) + '%">' + v + '</div>'; }).join('') + '</div>';
      var bars = {};
      [].forEach.call(stage.querySelectorAll('.bar'), function (b) { bars[b.dataset.v] = b; });
      return {
        n: F.length, marks: marks, jump: m === 'quick' ? '이 분할 끝으로 ▶' : null, draw: function (i) {
          var f = F[i];
          f.arr.forEach(function (v, p) {
            var b = bars[v];
            b.style.left = (p * 100 / n) + '%';
            b.classList.toggle('cmp', f.cmp.indexOf(p) > -1 && !f.swap && p !== f.pv);
            b.classList.toggle('swap', f.cmp.indexOf(p) > -1 && f.swap);
            b.classList.toggle('pv', p === f.pv);
            b.classList.toggle('sorted', !!f.sorted[p] && f.cmp.indexOf(p) < 0 && p !== f.pv);
          });
          return f.msg;
        }
      };
    }
  };

  /* ---------- 이진 검색 ---------- */
  D.bin = {
    title: '이진 검색으로 42 찾기', speed: 1700,
    init: function (stage) {
      var arr = [3, 8, 12, 17, 23, 31, 42, 56, 64, 77], t = 42, F = [], lo = 0, hi = arr.length - 1;
      F.push({ lo: lo, hi: hi, mid: -1, msg: '정렬된 배열에서 <b>42</b>를 찾습니다. low = 0, high = 9' });
      while (lo <= hi) {
        var mid = Math.floor((lo + hi) / 2), mf = (lo + hi) % 2 ? 'mid = (' + lo + '+' + hi + ')/2 = ' + ((lo + hi) / 2) + ' → 소수 버림 <b>' + mid + '</b>' : 'mid = (' + lo + '+' + hi + ')/2 = <b>' + mid + '</b>';
        if (arr[mid] === t) { F.push({ lo: lo, hi: hi, mid: mid, found: 1, msg: mf + ' → ' + arr[mid] + ' 찾음! 비교 ' + F.length + '번 (순차 검색이면 7번)' }); break; }
        F.push({ lo: lo, hi: hi, mid: mid, msg: mf + ' → ' + arr[mid] + (arr[mid] < t ? ' &lt; 42 이므로 오른쪽 절반만 남김' : ' &gt; 42 이므로 왼쪽 절반만 남김') });
        if (arr[mid] < t) lo = mid + 1; else hi = mid - 1;
      }
      stage.innerHTML = '<div class="cells">' + arr.map(function (v, k) { return '<div class="cell"><small>' + k + '</small>' + v + '<em></em></div>'; }).join('') + '</div>';
      var cells = [].slice.call(stage.querySelectorAll('.cell'));
      return {
        n: F.length, draw: function (i) {
          var f = F[i];
          cells.forEach(function (c, k) {
            c.classList.toggle('out', k < f.lo || k > f.hi);
            c.classList.toggle('mid', k === f.mid && !f.found);
            c.classList.toggle('found', k === f.mid && !!f.found);
            c.querySelector('em').textContent = (k === f.lo ? 'L' : '') + (k === f.mid ? 'M' : '') + (k === f.hi ? 'H' : '');
          });
          return f.msg;
        }
      };
    }
  };

  /* ---------- 경계값 · 동치 분할 ---------- */
  D.boundary = {
    title: '블랙박스: 점수 입력(0~100)을 어떻게 테스트할까', speed: 2000,
    init: function (stage) {
      function x(v) { return ((v + 20) / 140 * 100) + '%'; }
      stage.innerHTML = '<div class="bv"><div class="bv-zone bad" style="left:0;width:' + x(0) + '">무효</div><div class="bv-zone ok" style="left:' + x(0) + ';width:calc(' + x(100) + ' - ' + x(0) + ')">유효 0 ~ 100</div><div class="bv-zone bad" style="left:' + x(100) + ';right:0">무효</div>' +
        '<div class="bv-line"></div><div class="bv-tick" style="left:' + x(0) + '">0</div><div class="bv-tick" style="left:' + x(100) + '">100</div>' +
        '<div class="bv-pts eq">' + [-10, 50, 110].map(function (v) { return '<span class="bv-pt" style="left:' + x(v) + '">' + v + '</span>'; }).join('') + '</div>' +
        '<div class="bv-pts bd"><span class="bv-grp" style="left:' + x(0) + '">-1 · 0 · 1</span><span class="bv-grp" style="left:' + x(100) + '">99 · 100 · 101</span></div></div>';
      var root = stage.querySelector('.bv');
      var caps = ['입력 조건: 점수는 0 이상 100 이하만 받습니다.',
        '<b>동치(동등) 분할</b>: 결과가 같을 구간으로 나누고, 구간마다 대표값 하나씩만 테스트합니다 (-10, 50, 110).',
        '<b>경계값 분석</b>: 오류는 경계에서 잘 나므로 경계와 그 바로 안·밖을 테스트합니다 (-1, 0, 1, 99, 100, 101).',
        '둘 다 내부 코드를 보지 않는 <b>블랙박스</b> 기법입니다. 코드를 보는 기초 경로·조건 검사는 화이트박스.'];
      return { n: 4, draw: function (i) { root.className = 'bv s' + i; return caps[i]; } };
    }
  };

  /* ---------- 하향식 · 상향식 통합 ---------- */
  D.integ = {
    title: '통합 테스트: 스텁과 드라이버', speed: 1900, modes: [['top', '하향식'], ['bottom', '상향식']],
    init: function (stage, m) {
      var P = [[250, 35], [150, 115], [350, 115], [90, 195], [210, 195]], names = ['M1', 'M2', 'M3', 'M4', 'M5'];
      var E = [[0, 1], [0, 2], [1, 3], [1, 4]];
      var S = m === 'top' ? [
        [['real', 'stub', 'stub', 'none', 'none'], '맨 위 M1부터 테스트합니다. 아직 없는 하위 모듈 M2, M3 자리는 <b>스텁</b>(가짜 하위 모듈)으로 채웁니다.'],
        [['real', 'real', 'stub', 'stub', 'stub'], 'M2를 진짜로 바꿉니다. 이제 M2 아래 M4, M5가 스텁이 됩니다 (깊이 우선).'],
        [['real', 'real', 'stub', 'real', 'stub'], 'M4를 진짜로 바꿉니다.'],
        [['real', 'real', 'stub', 'real', 'real'], 'M5를 진짜로 바꿉니다.'],
        [['real', 'real', 'real', 'real', 'real'], 'M3까지 바꾸면 스텁이 모두 사라지고 통합 완료. <b>하향식 = 스텁</b>.']
      ] : [
        [['none', 'drv', 'none', 'real', 'real'], '맨 아래 M4, M5를 묶어(클러스터) 먼저 테스트합니다. 이들을 불러 줄 상위 모듈 자리는 <b>드라이버</b>(가짜 호출자).'],
        [['drv', 'real', 'none', 'real', 'real'], 'M2를 진짜로 연결합니다. 그 위 M1 자리는 드라이버가 대신 부릅니다.'],
        [['drv', 'real', 'real', 'real', 'real'], 'M3도 드라이버로 테스트합니다.'],
        [['real', 'real', 'real', 'real', 'real'], 'M1을 붙이면 드라이버가 필요 없어지고 통합 완료. <b>상향식 = 드라이버</b>.']
      ];
      stage.innerHTML = '<svg viewBox="0 0 500 230" class="svg" role="img" aria-label="모듈 구조">' + E.map(function (e, k) {
        return '<line class="edge ie" data-k="' + k + '" x1="' + P[e[0]][0] + '" y1="' + P[e[0]][1] + '" x2="' + P[e[1]][0] + '" y2="' + P[e[1]][1] + '"/>';
      }).join('') + P.map(function (p, k) {
        return '<g class="mod" transform="translate(' + p[0] + ',' + p[1] + ')"><rect x="-46" y="-19" width="92" height="38" rx="5"/><text dy="5"' + (PHONE.matches ? ' style="font-size:16.5px"' : '') + '></text></g>';
      }).join('') + '</svg><div class="legend"><span class="lg real">진짜 모듈</span><span class="lg stub">스텁</span><span class="lg drv">드라이버</span></div>';
      var mods = [].slice.call(stage.querySelectorAll('.mod')), eds = [].slice.call(stage.querySelectorAll('.ie'));
      return {
        n: S.length, draw: function (i) {
          var st = S[i][0];
          mods.forEach(function (g, k) {
            g.setAttribute('class', 'mod ' + st[k]);
            g.querySelector('text').textContent = st[k] === 'stub' ? names[k] + ' 스텁' : st[k] === 'drv' ? '드라이버' : names[k];
          });
          eds.forEach(function (l, k) { var e = E[k]; l.style.opacity = (st[e[0]] !== 'none' && st[e[1]] !== 'none') ? 1 : 0; });
          return S[i][1];
        }
      };
    }
  };

  /* ---------- 정규화 ---------- */
  function tbl(name, cols, rows, o) {
    o = o || {};
    return '<div class="nt' + (o.cls ? ' ' + o.cls : '') + '"><div class="nt-name">' + name + '</div><table><tr>' + cols.map(function (c) {
      return '<th class="' + ((o.pk || []).indexOf(c) > -1 ? 'pk ' : '') + ((o.hl || {})[c] || '') + ((o.fade || []).indexOf(c) > -1 ? ' fade' : '') + '">' + c + '</th>';
    }).join('') + '</tr>' + rows.map(function (r, ri) {
      return '<tr class="' + ((o.fadeRows || []).indexOf(ri) > -1 ? 'fade' : '') + ((o.hlRows || []).indexOf(ri) > -1 ? 'hlr' : '') + '">' + r.map(function (v, ci) {
        var c = cols[ci]; return '<td class="' + ((o.hl || {})[c] || '') + ((o.fade || []).indexOf(c) > -1 ? ' fade' : '') + '">' + v + '</td>';
      }).join('') + '</tr>';
    }).join('') + '</table></div>';
  }
  // 속성 칩 + 종속 화살표: ch = [[이름, 키?], …], ar = [[출발 칩 번호들, 도착 칩 번호, 'ok'|'bad']]
  function depSvg(ch, ar, note) {
    var x = 6, P = [];
    ch.forEach(function (c) { var w = 22 + c[0].length * 15; P.push([x, w]); x += w + 10; });
    var W = Math.max(x, note ? 300 : 0), lv = 0;
    var s = '<svg class="svg nf-dep" viewBox="0 0 ' + W + ' ' + (ar.length ? (note ? 132 : 112) : (note ? 72 : 46)) + '" style="width:' + W + 'px;max-width:100%">';
    ar.forEach(function (r, k) {
      var src = r[0], xs = src.map(function (q) { return P[q][0] + P[q][1] / 2; }), sx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2;
      var tx = P[r[1]][0] + P[r[1]][1] / 2, col = r[2] === 'bad' ? 'var(--bad)' : 'var(--ok)', y = 48 + 15 * (r[3] != null ? r[3] : k % 4);
      if (src.length > 1) s += '<path d="M' + Math.min.apply(null, xs) + ' 38 V' + (y - 6) + ' H' + Math.max.apply(null, xs) + ' V38" fill="none" stroke="' + col + '" stroke-width="2"/>';
      s += '<path d="M' + sx + ' ' + (src.length > 1 ? y - 6 : 38) + ' V' + y + ' H' + tx + ' V44" fill="none" stroke="' + col + '" stroke-width="2.5"' + (r[2] === 'bad' ? ' stroke-dasharray="6 4"' : '') + '/>' +
        '<path d="M' + (tx - 5) + ' 46 L' + tx + ' 38 L' + (tx + 5) + ' 46 Z" fill="' + col + '"/>';
    });
    ch.forEach(function (c, k) {
      s += '<rect x="' + P[k][0] + '" y="8" width="' + P[k][1] + '" height="30" rx="15" fill="' + (c[1] ? 'var(--accent-soft)' : 'var(--surface)') + '" stroke="' + (c[1] ? 'var(--accent)' : 'var(--line)') + '" stroke-width="2"/>' +
        '<text x="' + (P[k][0] + P[k][1] / 2) + '" y="28" text-anchor="middle" font-size="14" font-weight="' + (c[1] ? 700 : 400) + '" fill="var(--ink)"' + (c[1] ? ' text-decoration="underline"' : '') + '>' + c[0] + '</text>';
    });
    if (note) s += '<text x="6" y="' + (ar.length ? 124 : 64) + '" font-size="13" fill="var(--muted)">' + note + '</text>';
    return s + '</svg>';
  }
  D.normal = {
    title: '정규화: 종속 화살표를 보고 표 쪼개기', speed: 2600, first: true,
    init: function (stage) {
      var c1 = ['학번', '과목', '이름', '학과', '학과장', '성적'];
      var r1 = [['101', 'DB', '김민수', '컴공', '이교수', '90'], ['101', 'OS', '김민수', '컴공', '이교수', '85'], ['102', 'DB', '박지영', '전자', '최교수', '75']];
      var sugang = tbl('수강', ['학번', '과목', '성적'], [['101', 'DB', '90'], ['101', 'OS', '85'], ['102', 'DB', '75']], { pk: ['학번', '과목'] });
      var stu = [['101', '김민수', '컴공', '이교수'], ['102', '박지영', '전자', '최교수']];
      var CH = [['학번', 1], ['과목', 1], ['이름'], ['학과'], ['학과장'], ['성적']];
      var full = [[0, 1], 5, 'ok', 0], part = [[[0], 2, 'bad', 1], [[0], 3, 'bad', 2], [[0], 4, 'bad', 3]];
      var BC = [['학생', 1], ['과목', 1], ['교수']];
      var S = [
        ['', tbl('수강신청 (비정규)', ['학번', '이름', '학과', '학과장', '과목', '성적'], [['101', '김민수', '컴공', '이교수', 'DB, OS', '90, 85'], ['102', '박지영', '전자', '최교수', 'DB', '75']], { hl: { '과목': 'ha', '성적': 'ha' } }),
          '한 칸에 <b>DB, OS</b>처럼 값이 여러 개 들어 있습니다. 원자값이 아니므로 1NF도 아닙니다.'],
        [depSvg(CH, [full], '밑줄 = 기본키 (학번, 과목) → 성적: 키 전체로 정해짐 = 완전 종속'), tbl('수강신청 (1NF)', c1, r1, { pk: ['학번', '과목'] }),
          '<b>1NF</b>: 한 칸에 값 하나(원자값). 기본키는 (학번, 과목). 성적은 키 <b>전체</b>로 정해집니다(초록 화살표).'],
        [depSvg(CH, [full].concat(part), '빨간 점선 = 키 일부(학번)만으로 정해짐 = 부분 종속'), tbl('수강신청 (1NF)', c1, r1, { pk: ['학번', '과목'], hl: { '이름': 'ha', '학과': 'ha', '학과장': 'ha' } }),
          '이름·학과·학과장은 키 일부인 <b>학번만</b>에서 화살표가 나옵니다 → <b>부분 함수 종속</b>. 그래서 김민수 정보가 두 번 반복됩니다.'],
        [depSvg([['학번', 1], ['과목', 1], ['성적']], [[[0, 1], 2, 'ok', 0]]) + depSvg([['학번', 1], ['이름'], ['학과'], ['학과장']], [[[0], 1, 'ok', 0], [[0], 2, 'ok', 1], [[0], 3, 'ok', 2]]),
          sugang + tbl('학생', ['학번', '이름', '학과', '학과장'], stu, { pk: ['학번'], cls: 'new' }),
          '<b>2NF</b>: 학번에서 나가던 화살표 묶음을 학생 표로 떼어냈습니다. 이제 표마다 화살표가 키 <b>전체</b>에서만 나옵니다.'],
        [depSvg([['학번', 1], ['이름'], ['학과'], ['학과장']], [[[0], 1, 'ok', 0], [[0], 2, 'ok', 1], [[2], 3, 'bad', 2]], '학번 → 학과 → 학과장 : 키가 아닌 학과를 거쳐 감'),
          sugang + tbl('학생', ['학번', '이름', '학과', '학과장'], stu, { pk: ['학번'], hl: { '학과': 'hb', '학과장': 'hb' } }),
          '학과장은 학번이 아니라 <b>학과</b>에서 화살표가 나옵니다. 학번 → 학과 → 학과장 = <b>이행 함수 종속</b>.'],
        [depSvg([['학번', 1], ['이름'], ['학과']], [[[0], 1, 'ok', 0], [[0], 2, 'ok', 1]]) + depSvg([['학과', 1], ['학과장']], [[[0], 1, 'ok', 0]]),
          sugang + tbl('학생', ['학번', '이름', '학과'], [['101', '김민수', '컴공'], ['102', '박지영', '전자']], { pk: ['학번'] }) + tbl('학과', ['학과', '학과장'], [['컴공', '이교수'], ['전자', '최교수']], { pk: ['학과'], cls: 'new' }),
          '<b>3NF</b>: 학과 → 학과장을 학과 표로 떼어냈습니다. 학과장이 바뀌어도 한 곳만 고치면 됩니다 (갱신 이상 해결).'],
        [depSvg(BC, [[[0, 1], 2, 'ok', 0], [[2], 1, 'bad', 1]], '교수 → 과목: 결정자 교수가 후보키가 아님'),
          tbl('수강 (3NF)', ['학생', '과목', '교수'], [['김', 'DB', '이교수'], ['박', 'DB', '이교수'], ['김', 'OS', '최교수']], { pk: ['학생', '과목'], hl: { '교수': 'hb', '과목': 'hb' } }),
          '3NF여도 남는 문제: 한 교수는 한 과목만 맡아 <b>교수 → 과목</b>. 결정자(교수)가 후보키가 아닙니다 → BCNF 위반.'],
        [depSvg([['교수', 1], ['과목']], [[[0], 1, 'ok', 0]]) + depSvg([['학생', 1], ['교수', 1]], []),
          tbl('교수', ['교수', '과목'], [['이교수', 'DB'], ['최교수', 'OS']], { pk: ['교수'], cls: 'new' }) + tbl('수강', ['학생', '교수'], [['김', '이교수'], ['박', '이교수'], ['김', '최교수']], { pk: ['학생', '교수'], cls: 'new' }),
          '<b>BCNF</b>: (교수, 과목)과 (학생, 교수)로 나눴습니다. 이제 모든 결정자가 후보키입니다.'],
        [depSvg([['1NF'], ['2NF'], ['3NF'], ['BCNF'], ['4NF'], ['5NF']], [], '도메인 원자값 · 부분 · 이행 · 결정자 · 다치 · 조인'), '',
          '정리 "<b>도부이결다조</b>": 원자값(1NF) → 부분 종속 제거(2NF) → 이행 종속 제거(3NF) → 결정자 모두 후보키(BCNF) → 다치 종속(4NF) → 조인 종속(5NF).']
      ];
      stage.innerHTML = '<div class="nf-d"></div><div class="nt-wrap"></div>';
      var d = stage.querySelector('.nf-d'), w = stage.querySelector('.nt-wrap');
      return { n: S.length, draw: function (i) { d.innerHTML = S[i][0]; w.innerHTML = S[i][1]; return S[i][2]; } };
    }
  };

  /* ---------- 관계대수 ---------- */
  D.relalg = {
    title: '셀렉트(σ)와 프로젝트(π)', speed: 2200,
    init: function (stage) {
      var cols = ['학번', '이름', '학년', '학과'], rows = [['1', '김민수', '3', '컴공'], ['2', '박지영', '2', '전자'], ['3', '이서준', '3', '전자'], ['4', '최유나', '1', '컴공']];
      var S = [
        [tbl('학생', cols, rows), '학생 릴레이션입니다. 차수(열) 4, 카디널리티(행) 4.'],
        [tbl('σ 학년=3 (학생)', cols, rows, { fadeRows: [1, 3], hlRows: [0, 2] }), '<b>σ (Select)</b>: 조건에 맞는 <b>행</b>만 고릅니다. SQL의 WHERE 학년 = 3'],
        [tbl('π 이름,학과 (σ 학년=3 (학생))', cols, rows, { fadeRows: [1, 3], hlRows: [0, 2], fade: ['학번', '학년'] }), '<b>π (Project)</b>: 원하는 <b>열</b>만 고릅니다. SQL의 SELECT 이름, 학과'],
        [tbl('결과', ['이름', '학과'], [['김민수', '컴공'], ['이서준', '전자']], { cls: 'new' }), '결과 = SELECT 이름, 학과 FROM 학생 WHERE 학년 = 3; σ는 가로(행), π는 세로(열)로 자릅니다.']
      ];
      stage.innerHTML = '<div class="nt-wrap"></div>';
      var w = stage.querySelector('.nt-wrap');
      return { n: S.length, draw: function (i) { w.innerHTML = S[i][0]; return S[i][1]; } };
    }
  };

  /* ---------- 트랜잭션 ---------- */
  D.tx = {
    title: '계좌 이체로 보는 원자성 (All or Nothing)', speed: 1800, modes: [['ok', '정상 완료'], ['fail', '중간 실패']],
    init: function (stage, m) {
      var S = m === 'ok' ? [
        [100, 50, '', '', [], 'A가 B에게 30원을 보냅니다. 출금과 입금은 하나의 트랜잭션입니다.'],
        [100, 50, '', '', ['BEGIN'], '트랜잭션 시작.'],
        [70, 50, 'pend', '', ['BEGIN', 'A −30'], 'A에서 30 출금. 아직 확정되지 않았습니다 (부분 완료 전).'],
        [70, 80, 'pend', 'pend', ['BEGIN', 'A −30', 'B +30'], 'B에 30 입금. 모든 연산 실행 = 부분 완료.'],
        [70, 80, 'ok', 'ok', ['BEGIN', 'A −30', 'B +30', 'COMMIT'], '<b>COMMIT</b>: 결과가 영구히 반영됩니다 (영속성). 합계 150원 유지 (일관성).']
      ] : [
        [100, 50, '', '', [], 'A가 B에게 30원을 보냅니다.'],
        [100, 50, '', '', ['BEGIN'], '트랜잭션 시작.'],
        [70, 50, 'pend', '', ['BEGIN', 'A −30'], 'A에서 30 출금 (아직 미확정).'],
        [70, 50, 'pend', 'err', ['BEGIN', 'A −30', '장애 발생!'], 'B에 입금하기 전에 장애. 이대로면 30원이 사라집니다.'],
        [100, 50, 'ok', 'ok', ['BEGIN', 'A −30', '장애 발생!', 'ROLLBACK'], '<b>ROLLBACK</b>: A도 원래 100으로 되돌립니다. 전부 하거나 전혀 안 하거나 = <b>원자성</b>.']
      ];
      stage.innerHTML = '<div class="tx"><div class="acc" data-a="A"><span>계좌 A</span><b></b></div><div class="tx-arrow">30원 →</div><div class="acc" data-a="B"><span>계좌 B</span><b></b></div><ol class="tlog"></ol></div>';
      var A = stage.querySelector('[data-a=A]'), B = stage.querySelector('[data-a=B]'), L = stage.querySelector('.tlog');
      return {
        n: S.length, draw: function (i) {
          var s = S[i];
          A.querySelector('b').textContent = s[0]; B.querySelector('b').textContent = s[1];
          A.className = 'acc ' + s[2]; B.className = 'acc ' + s[3];
          L.innerHTML = s[4].map(function (x, k) { return '<li class="' + (k === s[4].length - 1 ? 'new ' : '') + (x.indexOf('장애') > -1 ? 'bad' : '') + '">' + x + '</li>'; }).join('');
          return s[5];
        }
      };
    }
  };

  /* ---------- 비트 연산 ---------- */
  D.bits = {
    title: '비트 연산 (a = 5, b = 3, 8비트)', speed: 2200,
    init: function (stage) {
      function b8(x) { return (x & 255).toString(2).padStart(8, '0').split(''); }
      var ops = [['a &amp; b', 5 & 3, 1, '둘 다 1일 때만 1 → 0000 0001 = <b>1</b>'], ['a | b', 5 | 3, 1, '하나라도 1이면 1 → <b>7</b>'],
        ['a ^ b', 5 ^ 3, 1, '서로 다르면 1 (XOR) → <b>6</b>'], ['~a', ~5, 0, '0과 1을 모두 뒤집기 → 1111 1010 = <b>-6</b>. 이유: 음수는 2의 보수(-a = ~a + 1)라서 <b>~a = -a - 1 = -(a+1)</b>'],
        ['a &lt;&lt; 1', 5 << 1, 0, '왼쪽으로 한 칸 밀기 → <b>10</b> (×2)'], ['a &gt;&gt; 1', 5 >> 1, 0, '오른쪽으로 한 칸 밀기 → <b>2</b> (÷2, 나머지 버림)']];
      stage.innerHTML = '<div class="bits"></div>';
      var w = stage.querySelector('.bits');
      function row(label, bits, cls) {
        return '<div class="bitrow"><span class="bl">' + label + '</span>' + bits.map(function (b, k) { return '<span class="bit' + (b === '1' ? ' one' : '') + (cls ? ' ' + cls : '') + '" style="animation-delay:' + (k * 70) + 'ms">' + b + '</span>'; }).join('') + '</div>';
      }
      // 먼저 10진수 → 2진수: 자리값 칸(…8·4·2·1)에 1을 채워 합이 그 수가 되게
      var conv = [[5, '5 = 4 + 1 → 4칸과 1칸에 1 → 0000 <b>0101</b>'], [3, '3 = 2 + 1 → 2칸과 1칸에 1 → 0000 <b>0011</b>. 이제 이 두 수로 연산합니다.']];
      function place() { return '<div class="bitrow"><span class="bl">자리값</span>' + [128, 64, 32, 16, 8, 4, 2, 1].map(function (p) { return '<span class="bit" style="font-size:.75rem;color:var(--muted);border-style:dashed">' + p + '</span>'; }).join('') + '</div>'; }
      return {
        n: ops.length + conv.length, draw: function (i) {
          if (i < conv.length) { var c = conv[i]; w.innerHTML = place() + row(c[0] + ' =', b8(c[0]), 'new'); return c[1]; }
          i -= conv.length;
          var o = ops[i];
          w.innerHTML = row('a = 5', b8(5)) + (o[2] ? row('b = 3', b8(3)) : '') + '<div class="bit-op">' + o[0] + '</div>' + row('= ' + o[1], b8(o[1]), 'new');
          return o[3];
        }
      };
    }
  };

  /* ---------- 포인터 ---------- */
  D.ptr = {
    title: '포인터가 가리키는 곳', speed: 2200,
    init: function (stage) {
      var S = [[0, 'p = a', '*p = <b>10</b>', 'p는 배열의 시작 주소 1000을 가리킵니다. *p는 그 자리의 값 10.'],
        [1, 'p + 1', '*(p+1) = <b>20</b>', 'p+1은 1001이 아니라 <b>1004</b>. int는 4바이트라 한 칸에 4씩 늘어납니다.'],
        [2, 'p + 2', '*(p+2) = p[2] = <b>30</b>', '*(p+2)와 p[2]는 같은 뜻입니다.'],
        [0, 'p', '*p + 1 = 10 + 1 = <b>11</b>', '주의: *p+1은 값 10에 1을 더한 11. *(p+1)=20과 다릅니다 (* 가 + 보다 먼저).']];
      stage.innerHTML = '<div class="ptr"><div class="ptr-arrow"><span class="pa-l"></span><span class="pa-v">▼</span></div><div class="ptr-cells">' +
        [10, 20, 30, 40].map(function (v, k) { return '<div class="pc"><b>' + v + '</b><small>a[' + k + ']<br>' + (1000 + k * 4) + '번지</small></div>'; }).join('') + '</div><div class="ptr-res"></div></div>';
      var ar = stage.querySelector('.ptr-arrow'), lab = stage.querySelector('.pa-l'), res = stage.querySelector('.ptr-res'), pcs = [].slice.call(stage.querySelectorAll('.pc'));
      return {
        n: S.length, draw: function (i) {
          var s = S[i];
          ar.style.left = (s[0] * 25) + '%'; lab.textContent = s[1]; res.innerHTML = s[2];
          pcs.forEach(function (c, k) { c.classList.toggle('on', k === s[0]); });
          return s[3];
        }
      };
    }
  };

  /* ---------- 프로세스 상태 ---------- */
  D.proc = {
    title: '프로세스 상태 전이', speed: 1700,
    init: function (stage) {
      var id = nid();
      var N = { '생성': [60, 70], '준비': [190, 70], '실행': [330, 70], '종료': [450, 70], '대기': [260, 205] }, PH = PHONE.matches;
      var EDGE = {
        'gen-ready': ['M 98 70 L 150 70', '', 124, 58],
        'ready-run': ['M 215 50 Q 260 10 305 50', '디스패치', 260, 22],
        'run-ready': ['M 305 92 Q 260 128 215 92', '타이머 런아웃', 260, 130],
        'run-wait': ['M 330 94 L 288 182', '블록', PH ? 342 : 330, 150],
        'wait-ready': ['M 232 182 L 196 94', '웨이크업', PH ? 174 : 186, 150],
        'run-exit': ['M 370 70 L 412 70', '', 391, 58]
      };
      var seq = [['생성', null, '새 프로세스가 만들어졌습니다 (PCB 생성).'], ['준비', 'gen-ready', '승인되어 <b>준비</b> 큐에 들어갑니다. CPU를 기다립니다.'],
        ['실행', 'ready-run', '<b>디스패치</b>: 스케줄러가 CPU를 줍니다. 준비 → 실행.'], ['준비', 'run-ready', '<b>타이머 런아웃</b>: 할당 시간을 다 써서 다시 준비로.'],
        ['실행', 'ready-run', '다시 디스패치되어 실행합니다.'], ['대기', 'run-wait', '<b>블록</b>: 입출력을 요청해서 대기 상태로 갑니다.'],
        ['준비', 'wait-ready', '<b>웨이크업</b>: 입출력이 끝나 준비로. 대기에서 바로 실행으로는 못 갑니다!'],
        ['실행', 'ready-run', '디스패치되어 실행합니다.'], ['종료', 'run-exit', '작업을 마치고 <b>종료</b>합니다.']];
      stage.innerHTML = '<div class="ps"><svg viewBox="0 0 500 260" class="svg-abs" role="img" aria-label="프로세스 상태 전이도"><defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk"/></marker></defs>' +
        Object.keys(EDGE).map(function (k) { var e = EDGE[k]; return '<g class="pe" data-e="' + k + '"><path d="' + e[0] + '" marker-end="url(#' + id + ')"/><text x="' + e[2] + '" y="' + e[3] + '" class="pl"' + (PH ? ' style="font-size:16px"' : '') + '>' + e[1] + '</text></g>'; }).join('') +
        Object.keys(N).map(function (k) { return '<g class="pn" data-n="' + k + '" transform="translate(' + N[k][0] + ',' + N[k][1] + ')"><rect x="-38" y="-20" width="76" height="40" rx="20"/><text dy="5"' + (PH ? ' style="font-size:16px"' : '') + '>' + k + '</text></g>'; }).join('') +
        '</svg><div class="dot"></div></div>';
      var dot = stage.querySelector('.dot'), eds = stage.querySelectorAll('.pe'), nds = stage.querySelectorAll('.pn');
      return {
        n: seq.length, draw: function (i) {
          var s = seq[i], p = N[s[0]];
          dot.style.left = (p[0] / 500 * 100) + '%'; dot.style.top = ((p[1] - 26) / 260 * 100) + '%';
          [].forEach.call(eds, function (g) { g.classList.toggle('on', g.dataset.e === s[1]); });
          [].forEach.call(nds, function (g) { g.classList.toggle('on', g.dataset.n === s[0]); });
          return s[2];
        }
      };
    }
  };

  /* ---------- CPU 스케줄링 ---------- */
  function simCPU(m) {
    var P = [{ id: 'P1', a: 0, b: 5 }, { id: 'P2', a: 1, b: 3 }, { id: 'P3', a: 2, b: 1 }, { id: 'P4', a: 3, b: 2 }].map(function (p) { return { id: p.id, a: p.a, b: p.b, r: p.b, f: 0 }; });
    var tl = [], t = 0, D = [], left = function () { return P.some(function (p) { return p.r > 0; }); };
    if (m === 'hrn') {
      // HRN: 비선점. 고를 때마다 (대기 + 서비스) / 서비스 가 가장 큰 것
      while (left()) {
        var rh = P.filter(function (p) { return p.a <= t && p.r > 0; });
        if (!rh.length) { tl.push(null); t++; continue; }
        var cand = rh.map(function (p) { return { id: p.id, wait: t - p.a, b: p.b, v: (t - p.a + p.b) / p.b, p: p }; });
        cand.sort(function (x, y) { return y.v - x.v || x.p.a - y.p.a; });
        D.push({ t: t, c: cand });
        var h = cand[0].p;
        for (var kh = 0; kh < h.b; kh++) { tl.push(h.id); t++; }
        h.r = 0; h.f = t;
      }
    } else if (m === 'fcfs' || m === 'sjf') {
      while (left()) {
        var ready = P.filter(function (p) { return p.a <= t && p.r > 0; });
        if (!ready.length) { tl.push(null); t++; continue; }
        ready.sort(m === 'fcfs' ? function (x, y) { return x.a - y.a; } : function (x, y) { return x.b - y.b || x.a - y.a; });
        var p = ready[0];
        for (var k = 0; k < p.b; k++) { tl.push(p.id); t++; }
        p.r = 0; p.f = t;
      }
    } else if (m === 'srt') {
      while (left()) {
        var rd = P.filter(function (p) { return p.a <= t && p.r > 0; }).sort(function (x, y) { return x.r - y.r || x.a - y.a; });
        var c = rd[0]; tl.push(c.id); c.r--; t++; if (!c.r) c.f = t;
      }
    } else {
      var Q = 2, q = [], i = 0;
      var arrive = function () { while (i < P.length && P[i].a <= t) { q.push(P[i]); i++; } };
      arrive();
      while (left()) {
        if (!q.length) { tl.push(null); t++; arrive(); continue; }
        var x = q.shift(), run = Math.min(Q, x.r);
        for (var j = 0; j < run; j++) { tl.push(x.id); t++; x.r--; arrive(); }
        if (x.r > 0) q.push(x); else x.f = t;
      }
    }
    return { tl: tl, P: P, D: D };
  }
  D.cpu = {
    title: 'CPU 스케줄링 간트 차트', speed: 900, modes: [['fcfs', 'FCFS'], ['sjf', 'SJF'], ['srt', 'SRT'], ['rr', 'RR (q=2)'], ['hrn', 'HRN']],
    init: function (stage, m) {
      var r = simCPU(m), tl = r.tl, P = r.P, T = tl.length;
      var desc = { fcfs: '먼저 도착한 순서대로 (비선점)', sjf: '실행 시간이 가장 짧은 것부터, 끝날 때까지 (비선점)', srt: '남은 시간이 가장 짧은 것으로 매 순간 교체 (선점)', rr: '2초씩 돌아가며 실행, 다 못 끝내면 큐 뒤로 (선점)', hrn: '(대기 + 서비스) / 서비스 가 가장 큰 것부터 (비선점, SJF의 기아 보완)' }[m];
      stage.innerHTML = '<div class="cpu"><table class="ptab"><tr><th>프로세스</th><th>도착</th><th>실행</th><th>종료</th><th>반환</th><th>대기</th></tr>' + P.map(function (p) {
        return '<tr data-p="' + p.id + '"><td><span class="sw ' + p.id + '"></span>' + p.id + '</td><td>' + p.a + '</td><td>' + p.b + '</td><td class="tf">-</td><td class="tt">-</td><td class="tw">-</td></tr>';
      }).join('') + '</table><div class="gantt-wrap"><div class="gantt" style="grid-template-columns:repeat(' + T + ',minmax(24px,1fr))">' + tl.map(function (id) {
        return '<div class="gc ' + (id || 'idle') + '">' + (id || '') + '</div>';
      }).join('') + '</div><div class="gticks" style="grid-template-columns:repeat(' + T + ',minmax(24px,1fr))">' + tl.map(function (x, k) { return '<span>' + k + '</span>'; }).join('') + '<b>' + T + '</b></div></div></div>';
      var gcs = [].slice.call(stage.querySelectorAll('.gc')), rows = {};
      [].forEach.call(stage.querySelectorAll('.ptab tr[data-p]'), function (tr) { rows[tr.dataset.p] = tr; });
      var avg = P.reduce(function (s, p) { return s + (p.f - p.a - p.b); }, 0) / P.length, avgT = P.reduce(function (s, p) { return s + (p.f - p.a); }, 0) / P.length;
      var dec = {}; (r.D || []).forEach(function (d) { dec[d.t] = d.c; });
      function fx(v) { return Math.round(v * 100) / 100; }
      return {
        n: T + 1, draw: function (i) {
          gcs.forEach(function (g, k) { g.classList.toggle('show', k < i); g.classList.toggle('now', k === i - 1); });
          P.forEach(function (p) {
            var done = p.f <= i;
            rows[p.id].querySelector('.tf').textContent = done ? p.f : '-';
            rows[p.id].querySelector('.tt').textContent = done ? (p.f - p.a) : '-';
            rows[p.id].querySelector('.tw').textContent = done ? (p.f - p.a - p.b) : '-';
          });
          if (i === 0) return '<b>' + desc + '</b>. 반환 = 종료 − 도착, 대기 = 반환 − 실행';
          var c = dec[i - 1], hc = c && c.length > 1 ? '시각 ' + (i - 1) + ' HRN 계산: ' + c.map(function (q) { return q.id + ' = (' + q.wait + '+' + q.b + ')/' + q.b + ' = ' + fx(q.v); }).join(', ') + ' → 가장 큰 <b>' + c[0].id + '</b> 실행. ' : '';
          if (i === T) return hc + '시각 ' + (T - 1) + '~' + T + ': <b>' + (tl[T - 1] || '쉼') + '</b> 실행으로 끝. 평균 반환 = <b>' + fx(avgT) + '</b>, 평균 대기 = <b>' + fx(avg) + '</b> (평균 대기 비교: FCFS 4 · SJF 3.25 · SRT 2.25 · RR 4.5 · HRN 3.5)';
          if (hc) return hc;
          return '시각 ' + (i - 1) + '~' + i + ': <b>' + (tl[i - 1] || '쉼') + '</b> 실행';
        }
      };
    }
  };

  /* ---------- 교착상태 ---------- */
  D.dead = {
    title: '교착상태가 생기는 과정', speed: 2000,
    init: function (stage) {
      var id = nid(), idb = nid();
      var E = [['M 100 160 L 100 92', 'hold', 'R1 → P1 점유'], ['M 400 92 L 400 160', 'hold', 'R2 → P2 점유'], ['M 132 60 L 362 60', 'req', 'P1 → R2 요청'], ['M 368 190 L 138 190', 'req', 'P2 → R1 요청']];
      stage.innerHTML = '<svg viewBox="0 0 500 240" class="svg" role="img" aria-label="자원 할당 그래프"><defs>' +
        '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk-ink"/></marker>' +
        '<marker id="' + idb + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk-bad"/></marker></defs>' +
        E.map(function (e, k) { return '<g class="de ' + e[1] + '" data-k="' + k + '"><path d="' + e[0] + '" marker-end="url(#' + id + ')" data-m1="' + id + '" data-m2="' + idb + '"/><text class="pl" x="' + (k < 2 ? (k ? 412 : 88) : 250) + '" y="' + (k < 2 ? 130 : (k === 2 ? 48 : 214)) + '" text-anchor="' + (k === 0 ? 'end' : k === 1 ? 'start' : 'middle') + '">' + e[2] + '</text></g>'; }).join('') +
        '<g class="dn" transform="translate(100,60)"><circle r="30"/><text dy="5">P1</text></g><g class="dn" transform="translate(400,190)"><circle r="30"/><text dy="5">P2</text></g>' +
        '<g class="dn res" transform="translate(100,190)"><rect x="-30" y="-28" width="60" height="56" rx="4"/><text dy="5">R1</text></g><g class="dn res" transform="translate(400,60)"><rect x="-30" y="-28" width="60" height="56" rx="4"/><text dy="5">R2</text></g></svg>';
      var es = [].slice.call(stage.querySelectorAll('.de'));
      var caps = ['프로세스 P1, P2와 자원 R1, R2 (각각 하나뿐).', '<b>상호 배제</b>: P1이 R1을 차지합니다. 한 번에 한 프로세스만 쓸 수 있습니다.', 'P2가 R2를 차지합니다.',
        '<b>점유와 대기</b>: P1이 R1을 쥔 채로 R2를 요청하고 기다립니다.', '<b>비선점</b>: P2도 R2를 쥔 채 R1을 요청. 남의 자원을 빼앗을 수 없습니다.',
        '<b>환형 대기</b>: P1 → R2 → P2 → R1 → P1 원형으로 서로 기다립니다. 교착상태! 네 조건 중 하나만 깨도 예방됩니다.'];
      return {
        n: 6, draw: function (i) {
          es.forEach(function (g, k) {
            g.classList.toggle('on', k < i); g.classList.toggle('cyc', i === 5);
            var p = g.querySelector('path'); p.setAttribute('marker-end', 'url(#' + (i === 5 ? p.dataset.m2 : p.dataset.m1) + ')');
          });
          return caps[i];
        }
      };
    }
  };

  /* ---------- 메모리 배치 ---------- */
  D.fit = {
    title: '13K 프로그램을 어디에 넣을까', speed: 2200,
    init: function (stage) {
      var B = [[10, 1], [16, 0], [8, 1], [14, 0], [6, 1], [30, 0]], tot = 84;
      stage.innerHTML = '<div class="mem">' + B.map(function (b, k) {
        return '<div class="blk' + (b[1] ? ' used' : '') + '" style="flex:' + b[0] + '"><div class="fill"></div><span>' + (b[1] ? '사용 중' : b[0] + 'K') + '</span></div>';
      }).join('') + '</div><div class="mem-tag"></div>';
      var bl = [].slice.call(stage.querySelectorAll('.blk')), tag = stage.querySelector('.mem-tag');
      var S = [[-1, '', '빈 공간은 16K, 14K, 30K 세 곳. 13K 프로그램을 넣어 봅니다.'],
        [1, '최초 적합 (First Fit)', '앞에서부터 찾다가 <b>처음 들어가는</b> 16K에 넣습니다. 3K가 남습니다.'],
        [3, '최적 적합 (Best Fit)', '남는 공간이 <b>가장 작은</b> 14K에 넣습니다. 1K만 남습니다.'],
        [5, '최악 적합 (Worst Fit)', '<b>가장 큰</b> 30K에 넣습니다. 17K가 남습니다.']];
      return {
        n: S.length, draw: function (i) {
          var s = S[i];
          bl.forEach(function (b, k) { b.classList.toggle('sel', k === s[0]); b.querySelector('.fill').style.width = k === s[0] ? (13 / B[k][0] * 100) + '%' : '0'; });
          tag.textContent = s[1] ? s[1] + ' · 남는 공간 ' + (B[s[0]][0] - 13) + 'K (내부 단편화)' : '';
          return s[2];
        }
      };
    }
  };

  /* ---------- 페이지 교체 ---------- */
  function simPage(m, ref, F) {
    var fr = [], meta = [], out = [];
    ref.forEach(function (p, t) {
      var idx = fr.indexOf(p), victim = null, slot;
      if (idx > -1) { meta[idx].last = t; out.push({ fr: fr.slice(), hit: 1, slot: idx }); return; }
      if (fr.length < F) { fr.push(p); meta.push({ load: t, last: t }); slot = fr.length - 1; }
      else {
        if (m === 'fifo') slot = meta.reduce(function (b, x, k) { return x.load < meta[b].load ? k : b; }, 0);
        else if (m === 'lru') slot = meta.reduce(function (b, x, k) { return x.last < meta[b].last ? k : b; }, 0);
        else {
          var nx = fr.map(function (q) { var n = ref.indexOf(q, t + 1); return n < 0 ? 1e9 : n; });
          slot = nx.reduce(function (b, x, k) { return x > nx[b] ? k : b; }, 0);
        }
        victim = fr[slot]; fr[slot] = p; meta[slot] = { load: t, last: t };
      }
      out.push({ fr: fr.slice(), hit: 0, slot: slot, victim: victim });
    });
    return out;
  }
  D.page = {
    title: '페이지 교체 (프레임 3개)', speed: 1200, modes: [['fifo', 'FIFO'], ['lru', 'LRU'], ['opt', 'OPT']],
    init: function (stage, m) {
      var ref = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3], F = 3, R = simPage(m, ref, F);
      var why = { fifo: '가장 <b>먼저 들어온</b>', lru: '가장 <b>오랫동안 안 쓴</b>', opt: '앞으로 가장 <b>늦게 쓰일</b>' }[m];
      var total = R.filter(function (r) { return !r.hit; }).length;
      stage.innerHTML = '<div class="pg-wrap"><table class="pg"><tr><th>참조</th>' + ref.map(function (p, k) { return '<th data-c="' + k + '">' + p + '</th>'; }).join('') + '</tr>' +
        range(F).map(function (f) { return '<tr><th>프레임' + (f + 1) + '</th>' + ref.map(function (p, k) { return '<td data-c="' + k + '" data-f="' + f + '"></td>'; }).join('') + '</tr>'; }).join('') +
        '<tr><th>결과</th>' + ref.map(function (p, k) { return '<td data-c="' + k + '" class="res"></td>'; }).join('') + '</tr></table></div>';
      var cells = [].slice.call(stage.querySelectorAll('[data-c]'));
      return {
        n: ref.length + 1, draw: function (i) {
          cells.forEach(function (c) {
            var k = +c.dataset.c, r = R[k];
            c.classList.toggle('future', k >= i); c.classList.toggle('now', k === i - 1);
            if (c.tagName === 'TH') return;
            if (k >= i) { c.textContent = ''; c.className = c.className.replace(/ ?(new|hit|miss)/g, ''); return; }
            if (c.classList.contains('res')) { c.textContent = r.hit ? '적중' : '부재'; c.classList.toggle('hit', !!r.hit); c.classList.toggle('miss', !r.hit); }
            else { var f = +c.dataset.f; c.textContent = r.fr[f] == null ? '' : r.fr[f]; c.classList.toggle('new', !r.hit && r.slot === f); c.classList.toggle('hit', !!r.hit && r.slot === f); }
          });
          if (i === 0) return '참조열 7 0 1 2 0 3 0 4 2 3. 꽉 차면 ' + why + ' 페이지를 내보냅니다.';
          var r = R[i - 1], p = ref[i - 1], s;
          if (r.hit) s = '<b>' + p + '</b> 이미 있음 → 적중';
          else if (r.victim == null) s = '<b>' + p + '</b> 없음 → 부재. 빈 프레임에 넣기';
          else s = '<b>' + p + '</b> 없음 → 부재. ' + why + ' <b>' + r.victim + '</b> 를 내보냄';
          if (i === ref.length) s += ' · 총 페이지 부재 <b>' + total + '회</b> (FIFO 9 · LRU 8 · OPT 6)';
          return s;
        }
      };
    }
  };

  /* ---------- OSI 캡슐화 ---------- */
  D.osi = {
    title: '데이터가 계층을 지나는 모습 (캡슐화)', speed: 1200,
    init: function (stage) {
      var L = ['응용', '표현', '세션', '전송', '네트워크', '데이터 링크', '물리'];
      function pk(level) {
        if (level <= 2) return [['데이터', 'dt']];
        if (level === 3) return [['TCP', 'h4'], ['데이터', 'dt']];
        if (level === 4) return [['IP', 'h3'], ['TCP', 'h4'], ['데이터', 'dt']];
        if (level === 5) return [['MAC', 'h2'], ['IP', 'h3'], ['TCP', 'h4'], ['데이터', 'dt'], ['FCS', 'h2']];
        return [['0110101001…', 'bt']];
      }
      var pdu = ['메시지', '메시지', '메시지', '세그먼트', '패킷', '프레임', '비트'];
      var sendCap = ['응용 계층: 사용자가 보낼 데이터를 만듭니다.', '표현 계층: 암호화·압축·코드 변환.', '세션 계층: 대화(연결)를 관리합니다.',
        '전송 계층: <b>TCP 헤더</b>(포트 번호)를 붙임 → <b>세그먼트</b>', '네트워크 계층: <b>IP 헤더</b>(IP 주소)를 붙임 → <b>패킷</b>',
        '데이터 링크 계층: <b>MAC 헤더 + 트레일러(FCS)</b> → <b>프레임</b>', '물리 계층: 전기 신호 <b>비트</b>로 바꿉니다.'];
      var steps = [];
      range(7).forEach(function (k) { steps.push({ side: 's', lv: k, cap: sendCap[k] }); });
      steps.push({ side: 'm', lv: 6, cap: '케이블(전송 매체)을 타고 상대에게 갑니다.' });
      for (var k = 6; k >= 0; k--) steps.push({ side: 'r', lv: k, cap: (k === 6 ? '받는 쪽은 아래에서 위로 올라가며 ' : '') + L[k] + ' 계층: ' + (k >= 3 && k <= 5 ? '자기 계층의 헤더를 떼어냅니다 (역캡슐화).' : k === 6 ? '비트를 받습니다.' : k === 0 ? '원래 데이터가 도착했습니다.' : '처리 후 위로 전달.') });
      stage.innerHTML = '<div class="osi"><div class="osi-h">보내는 쪽</div><div class="osi-h">받는 쪽</div>' + L.map(function (n, k) {
        return '<div class="ol" data-s="s" data-l="' + k + '"><span class="ln">' + (7 - k) + ' ' + n + '</span><span class="slot"></span></div><div class="ol" data-s="r" data-l="' + k + '"><span class="ln">' + (7 - k) + ' ' + n + '</span><span class="slot"></span></div>';
      }).join('') + '<div class="ol medium" data-s="m" data-l="6"><span class="ln">전송 매체</span><span class="slot"></span></div></div>';
      var rows = [].slice.call(stage.querySelectorAll('.ol'));
      return {
        n: steps.length, draw: function (i) {
          var s = steps[i];
          rows.forEach(function (r) {
            var on = r.dataset.s === s.side && +r.dataset.l === s.lv;
            r.classList.toggle('on', on);
            r.querySelector('.slot').innerHTML = on ? '<span class="pkt new">' + pk(s.lv).map(function (g) { return '<span class="seg ' + g[1] + '">' + g[0] + '</span>'; }).join('') + '</span><em>' + pdu[s.lv] + '</em>' : '';
          });
          return s.cap;
        }
      };
    }
  };

  /* ---------- TCP 3-way handshake / SYN Flooding ---------- */
  function hsDef(defMode) {
    var modes = [['normal', '정상 연결'], ['flood', 'SYN Flooding']];
    if (defMode === 'flood') modes.reverse();
    return {
      title: 'TCP 3-way handshake와 SYN Flooding', speed: 1500, modes: modes,
      init: function (stage, m) {
        var S;
        if (m === 'normal') S = [
          [[], 'LISTEN', 0, '서버는 연결 요청을 기다립니다 (LISTEN).'],
          [[['r', 'SYN']], 'SYN_RECEIVED', 1, '① 클라이언트: "연결하자" (<b>SYN</b>). 서버는 대기 큐에 자리를 하나 잡습니다.'],
          [[['r', 'SYN'], ['l', 'SYN + ACK']], 'SYN_RECEIVED', 1, '② 서버: "알았어, 너도 확인해" (<b>SYN+ACK</b>).'],
          [[['r', 'SYN'], ['l', 'SYN + ACK'], ['r', 'ACK']], 'ESTABLISHED', 0, '③ 클라이언트: "확인" (<b>ACK</b>) → 연결 성립. 대기 큐를 비웁니다. TCP는 연결형이라 이 과정이 필요합니다.']];
        else {
          S = [[[], 'LISTEN', 0, '공격자가 출발지 IP를 가짜로 바꿔 SYN만 계속 보냅니다.']];
          var msgs = [];
          for (var k = 1; k <= 4; k++) { msgs = msgs.concat([['r', 'SYN (가짜 IP ' + k + ')'], ['l', 'SYN+ACK → 응답 없음', 'lost']]); S.push([msgs.slice(-4), 'SYN_RECEIVED', k, '서버는 오지 않을 ACK를 기다리며 대기 큐를 채웁니다 (' + k + '/4).']); }
          S.push([[['r', 'SYN (가짜 IP 4)'], ['l', 'SYN+ACK → 응답 없음', 'lost'], ['r', 'SYN (정상 사용자)', 'deny']], '큐 가득 참', 4, '대기 큐가 꽉 차서 <b>정상 사용자의 접속이 거부</b>됩니다 → 서비스 거부(DoS). 대책: SYN 쿠키, 대기 시간 단축, 방화벽·IPS.']);
        }
        stage.innerHTML = '<div class="hs"><div class="hs-top"><b>' + (m === 'normal' ? '클라이언트' : '공격자') + '</b><span class="hs-st"></span><b>서버</b></div><div class="hs-msgs"></div><div class="hs-q"><span>서버 대기 큐 (Backlog)</span><div class="hq">' + range(4).map(function () { return '<i></i>'; }).join('') + '</div></div></div>';
        var ms = stage.querySelector('.hs-msgs'), st = stage.querySelector('.hs-st'), qs = [].slice.call(stage.querySelectorAll('.hq i'));
        return {
          n: S.length, draw: function (i) {
            var s = S[i], prevLen = i > 0 ? S[i - 1][0].length : 0;
            ms.innerHTML = s[0].map(function (x, k) { return '<div class="msg ' + x[0] + ' ' + (x[2] || '') + (k >= prevLen || m === 'flood' && k >= s[0].length - 2 ? ' new' : '') + '"><span class="ml">' + x[1] + '</span><span class="line"></span></div>'; }).join('') || '<div class="muted hs-empty">아직 주고받은 메시지 없음</div>';
            st.textContent = '서버 상태: ' + s[1];
            qs.forEach(function (q, k) { q.classList.toggle('full', k < s[2]); q.classList.toggle('bad', m === 'flood' && k < s[2]); });
            return s[3];
          }
        };
      }
    };
  }
  D.hs = hsDef('normal');
  D.flood = hsDef('flood');

  /* ---------- 임계 경로 ---------- */
  D.cpm = {
    title: '임계 경로(CPM) 찾기', speed: 2200,
    init: function (stage) {
      var id = nid(), N = { 1: [45, 120], 2: [200, 45], 3: [200, 195], 4: [345, 120], 5: [460, 120] };
      var E = [['1', '2', 'A', 3], ['1', '3', 'B', 2], ['2', '4', 'C', 4], ['3', '4', 'D', 6], ['4', '5', 'E', 2]];
      stage.innerHTML = '<svg viewBox="0 0 500 240" class="svg" role="img" aria-label="작업 네트워크"><defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk-ink"/></marker></defs>' +
        E.map(function (e, k) {
          var a = N[e[0]], b = N[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), r = 22;
          return '<g class="ce" data-k="' + k + '"><line x1="' + (a[0] + dx / L * r) + '" y1="' + (a[1] + dy / L * r) + '" x2="' + (b[0] - dx / L * r) + '" y2="' + (b[1] - dy / L * r) + '" marker-end="url(#' + id + ')"/><text class="pl cl" x="' + ((a[0] + b[0]) / 2) + '" y="' + ((a[1] + b[1]) / 2 - 8) + '">' + e[2] + ' (' + e[3] + '일)</text></g>';
        }).join('') + Object.keys(N).map(function (k) { return '<g class="dn" transform="translate(' + N[k][0] + ',' + N[k][1] + ')"><circle r="20"/><text dy="5">' + k + '</text></g>'; }).join('') + '</svg>';
      var es = [].slice.call(stage.querySelectorAll('.ce'));
      var S = [[[], '', '화살표 = 작업, 숫자 = 걸리는 날. 1에서 5까지 가는 경로는 두 개입니다.'],
        [[0, 2, 4], 'p1', '경로 A → C → E = 3 + 4 + 2 = <b>9일</b>'],
        [[1, 3, 4], 'p2', '경로 B → D → E = 2 + 6 + 2 = <b>10일</b>'],
        [[1, 3, 4], 'crit', '<b>가장 긴</b> B → D → E 가 임계 경로. 프로젝트는 최소 10일 걸립니다. 이 경로 작업이 늦으면 전체가 늦고, A·C 경로는 1일 여유가 있습니다.']];
      return { n: S.length, draw: function (i) { var s = S[i]; es.forEach(function (g, k) { g.setAttribute('class', 'ce' + (s[0].indexOf(k) > -1 ? ' ' + s[1] : '')); }); return s[2]; } };
    }
  };

  /* ---------- 암호화 ---------- */
  D.crypto = {
    title: '대칭키 · 공개키 · 전자서명', speed: 1900, modes: [['sym', '대칭키'], ['asym', '공개키'], ['sign', '전자서명']],
    init: function (stage, m) {
      var K = { sh: ['비밀키 K', 'k-sh'], bpub: ['Bob 공개키', 'k-pub'], bpri: ['Bob 개인키', 'k-pri'], apub: ['Alice 공개키', 'k-pub'], apri: ['Alice 개인키', 'k-pri'] };
      var S = {
        sym: [[['sh'], ['sh'], 'a', '평문', '', '두 사람이 <b>같은 비밀키 K</b>를 미리 나눠 갖습니다. 키를 안전하게 나누는 것이 어렵습니다.'],
          [['sh'], ['sh'], 'a', '암호문', 'sh', 'Alice가 K로 암호화합니다.'],
          [['sh'], ['sh'], 'mid', '암호문', 'sh', '중간에 가로채도 K가 없으면 읽을 수 없습니다.'],
          [['sh'], ['sh'], 'b', '평문', 'sh', 'Bob이 <b>같은 K</b>로 복호화. 빠르지만 n명이면 키가 n(n−1)/2개 필요합니다. 예: DES, AES, SEED']],
        asym: [[['bpub'], ['bpub', 'bpri'], 'a', '평문', '', 'Bob이 키 한 쌍을 만듭니다. <b>공개키</b>는 모두에게, <b>개인키</b>는 Bob만.'],
          [['bpub'], ['bpub', 'bpri'], 'a', '암호문', 'bpub', 'Alice는 <b>Bob의 공개키</b>로 암호화합니다.'],
          [['bpub'], ['bpub', 'bpri'], 'mid', '암호문', 'bpub', '공개키로 잠근 것은 공개키로 열 수 없습니다.'],
          [['bpub'], ['bpub', 'bpri'], 'b', '평문', 'bpri', 'Bob만 <b>자기 개인키</b>로 복호화합니다. 키는 1인당 2개 → 2n개. 예: RSA, ECC']],
        sign: [[['apri', 'apub'], ['apub'], 'a', '문서', '', 'Alice가 키 한 쌍을 갖고 있고, Bob은 Alice의 공개키를 압니다.'],
          [['apri', 'apub'], ['apub'], 'a', '문서+서명', 'apri', 'Alice가 <b>자기 개인키</b>로 서명합니다.'],
          [['apri', 'apub'], ['apub'], 'mid', '문서+서명', 'apri', '서명된 문서를 보냅니다.'],
          [['apri', 'apub'], ['apub'], 'b', '검증 완료', 'apub', 'Bob이 <b>Alice 공개키</b>로 검증 → Alice만 만들 수 있는 서명이므로 나중에 안 보냈다고 못 합니다 (<b>부인 방지</b>).']]
      }[m];
      stage.innerHTML = '<div class="cr"><div class="who wa"><b>Alice</b><div class="keys"></div></div><div class="chan"></div><div class="who wb"><b>Bob</b><div class="keys"></div></div><div class="env"><span class="env-t"></span><span class="env-k"></span></div></div>';
      var ka = stage.querySelector('.wa .keys'), kb = stage.querySelector('.wb .keys'), env = stage.querySelector('.env');
      function chips(list) { return list.map(function (k) { return '<span class="key ' + K[k][1] + '">' + K[k][0] + '</span>'; }).join(''); }
      return {
        n: S.length, draw: function (i) {
          var s = S[i];
          ka.innerHTML = chips(s[0]); kb.innerHTML = chips(s[1]);
          env.className = 'env at-' + s[2] + (s[3] === '평문' || s[3] === '문서' ? '' : ' locked') + (s[3] === '검증 완료' ? ' verified' : '');
          env.querySelector('.env-t').textContent = s[3];
          env.querySelector('.env-k').innerHTML = s[4] ? '<span class="key ' + K[s[4]][1] + '">' + K[s[4]][0] + '</span>' : '';
          return s[5];
        }
      };
    }
  };

  /* ---------- 벨-라파듈라 / 비바 ---------- */
  D.blp = {
    title: '보안 모델: 위·아래로 읽기와 쓰기', speed: 2000, modes: [['blp', '벨-라파듈라 (기밀성)'], ['biba', '비바 (무결성)']],
    init: function (stage, m) {
      var V = m === 'blp'
        ? [['up', '읽기', 0, '자기보다 높은 등급 문서를 읽으면 비밀이 새어 나갑니다 → <b>No Read Up</b>'], ['down', '읽기', 1, '낮은 등급 문서 읽기는 허용.'],
          ['up', '쓰기', 1, '높은 등급에 쓰는 것은 허용. 비밀이 아래로 새지 않습니다.'], ['down', '쓰기', 0, '낮은 등급에 쓰면 비밀이 아래로 흘러갑니다 → <b>No Write Down</b>']]
        : [['up', '읽기', 1, '더 믿을 만한(높은 등급) 정보 읽기는 허용.'], ['down', '읽기', 0, '오염됐을 수 있는 낮은 등급을 읽으면 무결성이 깨집니다 → <b>No Read Down</b>'],
          ['up', '쓰기', 0, '높은 등급 데이터를 오염시킬 수 있어 금지 → <b>No Write Up</b>'], ['down', '쓰기', 1, '아래로 쓰기는 허용.']];
      stage.innerHTML = '<div class="blp"><div class="band" data-b="up">높은 등급 (1급 비밀)<span class="vd"></span></div><div class="band me">주체: 2급 사용자</div><div class="band" data-b="down">낮은 등급 (3급)<span class="vd"></span></div></div><div class="blp-sum"></div>';
      var up = stage.querySelector('[data-b=up]'), dn = stage.querySelector('[data-b=down]'), sum = stage.querySelector('.blp-sum');
      return {
        n: V.length + 1, draw: function (i) {
          [up, dn].forEach(function (b) { b.classList.remove('ok', 'no'); b.querySelector('.vd').textContent = ''; });
          sum.innerHTML = V.slice(0, i).map(function (v) { return '<span class="pill ' + (v[2] ? 'ok' : 'no') + '">' + (v[0] === 'up' ? '위로' : '아래로') + ' ' + v[1] + ' ' + (v[2] ? '✓ 허용' : '✕ 금지') + '</span>'; }).join('');
          if (i === 0) return m === 'blp' ? '<b>벨-라파듈라</b>는 비밀 유출을 막는 <b>기밀성</b> 모델입니다.' : '<b>비바</b>는 데이터 오염을 막는 <b>무결성</b> 모델입니다. 벨-라파듈라와 정반대.';
          var v = V[i - 1], b = v[0] === 'up' ? up : dn;
          b.classList.add(v[2] ? 'ok' : 'no');
          b.querySelector('.vd').textContent = (v[0] === 'up' ? '↑ ' : '↓ ') + v[1] + ' ' + (v[2] ? '✓ 허용' : '✕ 금지');
          return v[3];
        }
      };
    }
  };

  /* ---------- RAID ---------- */
  D.raid = {
    title: 'RAID는 블록을 어떻게 나눠 담을까', speed: 1300, modes: [['r0', 'RAID 0'], ['r1', 'RAID 1'], ['r5', 'RAID 5']],
    init: function (stage, m) {
      var disks = m === 'r1' ? 2 : 3, place = [];
      if (m === 'r0') ['A1', 'A2', 'A3', 'A4', 'A5', 'A6'].forEach(function (b, k) { place.push([[k % 3, b]]); });
      if (m === 'r1') ['A1', 'A2', 'A3'].forEach(function (b) { place.push([[0, b], [1, b]]); });
      if (m === 'r5') place = [[[0, 'A1'], [1, 'A2'], [2, 'P1']], [[0, 'A3'], [1, 'P2'], [2, 'A4']], [[0, 'P3'], [1, 'A5'], [2, 'A6']]];
      var intro = { r0: '<b>스트라이핑</b>: 블록을 디스크에 번갈아 나눠 씁니다.', r1: '<b>미러링</b>: 같은 블록을 두 디스크에 똑같이 씁니다.', r5: '<b>패리티 분산</b>: 데이터와 패리티(P)를 디스크마다 돌아가며 씁니다.' }[m];
      var fail = { r0: '디스크 2 고장 → 그 디스크의 블록이 사라져 <b>복구 불가</b>. 빠르지만 안전장치가 없습니다.', r1: '디스크 2 고장 → 디스크 1에 똑같은 사본이 있어 <b>안전</b>. 대신 용량은 절반만 씁니다.', r5: '디스크 2 고장 → 남은 블록과 패리티로 계산해 <b>복구</b> (A2 = A1 ⊕ P1). 최소 3개 디스크 필요.' }[m];
      stage.innerHTML = '<div class="raid">' + range(disks).map(function (d) { return '<div class="disk"><h5>디스크 ' + (d + 1) + '</h5><div class="dblk"></div></div>'; }).join('') + '</div>';
      var ds = [].slice.call(stage.querySelectorAll('.disk'));
      return {
        n: place.length + 2, draw: function (i) {
          var upto = Math.min(i, place.length);
          ds.forEach(function (d, k) {
            var html = '';
            place.slice(0, upto).forEach(function (row, r) { row.forEach(function (p) { if (p[0] === k) html += '<div class="rb' + (p[1][0] === 'P' ? ' par' : '') + (r === upto - 1 && i <= place.length ? ' new' : '') + '">' + p[1] + '</div>'; }); });
            d.querySelector('.dblk').innerHTML = html;
            d.classList.toggle('fail', i === place.length + 1 && k === 1);
          });
          if (i === 0) return intro;
          if (i <= place.length) return intro + ' (' + i + '/' + place.length + ')';
          return fail;
        }
      };
    }
  };

  /* ---------- 서브네팅 (직접 해보기) ---------- */
  D.subnet = {
    title: '서브넷 계산기: 192.168.1.0', interactive: function (stage) {
      stage.innerHTML = '<div class="sn"><label for="snr">프리픽스 <b class="snp"></b></label><input id="snr" type="range" min="24" max="30" value="26"><div class="sn-bits"></div><div class="sn-info"></div><div class="sn-list"></div></div>';
      var r = stage.querySelector('#snr'), pv = stage.querySelector('.snp'), bits = stage.querySelector('.sn-bits'), info = stage.querySelector('.sn-info'), list = stage.querySelector('.sn-list');
      function up() {
        var p = +r.value, size = Math.pow(2, 32 - p), subs = Math.pow(2, p - 24), last = 256 - size;
        pv.textContent = '/' + p;
        bits.innerHTML = range(32).map(function (k) { return '<span class="b ' + (k < p ? 'net' : 'host') + (k % 8 === 7 && k < 31 ? ' gap' : '') + '">' + (k < p ? 1 : 0) + '</span>'; }).join('');
        info.innerHTML = '<span>서브넷 마스크 <b>255.255.255.' + last + '</b></span><span>빌린 비트 ' + (p - 24) + ' → 서브넷 <b>2<sup>' + (p - 24) + '</sup> = ' + subs + '개</b></span><span>서브넷당 주소 2<sup>' + (32 - p) + '</sup> = ' + size + ' → 호스트 <b>' + (size - 2) + '개</b> (네트워크·브로드캐스트 주소 제외)</span>';
        list.innerHTML = range(Math.min(subs, 8)).map(function (s) {
          var a = s * size; return '<div><b>' + (s + 1) + '</b> 192.168.1.' + a + ' ~ .' + (a + size - 1) + ' <small>사용 가능 .' + (a + 1) + ' ~ .' + (a + size - 2) + '</small></div>';
        }).join('') + (subs > 8 ? '<div class="muted">… 외 ' + (subs - 8) + '개</div>' : '');
      }
      r.addEventListener('input', up); up();
    }
  };

  /* ---------- chmod (직접 해보기) ---------- */
  D.chmod = {
    title: 'chmod 권한 계산기', interactive: function (stage) {
      var who = ['소유자', '그룹', '기타'], perm = [['r', 4, '읽기'], ['w', 2, '쓰기'], ['x', 1, '실행']], init = [7, 5, 4];
      stage.innerHTML = '<div class="chm"><table><tr><th></th>' + perm.map(function (p) { return '<th>' + p[0] + ' (' + p[1] + ')<br><small>' + p[2] + '</small></th>'; }).join('') + '<th>합</th></tr>' +
        who.map(function (w, i) { return '<tr><th>' + w + '</th>' + perm.map(function (p, j) { var idn = 'chm-' + i + '-' + j; return '<td><input type="checkbox" id="' + idn + '" data-i="' + i + '" data-v="' + p[1] + '"' + (init[i] & p[1] ? ' checked' : '') + ' aria-label="' + w + ' ' + p[2] + '"></td>'; }).join('') + '<td class="sum" data-i="' + i + '"></td></tr>'; }).join('') +
        '</table><div class="chm-out"></div></div>';
      var boxes = [].slice.call(stage.querySelectorAll('input')), out = stage.querySelector('.chm-out');
      function up() {
        var n = [0, 0, 0];
        boxes.forEach(function (b) { if (b.checked) n[+b.dataset.i] += +b.dataset.v; });
        stage.querySelectorAll('.sum').forEach(function (s) { s.textContent = n[+s.dataset.i]; });
        var str = n.map(function (v) { return (v & 4 ? 'r' : '-') + (v & 2 ? 'w' : '-') + (v & 1 ? 'x' : '-'); }).join(' ');
        out.innerHTML = '<code>chmod ' + n.join('') + ' file</code> → <b>' + str + '</b>';
      }
      stage.addEventListener('change', up); up();
    }
  };

  /* ---------- 차시 제목 → 애니메이션 ---------- */
  var MAP = [
    ['소프트웨어 생명주기 모델', ['waterfall']], ['요구사항 공학', ['req']], ['결합도 · 응집도', ['coupling', 'cohesion']],
    ['자료구조 분류', ['stack', 'stackq']], ['트리 · 그래프', ['trav']], ['수식 표기법 변환', ['postfix']], ['정렬 · 검색', ['sort', 'bin']],
    ['화이트박스 vs 블랙박스', ['cov', 'boundary']], ['테스트 레벨 · 통합 테스트', ['integ']], ['형상 관리', ['scm']],
    ['DB 설계 순서', ['dbdesign']], ['관계대수', ['relalg']], ['정규화', ['normal']], ['SELECT 문', ['sqlorder', 'sqlrun']], ['트랜잭션 ACID', ['tx']],
    ['비트 · 증감 연산', ['bits']], ['C 포인터', ['ptr']], ['운영체제 · 프로세스', ['proc']], ['CPU 스케줄링', ['cpu']], ['교착상태', ['dead']],
    ['기억장치 관리', ['fit']], ['페이지 교체 알고리즘', ['page']], ['디스크 스케줄링', ['chmod']], ['OSI 7계층', ['osi']], ['프로토콜 · 포트', ['hs', 'arq']],
    ['IP 주소 · 서브네팅', ['subnet']], ['일정 관리', ['cpm']], ['프로세스 성숙도', ['cmmi']], ['암호화 알고리즘', ['crypto']], ['접근 통제', ['blp']],
    ['서비스 거부', ['flood']], ['저장 · 가용성 · 백업', ['raid']]
  ];
  window.Anim = {
    defs: D, mount: mount,
    forTitle: function (t) {
      // 그림 비유 장면(scenes-*.js)이 먼저, 그다음 기존 애니메이션
      var hits = (window.AnimExtra || []).filter(function (e) { return t.indexOf(e[0]) === 0; });
      // '객체지향' 이 '객체지향 설계 원칙 SOLID' 에도 걸리지 않게 가장 긴 접두사만 사용
      var best = Math.max.apply(null, hits.map(function (e) { return e[0].length; }).concat([0]));
      var out = hits.filter(function (e) { return e[0].length === best; }).map(function (e) { e[1].pic = true; return e[1]; });
      // 중복 숨김: 그림 장면이 있으면 같은 내용을 글상자로 늘어놓은 순서 사다리(ladder)는 빼고,
      // 장면이 replaces: ['ptr'] 처럼 이름을 대면 그 기존 애니도 뺀다
      var drop = {};
      out.forEach(function (d) { (d.replaces || []).forEach(function (x) { drop[x] = 1; }); });
      for (var k = 0; k < MAP.length; k++) if (t.indexOf(MAP[k][0]) === 0) {
        var mp = MAP[k][1].filter(function (x) { return !drop[x] && !(out.length && D[x].lad); }).map(function (x) { return D[x]; });
        return mp.filter(function (d) { return d.first; }).concat(out, mp.filter(function (d) { return !d.first; }));
      }
      return out;
    }
  };
})();