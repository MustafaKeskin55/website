// Live Google Play Store Stats & User Reviews Scraper with Cloudflare Edge Cache + Snapshot Fallback

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.muminpusulasi.app&hl=tr&gl=TR';
const CACHE_KEY_URL = 'https://muminpusulasi.keskindev.com/api/play-stats';

const FALLBACK_SNAPSHOT = {
  success: true,
  source: 'fallback',
  appName: 'Mümin Pusulası: Ezan & Kıble',
  packageId: 'com.muminpusulasi.app',
  playUrl: 'https://play.google.com/store/apps/details?id=com.muminpusulasi.app',
  downloads: '100+',
  exactDownloads: 102,
  ratingText: '5,0',
  ratingValue: 5.0,
  ratingCount: 15,
  reviewsCount: 7,
  version: '1.3.4',
  reviews: [
    {
      author: 'Samet Unver',
      stars: 5,
      text: 'Gayet güzel bir uygulama. Öneri olarak uygulamada avrupa ve asya ülkelerinin de şehirleri eklenerek daha geniş bir kapsam sağlanabilir.',
      dateLabel: 'Ekim 2026'
    },
    {
      author: 'Arife Keskin',
      stars: 5,
      text: 'Uygulama güzel olmuş elimize sağlık reklamlar ilçede boğuşmuyoruz',
      dateLabel: 'Ekim 2026'
    },
    {
      author: 'Ayşe Keskin',
      stars: 5,
      text: 'Uygulama güzel olmuş elinize sağlık',
      dateLabel: 'Ekim 2026'
    },
    {
      author: 'İşin Efendisi',
      stars: 5,
      text: 'uygulama güzel reklam var yazıyor ama şu an için göremedim başarılarınızın devamını dilerim',
      dateLabel: 'Kasım 2026'
    },
    {
      author: 'Hakan Tokgöz',
      stars: 5,
      text: 'Güzel. Ellerine sağlık',
      dateLabel: 'Ekim 2026'
    },
    {
      author: 'emre akdemir',
      stars: 5,
      text: 'başarılı',
      dateLabel: 'Ekim 2026'
    }
  ]
};

const TR_MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
];

function formatReviewDate(epochSeconds) {
  const n = Number(epochSeconds);
  if (!Number.isFinite(n) || n <= 0) return '';
  const d = new Date(n * 1000);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getUTCDate()} ${TR_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function parsePlayHtml(html) {
  const blocks = [
    ...html.matchAll(/AF_initDataCallback\(\{key:\s*'([^']+)',\s*hash:\s*'[^']+',\s*data:([\s\S]*?),\s*sideChannel:/g)
  ];

  let meta = null;
  let reviews = [];

  for (const b of blocks) {
    try {
      const data = JSON.parse(b[2]);
      if (b[1] === 'ds:5') {
        const app = data?.[1]?.[2];
        if (app) {
          meta = {
            appName: app?.[0]?.[0] || FALLBACK_SNAPSHOT.appName,
            downloads: app?.[13]?.[0] || FALLBACK_SNAPSHOT.downloads,
            exactDownloads: Number(app?.[13]?.[2] ?? app?.[13]?.[1] ?? FALLBACK_SNAPSHOT.exactDownloads),
            ratingText: app?.[51]?.[0]?.[0] || FALLBACK_SNAPSHOT.ratingText,
            ratingValue: Number(app?.[51]?.[0]?.[1] ?? FALLBACK_SNAPSHOT.ratingValue),
            ratingCount: Number(app?.[51]?.[2]?.[1] ?? FALLBACK_SNAPSHOT.ratingCount),
            reviewsCount: Number(app?.[51]?.[3]?.[1] ?? FALLBACK_SNAPSHOT.reviewsCount),
            version: app?.[140]?.[0]?.[0]?.[0] || FALLBACK_SNAPSHOT.version
          };
        }
      }

      if (
        reviews.length === 0 &&
        Array.isArray(data?.[0]) &&
        Array.isArray(data[0][0]) &&
        typeof data[0][0][4] === 'string'
      ) {
        reviews = data[0]
          .filter((r) => typeof r?.[4] === 'string' && r[4].trim().length > 0)
          .slice(0, 8)
          .map((r) => ({
            author: String(r?.[1]?.[0] || 'Google Play Kullanıcısı').trim(),
            stars: Number(r?.[2] || 5),
            text: String(r[4]).trim(),
            dateLabel: formatReviewDate(r?.[5]?.[0])
          }));
      }
    } catch (_) {}
  }

  if (!meta && reviews.length === 0) return null;

  return {
    success: true,
    source: 'live',
    appName: meta?.appName || FALLBACK_SNAPSHOT.appName,
    packageId: FALLBACK_SNAPSHOT.packageId,
    playUrl: FALLBACK_SNAPSHOT.playUrl,
    downloads: meta?.downloads || FALLBACK_SNAPSHOT.downloads,
    exactDownloads: meta?.exactDownloads || FALLBACK_SNAPSHOT.exactDownloads,
    ratingText: meta?.ratingText || FALLBACK_SNAPSHOT.ratingText,
    ratingValue: meta?.ratingValue || FALLBACK_SNAPSHOT.ratingValue,
    ratingCount: meta?.ratingCount || FALLBACK_SNAPSHOT.ratingCount,
    reviewsCount: meta?.reviewsCount || reviews.length || FALLBACK_SNAPSHOT.reviewsCount,
    version: meta?.version || FALLBACK_SNAPSHOT.version,
    reviews: reviews.length > 0 ? reviews : FALLBACK_SNAPSHOT.reviews,
    fetchedAt: new Date().toISOString()
  };
}

export async function handlePlayStats(request, ctx, corsHeaders) {
  if (request.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { status: 405, headers: corsHeaders });
  }

  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const cacheKey = new Request(CACHE_KEY_URL, { method: 'GET' });

  if (cache) {
    try {
      const cached = await cache.match(cacheKey);
      if (cached) return cached;
    } catch (_) {}
  }

  let payload = null;
  try {
    const res = await fetch(PLAY_URL, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        'Accept-Language': 'tr-TR,tr;q=0.9'
      }
    });
    if (res.ok) {
      const html = await res.text();
      payload = parsePlayHtml(html);
    }
  } catch (_) {}

  const finalPayload = payload || { ...FALLBACK_SNAPSHOT, fetchedAt: new Date().toISOString() };
  const jsonHeaders = {
    ...corsHeaders,
    'Cache-Control': payload ? 'public, max-age=600, s-maxage=1800' : 'public, max-age=120'
  };

  const response = new Response(JSON.stringify(finalPayload), { headers: jsonHeaders });

  if (payload && cache) {
    try {
      const toCache = response.clone();
      if (ctx && ctx.waitUntil) ctx.waitUntil(cache.put(cacheKey, toCache));
      else await cache.put(cacheKey, toCache);
    } catch (_) {}
  }

  return response;
}

