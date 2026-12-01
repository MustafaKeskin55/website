import { ChevronRight, Smartphone } from 'lucide-react';
import { Link } from '../components/RouterContext';
import { ANDROID_WIDGETS, WidgetVectorPreview } from '../components/WidgetShowcase';

export function WidgetsPage() {
  return (
    <main id="main-content">
      <section className="border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="İçerik Haritası" className="mb-4 flex items-center gap-2 text-xs text-[#8CA297]">
            <Link href="/" className="text-[#E5C158] hover:underline">Ana Sayfa</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page">8 Ana Ekran Kartı (Widget)</span>
          </nav>

          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            8 Pratik Namaz Vakti ve Zikirmatik Ana Ekran Kartı
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">
            Mümin Pusulası telefon ana ekranınız için hafif ve pil dostu 8 farklı kart (widget) ile gelir. Tüm boyutları ve canlı görünümleri aşağıdan inceleyin.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:space-y-10 sm:px-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {ANDROID_WIDGETS.map((w) => (
              <article
                key={w.id}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-white">{w.name}</h2>
                    <span className="shrink-0 rounded-full border border-[#E5C158]/35 bg-[#12241C] px-3 py-1 text-xs font-bold text-[#E5C158]">
                      {w.size}
                    </span>
                  </div>
                  <div className="mb-4 flex min-h-[150px] items-center justify-center rounded-2xl border border-white/[0.06] bg-[#070E0B] p-4">
                    <WidgetVectorPreview widgetId={w.id} interactive />
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#9AB0A6]">{w.detailDesc}</p>
              </article>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5C158]/25 bg-[#0D1B15] p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h3 className="text-base font-bold text-white">Ana Ekrana Nasıl Eklenir?</h3>
              <p className="mt-1 text-sm text-[#A5B8AE]">
                Telefon ana ekranında boş bir alana basılı tutun → Widget’lar → Mümin Pusulası başlığını seçip istediğiniz kartı ana ekrana sürükleyin.
              </p>
            </div>
            <a
              href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#158058] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#199969] sm:w-auto"
            >
              <Smartphone className="h-4 w-4" />
              <span>Google Play’den İndir</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
