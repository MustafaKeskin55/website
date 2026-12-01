import React, { useEffect, useState } from 'react';
import { ExternalLink, FileText, Mail, Menu, ShieldCheck, Smartphone, X } from 'lucide-react';
import { Link, useRoute } from './RouterContext';

const NAV_ITEMS = [
  { href: '/namaz-vakitleri', label: 'Namaz Vakitleri' },
  { href: '/zikirmatik', label: 'Zikirmatik' },
  { href: '/kible-acilari', label: 'Kıble' },
  { href: '/dini-gunler', label: 'Dini Günler' },
  { href: '/esmaul-husna', label: 'Esmâü’l-Hüsnâ' },
  { href: '/kaza-namazi-hesaplama', label: 'Kaza Hesapla' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { path } = useRoute();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [path]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-[#070E0B] text-[#F4F6F5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#E5C158] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#070E0B]"
      >
        İçeriğe geç
      </a>

      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 h-[64px] border-b border-white/[0.08] bg-[#070E0B]/85 backdrop-blur-xl sm:h-[68px]">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3">
            <img
              src="/images/00_app_icon_512x512.png"
              alt="Mümin Pusulası"
              width={38}
              height={38}
              className="h-9 w-9 shrink-0 rounded-xl border border-[#E5C158]/35 object-cover shadow-sm"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-[15px] font-bold tracking-tight text-[#F4F6F5]">
                Mümin Pusulası
              </span>
              <span className="text-[11px] font-medium text-[#E5C158]">
                Namaz Vakitleri &amp; Kıble
              </span>
            </div>
          </Link>

          <nav aria-label="Ana Menü" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active =
                path === item.href ||
                (item.href === '/namaz-vakitleri' && path.startsWith('/namaz-vakitleri/'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-2 text-[13.5px] font-medium transition ${
                    active
                      ? 'bg-[#12241C] text-[#E5C158] ring-1 ring-[#E5C158]/30'
                      : 'text-[#B6C7BE] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-[#158058] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#199969] sm:hidden"
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>İndir</span>
            </a>

            <a
              href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-[#158058] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#199969] sm:inline-flex"
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Google Play’den İndir</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Menüyü Aç"
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0D1B15] text-[#F4F6F5] transition hover:border-[#E5C158]/35 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-white/10 bg-[#0D1B15] p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/00_app_icon_512x512.png"
                  alt="Mümin Pusulası"
                  width={34}
                  height={34}
                  className="h-8 w-8 rounded-lg border border-[#E5C158]/35"
                />
                <div className="leading-tight">
                  <div className="text-sm font-bold text-white">Mümin Pusulası</div>
                  <div className="text-[11px] text-[#E5C158]">Ücretsiz İbadet Rehberi</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Menüyü Kapat"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#12241C] text-[#B6C7BE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
              <Link
                href="/"
                className={`rounded-xl px-3.5 py-3 text-sm font-medium ${
                  path === '/' ? 'bg-[#12241C] text-[#E5C158]' : 'text-[#B6C7BE] hover:bg-white/[0.05]'
                }`}
              >
                Ana Sayfa
              </Link>
              {NAV_ITEMS.map((item) => {
                const active =
                  path === item.href ||
                  (item.href === '/namaz-vakitleri' && path.startsWith('/namaz-vakitleri/'));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-xl px-3.5 py-3 text-sm font-medium ${
                      active ? 'bg-[#12241C] text-[#E5C158]' : 'text-[#B6C7BE] hover:bg-white/[0.05]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/android-namaz-widgetlari"
                className={`rounded-xl px-3.5 py-3 text-sm font-medium ${
                  path === '/android-namaz-widgetlari'
                    ? 'bg-[#12241C] text-[#E5C158]'
                    : 'text-[#B6C7BE] hover:bg-white/[0.05]'
                }`}
              >
                Ana Ekran Kartları (Widget)
              </Link>
              <Link
                href="/ezan-alarmi-doze-mode"
                className={`rounded-xl px-3.5 py-3 text-sm font-medium ${
                  path === '/ezan-alarmi-doze-mode'
                    ? 'bg-[#12241C] text-[#E5C158]'
                    : 'text-[#B6C7BE] hover:bg-white/[0.05]'
                }`}
              >
                Sabah Ezanı Alarm Ayarları
              </Link>
            </nav>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-white/[0.08] pt-4">
              <a
                href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#158058] px-4 py-3 text-sm font-semibold text-white"
              >
                <Smartphone className="h-4 w-4" />
                <span>Google Play’den İndir</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1">{children}</div>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#040907] py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            <div className="space-y-3">
              <Link href="/" className="inline-flex items-center gap-3">
                <img
                  src="/images/00_app_icon_512x512.png"
                  alt="Mümin Pusulası"
                  width={34}
                  height={34}
                  className="h-8 w-8 rounded-lg border border-[#E5C158]/30"
                />
                <span className="text-base font-bold text-[#F4F6F5]">Mümin Pusulası</span>
              </Link>
              <p className="text-xs leading-relaxed text-[#8A9E94]">
                81 il için internetsiz namaz vakitleri, zamanında çalan ezan alarmları, hassas kıble pusulası ve ana ekran kartları sunan ücretsiz ibadet rehberi.
              </p>
              <p className="text-[11px] leading-relaxed text-[#657970]">
                Bağımsız bir uygulamadır; resmi kurumlarla kurumsal bağı bulunmaz.
              </p>
            </div>

            <div>
              <h4 className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
                İbadet Araçları
              </h4>
              <ul className="space-y-2.5 text-sm text-[#A5B8AE]">
                <li>
                  <Link href="/namaz-vakitleri" className="transition hover:text-white">
                    81 İl Namaz Vakitleri
                  </Link>
                </li>
                <li>
                  <Link href="/zikirmatik" className="transition hover:text-white">
                    Online Zikirmatik
                  </Link>
                </li>
                <li>
                  <Link href="/kible-acilari" className="transition hover:text-white">
                    81 İl Kıble Açıları
                  </Link>
                </li>
                <li>
                  <Link href="/dini-gunler" className="transition hover:text-white">
                    2026–2027 Dini Günler
                  </Link>
                </li>
                <li>
                  <Link href="/esmaul-husna" className="transition hover:text-white">
                    Esmâü’l-Hüsnâ (99 İsim)
                  </Link>
                </li>
                <li>
                  <Link href="/kaza-namazi-hesaplama" className="transition hover:text-white">
                    Kaza Namazı Hesaplama
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
                Uygulama &amp; Yardım
              </h4>
              <ul className="space-y-2.5 text-sm text-[#A5B8AE]">
                <li>
                  <Link href="/android-namaz-widgetlari" className="transition hover:text-white">
                    8 Ana Ekran Kartı (Widget)
                  </Link>
                </li>
                <li>
                  <Link href="/ezan-alarmi-doze-mode" className="transition hover:text-white">
                    Sabah Ezanı Alarm Ayarları
                  </Link>
                </li>
                <li>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <span>Google Play Mağaza Sayfası</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#E5C158]" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
                Gizlilik ve İletişim
              </h4>
              <ul className="space-y-2.5 text-sm text-[#A5B8AE]">
                <li>
                  <Link href="/privacy" className="inline-flex items-center gap-1.5 transition hover:text-white">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    <span>Gizlilik Politikası</span>
                  </Link>
                </li>
                <li>
                  <Link href="/kullanim-sartlari" className="inline-flex items-center gap-1.5 transition hover:text-white">
                    <FileText className="h-4 w-4 text-emerald-400" />
                    <span>Kullanım Şartları</span>
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:destek@muminpusulasi.com"
                    className="inline-flex items-center gap-1.5 text-[#E5C158] transition hover:text-[#f2d67c]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>destek@muminpusulasi.com</span>
                  </a>
                </li>
                <li className="text-xs text-[#657970]">Geliştirici: Mustafa Keskin (keskindev.com)</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#6E8278]">
            <span>© 2026 Mümin Pusulası. Tüm hakları saklıdır.</span>
            <span>Türkiye’nin 81 ili için ücretsiz ibadet rehberi</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
