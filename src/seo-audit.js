/**
 * Live dynamic SEO & GEO (Generative Engine Optimization) audit for Mümin Pusulası.
 * Fetches live production pages and machine-readable files on every run so scores
 * reflect real-time changes.
 */

import { renderCityPrayerPage, renderDynamicSitemapXml } from './seo-pages.js';
import { getCityBySlug } from './prayer-engine.js';

const SITE_ORIGIN = 'https://muminpusulasi.keskindev.com';
const WORKERS_ORIGIN = 'https://website.mustafakeskin2290.workers.dev';

async function internalFetch(path, request, env) {
  const t0 = Date.now();
  try {
    if (path === '/namaz-vakitleri/istanbul') {
      const city = getCityBySlug('istanbul');
      const html = city ? renderCityPrayerPage(city) : '';
      if (html) {
        return { ok: true, status: 200, ms: Date.now() - t0, text: html };
      }
    }

    if (path === '/sitemap.xml') {
      const xml = renderDynamicSitemapXml();
      if (xml) {
        return { ok: true, status: 200, ms: Date.now() - t0, text: xml };
      }
    }

    if (env && env.ASSETS) {
      const baseOrigin = request && request.url ? request.url : WORKERS_ORIGIN;
      const assetPath = path === '/' ? '/index.html' : path;
      const candidates = assetPath.includes('.') ? [assetPath] : [assetPath, `${assetPath}.html`];

      for (const p of candidates) {
        const assetUrl = new URL(p, baseOrigin);
        const res = await env.ASSETS.fetch(new Request(assetUrl.toString(), { method: 'GET' }));
        if (res.ok) {
          const text = await res.text();
          return { ok: true, status: res.status, ms: Date.now() - t0, text };
        }
      }
    }

    const res = await fetch(`${WORKERS_ORIGIN}${path}`, {
      method: 'GET',
      headers: { 'Cache-Control': 'no-cache', 'User-Agent': 'MuminPusulasi-SEO-Audit/1.0' },
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, ms: Date.now() - t0, text };
  } catch (err) {
    return { ok: false, status: 0, ms: Date.now() - t0, text: '', error: err.message };
  }
}

export async function handleAdminSeoGeo(request, env, headers, isRequestAuthorized) {
  if (request.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { status: 405, headers });
  }
  if (!(await isRequestAuthorized(request))) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 403, headers });
  }

  const [home, robots, sitemap, llms, llmsFull, istanbul, privacy, terms] = await Promise.all([
    internalFetch('/', request, env),
    internalFetch('/robots.txt', request, env),
    internalFetch('/sitemap.xml', request, env),
    internalFetch('/llms.txt', request, env),
    internalFetch('/llms-full.txt', request, env),
    internalFetch('/namaz-vakitleri/istanbul', request, env),
    internalFetch('/privacy', request, env),
    internalFetch('/kullanim-sartlari', request, env),
  ]);

  const html = home.text || '';
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const titleLen = titleMatch ? titleMatch[1].trim().length : 0;
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const descLen = descMatch ? descMatch[1].trim().length : 0;
  const hasCanonical = /<link\s+rel="canonical"/i.test(html);
  const hasHreflang = /hreflang="tr"/i.test(html);
  const hasOg = /property="og:title"/i.test(html) && /property="og:description"/i.test(html) && /property="og:image"/i.test(html);
  const hasTwitter = /name="twitter:card"/i.test(html);
  const hasRobotsMeta = /name="robots"\s+content="[^"]*index,\s*follow/i.test(html);
  const hasMaxSnippet = /max-snippet:-1/i.test(html);

  const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  let jsonLdValid = false;
  let jsonLdTypes = [];
  for (const m of jsonLdMatches) {
    try {
      const parsed = JSON.parse(m[1]);
      if (parsed && parsed['@context']) {
        jsonLdValid = true;
        if (parsed['@type']) jsonLdTypes.push(parsed['@type']);
        if (Array.isArray(parsed['@graph'])) {
          parsed['@graph'].forEach((g) => g && g['@type'] && jsonLdTypes.push(g['@type']));
        }
      }
    } catch (_) {}
  }

  const sitemapUrls = (sitemap.text.match(/<loc>/g) || []).length;
  const robotsHasSitemap = /Sitemap:\s*https:/i.test(robots.text || '');

  const seoChecks = [
    {
      key: 'home_speed',
      label: 'Ana sayfa erişim ve hız',
      ok: home.ok && home.ms < 1200,
      score: !home.ok ? 0 : home.ms < 800 ? 15 : home.ms < 1500 ? 12 : 8,
      maxScore: 15,
      detail: home.ok ? `${home.status} OK (${home.ms} ms)` : `Hata (${home.status})`,
    },
    {
      key: 'title_desc',
      label: 'Title & Meta Description',
      ok: titleLen >= 20 && titleLen <= 75 && descLen >= 60 && descLen <= 180,
      score: (titleLen >= 20 && titleLen <= 75 ? 8 : titleLen > 0 ? 4 : 0) + (descLen >= 60 && descLen <= 180 ? 7 : descLen > 0 ? 3 : 0),
      maxScore: 15,
      detail: `Title: ${titleLen} kr • Desc: ${descLen} kr`,
    },
    {
      key: 'canonical_hreflang',
      label: 'Canonical & Hreflang',
      ok: hasCanonical && hasHreflang,
      score: (hasCanonical ? 6 : 0) + (hasHreflang ? 4 : 0),
      maxScore: 10,
      detail: `Canonical: ${hasCanonical ? 'Var' : 'Yok'} • hreflang: ${hasHreflang ? 'tr' : 'Yok'}`,
    },
    {
      key: 'social_meta',
      label: 'Open Graph & Twitter Card',
      ok: hasOg && hasTwitter,
      score: (hasOg ? 10 : 0) + (hasTwitter ? 5 : 0),
      maxScore: 15,
      detail: `OG: ${hasOg ? 'Tam' : 'Eksik'} • Twitter: ${hasTwitter ? 'Var' : 'Yok'}`,
    },
    {
      key: 'robots',
      label: 'robots.txt & Sitemap bildirimi',
      ok: robots.ok && robotsHasSitemap,
      score: (robots.ok ? 5 : 0) + (robotsHasSitemap ? 5 : 0),
      maxScore: 10,
      detail: robots.ok ? `200 OK • Sitemap: ${robotsHasSitemap ? 'Tanımlı' : 'Eksik'}` : `Hata (${robots.status})`,
    },
    {
      key: 'sitemap',
      label: 'sitemap.xml kapsamı',
      ok: sitemap.ok && sitemapUrls >= 85,
      score: !sitemap.ok ? 0 : sitemapUrls >= 85 ? 15 : sitemapUrls >= 10 ? 10 : 5,
      maxScore: 15,
      detail: sitemap.ok ? `${sitemapUrls} URL indekslenmiş` : `Hata (${sitemap.status})`,
    },
    {
      key: 'ssr_city',
      label: '81 İl SSR Namaz Sayfaları',
      ok: istanbul.ok && /<h1/i.test(istanbul.text),
      score: istanbul.ok && /<h1/i.test(istanbul.text) ? 10 : istanbul.ok ? 5 : 0,
      maxScore: 10,
      detail: istanbul.ok ? `/namaz-vakitleri/istanbul ${istanbul.ms} ms` : `Hata (${istanbul.status})`,
    },
    {
      key: 'legal_pages',
      label: 'Gizlilik & Kullanım Şartları',
      ok: privacy.ok && terms.ok,
      score: (privacy.ok ? 5 : 0) + (terms.ok ? 5 : 0),
      maxScore: 10,
      detail: `Gizlilik: ${privacy.status} • Şartlar: ${terms.status}`,
    },
  ];

  const hasSemanticMain = /<main/i.test(html) && /<h1/i.test(html);
  const istanbulHasJsonLd = /application\/ld\+json/i.test(istanbul.text || '');

  const geoChecks = [
    {
      key: 'llms_txt',
      label: 'llms.txt (AI Keşif Dosyası)',
      ok: llms.ok && llms.text.trim().length > 300,
      score: !llms.ok ? 0 : llms.text.trim().length > 300 ? 25 : 12,
      maxScore: 25,
      detail: llms.ok ? `${llms.text.length} bayt (${llms.ms} ms)` : `Hata (${llms.status})`,
    },
    {
      key: 'llms_full',
      label: 'llms-full.txt (Detaylı Bilgi Bankası)',
      ok: llmsFull.ok && llmsFull.text.trim().length > 1000,
      score: !llmsFull.ok ? 0 : llmsFull.text.trim().length > 1000 ? 20 : 10,
      maxScore: 20,
      detail: llmsFull.ok ? `${llmsFull.text.length} bayt (${llmsFull.ms} ms)` : `Hata (${llmsFull.status})`,
    },
    {
      key: 'json_ld',
      label: 'JSON-LD Varlık Şeması',
      ok: jsonLdValid && istanbulHasJsonLd,
      score: (jsonLdValid ? 12 : 0) + (istanbulHasJsonLd ? 8 : 0),
      maxScore: 20,
      detail: jsonLdValid ? `Türler: ${jsonLdTypes.slice(0, 3).join(', ') || 'Schema.org'}` : 'JSON-LD bulunamadı',
    },
    {
      key: 'ai_snippet',
      label: 'Bot İndeks & Snippet İzni',
      ok: hasRobotsMeta && hasMaxSnippet,
      score: (hasRobotsMeta ? 8 : 0) + (hasMaxSnippet ? 7 : 0),
      maxScore: 15,
      detail: `index/follow: ${hasRobotsMeta ? 'Açık' : 'Kapalı'} • max-snippet:-1: ${hasMaxSnippet ? 'Var' : 'Yok'}`,
    },
    {
      key: 'semantic_geo',
      label: 'Semantik HTML & Şehir İçeriği',
      ok: hasSemanticMain && istanbul.ok,
      score: (hasSemanticMain ? 10 : 0) + (istanbul.ok ? 10 : 0),
      maxScore: 20,
      detail: `Ana sayfa semantik: ${hasSemanticMain ? 'Evet' : 'Hayır'} • SSR Şehir: ${istanbul.ok ? 'Aktif' : 'Yok'}`,
    },
  ];

  const seoScore = seoChecks.reduce((a, c) => a + c.score, 0);
  const geoScore = geoChecks.reduce((a, c) => a + c.score, 0);

  return new Response(
    JSON.stringify({
      success: true,
      checkedAt: new Date().toISOString(),
      origin: SITE_ORIGIN,
      seoScore,
      geoScore,
      overallScore: Math.round((seoScore + geoScore) / 2),
      sitemapUrls,
      homeLatencyMs: home.ms,
      seoChecks,
      geoChecks,
    }),
    {
      headers: {
        ...headers,
        'Cache-Control': 'no-store',
      },
    }
  );
}

