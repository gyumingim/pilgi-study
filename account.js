// 계정 + 진도 동기화. 로컬 서버(server.js)가 있을 때만 보인다 (공개 링크에서는 숨김).
// 진도 = localStorage 의 pilgi-* 키 전부 (차시 방문, 쪽지시험 점수, 오답, CBT 기록·설정, 학습 계획) + hideK
(function () {
  var SYNC = /^(pilgi-|hideK$)/;
  var user = null, mode = '', timer = null, applying = false, statusEl, btn;
  var origSet = Storage.prototype.setItem, origRemove = Storage.prototype.removeItem;
  // 키마다 마지막으로 바뀐 시각 (배포판 동기화: 더 늦게 바뀐 값이 이긴다). 이 기록 자체는 동기화하지 않음.
  var TKEY = 'syncTimes';
  function getTimes() { try { return JSON.parse(localStorage.getItem(TKEY) || '{}') || {}; } catch (e) { return {}; } }
  function touch(k) { var t = getTimes(); t[k] = Date.now(); try { origSet.call(localStorage, TKEY, JSON.stringify(t)); } catch (e) {} }

  function snapshot() {
    var keys = {};
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (SYNC.test(k)) keys[k] = localStorage.getItem(k); } } catch (e) {}
    var t = getTimes(); Object.keys(t).forEach(function (k) { if (!(k in keys) && SYNC.test(k)) keys[k] = null; });  // 지운 키도 알림
    return keys;
  }
  // 서버 쪽이 더 늦게 바뀐 키만 이 기기에 넣는다. 바뀐 게 있으면 true.
  function applyNewer(srv) {
    if (!srv || !srv.times) return false;
    var t = getTimes(), changed = false;
    applying = true;
    try {
      Object.keys(srv.keys || {}).forEach(function (k) {
        if (!SYNC.test(k)) return;
        var st = +srv.times[k] || 0;
        if (st > (+t[k] || 0)) {
          var v = srv.keys[k];
          if (v == null) origRemove.call(localStorage, k); else origSet.call(localStorage, k, v);
          t[k] = st; changed = true;
        }
      });
      origSet.call(localStorage, TKEY, JSON.stringify(t));
    } catch (e) {}
    applying = false;
    return changed;
  }
  function parse(s, d) { try { var v = JSON.parse(s); return v == null ? d : v; } catch (e) { return d; } }

  // 서버와 이 브라우저의 기록을 합친다: 진도·점수·오답·기록은 합집합/최고값, 나머지 설정은 서버 값
  function merge(L, S) {
    var out = {}, all = {};
    Object.keys(L).concat(Object.keys(S)).forEach(function (k) { all[k] = 1; });
    Object.keys(all).forEach(function (k) {
      var l = L[k], s = S[k];
      if (l == null) { out[k] = s; return; }
      if (s == null) { out[k] = l; return; }
      if (k === 'pilgi-done' || k === 'pilgi-diag') { out[k] = JSON.stringify(Object.assign({}, parse(s, {}), parse(l, {}))); return; }
      if (k === 'pilgi-solved') { var sv = parse(s, []); parse(l, []).forEach(function (id) { if (sv.indexOf(id) < 0) sv.push(id); }); out[k] = JSON.stringify(sv); return; }
      if (k === 'pilgi-visited') { out[k] = JSON.stringify(Object.assign({}, parse(s, {}), parse(l, {}))); return; }
      if (k === 'pilgi-quiz') {
        var a = parse(s, {}), b = parse(l, {}), m = Object.assign({}, a);
        Object.keys(b).forEach(function (t) { var x = a[t], y = b[t]; m[t] = !x ? y : (y.best > x.best || (y.best === x.best && (y.tries || 0) > (x.tries || 0))) ? y : x; });
        out[k] = JSON.stringify(m); return;
      }
      if (k === 'pilgi-cbt-wrong') { var w = parse(s, []); parse(l, []).forEach(function (id) { if (w.indexOf(id) < 0) w.push(id); }); out[k] = JSON.stringify(w); return; }
      if (k === 'pilgi-cbt-hist') {
        var h = parse(s, []), seen = {}; h.forEach(function (x) { seen[JSON.stringify(x)] = 1; });
        parse(l, []).forEach(function (x) { if (!seen[JSON.stringify(x)]) h.push(x); });
        out[k] = JSON.stringify(h.slice(0, 20)); return;
      }
      out[k] = s;
    });
    return out;
  }
  function apply(keys) {
    applying = true;
    try { Object.keys(keys).forEach(function (k) { origSet.call(localStorage, k, keys[k]); }); } catch (e) {}
    applying = false;
  }
  function push(keepalive) {
    if (!user) return;
    setStatus('저장 중…');
    var body = { keys: snapshot() };
    if (mode === 'key') body.times = getTimes();
    return fetch('/api/progress', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: !!keepalive, credentials: 'same-origin' })
      .then(function (r) {
        if (!r.ok) throw r; var d = new Date(); setStatus('저장됨 ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2));
        if (mode === 'key' && !keepalive) return r.json().then(applyNewer).catch(function () {});
      })
      .catch(function () { setStatus('저장 실패 · 다시 시도 중'); schedule(); });
  }
  // 배포판(KV)은 하루 쓰기 횟수 제한이 있어 조금 모아서 보낸다
  function schedule() { clearTimeout(timer); timer = setTimeout(push, mode === 'key' ? 4000 : 1500); }
  Storage.prototype.setItem = function (k, v) { origSet.call(this, k, v); if (this === localStorage && !applying && SYNC.test(k)) { touch(k); if (user) schedule(); } };
  Storage.prototype.removeItem = function (k) { origRemove.call(this, k); if (this === localStorage && !applying && SYNC.test(k)) { touch(k); if (user) schedule(); } };
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden' && timer) { clearTimeout(timer); timer = null; push(true); }
    // 다른 기기에서 풀고 돌아오면 최신 진도를 받아 온다 (시험 중이 아니면 화면을 새로 그림)
    if (document.visibilityState === 'visible' && user && mode === 'key') {
      api('/api/progress').then(function (srv) {
        if (applyNewer(srv) && !document.body.classList.contains('cbt-on')) location.reload();
      }).catch(function () {});
    }
  });

  function api(p, method, data) {
    return fetch(p, { method: method || 'GET', headers: data ? { 'Content-Type': 'application/json' } : {}, body: data ? JSON.stringify(data) : undefined, credentials: 'same-origin' })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || '오류'); return j; }); });
  }
  function syncAfterLogin(reload) {
    return api('/api/progress').then(function (srv) {
      if (mode === 'key') {  // 배포판: 키마다 더 늦게 바뀐 쪽
        var ch = false;
        if (!localStorage.getItem('syncInit')) {
          // 이 기기 첫 연결: 동기화 전부터 있던 기록은 시각이 없으니 예전 규칙(합집합·최고 점수)으로 합친 뒤 지금 시각을 붙인다
          var loc = snapshot(), sk = srv.keys || {}, mg = merge(loc, sk), t0 = getTimes(), now = Date.now();
          applying = true;
          Object.keys(mg).forEach(function (k) {
            if (!SYNC.test(k) || mg[k] == null) return;
            if (mg[k] !== loc[k]) { origSet.call(localStorage, k, mg[k]); ch = true; }
            if (mg[k] !== sk[k]) t0[k] = Math.max(+t0[k] || 0, now);
            else t0[k] = Math.max(+t0[k] || 0, +(srv.times || {})[k] || 0);
          });
          applying = false;
          origSet.call(localStorage, TKEY, JSON.stringify(t0));
          origSet.call(localStorage, 'syncInit', '1');
        } else ch = applyNewer(srv);
        return push().then(function () { if (ch && reload) location.reload(); });
      }
      var local = snapshot(), merged = merge(local, srv.keys || {});
      var changed = JSON.stringify(merged) !== JSON.stringify(local);
      apply(merged);
      return push().then(function () { if (changed && reload) location.reload(); });
    });
  }

  /* ---------- 화면 ---------- */
  function setStatus(t) { if (statusEl) statusEl.textContent = t; }
  function renderBtn() {
    btn.textContent = user ? user : '로그인';
    btn.setAttribute('aria-label', user ? '계정: ' + user : '로그인');
    statusEl.hidden = !user;
  }
  function openDialog() {
    var ov = document.createElement('div');
    ov.className = 'acct-ov';
    ov.innerHTML = user
      ? (mode === 'key'
        ? '<div class="acct-box" role="dialog" aria-modal="true" aria-label="동기화"><h3>모든 기기 동기화 켜짐</h3><p>비밀 링크를 연 기기끼리 진도·푼 문제·쪽지시험 점수·오답 노트·CBT 기록·학습 계획이 자동으로 공유됩니다. 다른 기기에서 풀고 이 화면으로 돌아오면 최신으로 바뀝니다.</p>' +
          '<p class="acct-st">' + (statusEl.textContent || '') + '</p><div class="acct-btns"><button type="button" class="primary" data-a="sync">지금 저장</button><button type="button" data-a="close">닫기</button></div></div>'
        : '<div class="acct-box" role="dialog" aria-modal="true" aria-label="계정"><h3>' + user + '</h3><p>진도·쪽지시험 점수·오답 노트·CBT 기록·학습 계획이 이 계정에 저장됩니다. 다른 브라우저에서 같은 아이디로 로그인하면 이어서 볼 수 있습니다.</p>' +
          '<p class="acct-st">' + (statusEl.textContent || '') + '</p><div class="acct-btns"><button type="button" class="primary" data-a="sync">지금 저장</button><button type="button" data-a="out">로그아웃</button><button type="button" data-a="close">닫기</button></div></div>')
      : '<form class="acct-box" role="dialog" aria-modal="true" aria-label="로그인"><h3>로그인</h3><p>로그인하면 어디까지 했는지가 서버(이 컴퓨터의 JSON 파일)에 저장됩니다.</p>' +
        '<label for="acct-id">아이디</label><input id="acct-id" autocomplete="username" required minlength="2" maxlength="20">' +
        '<label for="acct-pw">비밀번호</label><input id="acct-pw" type="password" autocomplete="current-password" required minlength="4">' +
        '<p class="acct-err" aria-live="polite"></p><div class="acct-btns"><button type="submit" class="primary" data-a="login">로그인</button><button type="button" data-a="reg">회원가입</button><button type="button" data-a="close">닫기</button></div></form>';
    document.body.appendChild(ov);
    var box = ov.querySelector('.acct-box'), err = ov.querySelector('.acct-err');
    function close() { ov.remove(); btn.focus(); }
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    function go(kind) {
      var id = ov.querySelector('#acct-id').value.trim(), pw = ov.querySelector('#acct-pw').value;
      err.textContent = '';
      api(kind === 'reg' ? '/api/register' : '/api/login', 'POST', { id: id, password: pw })
        .then(function (r) { user = r.user; renderBtn(); close(); return syncAfterLogin(true); })
        .catch(function (e) { err.textContent = e.message; });
    }
    box.addEventListener('submit', function (e) { e.preventDefault(); go('login'); });
    box.addEventListener('click', function (e) {
      var a = e.target.closest('button') && e.target.closest('button').dataset.a;
      if (a === 'close') close();
      if (a === 'reg') { if (box.reportValidity && !box.reportValidity()) return; go('reg'); }
      if (a === 'sync') { push(); close(); }
      if (a === 'out') { clearTimeout(timer); push().then(function () { return api('/api/logout', 'POST'); }).then(function () { user = null; renderBtn(); close(); }); }
    });
    var f = ov.querySelector('input, .primary'); if (f) f.focus();
  }

  // 서버가 있을 때만 계정 버튼을 붙인다
  fetch('/api/me', { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
    var tools = document.querySelector('nav.bar .tools'); if (!tools) return;
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'acct-btn';
    statusEl = document.createElement('span'); statusEl.className = 'acct-status'; statusEl.hidden = true;
    tools.appendChild(btn); tools.appendChild(statusEl);
    btn.addEventListener('click', openDialog);
    user = j.user; mode = j.mode || ''; renderBtn();
    if (mode === 'key') btn.textContent = '동기화 켜짐';
    if (user) syncAfterLogin(true).catch(function () { setStatus('불러오기 실패'); });
  }).catch(function () { /* 공개 링크 등 서버 없음: 브라우저 저장만 사용 */ });
})();
