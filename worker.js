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
