import { ExternalLink, Star } from 'lucide-react';
import { usePlayStats } from '../hooks/usePlayStats';

export function PlayStoreReviews() {
  const { data, loading, error } = usePlayStats();

  return (
    <section id="yorumlar" className="border-t border-white/[0.07] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl">
              Kullanıcı Yorumları ve Puanlar
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9AB0A6] sm:text-base">
              Mümin Pusulası kullananların Google Play’deki gerçek puanları ve paylaştığı düşünceler.
            </p>
          </div>
          <a
            href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0D1B15] px-4 py-2 text-xs font-semibold text-[#F4F6F5] transition hover:border-[#E5C158]/40 hover:text-[#E5C158]"
          >
            <span>Tüm Yorumları Gör</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {loading && (
          <div className="space-y-4">
            <div className="h-24 animate-pulse rounded-2xl border border-white/[0.06] bg-[#0D1B15]" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((k) => (
                <div
                  key={k}
                  className="h-36 animate-pulse rounded-2xl border border-white/[0.06] bg-[#0D1B15]"
                />
              ))}
            </div>
          </div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-semibold text-white">
                Güncel yorumlar şu an yüklenemedi
              </h3>
              <p className="mt-1 text-sm text-[#9AB0A6]">
                Tüm kullanıcı değerlendirmelerini doğrudan Google Play Store sayfasından okuyabilirsiniz.
              </p>
            </div>
            <a
              href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#158058] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#199969] sm:w-auto"
            >
              <span>Google Play’e Git</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}

        {!loading && data && (
          <>
            {/* Summary Strip */}
            <div className="mb-6 flex flex-col justify-between gap-5 rounded-2xl border border-[#E5C158]/20 bg-[#0D1B15] px-5 py-5 sm:flex-row sm:flex-wrap sm:items-center sm:px-6">
              <div className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:items-center sm:gap-10">
                <div>
                  <div className="flex items-center gap-1.5 text-2xl font-extrabold tabular-nums text-[#E5C158]">
                    <span>{data.ratingText}</span>
                    <Star className="h-5 w-5 fill-[#E5C158] text-[#E5C158]" />
                  </div>
                  <div className="mt-0.5 text-xs text-[#8CA297]">Google Play Puanı</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold tabular-nums text-white">
                    {data.downloads}
                  </div>
                  <div className="mt-0.5 text-xs text-[#8CA297]">İndirme</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold tabular-nums text-white">
                    {data.ratingCount}
                  </div>
                  <div className="mt-0.5 text-xs text-[#8CA297]">Değerlendirme</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-emerald-400">
                    Ücretsiz
                  </div>
                  <div className="mt-0.5 text-xs text-[#8CA297]">Android Uygulaması</div>
                </div>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>Google Play’den güncel</span>
              </span>
            </div>

            {/* Real User Reviews Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.reviews.map((rev, idx) => {
                const initials = rev.author
                  .split(' ')
                  .slice(0, 2)
                  .map((p) => p[0]?.toUpperCase() || '')
                  .join('');
                return (
                  <article
                    key={`${rev.author}-${idx}`}
                    className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 transition hover:border-[#E5C158]/30"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#158058]/50 bg-[#12241C] text-xs font-bold text-[#E5C158]">
                            {initials || 'MP'}
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-[#F4F6F5]">{rev.author}</div>
                            {rev.dateLabel && (
                              <div className="text-[11px] text-[#7B9186]">{rev.dateLabel}</div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5" aria-label={`${rev.stars} yıldız`}>
                          {Array.from({ length: Math.min(5, Math.max(1, rev.stars)) }).map((_, s) => (
                            <Star key={s} className="h-3.5 w-3.5 fill-[#E5C158] text-[#E5C158]" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-[#B6C7BE]">{rev.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
