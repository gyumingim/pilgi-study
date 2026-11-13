// Cloudflare Worker: 개인 기출(/local/*)은 비밀 열쇠 쿠키가 있는 기기에만 준다.
// - /unlock?k=<열쇠>  : 열쇠가 맞으면 이 기기 브라우저에 쿠키를 심고 첫 화면으로 (약 400일 유지)
// - /lock             : 이 기기의 쿠키를 지움
// - /local/*          : 쿠키가 맞으면 실제 파일, 아니면 빈 JS (페이지는 기출 없는 공개판으로 동작)
// 열쇠는 저장소에 없다: `wrangler secret put KEY` 로만 넣는다.
function same(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  var x = 0;
  for (var i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return x === 0;
}
function cookieKey(req) {
  var m = (req.headers.get('Cookie') || '').match(/(?:^|;\s*)pk=([^;]+)/);
  return m ? m[1] : '';
}
var EMPTY_JS = { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };

export default {
  async fetch(req, env) {
    var url = new URL(req.url), key = env.KEY || '';
    var ok = key.length >= 32 && same(cookieKey(req), key);

    if (url.pathname === '/unlock') {
      if (key.length >= 32 && same(url.searchParams.get('k') || '', key)) {
        return new Response(null, { status: 302, headers: {
          'Location': '/',
          'Set-Cookie': 'pk=' + key + '; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax',
          'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
      }
      return new Response('링크가 맞지 않습니다.', { status: 403, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
    }
    if (url.pathname === '/lock') {
      return new Response(null, { status: 302, headers: { 'Location': '/', 'Set-Cookie': 'pk=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax', 'Cache-Control': 'no-store' } });
    }
    // 진도 동기화 API (account.js 가 씀). 비밀 링크를 연 기기만. 키마다 더 늦게 바뀐 값이 이긴다.
    if (url.pathname.startsWith('/api/')) {
      var J = function (o, s) { return new Response(JSON.stringify(o), { status: s || 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } }); };
      if (!ok) return J({ error: '잠김' }, 401);
      if (url.pathname === '/api/me') return J({ user: '내 기기', mode: 'key' });
      if (url.pathname === '/api/logout') return J({ ok: true });
      if (url.pathname === '/api/progress' && env.PROGRESS) {
        var cur = (await env.PROGRESS.get('p', 'json')) || { keys: {}, times: {} };
        if (req.method === 'GET') return J(cur);
        if (req.method === 'PUT') {
          var body; try { body = await req.json(); } catch (e) { return J({ error: '형식' }, 400); }
          var keys = body && body.keys || {}, times = body && body.times || {}, changed = false;
          if (JSON.stringify(body).length > 4000000) return J({ error: '너무 큼' }, 413);
          Object.keys(keys).forEach(function (k) {
            if (!/^(pilgi-|hideK$)/.test(k)) return;
            var t = +times[k] || 0, st = +cur.times[k] || 0;
            if (t >= st && (cur.keys[k] !== keys[k] || st !== t)) { cur.keys[k] = keys[k]; cur.times[k] = t; changed = true; }
          });
          if (changed) await env.PROGRESS.put('p', JSON.stringify(cur));
          return J(cur);
        }
      }
      return J({ error: '없음' }, 404);
    }
    if (url.pathname.startsWith('/local/')) {
      if (!ok) return new Response('', { headers: EMPTY_JS });
      var r = await env.ASSETS.fetch(req);
      var h = new Headers(r.headers);
      h.set('Cache-Control', 'private, max-age=86400');
      h.set('X-Robots-Tag', 'noindex');
      return new Response(r.body, { status: r.status, headers: h });
    }
    return env.ASSETS.fetch(req);
  }
};
