export interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
  jsonLd: Record<string, unknown>;
}

const ORIGIN = 'https://muminpusulasi.keskindev.com';
const OG_IMAGE = `${ORIGIN}/images/00_app_icon_512x512.png`;

export function getOgImageUrl(): string {
  return OG_IMAGE;
}

const STATIC_META: Record<string, RouteSeoMeta> = {
  '/': {
    title: 'Mümin Pusulası — 81 İl Namaz Vakitleri, Kıble Pusulası ve Ezan Alarmı',
    description:
      'Türkiye 81 ili için internetsiz namaz vakitleri, zamanında çalan ezan alarmı, hassas kıble pusulası, 8 ana ekran kartı ve online zikirmatik.',
    canonical: `${ORIGIN}/`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'Mümin Pusulası: Ezan & Kıble',
          operatingSystem: 'Android',
          applicationCategory: 'LifestyleApplication',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
          downloadUrl: 'https://play.google.com/store/apps/details?id=com.muminpusulasi.app',
          url: `${ORIGIN}/`,
          image: OG_IMAGE,
          inLanguage: 'tr',
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Mümin Pusulası internet olmadan namaz vakitlerini gösterir mi?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Evet. Türkiye’nin 81 ili ve ilçeleri için vakitler cihazınızda hesaplanır; internet bağlantısı olmadan yıl boyunca çalışır.',
              },
            },
            {
              '@type': 'Question',
              name: 'Sabah ezanı alarmı telefon kilitliyken de çalar mı?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Evet. Sabah ezanı ve diğer vakit alarmları telefon derin uykudayken bile tam dakikasında çalacak şekilde tasarlanmıştır.',
              },
            },
            {
              '@type': 'Question',
              name: 'Uygulamada kaç adet ana ekran kartı (widget) bulunuyor?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Toplam 8 kart bulunur: Namaz Vakitleri Tablosu (4x2), Sıradaki Vakit Sayacı (2x1), Günün Ayet ve Hadisi (4x2), Etkileşimli Zikirmatik (2x2), Kaza Namazı Özeti (3x2), Ramazan İftar & Sahur Sayacı (4x1), Günlük Dua Kartı (4x2) ve Günün Kıssası (4x2).',
              },
            },
            {
              '@type': 'Question',
              name: 'Konum ve ibadet bilgilerim başka bir yere gönderiliyor mu?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Hayır. Konum bilginiz yalnızca bulunduğunuz ile göre namaz vaktini ve kıble yönünü bulmak için kullanılır; kaza çetelesi ve zikir sayılarınız sadece kendi telefonunuzda saklanır.',
              },
            },
          ],
        },
      ],
    },
  },
  '/namaz-vakitleri': {
    title: '81 İl Namaz Vakitleri & 30 Günlük Ezan Saatleri | Mümin Pusulası',
    description:
      'Türkiye’nin 81 ili için günlük namaz vakitleri, canlı imsak-akşam geri sayımı ve 30 günlük imsakiye tabloları.',
    canonical: `${ORIGIN}/namaz-vakitleri`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: '81 İl Namaz Vakitleri', item: `${ORIGIN}/namaz-vakitleri` },
      ],
    },
  },
  '/zikirmatik': {
    title: 'Online Zikirmatik — Kayıtlı Tesbih Sayacı | Mümin Pusulası',
    description:
      '33, 99, 100 ve 1000 hedefli online zikirmatik. Sübhanallah, Elhamdülillah, Allahu Ekber, Salavat ve Arapça zikirlerle sayımınızı tarayıcıda kaydedin.',
    canonical: `${ORIGIN}/zikirmatik`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Online Zikirmatik', item: `${ORIGIN}/zikirmatik` },
      ],
    },
  },
  '/dini-gunler': {
    title: '2026 ve 2027 Dini Günler Takvimi — Kandiller ve Bayramlar | Mümin Pusulası',
    description:
      '2026–2027 Dini Günler Takvimi: Üç Aylar, Regaip, Miraç, Berat, Ramazan Başlangıcı, Kadir Gecesi, Ramazan ve Kurban Bayramı tarihleri ile canlı geri sayım.',
    canonical: `${ORIGIN}/dini-gunler`,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: '2026–2027 Dini Günler', item: `${ORIGIN}/dini-gunler` },
      ],
    },
  },
  '/esmaul-husna': {
    title: 'Esmâü’l-Hüsnâ — Allah’ın 99 İsmi, Arapça Yazılışı ve Anlamları | Mümin Pusulası',
    description:
      'Allah’ın 99 güzel ismi (Esmâü’l-Hüsnâ): Er-Rahmân’dan Es-Sabûr’a tüm 99 ismin Arapça yazılışı, okunuşu ve Türkçe anlamları ile hızlı arama.',
    canonical: `${ORIGIN}/esmaul-husna`,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Esmâü’l-Hüsnâ: Allah’ın 99 İsmi, Arapça Yazılışı ve Türkçe Anlamları',
      inLanguage: 'tr',
      author: { '@type': 'Person', name: 'Mustafa Keskin', url: 'https://keskindev.com' },
      publisher: { '@type': 'Organization', name: 'Mümin Pusulası', url: `${ORIGIN}/` },
      mainEntityOfPage: `${ORIGIN}/esmaul-husna`,
    },
  },
  '/kible-acilari': {
    title: '81 İl Kıble Açıları, Pusula Yönü ve Kâbe Mesafesi | Mümin Pusulası',
    description:
      'Türkiye 81 ili için kıble derecesi, pusula açısı, yön ve Kâbe mesafesi tablosu ile canlı kıble pusulası.',
    canonical: `${ORIGIN}/kible-acilari`,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: '81 İl Kıble Açıları', item: `${ORIGIN}/kible-acilari` },
      ],
    },
  },
  '/kaza-namazi-hesaplama': {
    title: 'Kaza Namazı Hesaplama Aracı — 5 Vakit ve Vitir | Mümin Pusulası',
    description:
      'Yıl, ay ve gün bazında Sabah, Öğle, İkindi, Akşam, Yatsı ve Vitir kaza namazı borcunuzu toplam rekât olarak hesaplayın.',
    canonical: `${ORIGIN}/kaza-namazi-hesaplama`,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Kaza Namazı Hesaplama', item: `${ORIGIN}/kaza-namazi-hesaplama` },
      ],
    },
  },
  '/ezan-alarmi-doze-mode': {
    title: 'Sabah Ezanı Alarmı Çalmıyor mu? Telefon Pil Ayarı Rehberi | Mümin Pusulası',
    description:
      'Samsung, Xiaomi, Huawei ve Oppo telefonlarda pil tasarrufu engelini kaldırarak sabah ezanı alarmlarının zamanında çalmasını sağlayın.',
    canonical: `${ORIGIN}/ezan-alarmi-doze-mode`,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Sabah Ezanı Alarmı ve Telefon Pil Ayarı Rehberi',
      inLanguage: 'tr',
      author: { '@type': 'Person', name: 'Mustafa Keskin', url: 'https://keskindev.com' },
      publisher: { '@type': 'Organization', name: 'Mümin Pusulası', url: `${ORIGIN}/` },
      mainEntityOfPage: `${ORIGIN}/ezan-alarmi-doze-mode`,
    },
  },
  '/android-namaz-widgetlari': {
    title: '8 Pratik Namaz Vakti ve Zikirmatik Ana Ekran Kartı | Mümin Pusulası',
    description:
      'Namaz Vakitleri Tablosu (4x2), Sıradaki Vakit Sayacı (2x1), Etkileşimli Zikirmatik (2x2), Ramazan Sayacı ve toplam 8 ana ekran kartı.',
    canonical: `${ORIGIN}/android-namaz-widgetlari`,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: '8 Ana Ekran Kartı (Widget)', item: `${ORIGIN}/android-namaz-widgetlari` },
      ],
    },
  },
  '/privacy': {
    title: 'Gizlilik Politikası ve Veri Güvenliği | Mümin Pusulası',
    description:
      'Mümin Pusulası gizlilik politikası: toplanan veriler, Quran Foundation API kullanımı, veri güvenliği, saklama süreleri ve hesap/veri silme hakları.',
    canonical: `${ORIGIN}/privacy`,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Gizlilik Politikası', item: `${ORIGIN}/privacy` },
      ],
    },
  },
  '/kullanim-sartlari': {
    title: 'Kullanım Şartları | Mümin Pusulası',
    description:
      'Mümin Pusulası uygulaması kullanım şartları: hizmet tanımı, Quran Foundation Kuran içeriği kullanım kuralları, sorumluluk reddi ve iletişim.',
    canonical: `${ORIGIN}/kullanim-sartlari`,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Kullanım Şartları', item: `${ORIGIN}/kullanim-sartlari` },
      ],
    },
  },
};

export function normalizePath(rawPath: string): string {
  const clean = (rawPath || '/').split('?')[0].split('#')[0].trim();
  if (clean === '' || clean === '/index.html') return '/';
  const withoutHtml = clean.endsWith('.html') ? clean.slice(0, -5) : clean;
  const trimmed = withoutHtml.length > 1 && withoutHtml.endsWith('/') ? withoutHtml.slice(0, -1) : withoutHtml;
  return trimmed || '/';
}

export function getRouteSeo(rawPath: string): RouteSeoMeta {
  const path = normalizePath(rawPath);
  if (STATIC_META[path]) return STATIC_META[path];
  return STATIC_META['/'];
}
