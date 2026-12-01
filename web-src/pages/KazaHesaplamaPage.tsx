import { useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from '../components/RouterContext';

const PRAYER_UNITS = [
  { key: 'sabah', label: 'Sabah (Farz)', rekat: 2 },
  { key: 'ogle', label: 'Öğle (Farz)', rekat: 4 },
  { key: 'ikindi', label: 'İkindi (Farz)', rekat: 4 },
  { key: 'aksam', label: 'Akşam (Farz)', rekat: 3 },
  { key: 'yatsi', label: 'Yatsı (Farz)', rekat: 4 },
  { key: 'vitir', label: 'Vitir (Vacip)', rekat: 3 },
];

export function KazaHesaplamaPage() {
  const [years, setYears] = useState<number>(2);
  const [months, setMonths] = useState<number>(0);
  const [days, setDays] = useState<number>(0);
  const [pace, setPace] = useState<number>(1);

  const result = useMemo(() => {
    const safeY = Math.max(0, Number.isFinite(years) ? years : 0);
    const safeM = Math.max(0, Number.isFinite(months) ? months : 0);
    const safeD = Math.max(0, Number.isFinite(days) ? days : 0);
    const totalDays = Math.round(safeY * 365 + safeM * 30 + safeD);
    const totalVakit = totalDays * 6;
    const totalRekat = totalDays * 20;
    const estDaysToFinish = pace > 0 ? Math.ceil(totalDays / pace) : 0;

    return { totalDays, totalVakit, totalRekat, estDaysToFinish };
  }, [years, months, days, pace]);

  const fmt = (n: number) => new Intl.NumberFormat('tr-TR').format(n);

  return (
    <main id="main-content">
      <section className="border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="İçerik Haritası" className="mb-4 flex items-center gap-2 text-xs text-[#8CA297]">
            <Link href="/" className="text-[#E5C158] hover:underline">Ana Sayfa</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page">Kaza Namazı Hesaplama</span>
          </nav>

          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Kaza Namazı Hesaplama Aracı
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">
            Buluğ çağından sonra kılınamamış namaz borcunuzu yıl, ay ve gün olarak girin; 5 farz ve Vitir vakitlerini toplam rekât ve günlük ödeme planıyla hesaplayın.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-6 px-4 sm:space-y-8 sm:px-6">
          <div className="rounded-3xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="kaza-years" className="mb-1.5 block text-xs font-semibold text-[#B6C7BE]">
                  Yıl
                </label>
                <input
                  id="kaza-years"
                  type="number"
                  min={0}
                  max={90}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value) || 0)}
                  className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] px-4 py-2.5 text-base font-semibold tabular-nums text-white outline-none focus:border-[#E5C158] sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="kaza-months" className="mb-1.5 block text-xs font-semibold text-[#B6C7BE]">
                  Ay
                </label>
                <input
                  id="kaza-months"
                  type="number"
                  min={0}
                  max={11}
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value) || 0)}
                  className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] px-4 py-2.5 text-base font-semibold tabular-nums text-white outline-none focus:border-[#E5C158] sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="kaza-days" className="mb-1.5 block text-xs font-semibold text-[#B6C7BE]">
                  Gün
                </label>
                <input
                  id="kaza-days"
                  type="number"
                  min={0}
                  max={364}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value) || 0)}
                  className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] px-4 py-2.5 text-base font-semibold tabular-nums text-white outline-none focus:border-[#E5C158] sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="kaza-daily-pace" className="mb-1.5 block text-xs font-semibold text-[#B6C7BE]">
                  Günlük Kaza Hedefi
                </label>
                <select
                  id="kaza-daily-pace"
                  value={pace}
                  onChange={(e) => setPace(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] px-3.5 py-2.5 text-base font-semibold text-white outline-none focus:border-[#E5C158] sm:text-sm"
                >
                  <option value={1}>Günde 1 günlük kaza</option>
                  <option value={2}>Günde 2 günlük kaza</option>
                  <option value={3}>Günde 3 günlük kaza</option>
                  <option value={5}>Günde 5 günlük kaza</option>
                </select>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#E5C158]/35 bg-[#12241C] p-5 sm:p-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <div className="text-xs text-[#9AB0A6]">Toplam Süre</div>
                  <div className="mt-1 text-2xl font-extrabold tabular-nums text-white">
                    {fmt(result.totalDays)} gün
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#9AB0A6]">Toplam Kaza Namazı</div>
                  <div className="mt-1 text-2xl font-extrabold tabular-nums text-[#E5C158]">
                    {fmt(result.totalVakit)} vakit
                  </div>
                  <div className="text-xs text-[#8CA297]">({fmt(result.totalRekat)} rekât)</div>
                </div>
                <div>
                  <div className="text-xs text-[#9AB0A6]">Tahmini Bitiş Süresi</div>
                  <div className="mt-1 text-2xl font-extrabold tabular-nums text-emerald-400">
                    {fmt(result.estDaysToFinish)} gün
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {PRAYER_UNITS.map((u) => (
                <div
                  key={u.key}
                  className="rounded-2xl border border-white/[0.07] bg-[#070E0B] p-4 text-center"
                >
                  <div className="text-xs font-medium text-[#8CA297]">{u.label}</div>
                  <div className="mt-1.5 text-xl font-extrabold tabular-nums text-[#E5C158]">
                    {fmt(result.totalDays)}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#6E8278]">
                    {fmt(result.totalDays * u.rekat)} rekât
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 text-sm leading-relaxed text-[#A5B8AE] sm:p-6">
            <h2 className="mb-2 text-lg font-bold text-white">Fıkhî Not ve Günlük Uygulama</h2>
            <p>
              Hanefî mezhebine göre kaza yalnızca farz namazlar (Sabah 2, Öğle 4, İkindi 4, Akşam 3, Yatsı 4) ile Vitir vacip namazı (3 rekât) için kılınır; sünnetlerin kazası yoktur. Mümin Pusulası uygulamasındaki <strong className="text-white">Kaza Takibi</strong> ve <strong className="text-white">Ana Ekran Kartı</strong> ile kıldığınız her vakti tek dokunuşla düşebilirsiniz.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
