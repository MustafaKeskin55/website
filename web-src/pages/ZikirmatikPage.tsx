import { useEffect, useState } from 'react';
import { ChevronRight, RotateCcw, Smartphone, Vibrate } from 'lucide-react';
import { Link } from '../components/RouterContext';

interface ZikirPreset {
  id: string;
  title: string;
  arabic: string;
  meaning: string;
  defaultTarget: number;
}

const PRESETS: ReadonlyArray<ZikirPreset> = [
  {
    id: 'subhanallah',
    title: 'Sübhanallah',
    arabic: 'سُبْحَانَ اللّٰهِ',
    meaning: 'Allah her türlü noksan sıfattan münezzehtir.',
    defaultTarget: 33,
  },
  {
    id: 'elhamdulillah',
    title: 'Elhamdülillah',
    arabic: 'اَلْحَمْدُ لِلّٰهِ',
    meaning: 'Bütün hamd ve şükür yalnızca Allah’a mahsustur.',
    defaultTarget: 33,
  },
  {
    id: 'allahuekber',
    title: 'Allahu Ekber',
    arabic: 'اَللّٰهُ اَكْبَرُ',
    meaning: 'Allah en büyüktür.',
    defaultTarget: 33,
  },
  {
    id: 'tevhid',
    title: 'Lâ ilâhe illallah',
    arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ',
    meaning: 'Allah’tan başka ilâh yoktur.',
    defaultTarget: 99,
  },
  {
    id: 'salavat',
    title: 'Salavat-ı Şerife',
    arabic: 'اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ',
    meaning: 'Allah’ım! Efendimiz Muhammed’e salât ve selâm eyle.',
    defaultTarget: 100,
  },
  {
    id: 'istigfar',
    title: 'Estağfirullah el-Azîm',
    arabic: 'أَسْتَغْفِرُ اللّٰهَ الْعَظِيمَ',
    meaning: 'Azîm olan Allah’tan bağışlanma dilerim.',
    defaultTarget: 100,
  },
];

const TARGET_OPTIONS = [33, 99, 100, 1000];

