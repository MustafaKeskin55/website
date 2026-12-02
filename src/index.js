// Cloudflare Worker entry point for website & Mümin Pusulası API
// Live Remote Config & Assets handler with strict security & Edge Cache persistence + D1 Database Storage

import { handleRegister, handleAdminMembers } from './members.js';
import { handleAnalyticsEvent, handleAdminFunnel } from './analytics.js';
import { getCityBySlug } from './prayer-engine.js';
import { renderNamazVakitleriHub, renderCityPrayerPage, renderDynamicSitemapXml } from './seo-pages.js';
import { handlePlayStats } from './play-store.js';
import { handleQuranProxy } from './quran.js';
import { handleAdminSeoGeo } from './seo-audit.js';

let memoryConfig = null;

const DEFAULT_WALLPAPERS = [
  { id: "wp_kabe_gece", fileName: "wp_kabe_gece.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_kabe_gece.jpg", label: "Kâbe – Gece", emoji: "🕋", isCustom: true },
  { id: "wp_mescid_nebevi", fileName: "wp_mescid_nebevi.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_mescid_nebevi.jpg", label: "Mescid-i Nebevî", emoji: "🕌", isCustom: true },
  { id: "wp_fener_dolunay", fileName: "wp_fener_dolunay.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_fener_dolunay.jpg", label: "Fener & Dolunay", emoji: "🌕", isCustom: true },
  { id: "wp_istanbul_camii_gunbatimi", fileName: "wp_istanbul_camii_gunbatimi.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_istanbul_camii_gunbatimi.jpg", label: "İstanbul Camii", emoji: "🌉", isCustom: true },
  { id: "wp_beyaz_cami_hilal", fileName: "wp_beyaz_cami_hilal.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_beyaz_cami_hilal.jpg", label: "Beyaz Cami & Hilal", emoji: "🌙", isCustom: true },
  { id: "wp_cami_yansima", fileName: "wp_cami_yansima.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_cami_yansima.jpg", label: "Cami – Yansıma", emoji: "💧", isCustom: true },
  { id: "wp_cami_kubbe_ic", fileName: "wp_cami_kubbe_ic.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_cami_kubbe_ic.jpg", label: "Cami Kubbesi – İç", emoji: "✨", isCustom: true },
  { id: "wp_dag_cami_gol", fileName: "wp_dag_cami_gol.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_dag_cami_gol.jpg", label: "Dağ – Cami – Göl", emoji: "🏔️", isCustom: true },
  { id: "wp_bahce_cami", fileName: "wp_bahce_cami.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_bahce_cami.jpg", label: "Bahçe & Cami", emoji: "🌸", isCustom: true },
  { id: "wp_col_hilal_gece", fileName: "wp_col_hilal_gece.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_col_hilal_gece.jpg", label: "Çöl – Hilal – Gece", emoji: "⭐", isCustom: true },
  { id: "wp_col_hilal_yildiz", fileName: "wp_col_hilal_yildiz.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_col_hilal_yildiz.jpg", label: "Çöl – Hilal – Yıldız", emoji: "🌟", isCustom: true },
  { id: "wp_kuran_rahle", fileName: "wp_kuran_rahle.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_kuran_rahle.jpg", label: "Kur'an – Rahle", emoji: "📖", isCustom: true },
  { id: "wp_tesbih_mermer", fileName: "wp_tesbih_mermer.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_tesbih_mermer.jpg", label: "Tesbih – Mermer", emoji: "📿", isCustom: true },
  { id: "wp_seccade_sabah", fileName: "wp_seccade_sabah.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_seccade_sabah.jpg", label: "Seccade – Sabah", emoji: "🙏", isCustom: true },
  { id: "wp_namaz_daglarda", fileName: "wp_namaz_daglarda.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_namaz_daglarda.jpg", label: "Namaz – Dağlarda", emoji: "⛰️", isCustom: true },
  { id: "wp_dua_eller", fileName: "wp_dua_eller.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_dua_eller.jpg", label: "Dua Eden Eller", emoji: "🤲", isCustom: true },
  { id: "wp_hilal_yesil", fileName: "wp_hilal_yesil.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_hilal_yesil.jpg", label: "Hilal – Yeşil", emoji: "🌙", isCustom: true },
  { id: "wp_allah_hat", fileName: "wp_allah_hat.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_allah_hat.jpg", label: "Allah – Hat Sanatı", emoji: "☪️", isCustom: true },
  { id: "wp_alev_soyut", fileName: "wp_alev_soyut.jpg", imageUrl: "https://muminpusulasi.keskindev.com/wallpapar/wp_alev_soyut.jpg", label: "Altın Alev – Soyut", emoji: "🔥", isCustom: true }
];

