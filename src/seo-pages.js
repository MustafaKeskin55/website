// Programmatic SSR Renderer for 81-City Namaz Vakitleri & Dynamic 91-URL Sitemap
import {
  ALL_81_CITIES,
  getTurkeyTodayParts,
  calculatePrayerTimes,
  calculate30Days,
  calculateQiblaInfo,
  formatTurkishDate,
} from './prayer-engine.js';

const BASE_URL = 'https://muminpusulasi.keskindev.com';
const OG_IMAGE = `${BASE_URL}/images/00_app_icon_512x512.png`;
const POPULAR_SLUGS = [
  'istanbul', 'ankara', 'izmir', 'bursa', 'antalya', 'konya',
  'adana', 'gaziantep', 'sanliurfa', 'kocaeli', 'mersin', 'diyarbakir',
  'hatay', 'manisa', 'kayseri', 'samsun', 'balikesir', 'kahramanmaras',
  'van', 'trabzon', 'erzurum', 'eskisehir', 'denizli', 'sakarya',
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderSharedHead({ title, description, canonicalPath, ogType = 'website', jsonLd }) {
  const canonicalUrl = `${BASE_URL}${canonicalPath}`;
  return `<!DOCTYPE html>
<html lang="tr" prefix="og: https://ogp.me/ns#">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <meta name="theme-color" content="#070E0B" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="tr" href="${canonicalUrl}" />
  <link rel="manifest" href="/site.webmanifest" />

  <meta property="og:type" content="${ogType}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:image" content="${OG_IMAGE}" />
  <meta property="og:locale" content="tr_TR" />
  <meta property="og:site_name" content="Mümin Pusulası" />

  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${OG_IMAGE}" />

  <link rel="icon" type="image/png" href="/images/00_app_icon_512x512.png" />
  <link rel="apple-touch-icon" href="/images/00_app_icon_512x512.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/app.css?v=502" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>`;
}

function renderSharedHeader(activeKey) {
  const nav = [
    { href: '/namaz-vakitleri', label: 'Namaz Vakitleri', key: 'vakit' },
    { href: '/zikirmatik', label: 'Zikirmatik', key: 'zikir' },
    { href: '/kible-acilari', label: 'Kıble', key: 'kible' },
    { href: '/dini-gunler', label: 'Dini Günler', key: 'gunler' },
    { href: '/esmaul-husna', label: "Esmâü'l-Hüsnâ", key: 'esma' },
    { href: '/kaza-namazi-hesaplama', label: 'Kaza Hesapla', key: 'kaza' },
  ];

  return `  <header class="sticky top-0 z-40 h-[68px] border-b border-white/[0.08] bg-[#070E0B]/80 backdrop-blur-xl">
    <div class="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
      <a href="/" class="flex shrink-0 items-center gap-3">
        <img src="/images/00_app_icon_512x512.png" alt="Mümin Pusulası" width="38" height="38" class="h-9 w-9 rounded-xl border border-[#E5C158]/35 object-cover shadow-sm" />
        <div class="flex flex-col leading-tight">
          <span class="text-[15px] font-bold tracking-tight text-[#F4F6F5]">Mümin Pusulası</span>
          <span class="text-[11px] font-medium text-[#E5C158]">Namaz Vakitleri &amp; Kıble</span>
        </div>
      </a>
      <nav aria-label="Ana Menü" class="hidden items-center gap-1 lg:flex">
${nav
  .map(
    (item) =>
      `        <a href="${item.href}" class="rounded-full px-3.5 py-2 text-[13.5px] font-medium transition ${
        item.key === activeKey
          ? 'bg-[#12241C] text-[#E5C158] ring-1 ring-[#E5C158]/30'
          : 'text-[#B6C7BE] hover:bg-white/[0.06] hover:text-white'
      }"${item.key === activeKey ? ' aria-current="page"' : ''}>${item.label}</a>`
  )
  .join('\n')}
      </nav>
      <div class="flex items-center gap-2">
        <a href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-[#158058] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#199969] sm:hidden">
          <span>İndir</span>
        </a>
        <a href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app" target="_blank" rel="noopener noreferrer" class="hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-[#158058] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#199969] sm:inline-flex">
          <span>Google Play’den İndir</span>
        </a>
      </div>
    </div>
  </header>`;
}

function renderSharedFooter() {
  return `  <footer class="border-t border-white/[0.08] bg-[#040907] py-14">
    <div class="mx-auto max-w-6xl px-5 sm:px-6">
      <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div class="space-y-3">
          <a href="/" class="inline-flex items-center gap-3">
            <img src="/images/00_app_icon_512x512.png" alt="Mümin Pusulası" width="34" height="34" loading="lazy" class="h-8 w-8 rounded-lg border border-[#E5C158]/30" />
            <span class="text-base font-bold text-[#F4F6F5]">Mümin Pusulası</span>
          </a>
          <p class="text-xs leading-relaxed text-[#8A9E94]">81 il için internetsiz namaz vakitleri, zamanında çalan ezan alarmları, hassas kıble pusulası ve ana ekran kartları sunan ücretsiz ibadet rehberi.</p>
          <p class="text-[11px] leading-relaxed text-[#657970]">Bağımsız bir yazılım çalışmasıdır; resmi kurumlarla kurumsal bağı bulunmaz.</p>
        </div>
        <div>
          <h4 class="mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#E5C158]">İbadet Araçları</h4>
          <ul class="space-y-2.5 text-sm text-[#A5B8AE]">
            <li><a href="/namaz-vakitleri">81 İl Namaz Vakitleri</a></li>
            <li><a href="/zikirmatik">Online Zikirmatik</a></li>
            <li><a href="/kible-acilari">81 İl Kıble Açıları</a></li>
            <li><a href="/dini-gunler">2026–2027 Dini Günler</a></li>
            <li><a href="/esmaul-husna">Esmâü'l-Hüsnâ (99 İsim)</a></li>
            <li><a href="/kaza-namazi-hesaplama">Kaza Namazı Hesaplama</a></li>
          </ul>
        </div>
        <div>
          <h4 class="mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#E5C158]">Uygulama ve Yardım</h4>
          <ul class="space-y-2.5 text-sm text-[#A5B8AE]">
            <li><a href="/ezan-alarmi-doze-mode">Sabah Ezanı Alarm Ayarları</a></li>
            <li><a href="/android-namaz-widgetlari">8 Ana Ekran Kartı (Widget)</a></li>
            <li><a href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app" target="_blank" rel="noopener noreferrer">Google Play Store</a></li>
          </ul>
        </div>
        <div>
          <h4 class="mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#E5C158]">Gizlilik ve İletişim</h4>
          <ul class="space-y-2.5 text-sm text-[#A5B8AE]">
            <li><a href="/privacy">Gizlilik Politikası</a></li>
            <li><a href="/kullanim-sartlari">Kullanım Şartları</a></li>
            <li><a href="mailto:destek@muminpusulasi.com" class="text-[#E5C158]">destek@muminpusulasi.com</a></li>
          </ul>
        </div>
      </div>
      <div class="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#6E8278]">
        <span>© 2026 Mümin Pusulası • Mustafa Keskin</span>
        <span>Türkiye’nin 81 ili için ücretsiz ibadet rehberi</span>
      </div>
    </div>
  </footer>`;
}

export function renderNamazVakitleriHub() {
  const today = getTurkeyTodayParts();
  const dateLabel = formatTurkishDate(today.year, today.month, today.day);
  const featured = POPULAR_SLUGS.slice(0, 12)
    .map((slug) => ALL_81_CITIES.find((c) => c.slug === slug))
    .filter(Boolean);

  const featuredRows = featured
    .map((c) => {
      const t = calculatePrayerTimes(c, today.year, today.month, today.day);
      return `            <tr class="text-[#B6C7BE] hover:bg-white/[0.02]">
              <td class="px-4 py-3"><a href="/namaz-vakitleri/${c.slug}" class="font-semibold text-white hover:text-[#E5C158]">${escapeHtml(c.name)} <span class="ml-1 text-xs text-[#E5C158]">(${String(c.plate).padStart(2, '0')})</span></a></td>
              <td class="px-4 py-3">${t.imsak}</td>
              <td class="px-4 py-3">${t.gunes}</td>
              <td class="px-4 py-3">${t.ogle}</td>
              <td class="px-4 py-3">${t.ikindi}</td>
              <td class="px-4 py-3 font-semibold text-[#E5C158]">${t.aksam}</td>
              <td class="px-4 py-3">${t.yatsi}</td>
              <td class="px-4 py-3"><a href="/namaz-vakitleri/${c.slug}" class="text-xs font-semibold text-[#E5C158] hover:underline">30 Gün →</a></td>
            </tr>`;
    })
    .join('\n');

  const allCityCards = ALL_81_CITIES.map((c) => {
    const t = calculatePrayerTimes(c, today.year, today.month, today.day);
    return `          <a href="/namaz-vakitleri/${c.slug}" class="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-4 transition hover:border-[#E5C158]/45 hover:bg-[#12241C]">
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#158058]/40 bg-[#158058]/15 text-sm font-bold tabular-nums text-[#E5C158]">${String(c.plate).padStart(2, '0')}</span>
            <div class="min-w-0 flex-1">
              <div class="truncate text-sm font-bold text-white">${escapeHtml(c.name)} Namaz Vakitleri</div>
              <div class="mt-0.5 text-xs tabular-nums text-[#8CA297]">İmsak ${t.imsak} • Akşam ${t.aksam}</div>
            </div>
          </a>`;
  }).join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: '81 İl Namaz Vakitleri', item: `${BASE_URL}/namaz-vakitleri` },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'Türkiye 81 İl Namaz Vakitleri ve Ezan Saatleri',
        description: `${dateLabel} tarihi için Türkiye'nin 81 iline ait imsak, güneş, öğle, ikindi, akşam ve yatsı namaz vakitleri.`,
        url: `${BASE_URL}/namaz-vakitleri`,
        inLanguage: 'tr',
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '81 il namaz vakitleri hangi astronomik açıya göre hesaplanır?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Vakitler Türkiye saati esas alınarak Diyanet’le uyumlu şekilde hesaplanır.',
            },
          },
          {
            '@type': 'Question',
            name: 'İnternet olmadan tüm illerin vakitlerini telefonda görebilir miyim?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Evet. Mümin Pusulası Android uygulaması 81 il ve ilçenin koordinatlarını cihazda tutar ve 365 gün boyunca internet olmadan namaz vakitlerini hesaplar.',
            },
          },
        ],
      },
    ],
  };

  const head = renderSharedHead({
    title: 'Namaz Vakitleri 2026 — 81 İl Ezan Saatleri | Mümin Pusulası',
    description: `${dateLabel} için İstanbul, Ankara, İzmir ve 81 ilin tamamına ait imsak, güneş, öğle, ikindi, akşam ve yatsı namaz vakitleri ile 30 günlük imsakiye.`,
    canonicalPath: '/namaz-vakitleri',
    jsonLd,
  });

  return `${head}
<body class="bg-[#070E0B] text-[#F4F6F5]">
<div id="root">
  <div class="flex min-h-screen flex-col bg-[#070E0B] text-[#F4F6F5]">
${renderSharedHeader('vakit')}
  <main id="main-content" class="flex-1">
    <section class="border-b border-white/[0.08] bg-[#09140F] py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-5 sm:px-6">
        <nav class="mb-4 flex items-center gap-2 text-xs text-[#8CA297]" aria-label="İçerik Haritası">
          <a href="/" class="text-[#E5C158] hover:underline">Ana Sayfa</a>
          <span>/</span>
          <span aria-current="page">81 İl Namaz Vakitleri</span>
        </nav>
        <h1 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Türkiye 81 İl Namaz Vakitleri</h1>
        <p class="mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">${escapeHtml(dateLabel)} tarihi için ilinizi seçerek bugünün imsak, güneş, öğle, ikindi, akşam ve yatsı vakitlerini, canlı geri sayımı ve 30 günlük tabloyu görüntüleyin.</p>
      </div>
    </section>

    <section class="py-12 sm:py-16">
      <div class="mx-auto max-w-6xl space-y-10 px-5 sm:px-6">
        <div class="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0D1B15]">
          <table class="w-full text-left text-sm">
            <thead>
              <tr class="border-b border-white/[0.08] bg-[#12241C] text-xs uppercase tracking-wider text-[#E5C158]">
                <th class="px-4 py-3.5">İl</th>
                <th class="px-4 py-3.5">İmsak</th>
                <th class="px-4 py-3.5">Güneş</th>
                <th class="px-4 py-3.5">Öğle</th>
                <th class="px-4 py-3.5">İkindi</th>
                <th class="px-4 py-3.5">Akşam</th>
                <th class="px-4 py-3.5">Yatsı</th>
                <th class="px-4 py-3.5">Detay</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/[0.06] tabular-nums">
${featuredRows}
            </tbody>
          </table>
        </div>

        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
${allCityCards}
        </div>
      </div>
    </section>
  </main>
${renderSharedFooter()}
  </div>
</div>
<script type="module" src="/assets/app.js?v=502"></script>
</body>
</html>`;
}

