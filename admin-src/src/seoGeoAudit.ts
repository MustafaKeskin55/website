export interface AuditCheck {
  key: string;
  label: string;
  ok: boolean;
  score: number;
  maxScore: number;
  detail: string;
}

export interface SeoGeoReport {
  checkedAt: string;
  seoScore: number;
  geoScore: number;
  sitemapUrls: number;
  homeLatencyMs: number;
  seoChecks: AuditCheck[];
  geoChecks: AuditCheck[];
}

async function timedFetch(path: string) {
  const t0 = performance.now();
  try {
    const res = await fetch(path, { method: 'GET', cache: 'no-store' });
    const text = await res.text();
    return { ok: res.ok, status: res.status, ms: Math.round(performance.now() - t0), text };
  } catch (err: any) {
    return { ok: false, status: 0, ms: Math.round(performance.now() - t0), text: '', error: err?.message };
  }
}

export async function runLiveSeoGeoAudit(): Promise<SeoGeoReport> {
  const [home, robots, sitemap, llms, llmsFull, istanbul, privacy, terms] = await Promise.all([
    timedFetch('/'),
    timedFetch('/robots.txt'),
    timedFetch('/sitemap.xml'),
    timedFetch('/llms.txt'),
    timedFetch('/llms-full.txt'),
    timedFetch('/namaz-vakitleri/istanbul'),
    timedFetch('/privacy'),
    timedFetch('/kullanim-sartlari'),
  ]);

  const html = home.text || '';
  const doc = typeof DOMParser !== 'undefined' ? new DOMParser().parseFromString(html, 'text/html') : null;

  const titleText = doc?.querySelector('title')?.textContent?.trim() || '';
  const descText = doc?.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || '';
  const hasCanonical = Boolean(doc?.querySelector('link[rel="canonical"]')?.getAttribute('href'));
  const hasHreflang = Boolean(doc?.querySelector('link[hreflang="tr"]'));
  const hasOg =
    Boolean(doc?.querySelector('meta[property="og:title"]')?.getAttribute('content')) &&
    Boolean(doc?.querySelector('meta[property="og:description"]')?.getAttribute('content')) &&
    Boolean(doc?.querySelector('meta[property="og:image"]')?.getAttribute('content'));
  const hasTwitter = Boolean(doc?.querySelector('meta[name="twitter:card"]')?.getAttribute('content'));
  const robotsMeta = doc?.querySelector('meta[name="robots"]')?.getAttribute('content') || '';
  const hasRobotsMeta = /index\s*,\s*follow/i.test(robotsMeta);
  const hasMaxSnippet = /max-snippet:\s*-1/i.test(robotsMeta);

  const jsonLdScripts = doc ? Array.from(doc.querySelectorAll('script[type="application/ld+json"]')) : [];
  let jsonLdValid = false;
  const jsonLdTypes: string[] = [];
  for (const s of jsonLdScripts) {
    try {
      const parsed = JSON.parse(s.textContent || '{}');
      if (parsed && parsed['@context']) {
        jsonLdValid = true;
        if (parsed['@type']) jsonLdTypes.push(parsed['@type']);
        if (Array.isArray(parsed['@graph'])) {
          parsed['@graph'].forEach((g: any) => g?.['@type'] && jsonLdTypes.push(g['@type']));
        }
      }
    } catch (_) {}
  }

  const sitemapUrls = (sitemap.text.match(/<loc>/g) || []).length;
  const robotsHasSitemap = /Sitemap:\s*https:/i.test(robots.text || '');

  const seoChecks: AuditCheck[] = [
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
      ok: titleText.length >= 20 && titleText.length <= 75 && descText.length >= 60 && descText.length <= 180,
      score:
        (titleText.length >= 20 && titleText.length <= 75 ? 8 : titleText.length > 0 ? 4 : 0) +
        (descText.length >= 60 && descText.length <= 180 ? 7 : descText.length > 0 ? 3 : 0),
      maxScore: 15,
      detail: `Title: ${titleText.length} kr • Desc: ${descText.length} kr`,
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

  const hasSemanticMain = Boolean(doc?.querySelector('main')) && Boolean(doc?.querySelector('h1'));
  const istanbulHasJsonLd = /application\/ld\+json/i.test(istanbul.text || '');

  const geoChecks: AuditCheck[] = [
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

  return {
    checkedAt: new Date().toISOString(),
    seoScore: seoChecks.reduce((a, c) => a + c.score, 0),
    geoScore: geoChecks.reduce((a, c) => a + c.score, 0),
    sitemapUrls,
    homeLatencyMs: home.ms,
    seoChecks,
    geoChecks,
  };
}

