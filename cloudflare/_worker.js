// Serves the built site from the `site` branch on GitHub.
// version.txt names the newest build. Files are then read from that exact build, so a page never mixes versions.
const REPO = 'singhchetan14/singhchetan14.github.io';
const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', woff2: 'font/woff2', woff: 'font/woff', txt: 'text/plain; charset=utf-8', ics: 'text/calendar; charset=utf-8' };
const SECURITY = {
  'X-Frame-Options': 'DENY', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
};

async function build(ctx) {
  const cache = caches.default;
  const fresh = new Request('https://site.internal/version-fresh');
  const known = new Request('https://site.internal/version-known');
  const hit = await cache.match(fresh);
  if (hit) return hit.text();
  try {
    const r = await fetch(`https://raw.githubusercontent.com/${REPO}/site/version.txt`, { signal: AbortSignal.timeout(4000) });
    const sha = r.ok ? (await r.text()).trim() : '';
    if (/^[0-9a-f]{40}$/.test(sha)) {
      ctx.waitUntil(Promise.all([
        cache.put(fresh, new Response(sha, { headers: { 'Cache-Control': 'max-age=60' } })),
        cache.put(known, new Response(sha, { headers: { 'Cache-Control': 'max-age=2592000' } })),
      ]));
      return sha;
    }
  } catch {}
  const old = await cache.match(known);
  return old ? old.text() : 'site';
}

export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
    const { pathname } = new URL(request.url);
    const path = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
    const type = TYPES[path.split('.').pop().toLowerCase()];
    if (!type || path.includes('..')) return new Response('Page not found', { status: 404, headers: SECURITY });
    const sha = await build(ctx);
    const pinned = { cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 2592000, '400-599': 0 } } };
    let r = await fetch(`https://cdn.jsdelivr.net/gh/${REPO}@${sha}${path}`, pinned);
    if (!r.ok) r = await fetch(`https://raw.githubusercontent.com/${REPO}/${sha}${path}`, pinned);
    if (!r.ok) return new Response('Page not found', { status: r.status === 404 ? 404 : 502, headers: SECURITY });
    const lasting = path.startsWith('/_astro/') ? 'public, max-age=31536000, immutable' : path.endsWith('.html') ? 'public, max-age=0, must-revalidate' : 'public, max-age=3600';
    return new Response(request.method === 'HEAD' ? null : r.body, { headers: { ...SECURITY, 'Content-Type': type, 'Cache-Control': lasting } });
  },
};
