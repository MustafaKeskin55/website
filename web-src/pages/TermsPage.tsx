import type { ReactNode } from 'react';
import { ChevronRight, FileText, Mail } from 'lucide-react';
import { Link } from '../components/RouterContext';

const TERMS_EFFECTIVE_DATE = '1 Aralık 2026';
const CONTACT_EMAIL = 'destek@muminpusulasi.com';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 text-sm leading-relaxed text-[#A5B8AE] sm:p-6">
      <h2 className="text-lg font-bold text-white">{title}</h2>
      {children}
    </section>
  );
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#E5C158] underline-offset-2 hover:underline">
      {children}
    </a>
  );
}

export function TermsPage() {
  return (
    <main id="main-content">
      <section className="border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="İçerik Haritası" className="mb-4 flex items-center gap-2 text-xs text-[#8CA297]">
            <Link href="/" className="text-[#E5C158] hover:underline">Ana Sayfa</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page">Kullanım Şartları</span>
          </nav>

          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">Kullanım Şartları</h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">
            Bu şartlar, Mümin Pusulası mobil uygulamasını ("Uygulama") ve muminpusulasi.keskindev.com web sitesini kullanımınızı
            düzenler. Uygulamayı kullanarak bu şartları kabul etmiş olursunuz.
          </p>
          <p className="mt-3 text-xs font-semibold text-[#E5C158]">Yürürlük ve son güncelleme tarihi: {TERMS_EFFECTIVE_DATE}</p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <article className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
          <div className="rounded-2xl border border-[#E5C158]/30 bg-[#12241C] p-5 sm:p-6">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C158]">
              <FileText className="h-4 w-4" />
              <span>Özet</span>
            </div>
            <p className="text-sm leading-relaxed text-white">
              Mümin Pusulası ücretsiz bir ibadet yardımcısıdır. Kuran içerikleri Quran Foundation’dan sağlanır ve değiştirilmeden
              sunulur. Uygulamayı kişisel ve hukuka uygun amaçlarla kullanabilirsiniz.
            </p>
          </div>

          <Section title="1. Hizmetin Tanımı">
            <p>
              Mümin Pusulası; namaz vakitleri, ezan hatırlatmaları, kıble pusulası, zikirmatik, kaza namazı takibi, dini günler,
              Kuran-ı Kerim okuma ve çevrimiçi tilavet dinleme gibi özellikler sunan, Mümin Pusulası Ekibi (keskindev.com) tarafından
              geliştirilen bağımsız bir uygulamadır. Uygulama T.C. Diyanet İşleri Başkanlığı, Quran Foundation veya herhangi bir
              resmi kurumla kurumsal bağı olmayan, bağımsız bir çalışmadır.
            </p>
          </Section>

          <Section title="2. Hesap">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Bazı özellikler için Google hesabınızla giriş yapmanız gerekebilir. Hesabınızın güvenliğinden siz sorumlusunuz.</li>
              <li>Hesap özellikleri 13 yaşın altındaki çocuklara yönelik değildir.</li>
              <li>
                Hesabınızı ve verilerinizi dilediğiniz zaman silebilirsiniz; ayrıntılar için{' '}
                <Link href="/privacy" className="text-[#E5C158] hover:underline">Gizlilik Politikası</Link>’na bakın.
              </li>
            </ul>
          </Section>

          <Section title="3. Kuran İçeriği ve Kaynak Bilgisi">
            <p>
              Kuran-ı Kerim metni, mealler ve tilavet kayıtları <strong className="text-white">Quran Foundation</strong>{' '}
              (<Ext href="https://quran.com">Quran.com</Ext>) API’leri aracılığıyla, Quran Foundation’ın{' '}
              <Ext href="https://api-docs.quran.foundation/legal/developer-terms/">geliştirici şartlarına</Ext> uygun olarak
              sağlanır. Tilavetlerde kârilerin adları uygulama içinde belirtilir.
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Kuran metni hiçbir şekilde değiştirilmeden, aslına uygun olarak sunulur.</li>
              <li>
                Bu içerikler yalnızca Uygulama içinde kişisel kullanımınız içindir. İçeriklerin toplu olarak kopyalanması, veri seti
                hâline getirilmesi, satılması, yeniden dağıtılması veya yapay zekâ modeli eğitiminde kullanılması yasaktır.
              </li>
              <li>
                Ayet görsellerini veya kısa bölümleri kendi sosyal medya hesaplarınızda, bağlamını ve anlamını koruyarak
                paylaşabilirsiniz.
              </li>
              <li>
                Kuran içeriği nefret, aşırılık, yanlış bilgi veya uygunsuz içerikle birlikte ya da İslam’ı aşağılayan bir bağlamda
                kullanılamaz.
              </li>
            </ul>
          </Section>

          <Section title="4. Kabul Edilebilir Kullanım">
            <p>Uygulamayı kullanırken şunları yapmamayı kabul edersiniz:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Uygulamanın veya sunucularının güvenlik önlemlerini aşmaya, tersine mühendislik yapmaya veya içerik kazımaya çalışmak,</li>
              <li>Hizmeti aşırı yükleyecek otomatik istekler göndermek,</li>
              <li>Uygulamayı hukuka aykırı amaçlarla veya başkalarının haklarını ihlal edecek şekilde kullanmak.</li>
            </ul>
          </Section>

          <Section title="5. Bilgilerin Doğruluğu ve Sorumluluk Reddi">
            <p>
              Namaz vakitleri ve kıble yönü astronomik hesaplamalara ve cihazınızın sensörlerine dayanır; konum, cihaz ayarları ve
              hesaplama yöntemine göre küçük farklılıklar gösterebilir. Önemli durumlarda resmi kaynaklarla teyit edilmesi önerilir.
            </p>
            <p>
              Uygulama ve içerikleri "olduğu gibi" sunulur. Hizmetin kesintisiz veya hatasız olacağı garanti edilmez. Yürürlükteki
              mevzuatın izin verdiği ölçüde, Uygulamanın kullanımından doğabilecek dolaylı zararlardan sorumlu değiliz.
              Quran Foundation, Uygulamadan ve içeriklerin son kullanıcılar tarafından yorumlanmasından sorumlu değildir.
            </p>
          </Section>

          <Section title="6. Reklamlar ve Üçüncü Taraf Hizmetleri">
            <p>
              Uygulama ücretsizdir ve Google AdMob üzerinden reklam gösterebilir. Uygulama; Google, Cloudflare ve Quran Foundation
              gibi üçüncü taraf hizmetleri kullanır. Bu hizmetlerin kullanımı ilgili tarafların kendi şartlarına da tabidir.
            </p>
          </Section>

          <Section title="7. Fikri Mülkiyet">
            <p>
              Uygulamanın tasarımı, yazılımı, logosu ve özgün içerikleri Mümin Pusulası’na aittir. Kuran içerikleri üzerindeki haklar
              Quran Foundation’a ve ilgili hak sahiplerine (mütercimler, kâriler, kayıt sahipleri) aittir.
            </p>
          </Section>

          <Section title="8. Değişiklikler ve Sona Erme">
            <p>
              Bu şartlar ve Uygulamanın özellikleri zaman zaman güncellenebilir. Önemli değişiklikler uygulama içinde veya bu
              sayfada duyurulur ve yürürlük tarihi güncellenir. Şartları ihlal eden kullanıcıların erişimi kısıtlanabilir.
              Uygulamayı kaldırarak ve hesabınızın silinmesini talep ederek kullanımı istediğiniz zaman sonlandırabilirsiniz.
            </p>
          </Section>

          <Section title="9. Uygulanacak Hukuk">
            <p>Bu şartlar Türkiye Cumhuriyeti kanunlarına tabidir.</p>
          </Section>

          <section className="rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6">
            <h2 className="text-lg font-bold text-white">10. İletişim</h2>
            <p className="mt-2 text-sm text-[#A5B8AE]">Kullanım şartlarıyla ilgili sorularınız için:</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#E5C158]/40 bg-[#12241C] px-4 py-2.5 text-sm font-semibold text-[#E5C158] transition hover:border-[#E5C158]"
            >
              <Mail className="h-4 w-4" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </section>
        </article>
      </section>
    </main>
  );
}

