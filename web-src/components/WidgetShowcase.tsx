import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  ALL_81_CITIES,
  PRAYER_LABELS,
  calculatePrayerTimes,
  getNextPrayerCountdown,
  getTurkeyNow,
} from '../lib/prayerEngine';
import { Link } from './RouterContext';

export interface WidgetSpec {
  id: string;
  name: string;
  size: string;
  shortDesc: string;
  detailDesc: string;
}

export const ANDROID_WIDGETS: ReadonlyArray<WidgetSpec> = [
  {
    id: 'table',
    name: 'Namaz Vakitleri Tablosu',
    size: '4×2',
    shortDesc: '6 vaktin tamamını ve sıradaki vakti vurgular.',
    detailDesc:
      'İmsak’tan Yatsı’ya tüm vakitleri tek kartta gösterir; yaklaşan vakti altın rengiyle belirginleştirir.',
  },
  {
    id: 'counter',
    name: 'Sıradaki Vakit Sayacı',
    size: '2×1',
    shortDesc: 'Kompakt geri sayım ve sonraki ezan saati.',
    detailDesc:
      'Ana ekranda az yer kaplayarak yalnızca bir sonraki namaza kalan saat ve dakikayı gösterir.',
  },
  {
    id: 'zikir',
    name: 'Etkileşimli Zikirmatik',
    size: '2×2',
    shortDesc: 'Uygulamayı açmadan doğrudan ekranda zikir sayın.',
    detailDesc:
      'Telefonunuzun ana ekranından tek dokunuşla tesbihat çekmenizi ve sıfırlamanızı sağlar.',
  },
  {
    id: 'ramazan',
    name: 'Ramazan İftar & Sahur Sayacı',
    size: '4×1',
    shortDesc: 'İftar ve Sahur vakitleri için özel sayaç şeridi.',
    detailDesc:
      'Oruç günlerinde Sahur (İmsak) ve İftar (Akşam) vakitlerine kalan süreyi tek bakışta gösterir.',
  },
  {
    id: 'ayet',
    name: 'Günün Ayet ve Hadisi',
    size: '4×2',
    shortDesc: 'Her gün yenilenen kaynaklı ayet ve hadis kartı.',
    detailDesc:
      'Sûre ve hadis kaynağıyla birlikte günün mesajını ana ekranınıza sade bir kartla taşır.',
  },
  {
    id: 'kaza',
    name: 'Kaza Namazı Özeti',
    size: '3×2',
    shortDesc: 'Kalan kaza vakitlerinize hızlı erişim.',
    detailDesc:
      'Kalan toplam kaza sayınızı ana ekranda gösterir ve kıldığınız vakti anında düşmenizi sağlar.',
  },
  {
    id: 'dua',
    name: 'Günlük Dua Kartı',
    size: '4×2',
    shortDesc: 'Arapça metinli ve Türkçe mealli günlük dua.',
    detailDesc:
      'Sabah-akşam dualarını gün içinde ana ekrandan kolayca okumanızı sağlar.',
  },
  {
    id: 'peygamber',
    name: 'Günün Kıssası',
    size: '4×2',
    shortDesc: 'Peygamberler ve sahabe hayatından günlük özet.',
    detailDesc:
      'İlim köşesinden özenle seçilmiş günlük okuma notunu ana ekran kartı olarak sunar.',
  },
];