export function ZikirmatikPage() {
  const [presetId, setPresetId] = useState<string>('subhanallah');
  const [count, setCount] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);
  const [rounds, setRounds] = useState<number>(0);
  const [target, setTarget] = useState<number>(33);
  const [vibrateOn, setVibrateOn] = useState<boolean>(true);
  const [hydrated, setHydrated] = useState<boolean>(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('mp_zikir_v4');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.presetId === 'string') setPresetId(parsed.presetId);
        if (typeof parsed.count === 'number') setCount(parsed.count);
        if (typeof parsed.total === 'number') setTotal(parsed.total);
        if (typeof parsed.rounds === 'number') setRounds(parsed.rounds);
        if (typeof parsed.target === 'number') setTarget(parsed.target);
        if (typeof parsed.vibrateOn === 'boolean') setVibrateOn(parsed.vibrateOn);
      }
    } catch (_) {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        'mp_zikir_v4',
        JSON.stringify({ presetId, count, total, rounds, target, vibrateOn })
      );
    } catch (_) {}
  }, [hydrated, presetId, count, total, rounds, target, vibrateOn]);

  const currentPreset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];

  const handleTap = () => {
    const nextTotal = total + 1;
    let nextCount = count + 1;
    let nextRounds = rounds;
    let completed = false;

    if (nextCount >= target) {
      nextCount = 0;
      nextRounds += 1;
      completed = true;
    }

    setCount(nextCount);
    setTotal(nextTotal);
    setRounds(nextRounds);

    if (vibrateOn && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(completed ? [40, 40, 60] : 18);
    }
  };

  const handleResetCurrent = () => {
    setCount(0);
  };

  const handleResetAll = () => {
    setCount(0);
    setTotal(0);
    setRounds(0);
  };

  const progressPct = Math.min(100, Math.round((count / target) * 100));

  return (
    <main id="main-content">
      <section className="border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="İçerik Haritası" className="mb-4 flex items-center gap-2 text-xs text-[#8CA297]">
            <Link href="/" className="text-[#E5C158] hover:underline">Ana Sayfa</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page">Online Zikirmatik</span>
          </nav>

          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Online Zikirmatik ve Tesbih Sayacı
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">
            33, 99, 100 ve 1000 hedefleriyle tarayıcınızda çalışan tesbih sayacı. Tüm sayımlarınız otomatik olarak cihaz hafızasında kalır.
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:gap-8 sm:px-6 lg:grid-cols-12">
          {/* Interactive Counter */}
          <div className="rounded-3xl border border-[#E5C158]/25 bg-[#0D1B15] p-5 text-center shadow-xl sm:p-8 lg:col-span-7">
            <div className="font-arabic text-3xl leading-relaxed text-[#E5C158] sm:text-4xl">
              {currentPreset.arabic}
            </div>
            <div className="mt-1 text-lg font-bold text-white">{currentPreset.title}</div>
            <p className="mt-1 text-xs text-[#8CA297]">{currentPreset.meaning}</p>

            <div className="mx-auto mt-5 max-w-md rounded-2xl border border-white/10 bg-[#070E0B] p-4 sm:mt-6 sm:p-5">
              <div className="font-mono text-5xl font-extrabold tabular-nums text-white sm:text-7xl">
                {count}
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#12241C]">
                <div
                  className="h-full rounded-full bg-[#E5C158] transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-center gap-4 text-xs text-[#8CA297] tabular-nums sm:gap-6">
                <span>Hedef: <strong className="text-[#E5C158]">{target}</strong></span>
                <span>Tur: <strong className="text-white">{rounds}</strong></span>
                <span>Toplam: <strong className="text-white">{total}</strong></span>
              </div>
            </div>

            <div className="my-6 flex justify-center sm:my-7">
              <button
                type="button"
                onClick={handleTap}
                className="flex h-40 w-40 touch-manipulation select-none flex-col items-center justify-center rounded-full border-2 border-[#E5C158] bg-gradient-to-b from-[#199969] to-[#116445] text-white shadow-2xl shadow-emerald-950/60 transition active:scale-95 sm:h-44 sm:w-44"
              >
                <span className="text-lg font-extrabold tracking-wide">ZİKİR ÇEK</span>
                <span className="mt-1 text-xs text-emerald-100/80">+1 Dokun</span>
              </button>
            </div>

            {/* Target & Action Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {TARGET_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setTarget(opt)}
                  className={`rounded-full border px-3.5 py-2 text-xs font-semibold tabular-nums transition sm:py-1.5 ${
                    target === opt
                      ? 'border-[#E5C158] bg-[#E5C158] text-[#070E0B]'
                      : 'border-white/10 bg-[#12241C] text-[#B6C7BE] hover:border-white/25'
                  }`}
                >
                  Hedef {opt}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setVibrateOn((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition sm:py-2 ${
                  vibrateOn
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                    : 'border-white/10 bg-[#12241C] text-[#8CA297]'
                }`}
              >
                <Vibrate className="h-3.5 w-3.5" />
                <span>Titreşim: {vibrateOn ? 'Açık' : 'Kapalı'}</span>
              </button>

              <button
                type="button"
                onClick={handleResetCurrent}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#12241C] px-3.5 py-2.5 text-xs font-semibold text-[#B6C7BE] transition hover:text-white sm:py-2"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Turu Sıfırla</span>
              </button>

              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#12241C] px-3.5 py-2.5 text-xs font-semibold text-[#94A89E] transition hover:border-red-400/40 hover:text-red-300 sm:py-2"
              >
                <span>Tümünü Sıfırla</span>
              </button>
            </div>
          </div>

          {/* Right: Preset Selector + Android Widget Promo */}
          <div className="space-y-4 lg:col-span-5">
            <h2 className="text-base font-bold text-white">Hazır Zikirler</h2>
            <div className="space-y-2.5">
              {PRESETS.map((p) => {
                const active = p.id === presetId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPresetId(p.id);
                      setTarget(p.defaultTarget);
                      setCount(0);
                    }}
                    className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-[#E5C158] bg-[#12241C]'
                        : 'border-white/[0.08] bg-[#0D1B15] hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold text-white">{p.title}</div>
                      <div className="mt-0.5 text-xs text-[#8CA297]">{p.meaning}</div>
                    </div>
                    <div className="font-arabic shrink-0 text-xl text-[#E5C158]">{p.arabic}</div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[#E5C158]/25 bg-[#0D1B15] p-5">
              <div className="flex items-start gap-3">
                <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-[#E5C158]" />
                <div>
                  <h3 className="text-sm font-bold text-white">Ana Ekran Zikir Kartı</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#9AB0A6]">
                    Telefonunuzu açmadan doğrudan ana ekrandan zikir saymak için Mümin Pusulası uygulamasının Zikirmatik kartını kullanabilirsiniz.
                  </p>
                  <Link
                    href="/android-namaz-widgetlari"
                    className="mt-2.5 inline-block text-xs font-semibold text-[#E5C158] hover:underline"
                  >
                    Kartları incele →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
