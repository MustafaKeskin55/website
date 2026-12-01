import { useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  BellOff,
  BookOpen,
  Calculator,
  CalendarDays,
  Clock,
  Compass,
  Hash,
  Play,
  QrCode,
  Radio,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
} from 'lucide-react';
import { Link } from '../components/RouterContext';
import { LivePrayerStrip } from '../components/LivePrayerStrip';
import { PlayStoreReviews } from '../components/PlayStoreReviews';
import { WidgetShowcase } from '../components/WidgetShowcase';
import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { QrModal } from '../components/QrModal';
import { usePlayStats } from '../hooks/usePlayStats';
import { VERIFIED_SCREENSHOTS } from '../data/screenshots';

const FEATURED_CITIES = [
  { slug: 'istanbul', name: 'İstanbul' },
  { slug: 'ankara', name: 'Ankara' },
  { slug: 'izmir', name: 'İzmir' },
  { slug: 'bursa', name: 'Bursa' },
  { slug: 'antalya', name: 'Antalya' },
  { slug: 'konya', name: 'Konya' },
  { slug: 'adana', name: 'Adana' },
  { slug: 'gaziantep', name: 'Gaziantep' },
  { slug: 'trabzon', name: 'Trabzon' },
  { slug: 'samsun', name: 'Samsun' },
  { slug: 'ordu', name: 'Ordu' },
];

const HERO_SHOTS = VERIFIED_SCREENSHOTS.slice(0, 6);

const WEB_TOOLS = [
  {
    href: '/namaz-vakitleri',
    title: '81 İl Namaz Vakitleri',
    desc: 'Türkiye’nin tüm illeri için günlük ezan saatleri, canlı geri sayım ve 30 günlük imsakiye tabloları.',
    cta: 'Vakitleri incele',
    icon: Clock,
  },
  {
    href: '/zikirmatik',
    title: 'Online Zikirmatik',
    desc: '33, 99, 100 ve 1000 hedefli; sayımınızı ve seçtiğiniz zikri tarayıcınızda saklayan tesbih sayacı.',
    cta: 'Zikirmatiği aç',
    icon: Hash,
  },
  {
    href: '/esmaul-husna',
    title: 'Esmâü’l-Hüsnâ (99 İsim)',
    desc: 'Allah’ın 99 güzel isminin Arapça yazılışı, Türkçe okunuşu ve anlamlarıyla hızlı arama.',
    cta: '99 ismi oku',
    icon: BookOpen,
  },
  {
    href: '/kible-acilari',
    title: '81 İl Kıble Açıları',
    desc: 'Bulunduğunuz ile göre Kâbe yönü, pusula açısı ve Kâbe mesafesi tablosu ile canlı kıble pusulası.',
    cta: 'Kıble açısına bak',
    icon: Compass,
  },
  {
    href: '/dini-gunler',
    title: '2026–2027 Dini Günler',
    desc: 'Üç Aylar, kandil geceleri, Ramazan Başlangıcı ve bayram tarihleri için canlı geri sayım takvimi.',
    cta: 'Takvimi gör',
    icon: CalendarDays,
  },
  {
    href: '/kaza-namazi-hesaplama',
    title: 'Kaza Namazı Hesaplama',
    desc: 'Yıl, ay ve gün bazında 5 vakit ve Vitir borcunuzu toplam rekât olarak hesaplayıp planlayın.',
    cta: 'Hesaplayıcıyı aç',
    icon: Calculator,
  },
];

const FEATURES = [
  {
    title: '81 İl İnternetsiz Vakit Takibi',
    desc: 'Türkiye’nin 81 ili ve ilçeleri için Diyanet’le uyumlu namaz vakitleri telefonunuzda hesaplanır; internet olmasa da çalışır.',
    note: '365 gün internetsiz kullanım',
    icon: Compass,
  },
  {
    title: 'Zamanında Çalan Sabah Ezanı',
    desc: 'Telefon ekranı kapalıyken veya güç tasarrufundayken bile sabah ezanı ve vakit alarmları tam dakikasında çalar.',
    note: 'Kesintisiz vakit alarmı',
    icon: BatteryCharging,
  },
  {
    title: 'Akıllı Cami Modu',
    desc: 'Namaz vakti girdiğinde telefonunuzu otomatik sessize alır; vakit çıktığında eski ses düzeyine kendiliğinden döner.',
    note: 'Cemaatte telefon çalmasına son',
    icon: BellOff,
  },
  {
    title: 'Hassas Kıble Pusulası',
    desc: 'Bulunduğunuz konuma göre Kâbe yönünü derece olarak gösterir; parazit varsa sizi uyarır ve doğru yönü bulmanızı kolaylaştırır.',
    note: 'Kâbe mesafesi ve yön rehberi',
    icon: Sparkles,
  },
  {
    title: 'Kişisel Kayıtlarınız Güvende',
    desc: 'Konum bilginiz, zikir sayacınız ve kaza namazı çeteleniz dışarıya aktarılmaz; yalnızca kendi telefonunuzda saklanır.',
    note: 'Gizliliğinize tam saygı',
    icon: ShieldCheck,
  },
  {
    title: 'Hafif ve Pil Dostu',
    desc: 'Telefonunuzu yormadan hızlı açılır, arka planda gereksiz pil tüketmeden gün boyu vakitleri takip etmenizi sağlar.',
    note: 'Hızlı ve sade arayüz',
    icon: Smartphone,
  },
];

