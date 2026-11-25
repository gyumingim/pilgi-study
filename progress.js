// 학습 기록 한 곳: 오답 노트·맞힌 문제·차시 완료·진단·누적 정답률·복습 (형식은 sync-merge.js 와 같음, 옛 형식도 읽음)
// 문제를 풀 때마다 PilgiData.answer(문제, 맞음?) 하나만 부르면 오답·정답률이 같이 쌓인다.
(function () {
  var N = window.PilgiMerge ? window.PilgiMerge.norm : null;
  var K = { wrong: 'pilgi-cbt-wrong', solved: 'pilgi-solved', done: 'pilgi-done', diag: 'pilgi-diag', stat: 'pilgi-stat', review: 'pilgi-review' };
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  // 병합 키는 sync-merge.js 와 같은 모양(키 정렬)으로 저장 → 동기화 때 '모양만 다름'이 안 생김
  function save(k, v) {
    var s = JSON.stringify(v), M = window.PilgiMerge;
    if (M && M.mergeable(k)) s = M.mergeKey(k, s, s);
    try { localStorage.setItem(k, s); } catch (e) {}
  }
  // 기록 시각: 동기화가 서버 시계로 보정한 시각 (없으면 이 기기 시계)
  function now() { return window.PilgiSync && window.PilgiSync.now ? window.PilgiSync.now() : Date.now(); }
  function day(t) { var d = new Date(t); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
  // 이 기기 id (동기화 안 함): 누적 정답률을 기기마다 따로 세어 합치기 위해
  function dev() {
    var id = null; try { id = localStorage.getItem('syncDev'); } catch (e) {}
    if (!id) { id = Math.random().toString(36).slice(2, 8); try { localStorage.setItem('syncDev', id); } catch (e) {} }
    return id;
  }

  /* ---------- 차시 ---------- */
  var TITLES = null;
  function titles() {
    if (!TITLES || !TITLES.length) TITLES = [].map.call(document.querySelectorAll('section.subj:not(#s6) .card'), function (c) {
      var sj = c.closest('section.subj');
      return { t: c.dataset.title || (c.querySelector('h3') ? c.querySelector('h3').childNodes[0].textContent.trim() : ''), id: c.id, s: sj ? +sj.id.slice(1) : 0 };
    });
    return TITLES;
  }
  // 문제의 topic 은 그것으로 시작하는 차시 제목 중 가장 짧은 차시
  function owner(topic) {
    if (!topic) return null;
    var m = titles().filter(function (x) { return x.t && x.t.indexOf(topic) === 0; }).sort(function (a, b) { return a.t.length - b.t.length; });
    return m.length ? m[0].t : null;
  }
  function lesson(title) { return titles().filter(function (x) { return x.t === title; })[0] || null; }

  /* ---------- 오답 노트 ---------- */
  function wrongMap() { var v = load(K.wrong, {}); return N ? N.wrong(v) : v; }
  function isActive(e) { return !!e && e.last > e.del; }
  // 오답 노트에 있는 id: 많이 틀린 것부터 (같으면 최근에 틀린 것부터)
  function wrongIds() {
    var W = wrongMap();
    return Object.keys(W).filter(function (id) { return isActive(W[id]); }).sort(function (a, b) { return W[b].n - W[a].n || W[b].last - W[a].last; });
  }
  // 틀리면 넣고, 오답 노트의 문제는 '다른 날' 2번 연속 맞혀야 뺀다 (같은 날 다시 맞힌 것은 세지 않음)
  function markWrong(id, ok, now) {
    var W = wrongMap(), e = W[id];
    if (!ok) {
      e = e || { n: 0, last: 0, ok: 0, okd: 0, del: 0, ok1: 0 };
      e.n += 1; e.last = now; e.ok = 0; e.okd = 0; e.ok1 = 0;
    } else if (isActive(e)) {
      var streak = e.okd > e.last ? e.ok : 0;
      if (!streak) { e.ok = 1; e.okd = now; e.ok1 = now; }
      else if (day(e.okd) !== day(now)) { e.ok = streak + 1; e.okd = now; if (e.ok >= 2) e.del = now; }
      else return false;
    } else return false;
    W[id] = { n: e.n, last: e.last, ok: e.ok, okd: e.okd, del: e.del, ok1: e.ok1 || 0 };
    save(K.wrong, W);
    return true;
  }

  /* ---------- 쪽지시험에서 맞힌 문제 (CBT 에서 빼기용) ---------- */
  function solvedMap() { var v = load(K.solved, {}); return N ? N.solved(v) : v; }
  function solved(id) { return (solvedMap()[id] || 0) > 0; }
  function setSolved(id, ok, now) {
    var S = solvedMap(), cur = (S[id] || 0) > 0;
    if (cur === ok) return;
    S[id] = ok ? now : -now; save(K.solved, S);
  }

  /* ---------- 누적 정답률: 차시 → {기기: [푼 수, 맞힌 수]} ---------- */
  function addStat(title, ok) {
    var S = load(K.stat, {}), d = dev(), e = S[title] = S[title] || {}, p = e[d] || [0, 0];
    e[d] = [p[0] + 1, p[1] + (ok ? 1 : 0)];
    save(K.stat, S);
  }
  function stats() {
    var S = load(K.stat, {}), by = {}, subj = { 1: { n: 0, c: 0 }, 2: { n: 0, c: 0 }, 3: { n: 0, c: 0 }, 4: { n: 0, c: 0 } };
    Object.keys(S).forEach(function (t) {
      var n = 0, c = 0; Object.keys(S[t] || {}).forEach(function (d) { var p = S[t][d] || []; n += +p[0] || 0; c += +p[1] || 0; });
      if (!n) return;
      var L = lesson(t);
      by[t] = { t: t, n: n, c: c, id: L ? L.id : null, s: L ? L.s : 0 };
      if (L && subj[L.s]) { subj[L.s].n += n; subj[L.s].c += c; }
    });
    return { by: by, subj: subj };
  }

  /* ---------- 문제 하나를 풀었을 때 ----------
     q: { id, topic } · ok: 맞음? · o.quiz: 쪽지시험(맞힌 문제 기록) · o.title: 차시를 이미 알면 */
  function answer(q, ok, o) {
    if (!q || q.id == null) return;
    o = o || {};
    var tn = now();
    markWrong(String(q.id), !!ok, tn);
    if (o.quiz) setSolved(String(q.id), !!ok, tn);
    var t = o.title || owner(q.topic);
    if (t) addStat(t, !!ok);
  }

  /* ---------- 차시 완료 (+ 시각, − 해제 시각) ---------- */
  function doneMap() { var v = load(K.done, {}); return N ? N.done(v) : v; }
  function doneAt(t) { var v = doneMap()[t]; return v > 0 ? v : 0; }
  function setDone(t, on) {
    var D = doneMap(), cur = (D[t] || 0) > 0;
    if (cur === !!on) return false;
    var tn = now(); D[t] = on ? tn : -tn; save(K.done, D);
    return true;
  }

  /* ---------- 진단 ---------- */
  function diagMap() { var v = load(K.diag, {}); return N ? N.diag(v) : v; }
  function diag(t) { var e = diagMap()[t]; return e ? !!e.v : undefined; }
  function setDiag(list) {   // [[제목, 맞음?], ...]
    var D = diagMap(), tn = now();
    list.forEach(function (x) { D[x[0]] = { v: !!x[1], at: tn }; });
    save(K.diag, D);
  }

  /* ---------- 복습: 완료 후 3·7·21일 ---------- */
  var STAGES = [3, 7, 21];
  // 오늘 할 복습 [{ t, id, stage, days }] — 완료가 오래된 것부터. 지난 단계는 한 번에 (21일이 지났으면 21일 복습 하나)
  function dueReviews(t0) {
    var at0 = t0 || now();
    var D = doneMap(), R = load(K.review, {}), out = [];
    Object.keys(D).forEach(function (t) {
      var at = D[t]; if (!(at > 0)) return;
      var L = lesson(t); if (!L) return;
      var days = (at0 - at) / 864e5, r = R[t] || {}, st = 0;
      STAGES.forEach(function (s) { if (days >= s && !(+r[s] > at)) st = s; });
      if (st) out.push({ t: t, id: L.id, stage: st, days: Math.floor(days), at: at });
    });
    return out.sort(function (a, b) { return a.at - b.at; });
  }
  function doneReview(t, stage, c, n) {
    var R = load(K.review, {}), r = R[t] = R[t] || {}, tn = now();
    STAGES.forEach(function (s) { if (s <= stage) r[s] = tn; });
    r.sc = { t: tn, c: c, n: n };
    save(K.review, R);
  }

  window.PilgiData = {
    owner: owner, lesson: lesson, answer: answer,
    wrongMap: wrongMap, wrongIds: wrongIds, isWrong: function (id) { return isActive(wrongMap()[id]); },
    solved: solved, doneAt: doneAt, setDone: setDone, diag: diag, setDiag: setDiag,
    stats: stats, dueReviews: dueReviews, doneReview: doneReview, STAGES: STAGES
  };
})();