const DEFAULT_CONFIG = {
  adsEnabled: true,
  bannerAdUnitId: "ca-app-pub-1095649040834648/6353100367",
  ramazanMode: false,
  prayerApiUrl: "https://api.aladhan.com/",
  quranApiUrl: "https://muminpusulasi.keskindev.com/api/quran/",
  audioCdnUrl: "https://download.quranicaudio.com/quran/",
  deletedWallpaperIds: [],
  customWallpapers: DEFAULT_WALLPAPERS,
  fridayMessages: [],
  activeFridayMessage: ""
};

const AUTHORIZED_ADMIN_EMAIL = "mustafakeksinn@gmail.com";
const GOOGLE_CLIENT_ID = "93580675475-1asn8uudfa8pl2oe4ffg2lnib9o70flq.apps.googleusercontent.com";

let googleKeysCache = { keys: null, expiresAt: 0 };

function b64urlToBytes(str) {
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function getGoogleKeys(forceRefresh = false) {
  if (!forceRefresh && googleKeysCache.keys && Date.now() < googleKeysCache.expiresAt) {
    return googleKeysCache.keys;
  }
  const res = await fetch('https://www.googleapis.com/oauth2/v3/certs');
  if (!res.ok) throw new Error('Google anahtarları alınamadı');
  const data = await res.json();
  googleKeysCache = { keys: data.keys || [], expiresAt: Date.now() + 60 * 60 * 1000 };
  return googleKeysCache.keys;
}

// Google ID Token: imza (RS256), issuer, audience, süre ve e-posta doğrulaması
async function verifyGoogleIdToken(token) {
  const parts = token.split('.');
  if (parts.length !== 3) return false;

  const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[0])));
  if (header.alg !== 'RS256' || !header.kid) return false;

  let keys = await getGoogleKeys();
  let jwk = keys.find((k) => k.kid === header.kid);
  if (!jwk) {
    keys = await getGoogleKeys(true);
    jwk = keys.find((k) => k.kid === header.kid);
  }
  if (!jwk) return false;

  const cryptoKey = await crypto.subtle.importKey(
    'jwk',
    jwk,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify']
  );
  const valid = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    cryptoKey,
    b64urlToBytes(parts[2]),
    new TextEncoder().encode(parts[0] + '.' + parts[1])
  );
  if (!valid) return false;

  const payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[1])));
  const now = Math.floor(Date.now() / 1000);
  return (
    (payload.iss === 'accounts.google.com' || payload.iss === 'https://accounts.google.com') &&
    payload.aud === GOOGLE_CLIENT_ID &&
    payload.exp > now &&
    payload.email_verified === true &&
    typeof payload.email === 'string' &&
    payload.email.toLowerCase() === AUTHORIZED_ADMIN_EMAIL.toLowerCase()
  );
}