const FAQS = [
  {
    q: 'Mümin Pusulası internet olmadan namaz vakitlerini gösterir mi?',
    a: 'Evet. Türkiye’nin 81 ili ve ilçeleri için namaz vakitleri doğrudan telefonunuzda hesaplanır. İlk kurulumdan sonra internet bağlantısı olmadan yıl boyunca vakitleri görebilir ve alarmları kullanabilirsiniz.',
  },
  {
    q: 'Sabah ezanı alarmı telefon kilitliyken de çalar mı?',
    a: 'Evet. Sabah ezanı ve diğer vakit alarmları telefon derin uykudayken bile tam dakikasında çalacak şekilde hazırlanmıştır. Bazı marka telefonların ekstra pil tasarrufu kısıtlamaları için hazırladığımız kolay ayar rehberine de göz atabilirsiniz.',
  },
  {
    q: 'Ana ekrana kaç farklı namaz vakti ve zikir kartı (widget) ekleyebilirim?',
    a: 'Toplam 8 farklı ana ekran kartı bulunur: Namaz Vakitleri Tablosu (4×2), Sıradaki Vakit Sayacı (2×1), Etkileşimli Zikirmatik (2×2), Ramazan İftar & Sahur Sayacı (4×1), Günün Ayet ve Hadisi (4×2), Kaza Namazı Özeti (3×2), Günlük Dua Kartı (4×2) ve Günün Kıssası (4×2).',
  },
  {
    q: 'Konum ve ibadet bilgilerim başka bir yere gönderiliyor mu?',
    a: 'Hayır. Konum bilginiz yalnızca bulunduğunuz ilin namaz vaktini ve kıble yönünü bulmak için kullanılır. Kaza borçlarınız ve zikirmatik sayımlarınız sadece kendi cihazınızda saklanır.',
  },
];

