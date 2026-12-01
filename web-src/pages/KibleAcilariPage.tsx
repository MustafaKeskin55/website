import { useMemo, useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import { Link } from '../components/RouterContext';
import { ALL_81_CITIES, calculateQiblaInfo } from '../lib/prayerEngine';

export function KibleAcilariPage() {
  const [query, setQuery] = useState('');
  const [selectedPlate, setSelectedPlate] = useState<number>(34);

  const enriched = useMemo(
    () =>
      ALL_81_CITIES.map((city) => ({
        city,
        qibla: calculateQiblaInfo(city),
      })),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    if (!q) return enriched;
    return enriched.filter(
      ({ city }) =>
        city.name.toLocaleLowerCase('tr').includes(q) ||
        city.slug.includes(q) ||
        String(city.plate).padStart(2, '0').includes(q)
    );
  }, [query, enriched]);

  const activeEntry = enriched.find((e) => e.city.plate === selectedPlate) || enriched[33];

  return (
    <main id="main-content">
      <section className="border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="İçerik Haritası" className="mb-4 flex items-center gap-2 text-xs text-[#8CA297]">
            <Link href="/" className="text-[#E5C158] hover:underline">Ana Sayfa</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page">81 İl Kıble Açıları</span>
          </nav>

          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Türkiye 81 İl Kıble Açıları ve Pusula Yönü
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">
            81 il merkezi için kıble açısı, pusula yönü ve Kâbe mesafesi. Aşağıdan bir il seçerek canlı pusulayı döndürebilirsiniz.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          {/* Interactive Search + Compass Panel */}
          <div className="grid items-center gap-6 rounded-3xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6 md:grid-cols-[1fr_280px]">
            <div>
              <label htmlFor="qibla-search-input" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
                Plaka veya İl Adı ile Filtrele
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E948A]" />
                <input
                  id="qibla-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Örn: Ankara, İzmir, Ordu, 34..."
                  className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] py-2.5 pl-10 pr-4 text-base text-white placeholder-[#6D847A] outline-none transition focus:border-[#E5C158] sm:text-sm"
                />
              </div>
              <p className="mt-2 text-xs text-[#8CA297]">{filtered.length} il listeleniyor</p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-white/[0.07] bg-[#12241C] p-3">
                  <div className="text-[11px] text-[#8CA297]">Seçili İl</div>
                  <div className="mt-0.5 text-sm font-bold text-white">{activeEntry.city.name}</div>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-[#12241C] p-3">
                  <div className="text-[11px] text-[#8CA297]">Kıble Açısı</div>
                  <div className="mt-0.5 text-sm font-bold tabular-nums text-[#E5C158]">
                    {activeEntry.qibla.trueLabel}
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-[#12241C] p-3">
                  <div className="text-[11px] text-[#8CA297]">Pusula Açısı</div>
                  <div className="mt-0.5 text-sm font-bold tabular-nums text-white">
                    {activeEntry.qibla.magLabel}
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-[#12241C] p-3">
                  <div className="text-[11px] text-[#8CA297]">Kâbe Mesafesi</div>
                  <div className="mt-0.5 text-sm font-bold tabular-nums text-white">
                    {activeEntry.qibla.kmLabel} km
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-[#E5C158]/30 bg-[#070E0B] p-5">
              <svg viewBox="0 0 100 100" className="h-36 w-36 sm:h-40 sm:w-40">
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="#06110D"
                  stroke="rgba(229,193,88,0.4)"
                  strokeWidth="2"
                />
                <text x="50" y="13" textAnchor="middle" fill="#E5C158" fontSize="8" fontWeight="700">K</text>
                <text x="89" y="53" textAnchor="middle" fill="#7E948A" fontSize="8">D</text>
                <text x="50" y="93" textAnchor="middle" fill="#7E948A" fontSize="8">G</text>
                <text x="11" y="53" textAnchor="middle" fill="#7E948A" fontSize="8">B</text>
                <g
                  style={{
                    transform: `rotate(${activeEntry.qibla.trueDeg}deg)`,
                    transformOrigin: '50px 50px',
                    transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <polygon points="50,15 54,50 50,56 46,50" fill="#E5C158" />
                  <polygon points="50,85 54,50 46,50" fill="#2A4639" />
                  <circle cx="50" cy="50" r="4" fill="#F4F6F5" />
                </g>
              </svg>
              <div className="mt-2 text-center">
                <div className="text-lg font-extrabold tabular-nums text-[#E5C158]">
                  {activeEntry.qibla.trueLabel}
                </div>
                <div className="text-xs text-[#8CA297]">{activeEntry.qibla.dir}</div>
              </div>
            </div>
          </div>

          {/* Mobile Cards View (Zero Horizontal Scroll) */}
          <div className="grid gap-3 md:hidden">
            {filtered.map(({ city, qibla }) => {
              const selected = city.plate === selectedPlate;
              return (
                <div
                  key={city.slug}
                  onClick={() => setSelectedPlate(city.plate)}
                  className={`cursor-pointer rounded-2xl border p-4 transition ${
                    selected
                      ? 'border-[#E5C158] bg-[#12241C]'
                      : 'border-white/[0.08] bg-[#0D1B15]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#070E0B] text-xs font-bold tabular-nums text-[#E5C158]">
                        {String(city.plate).padStart(2, '0')}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-white">{city.name}</div>
                        <div className="text-xs text-[#8CA297]">{qibla.dir} • {qibla.kmLabel} km</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-extrabold tabular-nums text-[#E5C158]">{qibla.trueLabel}</div>
                      <Link
                        href={`/namaz-vakitleri/${city.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs font-semibold text-[#C5D5CD] hover:text-[#E5C158]"
                      >
                        Vakitler →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop 81-City Table */}
          <div className="hidden overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0D1B15] md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#12241C] text-xs uppercase tracking-wider text-[#E5C158]">
                  <th className="px-4 py-3.5">Plaka &amp; İl</th>
                  <th className="px-4 py-3.5">Kıble Açısı</th>
                  <th className="px-4 py-3.5">Pusula Açısı</th>
                  <th className="px-4 py-3.5">Yön</th>
                  <th className="px-4 py-3.5">Kâbe Mesafesi</th>
                  <th className="px-4 py-3.5">Namaz Vakitleri</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] tabular-nums">
                {filtered.map(({ city, qibla }) => {
                  const selected = city.plate === selectedPlate;
                  return (
                    <tr
                      key={city.slug}
                      data-plate={city.plate}
                      onClick={() => setSelectedPlate(city.plate)}
                      className={`cursor-pointer transition ${
                        selected
                          ? 'bg-[#E5C158]/10 font-semibold text-white'
                          : 'text-[#B6C7BE] hover:bg-white/[0.03]'
                      }`}
                    >
                      <td className="px-4 py-3">
                        <span className="mr-2 inline-flex min-w-[28px] justify-center rounded border border-white/10 bg-[#12241C] px-1.5 py-0.5 text-xs font-bold text-[#E5C158]">
                          {String(city.plate).padStart(2, '0')}
                        </span>
                        <span className="text-white">{city.name}</span>
                      </td>
                      <td className="px-4 py-3 text-[#E5C158]">{qibla.trueLabel}</td>
                      <td className="px-4 py-3">{qibla.magLabel}</td>
                      <td className="px-4 py-3">{qibla.dir}</td>
                      <td className="px-4 py-3">{qibla.kmLabel} km</td>
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <Link
                          href={`/namaz-vakitleri/${city.slug}`}
                          className="text-xs font-semibold text-[#E5C158] hover:underline"
                        >
                          Vakitleri Gör →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
