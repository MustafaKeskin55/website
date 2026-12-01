import { BatteryCharging, BellRing, ChevronRight, Smartphone } from 'lucide-react';
import { Link } from '../components/RouterContext';

const BRAND_GUIDES = [
  {
    brand: 'Samsung Telefonlar',
    steps: [
      'Ayarlar → Uygulamalar → Mümin Pusulası → Pil bölümüne girin ve “Kısıtlanmamış” seçeneğini işaretleyin.',
      'Ayarlar → Pil → Arka plan kullanım sınırları → “Asla uyutulmayan uygulamalar” listesine Mümin Pusulası’nı ekleyin.',
      'Uyarlamalı pil veya uyutulan uygulamalar altında uygulamanın devre dışı bırakılmadığından emin olun.',
    ],
  },
  {
    brand: 'Xiaomi / Redmi / POCO',
    steps: [
      'Ayarlar → Uygulamalar → Mümin Pusulası → “Otomatik başlatma” anahtarını açın.',
      'Aynı ekranda Pil tasarrufu bölümünü “Kısıtlama yok” olarak seçin.',
      'Son kullanılan uygulamalar ekranında Mümin Pusulası’nın üzerine basılı tutup kilit simgesine dokunun.',
    ],
  },
  {
    brand: 'Huawei / Honor',
    steps: [
      'Ayarlar → Pil → Uygulama başlatma → Mümin Pusulası için “Otomatik yönet” anahtarını kapatın.',
      'Açılan pencerede “Otomatik başlat”, “İkincil başlat” ve “Arka planda çalıştır” seçeneklerinin üçünü de açık bırakın.',
    ],
  },
  {
    brand: 'Oppo / Realme / OnePlus',
    steps: [
      'Uygulama bilgileri → Pil kullanımı → “Arka plan etkinliğine izin ver” ve “Otomatik başlatmaya izin ver” ayarlarını açın.',
      'Bildirimler bölümünden Ezan Alarmı bildirimlerinin sesli ve açık olduğunu kontrol edin.',
    ],
  },
];

export function DozeModePage() {
  return (
    <main id="main-content">
      <section className="border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="İçerik Haritası" className="mb-4 flex items-center gap-2 text-xs text-[#8CA297]">
            <Link href="/" className="text-[#E5C158] hover:underline">Ana Sayfa</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page">Sabah Ezanı Alarm Ayarları</span>
          </nav>

          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Sabah Ezanı Alarmı Çalmıyor mu? Telefon Pil Ayarı Rehberi
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">
            Akıllı telefonlar gece boyunca ekran kapalı kaldığında pil tasarrufu için bazı uygulamaları uyku moduna alabilir. Sabah ezanının tam dakikasında çalması için telefon markanıza uygun adımları uygulayın.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
          <div className="rounded-2xl border border-[#E5C158]/35 bg-[#12241C] p-5 sm:p-6">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C158]">
              <BellRing className="h-4 w-4" />
              <span>Önemli İlk Kontrol</span>
            </div>
            <p className="text-sm leading-relaxed text-[#D8E3DD]">
              Uygulamayı ilk kez kurduğunuzda ekranda beliren <strong className="text-white">Alarm ve Hatırlatıcı İzni</strong> ile <strong className="text-white">Bildirim İzni</strong> seçeneklerine onay verdiğinizden emin olun. Pil tasarrufu açık telefonlarda aşağıdaki marka adımlarını eklemek sorunu tamamen çözer.
            </p>
          </div>

          <div className="space-y-4">
            {BRAND_GUIDES.map((g) => (
              <section
                key={g.brand}
                className="rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6"
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <BatteryCharging className="h-5 w-5 text-[#E5C158]" />
                  <h2 className="text-lg font-bold text-white">{g.brand}</h2>
                </div>
                <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#A5B8AE]">
                  {g.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </section>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h3 className="text-base font-bold text-white">En Güncel Sürümü Kullanın</h3>
              <p className="mt-1 text-xs text-[#8CA297]">
                Uygulamanın son sürümü pil tasarrufu iyileştirmelerini ve güncellenen alarm hatırlatıcılarını içerir.
              </p>
            </div>
            <a
              href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#158058] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#199969] sm:w-auto sm:py-2.5"
            >
              <Smartphone className="h-4 w-4" />
              <span>Google Play’den Güncelle</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