export function HomePage() {
  const [heroShotIdx, setHeroShotIdx] = useState(0);
  const [qrOpen, setQrOpen] = useState(false);
  const [kaabaLiveOpen, setKaabaLiveOpen] = useState(false);
  const [kaabaUseChannel, setKaabaUseChannel] = useState(false);
  const { data: playData } = usePlayStats();

  const activeShot = HERO_SHOTS[heroShotIdx] || HERO_SHOTS[0];

  return (
    <main id="main-content">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-10 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_65%_50%_at_75%_0%,rgba(21,128,88,0.22),transparent_70%),radial-gradient(ellipse_45%_40%_at_10%_80%,rgba(229,193,88,0.08),transparent_70%)]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2 sm:mb-5">
              {playData ? (
                <a
                  href="#yorumlar"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E5C158]/35 bg-[#0D1B15] px-3.5 py-1.5 text-xs font-semibold text-[#F4F6F5] transition hover:border-[#E5C158]"
                >
                  <Star className="h-3.5 w-3.5 fill-[#E5C158] text-[#E5C158]" />
                  <span>
                    Google Play {playData.ratingText} ({playData.ratingCount} oy) • {playData.downloads} indirme
                  </span>
                </a>
              ) : (
                <a
                  href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E5C158]/30 bg-[#0D1B15] px-3.5 py-1.5 text-xs font-semibold text-[#E5C158] transition hover:border-[#E5C158]"
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>Google Play’de Ücretsiz</span>
                </a>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0D1B15] px-3 py-1.5 text-xs font-medium text-[#9AB0A6]">
                <span>81 İl Diyanet’le Uyumlu</span>
              </span>
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.14] tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
              İnternetsiz namaz vakitleri, doğru kıble pusulası ve ibadet rehberi.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A5B8AE] sm:text-lg">
              Türkiye’nin 81 ili için internetsiz vakit takibi, sabah ezanı alarmı, Akıllı Cami Modu, 8 pratik ana ekran kartı ve tarayıcıda çalışan zikirmatik tek yerde.
            </p>

            {/* Primary CTA Row */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
              <a
                href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#158058] px-5 py-3.5 text-left text-white shadow-lg shadow-emerald-950/50 ring-1 ring-emerald-400/25 transition hover:bg-[#199969] sm:w-auto sm:justify-start sm:py-3"
              >
                <Smartphone className="h-5 w-5 shrink-0" />
                <div className="leading-tight">
                  <div className="text-[11px] font-medium text-emerald-100/85">Ücretsiz Android Uygulaması</div>
                  <div className="text-sm font-bold">Google Play’den İndir</div>
                </div>
              </a>

              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="hidden items-center gap-2 rounded-xl border border-white/10 bg-[#0D1B15] px-4 py-3.5 text-sm font-semibold text-[#B6C7BE] transition hover:border-[#E5C158]/40 hover:text-white sm:inline-flex"
              >
                <QrCode className="h-4 w-4 text-[#E5C158]" />
                <span>QR Kod</span>
              </button>
            </div>

            {/* Embedded Live Prayer Bar */}
            <div className="mt-7 sm:mt-8">
              <LivePrayerStrip defaultSlug="istanbul" />
            </div>
          </div>

          {/* Right Column: Sharp App Phone Frame */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="w-full max-w-[245px] rounded-[36px] border border-[#E5C158]/30 bg-gradient-to-b from-[#162C23] via-[#0B1712] to-[#08120E] p-2.5 shadow-2xl sm:max-w-[295px] sm:rounded-[38px] sm:p-3">
              <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-white/15 sm:mb-2.5" />
              <div className="overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#040907] sm:rounded-[28px]">
                <img
                  src={activeShot.src}
                  alt={activeShot.title}
                  width={activeShot.width}
                  height={activeShot.height}
                  className="aspect-[9/19.5] w-full object-cover"
                />
              </div>
            </div>

            <div className="no-scrollbar mt-4 flex w-full max-w-sm flex-nowrap gap-1.5 overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-2 sm:flex-wrap sm:justify-center sm:overflow-visible">
              {HERO_SHOTS.map((shot, idx) => (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => setHeroShotIdx(idx)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition sm:py-1 ${
                    heroShotIdx === idx
                      ? 'bg-[#E5C158] text-[#070E0B]'
                      : 'text-[#9AB0A6] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {shot.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Web Araçları & İbadet Rehberleri */}
      <section className="border-t border-white/[0.07] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl">
              Web Araçları ve İbadet Rehberleri
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9AB0A6] sm:text-base">
              81 ilin 30 günlük namaz vakitlerinden online zikirmatiğe, Esmâü’l-Hüsnâ’dan kaza namazı hesaplayıcıya kadar her şey tarayıcınızda hazır.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WEB_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 transition hover:-translate-y-0.5 hover:border-[#E5C158]/40 hover:bg-[#10211A] sm:p-6"
                >
                  <div>
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#158058]/40 bg-[#158058]/15 text-[#E5C158]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{tool.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9AB0A6]">{tool.desc}</p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E5C158] transition group-hover:gap-2">
                    <span>{tool.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Quick Popular Cities Strip */}
          <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white">Hızlı İl Seçimi — 30 Günlük Vakit Tabloları</h3>
              <Link
                href="/namaz-vakitleri"
                className="text-xs font-semibold text-[#E5C158] hover:underline"
              >
                81 ilin tamamı →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {FEATURED_CITIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/namaz-vakitleri/${c.slug}`}
                  className="rounded-full border border-white/10 bg-[#12241C] px-3.5 py-2 text-xs font-medium text-[#C5D5CD] transition hover:border-[#E5C158]/45 hover:text-white sm:py-1.5"
                >
                  {c.name} Namaz Vakitleri
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Google Play Reviews */}
      <PlayStoreReviews />

      {/* 8 Crisp Tailwind Interactive Widgets */}
      <WidgetShowcase />

      {/* 7/24 Kâbe Canlı Yayın (Tıklandığında Yüklenir — Sayfayı Kasmaz) */}
      <section className="border-t border-white/[0.07] py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-6 rounded-3xl border border-[#E5C158]/25 bg-gradient-to-br from-[#0D1B15] via-[#0B1611] to-[#070E0B] p-5 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-[#158058]/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Radio className="h-3.5 w-3.5" />
                <span>Resmi 7/24 Mescid-i Harâm Yayını</span>
              </div>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl">
                Kâbe-i Muazzama Canlı Yayın
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9AB0A6]">
                Suudi Arabistan resmi Kur’an-ı Kerim kanalı yayını yalnızca izlemek istediğinizde yüklenir; böylece sayfa hızını ve veri kullanımınızı hiç yormaz.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setKaabaLiveOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E5C158] px-4 py-2.5 text-sm font-bold text-[#070E0B] transition hover:bg-[#f0cf6b]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{kaabaLiveOpen ? 'Yayın Açık' : 'Canlı Yayını Başlat'}</span>
                </button>
                {kaabaLiveOpen && (
                  <button
                    type="button"
                    onClick={() => setKaabaUseChannel((prev) => !prev)}
                    className="rounded-xl border border-white/15 bg-[#12241C] px-3.5 py-2.5 text-xs font-semibold text-[#C5D5CD] transition hover:border-[#E5C158]/40 hover:text-white"
                  >
                    {kaabaUseChannel ? 'Ana Yayına Dön' : 'Alternatif Kanal Akışı'}
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050B08]">
                {kaabaLiveOpen ? (
                  <iframe
                    src={
                      kaabaUseChannel
                        ? 'https://www.youtube.com/embed/live_stream?channel=UCos52azQNBgW63_9uDJOpDA&autoplay=1&rel=0'
                        : 'https://www.youtube.com/embed/IsJTAdC3-Jw?autoplay=1&rel=0'
                    }
                    title="بث مباشر || قناة القرآن الكريم Makkah Live"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setKaabaLiveOpen(true)}
                    className="group flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_center,rgba(21,128,88,0.22),rgba(5,11,8,0.96))] p-6 text-center transition hover:bg-[radial-gradient(circle_at_center,rgba(229,193,88,0.22),rgba(5,11,8,0.96))]"
                  >
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#E5C158]/50 bg-[#E5C158] text-[#070E0B] shadow-lg transition group-hover:scale-105">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-white">Mescid-i Harâm 7/24 Canlı</div>
                      <div className="mt-1 text-xs text-[#9AB0A6]">
                        Oynatıcıyı yüklemek ve izlemek için dokunun
                      </div>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User-Focused Features */}
      <section id="ozellikler" className="border-t border-white/[0.07] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl">
              Neden Mümin Pusulası?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9AB0A6] sm:text-base">
              Günlük ibadetlerinizi kolaylaştıran sade, hızlı ve gizliliğinize saygılı tasarım.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6"
                >
                  <div>
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#12241C] text-[#E5C158]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-white">{feat.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9AB0A6]">{feat.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 text-xs font-semibold text-[#E5C158]">{feat.note}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sharp Screenshots Showcase */}
      <ScreenshotGallery />

      {/* FAQ + Download Banner */}
      <section id="faq" className="border-t border-white/[0.07] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl">
              Sıkça Sorulan Sorular
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="group rounded-2xl border border-white/[0.08] bg-[#0D1B15] open:border-[#E5C158]/35 open:bg-[#10211A]"
              >
                <summary className="cursor-pointer list-none px-5 py-4 text-sm font-semibold text-white sm:px-6 sm:text-base">
                  {item.q}
                </summary>
                <div className="px-5 pb-5 text-sm leading-relaxed text-[#A5B8AE] sm:px-6">
                  {item.a}
                </div>
              </details>
            ))}
          </div>

          {/* CTA Banner Card */}
          <div className="mt-12 grid items-center gap-8 rounded-3xl border border-[#E5C158]/30 bg-gradient-to-br from-[#12241C] via-[#0D1B15] to-[#070E0B] p-6 sm:mt-14 sm:p-10 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Mümin Pusulası’nı telefonunuza indirin
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A5B8AE]">
                81 il internetsiz namaz vakitleri, zamanında çalan sabah ezanı alarmı ve 8 ana ekran kartı Google Play’de sizi bekliyor.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#158058] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#199969] sm:w-auto sm:py-3"
                >
                  <Smartphone className="h-4 w-4" />
                  <span>Google Play’den İndir</span>
                </a>
              </div>
            </div>

            <div className="hidden flex-col items-center rounded-2xl border border-white/10 bg-[#070E0B]/80 p-4 md:flex">
              <div className="w-32 rounded-xl bg-white p-2">
                <img
                  src="/images/qr_playstore.png"
                  alt="Google Play QR Kodu"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="h-auto w-full rounded"
                />
              </div>
              <span className="mt-2 text-xs text-[#8CA297]">Telefonla okutun</span>
            </div>
          </div>
        </div>
      </section>

      <QrModal open={qrOpen} onClose={() => setQrOpen(false)} />
    </main>
  );
}