async function isRequestAuthorized(request) {
  const authHeader = request.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.substring(7).trim();
  if (!token) return false;
  try {
    return await verifyGoogleIdToken(token);
  } catch (_) {
    return false;
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Direct APK download disabled — distribute solely via Google Play
    if (url.pathname.toLowerCase().endsWith('.apk')) {
      return new Response('404 Not Found', {
        status: 404,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }

    // ── API: CORS Headers ──────────────────────────────────────────────────────
    const headers = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Admin-Key',
      'Content-Type': 'application/json; charset=utf-8'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers });
    }

    if (url.pathname.startsWith('/api/admin/members')) {
      return handleAdminMembers(request, url, env, headers);
    }

    if (url.pathname === '/api/admin/funnel') {
      return handleAdminFunnel(request, url, env, headers, isRequestAuthorized);
    }

    if (url.pathname === '/api/admin/seo-geo') {
      return handleAdminSeoGeo(request, env, headers, isRequestAuthorized);
    }

    if (url.pathname === '/api/analytics/event') {
      return handleAnalyticsEvent(request, env, ctx, headers);
    }

    if (url.pathname === '/api/members/google') {
      return handleRegister(request, env, ctx, headers);
    }

    if (url.pathname === '/api/play-stats') {
      return handlePlayStats(request, ctx, headers);
    }

    if (url.pathname.startsWith('/api/quran/')) {
      return handleQuranProxy(request, url, env, ctx, headers);
    }

    // ── API: /api/cuma-mesajlari (Canlı Cloudflare D1 veritabanından çek) ───────
    if (url.pathname === '/api/cuma-mesajlari') {
      if (env && env.DB) {
        try {
          const { results } = await env.DB.prepare(
            'SELECT mesaj FROM cuma_mesajlari ORDER BY id ASC'
          ).all();
          const messages = (results || []).map(r => r.mesaj ? r.mesaj.trim() : '').filter(Boolean);
          return new Response(JSON.stringify({ success: true, count: messages.length, messages }), { headers });
        } catch (err) {
          return new Response(JSON.stringify({ error: err.message, success: false }), { status: 500, headers });
        }
      }
      return new Response(JSON.stringify({ success: false, error: 'D1 veritabanı bağlantısı bulunamadı.' }), { status: 500, headers });
    }

    // ── API: /api/config ───────────────────────────────────────────────────────
    if (url.pathname === '/api/config') {
      const cache = typeof caches !== 'undefined' ? caches.default : null;
      const canonicalCacheKey = new Request('https://muminpusulasi.keskindev.com/api/config', { method: 'GET' });

      // D1 SQL Veritabanından kalıcı okuma
      async function loadFromD1() {
        if (!env || !env.DB) return null;
        try {
          await env.DB.prepare(
            'CREATE TABLE IF NOT EXISTS app_config (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at INTEGER NOT NULL)'
          ).run();
          const row = await env.DB.prepare('SELECT value FROM app_config WHERE key = ?1')
            .bind('settings')
            .first();
          if (row && row.value) {
            return JSON.parse(row.value);
          }
        } catch (err) {
          console.error('D1 config okuma hatası:', err);
        }
        return null;
      }

      // D1 SQL Veritabanına kalıcı yazma
      async function saveToD1(cfg) {
        if (!env || !env.DB) return false;
        try {
          await env.DB.prepare(
            'CREATE TABLE IF NOT EXISTS app_config (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at INTEGER NOT NULL)'
          ).run();
          const now = Math.floor(Date.now() / 1000);
          await env.DB.prepare(
            'INSERT OR REPLACE INTO app_config (key, value, updated_at) VALUES (?1, ?2, ?3)'
          ).bind('settings', JSON.stringify(cfg), now).run();
          return true;
        } catch (err) {
          console.error('D1 config yazma hatası:', err);
          return false;
        }
      }

      try {
        // 1. GET Request: Android App & Admin Panel read live configuration
        if (request.method === 'GET') {
          let config = { ...DEFAULT_CONFIG, ...(memoryConfig || {}) };

          // A. Cloudflare D1 SQL Veritabanı Kontrolü (Kalıcı - Asla Silinmez)
          const d1Config = await loadFromD1();
          if (d1Config) {
            config = { ...config, ...d1Config };
            if (!Array.isArray(config.customWallpapers) || config.customWallpapers.length === 0) {
              config.customWallpapers = DEFAULT_WALLPAPERS;
            }
            if (!config.quranApiUrl || config.quranApiUrl.includes('api.quran.com')) {
              config.quranApiUrl = DEFAULT_CONFIG.quranApiUrl;
            }
            memoryConfig = config;
          } else if (env && env.CONFIG) {
            try {
              const saved = await env.CONFIG.get('app_settings');
              if (saved) {
                config = { ...config, ...JSON.parse(saved) };
              }
            } catch (_) {}
          } else if (cache) {
            try {
              const cached = await cache.match(canonicalCacheKey);
              if (cached) {
                const cachedData = await cached.json();
                config = { ...config, ...cachedData };
              }
            } catch (_) {}
          }

          return new Response(JSON.stringify(config), { headers });
        }

        // 2. POST Request: Admin Panel updates configuration (Strict Security)
        if (request.method === 'POST') {
          if (!(await isRequestAuthorized(request))) {
            return new Response(
              JSON.stringify({
                error: 'Oturum geçersiz veya süresi doldu. Lütfen Google ile tekrar giriş yapın.',
                success: false
              }),
              { status: 403, headers }
            );
          }

          const body = await request.json();
          let current = { ...DEFAULT_CONFIG, ...(memoryConfig || {}) };

          // Mevcut en son yapılandırmayı D1'den al
          const existingD1 = await loadFromD1();
          if (existingD1) {
            current = { ...current, ...existingD1 };
          } else if (env && env.CONFIG) {
            try {
              const saved = await env.CONFIG.get('app_settings');
              if (saved) {
                current = { ...current, ...JSON.parse(saved) };
              }
            } catch (_) {}
          } else if (cache) {
            try {
              const cached = await cache.match(canonicalCacheKey);
              if (cached) {
                const cachedData = await cached.json();
                current = { ...current, ...cachedData };
              }
            } catch (_) {}
          }

          const newConfig = {
            ...current,
            adsEnabled: body.adsEnabled !== undefined ? Boolean(body.adsEnabled) : current.adsEnabled,
            bannerAdUnitId: body.bannerAdUnitId ? String(body.bannerAdUnitId).trim() : current.bannerAdUnitId,
            ramazanMode: body.ramazanMode !== undefined ? Boolean(body.ramazanMode) : current.ramazanMode,
            prayerApiUrl: body.prayerApiUrl ? String(body.prayerApiUrl).trim() : current.prayerApiUrl,
            quranApiUrl: body.quranApiUrl ? String(body.quranApiUrl).trim() : current.quranApiUrl,
            audioCdnUrl: body.audioCdnUrl ? String(body.audioCdnUrl).trim() : current.audioCdnUrl,
            deletedWallpaperIds: Array.isArray(body.deletedWallpaperIds) ? body.deletedWallpaperIds : (current.deletedWallpaperIds || []),
            customWallpapers: Array.isArray(body.customWallpapers) ? body.customWallpapers : (current.customWallpapers || []),
            fridayMessages: Array.isArray(body.fridayMessages) ? body.fridayMessages : (current.fridayMessages || []),
            activeFridayMessage: body.activeFridayMessage !== undefined ? String(body.activeFridayMessage).trim() : (current.activeFridayMessage || '')
          };

          memoryConfig = newConfig;

          // 1. D1 Veritabanına Kalıcı Kaydet (ASLA SİLİNMEZ)
          await saveToD1(newConfig);

          // 2. KV'ye yaz (varsa)
          if (env && env.CONFIG) {
            try {
              await env.CONFIG.put('app_settings', JSON.stringify(newConfig));
            } catch (_) {}
          }

          // 3. Edge Cache'e yaz (Isolate'ler arası hızlı okuma)
          if (cache) {
            try {
              const cacheRes = new Response(JSON.stringify(newConfig), {
                headers: {
                  'Content-Type': 'application/json; charset=utf-8',
                  'Cache-Control': 'public, max-age=31536000, s-maxage=31536000'
                }
              });
              if (ctx && ctx.waitUntil) {
                ctx.waitUntil(cache.put(canonicalCacheKey, cacheRes));
              } else {
                await cache.put(canonicalCacheKey, cacheRes);
              }
            } catch (_) {}
          }

          return new Response(JSON.stringify({ success: true, config: newConfig }), { headers });
        }

        return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { status: 405, headers });
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message, success: false }), { status: 500, headers });
      }
    } // Close if (url.pathname === '/api/config')

    // ── Programmatic SEO Routes (81 İl Namaz Vakitleri & Dynamic Sitemap) ──────
    if (request.method === 'GET' && (url.pathname === '/namaz-vakitleri' || url.pathname === '/namaz-vakitleri/')) {
      return new Response(renderNamazVakitleriHub(), {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'public, max-age=1800, stale-while-revalidate=3600'
        }
      });
    }

    if (request.method === 'GET' && url.pathname.startsWith('/namaz-vakitleri/')) {
      const slug = url.pathname.slice('/namaz-vakitleri/'.length).replace(/\/+$/, '');
      const city = getCityBySlug(slug);
      if (city) {
        return new Response(renderCityPrayerPage(city), {
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'public, max-age=1800, stale-while-revalidate=3600'
          }
        });
      }
      return new Response('404 Not Found', {
        status: 404,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }

    if (request.method === 'GET' && url.pathname === '/sitemap.xml') {
      return new Response(renderDynamicSitemapXml(), {
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=3600'
        }
      });
    }

    // ── Static Assets (Web Sitesi, Admin Paneli ve Görseller) ───────────────────
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("404 Not Found", {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  },
};
