import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { VERIFIED_SCREENSHOTS } from '../data/screenshots';

export function ScreenshotGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = VERIFIED_SCREENSHOTS[activeIndex] || VERIFIED_SCREENSHOTS[0];

  const handlePrev = () => {
    setActiveIndex((idx) => (idx - 1 + VERIFIED_SCREENSHOTS.length) % VERIFIED_SCREENSHOTS.length);
  };

  const handleNext = () => {
    setActiveIndex((idx) => (idx + 1) % VERIFIED_SCREENSHOTS.length);
  };

  return (
    <section id="ekranlar" className="border-t border-white/[0.07] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl">
              Uygulama İçi Ekran Görüntüleri
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9AB0A6] sm:text-base">
              Göz yormayan koyu tasarımıyla namaz vakitlerinden kıble pusulasına kadar tüm bölümleri yakından görün.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Önceki ekran"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0D1B15] text-[#F4F6F5] transition hover:border-[#E5C158]/50 hover:text-[#E5C158]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[48px] text-center text-xs font-semibold tabular-nums text-[#9AB0A6]">
              {activeIndex + 1} / {VERIFIED_SCREENSHOTS.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Sonraki ekran"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0D1B15] text-[#F4F6F5] transition hover:border-[#E5C158]/50 hover:text-[#E5C158]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Rail + Desktop Wrap Tabs */}
        <div className="no-scrollbar mb-6 flex flex-nowrap gap-2 overflow-x-auto pb-2 sm:mb-8 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {VERIFIED_SCREENSHOTS.map((shot, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition sm:py-1.5 ${
                  active
                    ? 'border-[#E5C158] bg-[#E5C158] text-[#070E0B]'
                    : 'border-white/10 bg-[#0D1B15] text-[#A8BCB2] hover:border-white/25 hover:text-white'
                }`}
              >
                {shot.label}
              </button>
            );
          })}
        </div>

        {/* Active Spotlight + Sharp Thumbnails Strip */}
        <div className="grid items-center gap-6 rounded-3xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:gap-8 sm:p-8 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-[240px] rounded-[34px] border border-[#E5C158]/30 bg-[#050A08] p-2.5 shadow-2xl sm:max-w-[275px]">
              <div className="overflow-hidden rounded-[26px] border border-white/[0.06] bg-[#040907]">
                <img
                  src={current.src}
                  alt={current.title}
                  width={current.width}
                  height={current.height}
                  className="aspect-[9/19.5] w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-5 sm:space-y-6 lg:col-span-7">
            <div>
              <span className="inline-block rounded-full border border-[#E5C158]/30 bg-[#12241C] px-3 py-1 text-xs font-semibold text-[#E5C158]">
                {current.label}
              </span>
              <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">{current.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A5B8AE] sm:text-base">
                {current.description}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
              {VERIFIED_SCREENSHOTS.map((shot, i) => {
                const active = i === activeIndex;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={`group overflow-hidden rounded-xl border p-1 transition ${
                      active
                        ? 'border-[#E5C158] bg-[#12241C]'
                        : 'border-white/[0.08] bg-[#070E0B] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.label}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      className="aspect-[9/19.5] w-full rounded-lg object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
