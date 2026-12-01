import { useMemo } from 'react';
import { CalendarDays, ChevronRight } from 'lucide-react';
import { Link } from '../components/RouterContext';
import { RELIGIOUS_DAYS } from '../data/religiousDays';
import { getTurkeyTodayParts } from '../lib/prayerEngine';

export function DiniGunlerPage() {
  const today = getTurkeyTodayParts();
  const todayIso = today.iso;

  const { nextDay, diffDays } = useMemo(() => {
    const todayDate = new Date(`${todayIso}T00:00:00Z`).getTime();
    for (const item of RELIGIOUS_DAYS) {
      const targetMs = new Date(`${item.iso}T00:00:00Z`).getTime();
      if (targetMs >= todayDate) {
        const d = Math.round((targetMs - todayDate) / 86400000);
        return { nextDay: item, diffDays: d };
      }
    }
    return { nextDay: RELIGIOUS_DAYS[RELIGIOUS_DAYS.length - 1], diffDays: 0 };
  }, [todayIso]);

  const list2026 = RELIGIOUS_DAYS.filter((d) => d.year === 2026);
  const list2027 = RELIGIOUS_DAYS.filter((d) => d.year === 2027);

  return (
    <main id="main-content">
      <section className="border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="İçerik Haritası" className="mb-4 flex items-center gap-2 text-xs text-[#8CA297]">
            <Link href="/" className="text-[#E5C158] hover:underline">Ana Sayfa</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page">2026–2027 Dini Günler</span>
          </nav>

          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                2026 ve 2027 Dini Günler Takvimi
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">
                Üç Aylar, Regaip, Miraç, Berat, Kadir Gecesi, Ramazan Başlangıcı, Ramazan Bayramı, Kurban Bayramı, Hicri Yılbaşı ve Aşure Günü tarihleri.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5C158]/35 bg-[#0D1B15] p-5 sm:p-6 lg:col-span-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
                <CalendarDays className="h-4 w-4 shrink-0" />
                <span>Sıradaki Dini Gün: {nextDay.shortName}</span>
              </div>
              <div className="mt-2 text-3xl font-extrabold tabular-nums text-white">
                {diffDays === 0 ? 'Bugün' : `${diffDays} gün kaldı`}
              </div>
              <div className="mt-1.5 text-xs text-[#9AB0A6]">{nextDay.label}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6">
          {[
            { year: 2026, rows: list2026 },
            { year: 2027, rows: list2027 },
          ].map((block) => (
            <div key={block.year}>
              <h2 className="mb-4 text-xl font-bold text-white">
                {block.year} Dini Günler ve Kandiller
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0D1B15]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.08] bg-[#12241C] text-[11px] uppercase tracking-wider text-[#E5C158] sm:text-xs">
                      <th className="px-3.5 py-3 sm:px-5 sm:py-3.5">Dini Gün / Gece</th>
                      <th className="px-3.5 py-3 sm:px-5 sm:py-3.5">Tarih</th>
                      <th className="px-3.5 py-3 sm:px-5 sm:py-3.5">Gün</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {block.rows.map((r) => {
                      const isNext = r.iso === nextDay.iso;
                      const isPast = r.iso < todayIso;
                      return (
                        <tr
                          key={`${r.iso}-${r.title}`}
                          className={
                            isNext
                              ? 'bg-[#158058]/20 font-semibold text-white'
                              : isPast
                              ? 'text-[#6B8076]'
                              : 'text-[#C5D5CD]'
                          }
                        >
                          <td className="px-3.5 py-3 sm:px-5 sm:py-3.5">
                            <span>{r.title}</span>
                            {isNext && (
                              <span className="ml-2 inline-block rounded-full bg-[#E5C158] px-2 py-0.5 text-[10px] font-bold text-[#070E0B]">
                                Sıradaki
                              </span>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-3.5 py-3 tabular-nums sm:px-5 sm:py-3.5">{r.dateDisplay}</td>
                          <td className="whitespace-nowrap px-3.5 py-3 sm:px-5 sm:py-3.5">{r.dayDisplay}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
