import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { renderDynamicSitemapXml } from '../src/seo-pages.js';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const ssrEntryUrl = pathToFileURL(path.join(ROOT_DIR, 'dist-ssr', 'entry-server.js')).href;
const { render } = await import(ssrEntryUrl);

const STATIC_ROUTES = [
  { route: '/', file: 'index.html' },
  { route: '/zikirmatik', file: 'zikirmatik.html' },
  { route: '/dini-gunler', file: 'dini-gunler.html' },
  { route: '/esmaul-husna', file: 'esmaul-husna.html' },
  { route: '/kible-acilari', file: 'kible-acilari.html' },
  { route: '/kaza-namazi-hesaplama', file: 'kaza-namazi-hesaplama.html' },
  { route: '/ezan-alarmi-doze-mode', file: 'ezan-alarmi-doze-mode.html' },
  { route: '/android-namaz-widgetlari', file: 'android-namaz-widgetlari.html' },
  { route: '/privacy', file: 'privacy.html' },
  { route: '/kullanim-sartlari', file: 'kullanim-sartlari.html' },
];

const OG_IMAGE = 'https://muminpusulasi.keskindev.com/images/00_app_icon_512x512.png';

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

for (const { route, file } of STATIC_ROUTES) {
  const { html: appHtml, seo } = render(route);
  const fullHtml = `<!DOCTYPE html>
<html lang="tr" prefix="og: https://ogp.me/ns#">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeAttr(seo.title)}</title>
  <meta name="description" content="${escapeAttr(seo.description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <meta name="theme-color" content="#070E0B" />
  <link rel="canonical" href="${escapeAttr(seo.canonical)}" />
  <link rel="alternate" hreflang="tr" href="${escapeAttr(seo.canonical)}" />
  <link rel="manifest" href="/site.webmanifest" />

  <meta property="og:type" content="${escapeAttr(seo.ogType)}" />
  <meta property="og:url" content="${escapeAttr(seo.canonical)}" />
  <meta property="og:title" content="${escapeAttr(seo.title)}" />
  <meta property="og:description" content="${escapeAttr(seo.description)}" />
  <meta property="og:image" content="${OG_IMAGE}" />
  <meta property="og:locale" content="tr_TR" />
  <meta property="og:site_name" content="Mümin Pusulası" />

  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escapeAttr(seo.title)}" />
  <meta name="twitter:description" content="${escapeAttr(seo.description)}" />
  <meta name="twitter:image" content="${OG_IMAGE}" />

  <link rel="icon" type="image/png" href="/images/00_app_icon_512x512.png" />
  <link rel="apple-touch-icon" href="/images/00_app_icon_512x512.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/app.css?v=502" />
  <script type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>
</head>
<body class="bg-[#070E0B] text-[#F4F6F5]">
  <div id="root">${appHtml}</div>
  <script type="module" src="/assets/app.js?v=502"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT_DIR, file), fullHtml, 'utf8');
  console.log(`Prerendered ${file} (${route})`);
}

fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), renderDynamicSitemapXml(), 'utf8');
console.log('Updated sitemap.xml');

