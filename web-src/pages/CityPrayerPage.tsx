import { useEffect, useState } from 'react';
import { ChevronRight, Compass, Smartphone } from 'lucide-react';
import { Link, useRoute } from '../components/RouterContext';
import {
  ALL_81_CITIES,
  PRAYER_LABELS,
  calculate30Days,
  calculatePrayerTimes,
  calculateQiblaInfo,
  formatTurkishDate,
  getCityBySlug,
  getNextPrayerCountdown,
  getTurkeyNow,
} from '../lib/prayerEngine';

export function CityPrayerPage({ slug }: { slug: string }) {
  const { navigate } = useRoute();
  const city = getCityBySlug(slug) || ALL_81_CITIES[33];
  const [trNow, setTrNow] = useState<Date>(() => getTurkeyNow());

  useEffect(() => {
    const id = window.setInterval(() => setTrNow(getTurkeyNow()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = `${city.name} Namaz Vakitleri (${trNow.getFullYear()}) ve 30 Günlük Ezan Saatleri | Mümin Pusulası`;
    }
  }, [city.name, trNow]);

  const y = trNow.getFullYear();
  const m = trNow.getMonth() + 1;
  const d = trNow.getDate();

  const todayTimes = calculatePrayerTimes(city, y, m, d);
  const rows30 = calculate30Days(city, y, m, d);
  const tomorrowImsak = rows30[1]?.times.imsak || todayTimes.imsak;
  const countdown = getNextPrayerCountdown(todayTimes, trNow, tomorrowImsak);
  const qibla = calculateQiblaInfo(city);

  const nearbyCities = ALL_81_CITIES.filter((c) => c.slug !== city.slug)
    .map((c) => ({
      city: c,
      dist: Math.hypot(c.lat - city.lat, c.lng - city.lng),
    }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 8)
    .map((x) => x.city);

  return (
    <main id="main-content">
      <section className="border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="İçerik Haritası" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-[#8CA297]">
            <Link href="/" className="text-[#E5C158] hover:underline">Ana Sayfa</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/namaz-vakitleri" className="text-[#E5C158] hover:underline">81 İl</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page">{city.name}</span>
          </nav>

          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                {city.name} Namaz Vakitleri — {formatTurkishDate(y, m, d)}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">
                {city.name} ({String(city.plate).padStart(2, '0')}) için Diyanet’le uyumlu günlük ezan saatleri, sıradaki vakit geri sayımı, kıble açısı ve 30 günlük imsakiye tablosu.
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <select
                  aria-label="Başka İl Seçin"
                  value={city.slug}
                  onChange={(e) => navigate(`/namaz-vakitleri/${e.target.value}`)}
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#12241C] px-4 py-2.5 text-base font-semibold text-white outline-none focus:border-[#E5C158] sm:w-auto sm:text-sm"
                >
                  {ALL_81_CITIES.map((c) => (
                    <option key={c.slug} value={c.slug} className="bg-[#0D1B15]">
                      {String(c.plate).padStart(2, '0')} — {c.name}
                    </option>
                  ))}
                </select>
                <a
                  href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#158058] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#199969] sm:w-auto"
                >
                  <Smartphone className="h-4 w-4" />
                  <span>Google Play’den İndir</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5C158]/35 bg-[#0D1B15] p-5 sm:p-6 lg:col-span-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
                Sıradaki Vakit: {countdown.nextLabel} ({countdown.nextTime})
              </div>
              <div className="mt-2 font-mono text-3xl font-extrabold tabular-nums text-white sm:text-4xl">
                {countdown.remainingFormatted}
              </div>
              <div className="mt-2 text-xs text-[#8CA297]">
                {city.name} saatine göre canlı geri sayım
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:space-y-10 sm:px-6">
          {/* Today's 6 Prayer Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {PRAYER_LABELS.map((item) => {
              const isNext = item.key === countdown.nextKey;
              return (
                <div
                  key={item.key}
                  className={`rounded-2xl border p-4 text-center ${
                    isNext
                      ? 'border-[#E5C158] bg-[#E5C158]/10'
                      : 'border-white/[0.08] bg-[#0D1B15]'
                  }`}
                >
                  <div className={`text-xs font-semibold ${isNext ? 'text-[#E5C158]' : 'text-[#8CA297]'}`}>
                    {item.label}
                  </div>
                  <div className="mt-1.5 text-2xl font-extrabold tabular-nums text-white">
                    {todayTimes[item.key]}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Qibla Metrics Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5">
            <div className="flex items-center gap-3">
              <Compass className="h-5 w-5 shrink-0 text-[#E5C158]" />
              <div>
                <h2 className="text-base font-bold text-white">{city.name} Kıble Bilgisi</h2>
                <p className="text-xs text-[#8CA297]">Bulunduğunuz ilden Kâbe’ye doğru yön ve mesafe</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-white/10 bg-[#12241C] px-3.5 py-1.5 text-[#B6C7BE]">
                Kıble Açısı: <strong className="text-[#E5C158]">{qibla.trueLabel}</strong>
              </span>
              <span className="rounded-full border border-white/10 bg-[#12241C] px-3.5 py-1.5 text-[#B6C7BE]">
                Pusula: <strong className="text-[#E5C158]">{qibla.magLabel}</strong>
              </span>
              <span className="rounded-full border border-white/10 bg-[#12241C] px-3.5 py-1.5 text-[#B6C7BE]">
                Yön: <strong className="text-white">{qibla.dir}</strong>
              </span>
              <span className="rounded-full border border-white/10 bg-[#12241C] px-3.5 py-1.5 text-[#B6C7BE]">
                Kâbe Mesafesi: <strong className="text-white">{qibla.kmLabel} km</strong>
              </span>
            </div>
          </div>

          {/* 30-Day Imsakiye Table */}
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-white">
                {city.name} 30 Günlük Namaz Vakitleri ve İmsakiye
              </h2>
              <span className="text-xs text-[#8CA297] md:hidden">Tabloyu yana kaydırabilirsiniz →</span>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0D1B15]">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-[#12241C] text-[11px] uppercase tracking-wider text-[#E5C158] sm:text-xs">
                    <th className="sticky left-0 bg-[#12241C] px-3 py-3 sm:px-4 sm:py-3.5">Tarih</th>
                    <th className="px-2.5 py-3 sm:px-4 sm:py-3.5">Gün</th>
                    <th className="px-2.5 py-3 sm:px-4 sm:py-3.5">İmsak</th>
                    <th className="px-2.5 py-3 sm:px-4 sm:py-3.5">Güneş</th>
                    <th className="px-2.5 py-3 sm:px-4 sm:py-3.5">Öğle</th>
                    <th className="px-2.5 py-3 sm:px-4 sm:py-3.5">İkindi</th>
                    <th className="px-2.5 py-3 sm:px-4 sm:py-3.5">Akşam</th>
                    <th className="px-2.5 py-3 sm:px-4 sm:py-3.5">Yatsı</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] tabular-nums">
                  {rows30.map((row) => (
                    <tr
                      key={`${row.year}-${row.month}-${row.day}`}
                      className={row.isToday ? 'bg-[#158058]/20 font-semibold text-white' : 'text-[#B6C7BE] hover:bg-white/[0.02]'}
                    >
                      <td
                        className={`sticky left-0 whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3 ${
                          row.isToday ? 'bg-[#10261D]' : 'bg-[#0D1B15]'
                        }`}
                      >
                        {row.dateLabel}
                        {row.isToday && (
                          <span className="ml-1.5 rounded-full bg-[#E5C158] px-1.5 py-0.5 text-[10px] font-bold text-[#070E0B] sm:ml-2 sm:px-2">
                            Bugün
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-2.5 py-2.5 sm:px-4 sm:py-3">{row.dayName}</td>
                      <td className="px-2.5 py-2.5 sm:px-4 sm:py-3">{row.times.imsak}</td>
                      <td className="px-2.5 py-2.5 sm:px-4 sm:py-3">{row.times.gunes}</td>
                      <td className="px-2.5 py-2.5 sm:px-4 sm:py-3">{row.times.ogle}</td>
                      <td className="px-2.5 py-2.5 sm:px-4 sm:py-3">{row.times.ikindi}</td>
                      <td className="px-2.5 py-2.5 font-semibold text-[#E5C158] sm:px-4 sm:py-3">{row.times.aksam}</td>
                      <td className="px-2.5 py-2.5 sm:px-4 sm:py-3">{row.times.yatsi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Nearby Cities */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5">
            <h3 className="mb-3 text-sm font-semibold text-white">Yakın İllerin Namaz Vakitleri</h3>
            <div className="flex flex-wrap gap-2">
              {nearbyCities.map((nb) => (
                <Link
                  key={nb.slug}
                  href={`/namaz-vakitleri/${nb.slug}`}
                  className="rounded-full border border-white/10 bg-[#12241C] px-3.5 py-2 text-xs font-medium text-[#C5D5CD] transition hover:border-[#E5C158]/45 hover:text-white sm:py-1.5"
                >
                  {nb.name} Vakitleri
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
