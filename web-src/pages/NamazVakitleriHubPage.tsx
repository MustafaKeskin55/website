import { useMemo, useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import { Link } from '../components/RouterContext';
import { LivePrayerStrip } from '../components/LivePrayerStrip';
import { ALL_81_CITIES, calculatePrayerTimes, getTurkeyTodayParts } from '../lib/prayerEngine';

export function NamazVakitleriHubPage() {
  const [query, setQuery] = useState('');
  const today = getTurkeyTodayParts();

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    if (!q) return ALL_81_CITIES;
    return ALL_81_CITIES.filter(
      (c) =>
        c.name.toLocaleLowerCase('tr').includes(q) ||
        c.slug.includes(q) ||
        String(c.plate).padStart(2, '0').includes(q)
    );
  }, [query]);

  return (
    <main id="main-content">
      <section className="border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="İçerik Haritası" className="mb-4 flex items-center gap-2 text-xs text-[#8CA297]">
            <Link href="/" className="text-[#E5C158] hover:underline">Ana Sayfa</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page">81 İl Namaz Vakitleri</span>
          </nav>

          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Türkiye 81 İl Namaz Vakitleri
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">
            İstediğiniz ili seçerek bugünkü ezan saatlerini, sıradaki vakte kalan süreyi, kıble açısını ve 30 günlük imsakiye tablosunu görüntüleyin.
          </p>

          <div className="mt-6 sm:mt-7">
            <LivePrayerStrip defaultSlug="istanbul" />
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-4 sm:p-5">
            <label htmlFor="city-dir-search" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
              Plaka veya İl Adı ile Filtrele
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E948A]" />
              <input
                id="city-dir-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Örn: İstanbul, Ankara, Ordu, 34, 06..."
                className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] py-2.5 pl-10 pr-4 text-base text-white placeholder-[#6D847A] outline-none transition focus:border-[#E5C158] sm:text-sm"
              />
            </div>
            <p className="mt-2 text-xs text-[#8CA297]">{filtered.length} il listeleniyor</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((city) => {
              const times = calculatePrayerTimes(city, today.year, today.month, today.day);
              return (
                <Link
                  key={city.slug}
                  href={`/namaz-vakitleri/${city.slug}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-4 transition hover:border-[#E5C158]/45 hover:bg-[#12241C]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#158058]/40 bg-[#158058]/15 text-sm font-bold tabular-nums text-[#E5C158]">
                    {String(city.plate).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-bold text-white">{city.name} Namaz Vakitleri</div>
                    <div className="mt-0.5 text-xs tabular-nums text-[#8CA297]">
                      İmsak {times.imsak} • Akşam {times.aksam}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