export function renderCityPrayerPage(city) {
  const today = getTurkeyTodayParts();
  const dateLabel = formatTurkishDate(today.year, today.month, today.day);
  const t = calculatePrayerTimes(city, today.year, today.month, today.day);
  const days30 = calculate30Days(city, today.year, today.month, today.day);
  const qibla = calculateQiblaInfo(city);
  const plateStr = String(city.plate).padStart(2, '0');

  const tableRows = days30
    .map(
      (d) => `            <tr class="${d.isToday ? 'bg-[#158058]/20 font-semibold text-white' : 'text-[#B6C7BE] hover:bg-white/[0.02]'}">
              <td class="whitespace-nowrap px-4 py-3">${escapeHtml(d.dateLabel)}${d.isToday ? ' <span class="ml-2 rounded-full bg-[#E5C158] px-2 py-0.5 text-[10px] font-bold text-[#070E0B]">Bugün</span>' : ''}</td>
              <td class="whitespace-nowrap px-4 py-3">${escapeHtml(d.dayName)}</td>
              <td class="px-4 py-3">${d.times.imsak}</td>
              <td class="px-4 py-3">${d.times.gunes}</td>
              <td class="px-4 py-3">${d.times.ogle}</td>
              <td class="px-4 py-3">${d.times.ikindi}</td>
              <td class="px-4 py-3 font-semibold text-[#E5C158]">${d.times.aksam}</td>
              <td class="px-4 py-3">${d.times.yatsi}</td>
            </tr>`
    )
    .join('\n');

  const nearbyLinks = ALL_81_CITIES.filter(
    (c) => c.slug !== city.slug && (POPULAR_SLUGS.slice(0, 10).includes(c.slug) || Math.abs(c.plate - city.plate) <= 2)
  )
    .slice(0, 10)
    .map(
      (c) =>
        `<a href="/namaz-vakitleri/${c.slug}" class="rounded-full border border-white/10 bg-[#12241C] px-3.5 py-1.5 text-xs font-medium text-[#C5D5CD] transition hover:border-[#E5C158]/45 hover:text-white">${escapeHtml(c.name)} Vakitleri</a>`
    )
    .join('\n          ');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Namaz Vakitleri', item: `${BASE_URL}/namaz-vakitleri` },
          { '@type': 'ListItem', position: 3, name: `${city.name} Namaz Vakitleri`, item: `${BASE_URL}/namaz-vakitleri/${city.slug}` },
        ],
      },
      {
        '@type': 'WebPage',
        name: `${city.name} Namaz Vakitleri — ${dateLabel}`,
        description: `${city.name} için bugünün namaz vakitleri: İmsak ${t.imsak}, Güneş ${t.gunes}, Öğle ${t.ogle}, İkindi ${t.ikindi}, Akşam ${t.aksam}, Yatsı ${t.yatsi}.`,
        url: `${BASE_URL}/namaz-vakitleri/${city.slug}`,
        inLanguage: 'tr',
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `${city.name} bugün akşam ezanı saat kaçta?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `${dateLabel} tarihinde ${city.name} için akşam ezanı (iftar) vakti ${t.aksam} olarak hesaplanmıştır.`,
            },
          },
          {
            '@type': 'Question',
            name: `${city.name} bugün imsak vakti kaçta?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `${dateLabel} tarihinde ${city.name} için imsak vakti ${t.imsak}, güneş doğuşu ise ${t.gunes} saatindedir.`,
            },
          },
          {
            '@type': 'Question',
            name: `${city.name} kıble açısı kaç derecedir?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `${city.name} için coğrafi kuzeye göre gerçek kıble açısı ${qibla.trueLabel} (${qibla.dir}), yaklaşık manyetik pusula açısı ${qibla.magLabel} ve Kâbe'ye kuş uçuşu mesafe ${qibla.kmLabel} km'dir.`,
            },
          },
        ],
      },
    ],
  };

  const head = renderSharedHead({
    title: `${city.name} Namaz Vakitleri — Bugün ve 30 Günlük Ezan Saatleri | Mümin Pusulası`,
    description: `${dateLabel} ${city.name} namaz vakitleri: İmsak ${t.imsak}, Güneş ${t.gunes}, Öğle ${t.ogle}, İkindi ${t.ikindi}, Akşam ${t.aksam}, Yatsı ${t.yatsi}. Kıble açısı ${qibla.trueLabel} (${qibla.dir}).`,
    canonicalPath: `/namaz-vakitleri/${city.slug}`,
    ogType: 'article',
    jsonLd,
  });

  const cards = [
    ['İmsak', t.imsak],
    ['Güneş', t.gunes],
    ['Öğle', t.ogle],
    ['İkindi', t.ikindi],
    ['Akşam', t.aksam],
    ['Yatsı', t.yatsi],
  ];

  return `${head}
<body class="bg-[#070E0B] text-[#F4F6F5]">
<div id="root">
  <div class="flex min-h-screen flex-col bg-[#070E0B] text-[#F4F6F5]">
${renderSharedHeader('vakit')}
  <main id="main-content" class="flex-1">
    <section class="border-b border-white/[0.08] bg-[#09140F] py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-5 sm:px-6">
        <nav class="mb-4 flex items-center gap-2 text-xs text-[#8CA297]" aria-label="İçerik Haritası">
          <a href="/" class="text-[#E5C158] hover:underline">Ana Sayfa</a>
          <span>/</span>
          <a href="/namaz-vakitleri" class="text-[#E5C158] hover:underline">81 İl</a>
          <span>/</span>
          <span aria-current="page">${escapeHtml(city.name)} (${plateStr})</span>
        </nav>
        <h1 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">${escapeHtml(city.name)} Namaz Vakitleri — ${escapeHtml(dateLabel)}</h1>
        <p class="mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">${escapeHtml(city.name)} için Diyanet açılarıyla uyumlu günlük ezan saatleri, kıble açısı (${qibla.trueLabel}) ve 30 günlük imsakiye tablosu.</p>
      </div>
    </section>

    <section class="py-12 sm:py-16">
      <div class="mx-auto max-w-6xl space-y-10 px-5 sm:px-6">
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          ${cards
            .map(
              ([lbl, val]) =>
                `<div class="rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-4 text-center"><div class="text-xs font-semibold text-[#8CA297]">${lbl}</div><div class="mt-1.5 text-2xl font-extrabold tabular-nums text-white">${val}</div></div>`
            )
            .join('\n          ')}
        </div>

        <div class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5">
          <div>
            <h2 class="text-base font-bold text-white">${escapeHtml(city.name)} Kıble Bilgisi</h2>
            <p class="text-xs text-[#8CA297]">Gerçek Kıble: ${qibla.trueLabel} (${qibla.dir}) • Manyetik: ~${qibla.magLabel} • Kâbe Mesafesi: ${qibla.kmLabel} km</p>
          </div>
          <a href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-xl bg-[#158058] px-4 py-2.5 text-sm font-semibold text-white">Google Play’den İndir</a>
        </div>

        <div class="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0D1B15]">
          <table class="w-full text-left text-sm">
            <thead>
              <tr class="border-b border-white/[0.08] bg-[#12241C] text-xs uppercase tracking-wider text-[#E5C158]">
                <th class="px-4 py-3.5">Tarih</th>
                <th class="px-4 py-3.5">Gün</th>
                <th class="px-4 py-3.5">İmsak</th>
                <th class="px-4 py-3.5">Güneş</th>
                <th class="px-4 py-3.5">Öğle</th>
                <th class="px-4 py-3.5">İkindi</th>
                <th class="px-4 py-3.5">Akşam</th>
                <th class="px-4 py-3.5">Yatsı</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/[0.06] tabular-nums">
${tableRows}
            </tbody>
          </table>
        </div>

        <div class="flex flex-wrap gap-2">
          ${nearbyLinks}
        </div>
      </div>
    </section>
  </main>
${renderSharedFooter()}
  </div>
</div>
<script type="module" src="/assets/app.js?v=502"></script>
</body>
</html>`;
}

export function renderDynamicSitemapXml() {
  const today = getTurkeyTodayParts().iso;
  const staticUrls = [
    { loc: `${BASE_URL}/`, freq: 'daily', priority: '1.0' },
    { loc: `${BASE_URL}/namaz-vakitleri`, freq: 'daily', priority: '0.95' },
    { loc: `${BASE_URL}/zikirmatik`, freq: 'weekly', priority: '0.9' },
    { loc: `${BASE_URL}/kible-acilari`, freq: 'monthly', priority: '0.9' },
    { loc: `${BASE_URL}/dini-gunler`, freq: 'monthly', priority: '0.9' },
    { loc: `${BASE_URL}/esmaul-husna`, freq: 'monthly', priority: '0.9' },
    { loc: `${BASE_URL}/kaza-namazi-hesaplama`, freq: 'monthly', priority: '0.85' },
    { loc: `${BASE_URL}/ezan-alarmi-doze-mode`, freq: 'monthly', priority: '0.85' },
    { loc: `${BASE_URL}/android-namaz-widgetlari`, freq: 'monthly', priority: '0.85' },
    { loc: `${BASE_URL}/privacy`, freq: 'yearly', priority: '0.4' },
    { loc: `${BASE_URL}/kullanim-sartlari`, freq: 'yearly', priority: '0.4' },
  ];

  const cityUrls = ALL_81_CITIES.map((c) => ({
    loc: `${BASE_URL}/namaz-vakitleri/${c.slug}`,
    freq: 'daily',
    priority: ['istanbul', 'ankara', 'izmir', 'bursa', 'antalya', 'konya', 'adana'].includes(c.slug) ? '0.9' : '0.8',
  }));

  const all = [...staticUrls, ...cityUrls];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
}
