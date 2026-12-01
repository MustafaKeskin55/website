export interface AppScreenshot {
  id: string;
  label: string;
  title: string;
  description: string;
  src: string;
  width: number;
  height: number;
}

export const VERIFIED_SCREENSHOTS: ReadonlyArray<AppScreenshot> = [
  {
    id: 'home',
    label: 'Ana Sayfa',
    title: 'Anlık Vakit ve Geri Sayım',
    description:
      'Sıradaki vakte kalan süre, 6 vakit özeti, Akıllı Cami Modu ve Hicri takvim tek bakışta elinizin altında.',
    src: '/images/real_screen_01_home.png',
    width: 1280,
    height: 2856,
  },
  {
    id: 'vakitler',
    label: 'Namaz Vakitleri',
    title: 'Özelleştirilebilir Ezan Sesleri',
    description:
      'Her vakit için Mekke, Sabah Ezanı, titreşim veya sessiz bildirim seçeneğini ayrı ayrı ayarlayın.',
    src: '/images/real_app_02_vakitler.jpg',
    width: 921,
    height: 2048,
  },
  {
    id: 'cami-modu',
    label: 'Akıllı Cami Modu',
    title: 'Namazda Otomatik Sessize Alma',
    description:
      'Ezan vakti girdiğinde telefonu otomatik sessize alır; vakit çıkışında ses profilini geri yükler.',
    src: '/images/real_app_17_vakitler_cami_modu.jpg',
    width: 921,
    height: 2048,
  },
  {
    id: 'kible',
    label: 'Kıble Pusulası',
    title: 'Kıble Pusulası',
    description:
      'Kâbe yönünü derece olarak gösteren pusula ve kalan mesafe bilgisiyle bulunduğunuz yerden kıbleyi kolayca bulun.',
    src: '/images/real_app_11_kible.jpg',
    width: 921,
    height: 2048,
  },
  {
    id: 'zikirmatik',
    label: 'Zikir & Tesbih',
    title: 'Sesli ve Dokunsal Tesbihat',
    description:
      '33’lük ve 99’luk turlar, Arapça okunuş, Türkçe anlam ve titreşimli çekim deneyimi.',
    src: '/images/real_app_04_tasbeeh.jpg',
    width: 921,
    height: 2048,
  },
  {
    id: 'kaza',
    label: 'Kaza Takibi',
    title: '5 Farz, Vitir ve Oruç Çetelesi',
    description:
      'Geçmiş namaz ve oruç borçlarınızı tek dokunuşla düşerek toplam kaza hedefinizi takip edin.',
    src: '/images/real_app_05_kaza.jpg',
    width: 921,
    height: 2048,
  },
  {
    id: 'ilim-cuma',
    label: 'Günün Ayet & Hadisi',
    title: 'Hayırlı Cumalar & İlim Köşesi',
    description:
      'Kaynaklı günün ayet-i kerimesi, hadis-i şerifi ve WhatsApp ile paylaşılabilen Cuma tebrik kartları.',
    src: '/images/real_app_15_ilim_cuma.jpg',
    width: 921,
    height: 2048,
  },
  {
    id: 'duvar',
    label: 'Duvar Kâğıtları',
    title: 'Ayetli & Hadisli İslami Galeri',
    description:
      'Kâbe, Mescid-i Nebevî ve yüksek çözünürlüklü arka planlar üzerine hat ve dua katmanı ekleyin.',
    src: '/images/real_app_12_duvar_galeri.jpg',
    width: 921,
    height: 2048,
  },
];

