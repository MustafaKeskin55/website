/**
 * Quran Foundation Content API v4 Proxy for Mümin Pusulası.
 *
 * Keeps OAuth2 Client Credentials on the Cloudflare Worker (never in mobile APK),
 * caches access tokens in isolate memory, and caches deterministic Content API
 * responses for up to 6 days (strictly within the 1-week limit in Section 3.1
 * of the Quran Foundation Developer Terms).
 */

const ENVS = {
  prelive: {
    authUrl: 'https://prelive-oauth2.quran.foundation/oauth2/token',
    apiBase: 'https://apis-prelive.quran.foundation/content/api/v4',
  },
  production: {
    authUrl: 'https://oauth2.quran.foundation/oauth2/token',
    apiBase: 'https://apis.quran.foundation/content/api/v4',
  },
};

const ALLOWED_PATTERNS = [
  { re: /^chapters$/, scopes: 'content.quran.read', ttl: 518400 },
  { re: /^verses\/by_chapter\/\d+$/, scopes: 'content.quran.read content.translations.read', ttl: 518400 },
  { re: /^verses\/random$/, scopes: 'content.quran.read content.translations.read', ttl: 0 },
  { re: /^chapter_recitations\/\d+\/\d+$/, scopes: 'content.audio.read', ttl: 518400 },
  { re: /^recitations\/\d+\/by_chapter\/\d+$/, scopes: 'content.audio.read', ttl: 518400 },
];

const USER_AGENT = 'MuminPusulasi/1.0 (+https://muminpusulasi.keskindev.com)';

// In-memory token cache per worker isolate keyed by `${envName}:${scopes}`
const tokenCache = new Map();

function getEnvConfig(env) {
  const mode = env && env.QF_ENV === 'production' ? 'production' : 'prelive';
  const urls = ENVS[mode];
  const clientId = mode === 'production' ? env?.QF_PROD_CLIENT_ID : env?.QF_PRELIVE_CLIENT_ID;
  const clientSecret = mode === 'production' ? env?.QF_PROD_CLIENT_SECRET : env?.QF_PRELIVE_CLIENT_SECRET;
  return { mode, ...urls, clientId, clientSecret };
}

async function getAccessToken(cfg, scopes, forceRefresh = false) {
  const cacheKey = `${cfg.mode}:${scopes}`;
  const now = Date.now();
  if (!forceRefresh) {
    const cached = tokenCache.get(cacheKey);
    if (cached && cached.expiresAt > now + 60_000) {
      return cached.token;
    }
  }

  const basic = btoa(`${cfg.clientId}:${cfg.clientSecret}`);
  const body = new URLSearchParams({
    grant_type: 'client_credentials',
    scope: scopes,
  });

  const res = await fetch(cfg.authUrl, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': USER_AGENT,
    },
    body: body.toString(),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`OAuth token failed (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  if (!data.access_token) {
    throw new Error('OAuth response missing access_token');
  }

  const expiresInSec = Number(data.expires_in) || 3600;
  tokenCache.set(cacheKey, {
    token: data.access_token,
    expiresAt: now + expiresInSec * 1000,
  });
  return data.access_token;
}

async function fetchUpstream(cfg, targetUrl, scopes) {
  let token = await getAccessToken(cfg, scopes, false);
  let res = await fetch(targetUrl, {
    method: 'GET',
    headers: {
      'x-auth-token': token,
      'x-client-id': cfg.clientId,
      'User-Agent': USER_AGENT,
      Accept: 'application/json',
    },
  });

  if (res.status === 401) {
    token = await getAccessToken(cfg, scopes, true);
    res = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        'x-auth-token': token,
        'x-client-id': cfg.clientId,
        'User-Agent': USER_AGENT,
        Accept: 'application/json',
      },
    });
  }

  return res;
}

export async function handleQuranProxy(request, url, env, ctx, baseHeaders) {
  if (request.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: baseHeaders,
    });
  }

  const subPath = url.pathname.replace(/^\/api\/quran\/+/, '').replace(/\/+$/, '');
  const match = ALLOWED_PATTERNS.find((entry) => entry.re.test(subPath));
  if (!match) {
    return new Response(JSON.stringify({ error: 'Endpoint not allowed' }), {
      status: 404,
      headers: baseHeaders,
    });
  }

  const cfg = getEnvConfig(env);
  if (!cfg.clientId || !cfg.clientSecret) {
    return new Response(
      JSON.stringify({ error: 'Quran API credentials not configured', env: cfg.mode }),
      { status: 503, headers: baseHeaders }
    );
  }

  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const sep = url.search ? '&' : '?';
  const cacheKey = new Request(
    `https://muminpusulasi.keskindev.com/api/quran/${subPath}${url.search}${sep}_env=${cfg.mode}`,
    { method: 'GET' }
  );

  if (cache && match.ttl > 0) {
    const cached = await cache.match(cacheKey);
    if (cached) {
      return cached;
    }
  }

  const upstreamUrl = `${cfg.apiBase}/${subPath}${url.search}`;
  let upstreamRes;
  try {
    upstreamRes = await fetchUpstream(cfg, upstreamUrl, match.scopes);
  } catch (err) {
    return new Response(
      JSON.stringify({ error: 'Quran upstream error', detail: err.message, env: cfg.mode }),
      { status: 502, headers: baseHeaders }
    );
  }

  const bodyText = await upstreamRes.text();
  const outHeaders = {
    ...baseHeaders,
    'X-QF-Env': cfg.mode,
    'Cache-Control':
      upstreamRes.ok && match.ttl > 0
        ? `public, max-age=3600, s-maxage=${match.ttl}`
        : 'no-store',
  };

  const outResponse = new Response(bodyText, {
    status: upstreamRes.status,
    headers: outHeaders,
  });

  if (cache && upstreamRes.ok && match.ttl > 0 && ctx && typeof ctx.waitUntil === 'function') {
    ctx.waitUntil(cache.put(cacheKey, outResponse.clone()));
  }

  return outResponse;
}