export function WidgetVectorPreview({
  widgetId,
  interactive = true,
}: {
  widgetId: string;
  interactive?: boolean;
}) {
  const [zikirCount, setZikirCount] = useState(14);
  const trNow = getTurkeyNow();
  const istanbul = ALL_81_CITIES[33];
  const times = calculatePrayerTimes(istanbul, trNow.getFullYear(), trNow.getMonth() + 1, trNow.getDate());
  const next = getNextPrayerCountdown(times, trNow);

  if (widgetId === 'table') {
    return (
      <div className="w-full rounded-2xl border border-[#E5C158]/30 bg-[#0D1B15] p-3.5 shadow-lg">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1 text-[11px]">
          <span className="font-semibold text-[#E5C158]">İstanbul • Bugün</span>
          <span className="font-mono text-[#9AB0A6]">Sıradaki: {next.nextLabel} ({next.nextTime})</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6 sm:gap-1">
          {PRAYER_LABELS.map((p) => {
            const active = p.key === next.nextKey;
            return (
              <div
                key={p.key}
                className={`rounded-lg border px-1 py-1.5 text-center ${
                  active ? 'border-[#E5C158] bg-[#E5C158]/15' : 'border-white/[0.06] bg-[#12241C]'
                }`}
              >
                <div className={`text-[10px] sm:text-[9px] ${active ? 'text-[#E5C158]' : 'text-[#7E948A]'}`}>{p.label}</div>
                <div className="mt-0.5 text-xs font-bold tabular-nums text-white sm:text-[11px]">{times[p.key]}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (widgetId === 'counter') {
    return (
      <div className="flex w-full max-w-[240px] items-center justify-between rounded-2xl border border-[#E5C158]/30 bg-[#0D1B15] px-4 py-3 shadow-lg">
        <div>
          <div className="text-[10px] font-medium uppercase tracking-wider text-[#94A89E]">
            {next.nextLabel} Vakti
          </div>
          <div className="text-lg font-extrabold tabular-nums text-white">{next.nextTime}</div>
        </div>
        <div className="rounded-xl bg-[#158058]/25 px-2.5 py-1.5 text-right ring-1 ring-[#158058]/50">
          <div className="text-[9px] text-emerald-300">Kalan</div>
          <div className="font-mono text-xs font-bold tabular-nums text-[#E5C158]">
            {next.remainingFormatted.slice(0, 5)}
          </div>
        </div>
      </div>
    );
  }

  if (widgetId === 'zikir') {
    return (
      <div className="w-full max-w-[220px] rounded-2xl border border-[#E5C158]/30 bg-[#0D1B15] p-3.5 text-center shadow-lg">
        <div className="mb-1 flex items-center justify-between text-[10px] text-[#94A89E]">
          <span>Sübhanallah</span>
          <span>{zikirCount}/33</span>
        </div>
        <div className="my-2 text-3xl font-extrabold tabular-nums text-white">{zikirCount}</div>
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={!interactive}
            onClick={() => interactive && setZikirCount((c) => (c >= 33 ? 1 : c + 1))}
            className="flex-1 rounded-xl bg-[#158058] py-2 text-xs font-bold text-white transition hover:bg-[#199969]"
          >
            +1 Zikir Çek
          </button>
          <button
            type="button"
            disabled={!interactive}
            aria-label="Sıfırla"
            onClick={() => interactive && setZikirCount(0)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-[#12241C] text-[#94A89E] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  if (widgetId === 'ramazan') {
    return (
      <div className="flex w-full flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E5C158]/30 bg-[#0D1B15] px-4 py-3 shadow-lg">
        <div>
          <div className="text-[10px] text-[#94A89E]">Sahur (İmsak)</div>
          <div className="text-sm font-bold tabular-nums text-white">{times.imsak}</div>
        </div>
        <div className="rounded-full border border-[#E5C158]/35 bg-[#12241C] px-3 py-1 text-[11px] font-semibold text-[#E5C158]">
          {next.nextLabel === 'Akşam' ? 'İftara Kalan: ' : 'Sıradaki: '}
          {next.remainingFormatted.slice(0, 5)}
        </div>
        <div className="text-right">
          <div className="text-[10px] text-[#94A89E]">İftar (Akşam)</div>
          <div className="text-sm font-bold tabular-nums text-[#E5C158]">{times.aksam}</div>
        </div>
      </div>
    );
  }

  if (widgetId === 'ayet') {
    return (
      <div className="w-full rounded-2xl border border-white/10 bg-[#0D1B15] p-3.5 shadow-lg">
        <div className="mb-1.5 flex items-center justify-between text-[10px]">
          <span className="font-semibold text-[#E5C158]">Günün Âyet-i Kerîmesi</span>
          <span className="text-[#7E948A]">Hûd 11/88</span>
        </div>
        <p className="text-xs leading-relaxed text-[#D8E3DD]">
          “Benim başarım ancak Allah’ın yardımıyla gerçekleşir. Yalnız O’na güvendim ve O’na yöneliyorum.”
        </p>
      </div>
    );
  }

  if (widgetId === 'kaza') {
    return (
      <div className="w-full max-w-[270px] rounded-2xl border border-white/10 bg-[#0D1B15] p-3.5 shadow-lg">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-[#E5C158]">Kaza Takibi</span>
          <span className="text-[11px] text-[#94A89E]">Günlük Çetele</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-center">
          {['Sabah', 'Öğle', 'İkindi'].map((v) => (
            <div key={v} className="rounded-lg border border-white/[0.06] bg-[#12241C] py-1.5">
              <div className="text-[10px] text-[#94A89E]">{v}</div>
              <div className="text-xs font-bold text-white">-1 Kaza</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (widgetId === 'dua') {
    return (
      <div className="w-full rounded-2xl border border-white/10 bg-[#0D1B15] p-3.5 shadow-lg">
        <div className="mb-1 text-[10px] font-semibold text-[#E5C158]">Günün Duası</div>
        <p className="font-arabic text-right text-base text-[#E5C158]">
          رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً
        </p>
        <p className="mt-1 text-[11px] text-[#B6C7BE]">
          “Rabbimiz! Bize dünyada da iyilik, ahirette de iyilik ihsan eyle.”
        </p>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-[#0D1B15] p-3.5 shadow-lg">
      <div className="mb-1.5 flex items-center justify-between text-[10px]">
        <span className="font-semibold text-[#E5C158]">İlim &amp; Kıssa Köşesi</span>
        <span className="text-[#7E948A]">Günlük Okuma</span>
      </div>
      <p className="text-xs leading-relaxed text-[#B6C7BE]">
        Peygamber Efendimiz’in (s.a.v.) ve sahabe-i kirâmın hayatından günlük rehber kesitler.
      </p>
    </div>
  );
}

export function WidgetShowcase() {
  const [selectedId, setSelectedId] = useState<string>(ANDROID_WIDGETS[0].id);
  const current = ANDROID_WIDGETS.find((w) => w.id === selectedId) || ANDROID_WIDGETS[0];

  return (
    <section id="widgets" className="border-t border-white/[0.07] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl">
              8 Pratik Ana Ekran Kartı (Widget)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9AB0A6] sm:text-base">
              Uygulamayı açmadan telefon ana ekranından vakitleri takip edin, zikir çekin veya günün ayetini okuyun. Aşağıdan bir kart seçip önizlemesini inceleyin.
            </p>
          </div>
          <Link
            href="/android-namaz-widgetlari"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0D1B15] px-4 py-2 text-xs font-semibold text-[#E5C158] transition hover:border-[#E5C158]/40"
          >
            <span>Tüm Kartları Gör</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid items-center gap-6 rounded-3xl border border-white/[0.08] bg-[#0D1B15] p-4 sm:gap-8 sm:p-8 lg:grid-cols-12">
          {/* Simulated Android Home Frame */}
          <div className="lg:col-span-5">
            <div className="mx-auto flex min-h-[360px] max-w-[330px] flex-col justify-between rounded-[34px] border border-[#E5C158]/25 bg-gradient-to-b from-[#0A1812] via-[#07110D] to-[#040A08] p-4 shadow-2xl sm:min-h-[410px]">
              <div className="flex items-center justify-between px-2 text-[11px] font-medium text-[#9AB0A6]">
                <span>09:41</span>
                <span>Ana Ekran Önizlemesi</span>
              </div>

              <div className="my-auto flex flex-col items-center gap-3 py-4">
                <WidgetVectorPreview widgetId={current.id} interactive />
                <span className="rounded-full border border-[#E5C158]/30 bg-[#12241C] px-3 py-1 text-[11px] font-medium text-[#E5C158]">
                  {current.name} ({current.size})
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 rounded-2xl border border-white/[0.07] bg-[#0D1B15]/90 p-2.5">
                {['V', 'Z', 'M', 'K'].map((ch, idx) => (
                  <div
                    key={ch}
                    className={`flex h-9 items-center justify-center rounded-xl text-xs font-bold ${
                      idx === 2
                        ? 'border border-[#E5C158]/40 bg-[#158058]/30 text-[#E5C158]'
                        : 'border border-white/[0.06] bg-[#12241C] text-[#7E948A]'
                    }`}
                  >
                    {ch}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Selector Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {ANDROID_WIDGETS.map((w) => {
                const active = w.id === current.id;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setSelectedId(w.id)}
                    className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-[#E5C158]/70 bg-[#12241C]'
                        : 'border-white/[0.07] bg-[#070E0B]/60 hover:border-white/20 hover:bg-[#12241C]/60'
                    }`}
                  >
                    <div className="mb-1 flex w-full items-center justify-between gap-2">
                      <span className={`text-sm font-semibold ${active ? 'text-white' : 'text-[#D8E3DD]'}`}>
                        {w.name}
                      </span>
                      <span className="shrink-0 rounded-full border border-white/10 bg-[#070E0B] px-2 py-0.5 text-[11px] font-semibold text-[#E5C158]">
                        {w.size}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#8CA297]">{w.shortDesc}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#070E0B]/70 p-4">
              <div className="text-xs font-semibold text-[#E5C158]">{current.name}</div>
              <p className="mt-1 text-sm text-[#B6C7BE]">{current.detailDesc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
