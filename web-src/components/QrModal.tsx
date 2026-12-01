import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';

interface QrModalProps {
  open: boolean;
  onClose: () => void;
}

export function QrModal({ open, onClose }: QrModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-[#E5C158]/30 bg-[#0D1B15] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 id="qr-modal-title" className="text-lg font-semibold text-[#F4F6F5]">
              Telefona İndir
            </h3>
            <p className="text-xs text-[#94A89E]">Google Play • Ücretsiz Android Uygulaması</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#12241C] text-[#B6C7BE] transition hover:border-[#E5C158]/40 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mx-auto mb-5 w-48 rounded-2xl bg-white p-3 shadow-inner">
          <img
            src="/images/qr_playstore.png"
            alt="Mümin Pusulası Google Play QR Kodu"
            width={400}
            height={400}
            className="h-auto w-full rounded-lg"
          />
        </div>

        <p className="mb-5 text-center text-xs leading-relaxed text-[#94A89E]">
          Telefon kameranızla QR kodu okutarak Google Play mağaza sayfasına doğrudan ulaşabilirsiniz.
        </p>

        <div className="flex flex-col gap-2.5">
          <a
            href="https://play.google.com/store/apps/details?id=com.muminpusulasi.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#158058] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#199969]"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Google Play’de Aç</span>
          </a>
        </div>
      </div>
    </div>
  );
}

