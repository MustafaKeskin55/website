import { useMemo, useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import { Link } from '../components/RouterContext';
import { ESMAUL_HUSNA } from '../data/esma';

export function EsmaulHusnaPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    if (!q) return ESMAUL_HUSNA;
    return ESMAUL_HUSNA.filter(
      (item) =>
        item.name.toLocaleLowerCase('tr').includes(q) ||
        item.meaning.toLocaleLowerCase('tr').includes(q) ||
        item.arabic.includes(q) ||
        item.num.includes(q)
    );
  }, [query]);

  return (
    <main id="main-content">
      <section className="border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="İçerik Haritası" className="mb-4 flex items-center gap-2 text-xs text-[#8CA297]">
            <Link href="/" className="text-[#E5C158] hover:underline">Ana Sayfa</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page">Esmâü’l-Hüsnâ (99 İsim)</span>
          </nav>

          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Esmâü’l-Hüsnâ — Allah’ın 99 İsmi
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">
            1’den 99’a kadar tüm Esmâü’l-Hüsnâ isimleri; Arapça yazılışı, Türkçe okunuşu ve anlamlarıyla hızlı arama rehberi.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-4 sm:p-5">
            <label htmlFor="esma-search-input" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
              İsim veya Anlam Ara
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E948A]" />
              <input
                id="esma-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Örn: Er-Rahmân, şifa, rızık, Rezzâk..."
                className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] py-2.5 pl-10 pr-4 text-base text-white placeholder-[#6D847A] outline-none transition focus:border-[#E5C158] sm:text-sm"
              />
            </div>
            <p className="mt-2 text-xs text-[#8CA297]">{filtered.length} Esmâ listeleniyor</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.num}
                className="esma-card flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 transition hover:border-[#E5C158]/35 hover:bg-[#12241C]"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#158058]/40 bg-[#158058]/15 px-2.5 py-0.5 text-xs font-bold tabular-nums text-[#E5C158]">
                      {item.num}
                    </span>
                    <span className="font-arabic text-2xl text-[#E5C158]">{item.arabic}</span>
                  </div>
                  <h2 className="text-base font-bold text-white">{item.name}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#9AB0A6]">{item.meaning}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
