// 진도 동기화 병합 규칙 — 브라우저(account.js), Cloudflare(worker.js), 로컬 계정 서버(server.js)가 같이 쓴다.
// 기록이 쌓이는 키(점수·오답·푼 문제·완료·방문·진단·CBT 기록·누적 정답률·회차 진도·복습)는
// "나중 것이 이김"이 아니라 항목별로 합친다 → 옛 상태의 기기가 덩어리째 덮어써도 잃지 않는다.
// 지우는 동작(오답에서 빠짐, 완료 해제, 맞힌 문제 취소)은 지운 시각을 남겨(묘비) 합칠 때 되살아나지 않게 한다.
// 나머지 설정 키는 키마다 더 늦게 바뀐 값이 이긴다.
// 합친 결과는 항상 같은 모양(키 정렬)이라, 같은 내용이면 같은 문자열 → 쓸데없는 재전송이 없다.
(function (root, factory) {
  var M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M;
  else root.PilgiMerge = M;
})(typeof self !== 'undefined' ? self : this, function () {
  var SYNC = /^(pilgi-|hideK$)/;
  // 기기마다 따로여도 되는 키 (동기화 안 함): 마지막 차시, 화면 접기 설정, CBT 진행 중 상태
  var LOCAL_ONLY = { 'pilgi-last': 1, 'pilgi-summary': 1, 'pilgi-textopen': 1, 'pilgi-cbt-run': 1 };
  function syncable(k) { return typeof k === 'string' && SYNC.test(k) && !LOCAL_ONLY[k]; }

  function parse(s) { if (s == null) return undefined; try { return JSON.parse(s); } catch (e) { return undefined; } }
  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function obj(v) { return isObj(v) ? v : {}; }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }
  // 두 객체의 키 합집합을 정렬해서 f(a값, b값) 로 합친다 (undefined 면 뺌)
  function each(a, b, f) {
    a = obj(a); b = obj(b);
    var ks = {}, out = {};
    Object.keys(a).forEach(function (k) { ks[k] = 1; });
    Object.keys(b).forEach(function (k) { ks[k] = 1; });
    Object.keys(ks).sort().forEach(function (k) {
      var x = a[k] === undefined ? b[k] : a[k], y = b[k] === undefined ? a[k] : b[k], v = f(x, y, k);   // 한쪽만 있어도 f 로 모양을 맞춤
      if (v !== undefined) out[k] = v;
    });
    return out;
  }
  function sortObj(o, f) { var out = {}; Object.keys(o).sort().forEach(function (k) { var v = f ? f(o[k]) : o[k]; if (v !== undefined) out[k] = v; }); return out; }
  function cmpJ(a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); return x < y ? -1 : x > y ? 1 : 0; }

  /* ---------- 키별 정규화 (옛 형식도 읽는다) ---------- */
  // 오답: id → { n: 틀린 횟수, last: 마지막으로 틀린 시각, ok: 그 뒤 연속 정답(다른 날만 셈), okd: 마지막 정답 시각, del: 오답에서 뺀 시각, ok1: 연속 정답 시작 시각 }
  // n 은 기기들 중 최댓값 (두 기기에서 따로 틀리면 합이 아니라 큰 쪽 — 정렬에만 씀)
  // 옛 형식 ['id', ...] → 각각 { n:1, last:1 } (시각 모름 → 1). 오답 노트에 있음 = last > del
  function wrongE(e) {
    if (e === true || typeof e === 'number') e = {};
    e = obj(e);
    var r = { n: Math.max(1, num(e.n)), last: num(e.last) || 1, ok: num(e.ok), okd: num(e.okd), del: num(e.del), ok1: num(e.ok1) };
    // ok1: 연속 정답이 시작된 시각. 그 뒤에 (다른 기기에서) 틀린 기록이 있으면 연속이 끊긴 것 → 그 연속으로 뺀 것(del)도 무효
    var broken = r.ok1 > 0 && r.ok1 <= r.last;
    if (broken && r.del > r.last) r.del = 0;
    if (broken || r.okd <= r.last) { r.ok = 0; r.okd = 0; r.ok1 = 0; }
    return r;
  }
  function normWrong(v) {
    if (Array.isArray(v)) { var o = {}; v.forEach(function (id) { if (typeof id === 'string' || typeof id === 'number') o[id] = wrongE({}); }); return sortObj(o); }
    return sortObj(obj(v), wrongE);
  }
  // 쪽지시험에서 맞힌 문제: id → 시각 (+ = 맞힘, − = 그 뒤 틀려서 취소). 옛 형식 ['id', ...]
  function normSolved(v) {
    if (Array.isArray(v)) { var o = {}; v.forEach(function (id) { o[id] = 1; }); return sortObj(o); }
    return sortObj(obj(v), function (x) { return x === true ? 1 : num(x) || undefined; });
  }
  // 차시 완료: 제목 → 시각 (+ = 완료, − = 체크 해제)
  function normDone(v) { return sortObj(obj(v), function (x) { return x === true ? 1 : num(x) || undefined; }); }
  // 진단: 제목 → { v: 맞힘?, at: 시각 }. 옛 형식 제목 → true/false
  function normDiag(v) { return sortObj(obj(v), function (x) { return isObj(x) ? { v: !!x.v, at: num(x.at) } : { v: !!x, at: 0 }; }); }

  /* ---------- 키별 병합 ---------- */
  function bigger(a, b, f) { var x = f(a), y = f(b); return x > y ? a : y > x ? b : cmpJ(a, b) >= 0 ? a : b; }
  var RULES = {
    'pilgi-cbt-wrong': function (a, b) {
      return each(normWrong(a), normWrong(b), function (x, y) {
        var s = bigger(x, y, function (e) { return e.okd * 100 + e.ok; });
        return wrongE({ n: Math.max(x.n, y.n), last: Math.max(x.last, y.last), ok: s.ok, okd: s.okd, del: Math.max(x.del, y.del), ok1: s.ok1 });
      });
    },
    'pilgi-solved': function (a, b) { return each(normSolved(a), normSolved(b), function (x, y) { return bigger(x, y, Math.abs); }); },
    'pilgi-done': function (a, b) { return each(normDone(a), normDone(b), function (x, y) { return bigger(x, y, Math.abs); }); },
    'pilgi-diag': function (a, b) { return each(normDiag(a), normDiag(b), function (x, y) { return bigger(x, y, function (e) { return e.at; }); }); },
    'pilgi-visited': function (a, b) { return each(a, b, function (x, y) { return x || y; }); },
    // 쪽지시험: 제목 → { best, n, last, tries, d: 마지막 시각, first: 첫 시도 점수, fd: 첫 시도 시각 }
    'pilgi-quiz': function (a, b) {
      return each(a, b, function (x, y) {
        x = obj(x); y = obj(y);
        var nw = bigger(x, y, function (e) { return num(e.d); }), r = {};
        r.best = Math.max(num(x.best), num(y.best));
        r.n = num(nw.n) || Math.max(num(x.n), num(y.n));
        if (nw.last != null) r.last = num(nw.last);
        r.tries = Math.max(num(x.tries), num(y.tries));
        if (num(nw.d)) r.d = num(nw.d);
        var fx = num(x.fd), fy = num(y.fd);
        var fs = fx && fy ? (fx < fy ? x : fy < fx ? y : bigger(x, y, function (e) { return num(e.first); })) : fx ? x : fy ? y : (x.first != null ? x : y);
        if (fs.first != null) r.first = num(fs.first);
        if (num(fs.fd)) r.fd = num(fs.fd);
        return r;
      });
    },
    // 차시별 기출 풀기 최고: 제목 → { best, n }
    'pilgi-past': function (a, b) { return each(a, b, function (x, y) { return bigger(obj(x), obj(y), function (e) { return num(e.best); }); }); },
    // CBT 기록 (최근 30개): 같은 기록은 하나로, 새 기록(t)이 앞
    'pilgi-cbt-hist': function (a, b) {
      var seen = {}, all = [];
      (Array.isArray(a) ? a : []).concat(Array.isArray(b) ? b : []).forEach(function (h) {
        if (!isObj(h)) return;
        var k = JSON.stringify(h); if (seen[k]) return; seen[k] = 1; all.push(h);
      });
      all.sort(function (x, y) { return num(y.t) - num(x.t) || cmpJ(x, y); });
      return all.slice(0, 30);
    },
    // 누적 정답률: 제목 → { 기기 id: [푼 수, 맞힌 수] } (기기마다 따로 세어서 더함 → 두 기기에서 푼 것이 모두 남음)
    'pilgi-stat': function (a, b) {
      return each(a, b, function (x, y) {
        return each(x, y, function (p, q) { p = Array.isArray(p) ? p : [0, 0]; q = Array.isArray(q) ? q : [0, 0]; return num(p[0]) > num(q[0]) || (num(p[0]) === num(q[0]) && num(p[1]) >= num(q[1])) ? p : q; });
      });
    },
    // 기출 회차 구간 진도: 회차 → { 'a-b': { n: 답한 수, c: 맞힌 수, tot, t } }
    'pilgi-cbt-prog': function (a, b) {
      return each(a, b, function (x, y) { return each(x, y, function (p, q) { return bigger(obj(p), obj(q), function (e) { return num(e.t); }); }); });
    },
    // 복습: 제목 → { '3': 시각, '7': 시각, '21': 시각, sc: { t, c, n } }
    'pilgi-review': function (a, b) {
      return each(a, b, function (x, y) {
        return each(x, y, function (p, q) { return isObj(p) || isObj(q) ? bigger(obj(p), obj(q), function (e) { return num(e.t); }) : Math.max(num(p), num(q)); });
      });
    }
  };
  function mergeable(k) { return Object.prototype.hasOwnProperty.call(RULES, k); }
  // 문자열 두 개(localStorage 값)를 합친 문자열. 한쪽이 없거나 깨졌으면 다른 쪽
  function mergeKey(k, a, b) {
    var pa = parse(a), pb = parse(b);
    if (pa === undefined && pb === undefined) return a == null ? (b == null ? null : b) : a;
    if (pa === undefined || pa === null) pa = pb;
    if (pb === undefined || pb === null) pb = pa;
    return JSON.stringify(RULES[k](pa, pb));
  }

  // 서버 쪽 PUT 처리 (worker.js · server.js 공용). cur = { keys, times }, body = { keys, times }. 바뀌었으면 true
  function applyPut(cur, body) {
    cur.keys = obj(cur.keys); cur.times = obj(cur.times);
    var keys = obj(body && body.keys), times = obj(body && body.times), changed = false;
    // 동기화하지 않는 키가 예전에 들어갔으면 치운다
    Object.keys(cur.keys).forEach(function (k) { if (!syncable(k)) { delete cur.keys[k]; delete cur.times[k]; changed = true; } });
    Object.keys(keys).forEach(function (k) {
      if (!syncable(k)) return;
      var v = keys[k], t = num(times[k]), st = num(cur.times[k]), sv = cur.keys[k];
      if (v != null && typeof v !== 'string') return;
      if (mergeable(k)) {
        if (v == null) return;   // 쌓이는 기록은 통째로 지우지 않는다
        var m = sv == null ? mergeKey(k, v, v) : mergeKey(k, sv, v);
        if (m !== sv) { cur.keys[k] = m; changed = true; }
        if (t > st) { cur.times[k] = t; changed = true; }
      } else if (t >= st && (sv !== v || st !== t)) {
        cur.keys[k] = v; cur.times[k] = t; changed = true;
      }
    });
    return changed;
  }

  return {
    syncable: syncable, mergeable: mergeable, mergeKey: mergeKey, applyPut: applyPut, LOCAL_ONLY: LOCAL_ONLY,
    norm: { wrong: normWrong, solved: normSolved, done: normDone, diag: normDiag }
  };
});
