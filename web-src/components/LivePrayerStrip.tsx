import { useEffect, useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import {
  ALL_81_CITIES,
  PRAYER_LABELS,
  calculatePrayerTimes,
  getCityBySlug,
  getNextPrayerCountdown,
  getTurkeyNow,
} from '../lib/prayerEngine';
import { Link } from './RouterContext';

interface LivePrayerStripProps {
  defaultSlug?: string;
}

export function LivePrayerStrip({ defaultSlug = 'istanbul' }: LivePrayerStripProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('mp_selected_city_slug');
      if (saved && getCityBySlug(saved)) return saved;
    }
    return defaultSlug;
  });

  const [trNow, setTrNow] = useState<Date>(() => getTurkeyNow());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTrNow(getTurkeyNow());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const city = getCityBySlug(selectedSlug) || ALL_81_CITIES[33];
  const y = trNow.getFullYear();
  const m = trNow.getMonth() + 1;
  const d = trNow.getDate();

  const times = calculatePrayerTimes(city, y, m, d);
  const tomorrow = new Date(Date.UTC(y, m - 1, d) + 86400000);
  const tomorrowTimes = calculatePrayerTimes(
    city,
    tomorrow.getUTCFullYear(),
    tomorrow.getUTCMonth() + 1,
    tomorrow.getUTCDate()
  );

  const countdown = getNextPrayerCountdown(times, trNow, tomorrowTimes.imsak);

  const handleCityChange = (slug: string) => {
    setSelectedSlug(slug);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('mp_selected_city_slug', slug);
    }
  };

  return (
    <div className="rounded-2xl border border-white/[0.09] bg-[#0D1B15]/95 p-4 shadow-xl sm:p-5">
      <div className="mb-3.5 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-[#E5C158]" />
            <label htmlFor="hero-city-select" className="text-xs font-semibold uppercase tracking-wider text-[#94A89E]">
              İl Seçin
            </label>
          </div>
          <select
            id="hero-city-select"
            value={city.slug}
            onChange={(e) => handleCityChange(e.target.value)}
            className="min-h-[44px] w-full flex-1 rounded-xl border border-white/15 bg-[#12241C] px-3.5 py-2 text-base font-semibold text-[#F4F6F5] outline-none transition focus:border-[#E5C158] sm:w-auto sm:flex-initial sm:rounded-full sm:py-1.5 sm:text-sm"
          >
            {ALL_81_CITIES.map((c) => (
              <option key={c.slug} value={c.slug} className="bg-[#0D1B15] text-[#F4F6F5]">
                {String(c.plate).padStart(2, '0')} — {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-full border border-[#E5C158]/25 bg-[#12241C] px-3.5 py-2 text-xs sm:justify-start sm:py-1.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-[#94A89E]">Sıradaki ({countdown.nextLabel}):</span>
          </div>
          <strong className="font-mono font-bold tabular-nums text-[#E5C158]">
            {countdown.remainingFormatted}
          </strong>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {PRAYER_LABELS.map((item) => {
          const isNext = item.key === countdown.nextKey;
          return (
            <div
              key={item.key}
              className={`flex flex-col items-center rounded-xl border px-2 py-2.5 text-center transition ${
                isNext
                  ? 'border-[#E5C158]/70 bg-[#E5C158]/10 shadow-sm'
                  : 'border-white/[0.06] bg-[#12241C]/80'
              }`}
            >
              <span
                className={`text-[11px] font-medium ${
                  isNext ? 'text-[#E5C158]' : 'text-[#8FA59A]'
                }`}
              >
                {item.label}
              </span>
              <strong
                className={`mt-0.5 text-base font-bold tabular-nums ${
                  isNext ? 'text-white' : 'text-[#F4F6F5]'
                }`}
              >
                {times[item.key]}
              </strong>
            </div>
          );
        })}
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3 text-xs text-[#7E948A]">
        <span>Türkiye saatine göre anlık vakitler</span>
        <Link
          href={`/namaz-vakitleri/${city.slug}`}
          className="inline-flex items-center gap-1 font-semibold text-[#E5C158] transition hover:text-[#f2d67c]"
        >
          <span>{city.name} 30 Günlük Vakit Tablosu</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
