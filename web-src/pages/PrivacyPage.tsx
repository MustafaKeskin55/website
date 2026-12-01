import type { ReactNode } from 'react';
import { ChevronRight, Mail, ShieldCheck } from 'lucide-react';
import { Link } from '../components/RouterContext';

export const PRIVACY_EFFECTIVE_DATE = '1 Aralık 2026';
const CONTACT_EMAIL = 'destek@muminpusulasi.com';

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className="scroll-mt-24 space-y-3 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 text-sm leading-relaxed text-[#A5B8AE] sm:p-6"
    >
      <h2 className="text-lg font-bold text-white">{title}</h2>
      {children}
    </section>
  );
}

function Sub({ children }: { children: ReactNode }) {
  return <h3 className="pt-1 text-sm font-bold text-[#E5C158]">{children}</h3>;
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#E5C158] underline-offset-2 hover:underline">
      {children}
    </a>
  );
}

const DATA_ROWS: Array<[string, string, string]> = [
  [
    'Google hesap bilgileri',
    'Google ile giriş yaptığınızda e-posta adresiniz, adınız, profil fotoğrafı bağlantınız ve Google hesap kimliğiniz.',
    'Hesabınızı oluşturmak, oturum açmanızı sağlamak ve hoş geldin e-postası göndermek.',
  ],
  [
    'Teknik hesap bilgileri',
    'Uygulama sürümü, cihaz modeli, uygulama dili, ülke kodu (bağlantınızdan tahmin edilir, IP adresiniz saklanmaz), ilk/son giriş tarihi ve giriş sayısı.',
    'Uyumluluk sorunlarını gidermek, uygulamayı doğru dilde sunmak ve hizmeti iyileştirmek.',
  ],
  [
    'Anonim kullanım olayları',
    'Rastgele üretilmiş bir kurulum kimliği, açılan ekran/olay adı, uygulama sürümü ve giriş yapılıp yapılmadığı bilgisi. Ad, e-posta veya konum içermez.',
    'Hangi ekranların kullanıldığını ve hataların nerede oluştuğunu anlamak.',
  ],
  [
    'Yalnızca cihazınızda kalan veriler',
    'Konum, kıble yönü, kaza namazı çetelesi, zikirmatik sayaçları ve uygulama tercihleri.',
    'Namaz vakitlerini, kıbleyi ve ibadet takibini göstermek. Bu veriler sunucularımıza gönderilmez.',
  ],
  [
    'Reklam verileri',
    'Google AdMob, reklam göstermek için cihazınızın reklam kimliğini ve teknik bilgileri işleyebilir.',
    'Uygulamanın ücretsiz kalmasını sağlayan reklamları göstermek (Google’ın politikalarına tabidir).',
  ],
];

export function PrivacyPage() {
  return (
    <main id="main-content">
      <section className="border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="İçerik Haritası" className="mb-4 flex items-center gap-2 text-xs text-[#8CA297]">
            <Link href="/" className="text-[#E5C158] hover:underline">Ana Sayfa</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page">Gizlilik Politikası</span>
          </nav>

          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Gizlilik Politikası ve Veri Güvenliği
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base">
            Mümin Pusulası (keskindev.com) olarak kullanıcılarımızın gizliliğine önem veriyoruz. Bu politika, Uygulamanın hangi
            bilgileri topladığını, bunları neden ve nasıl kullandığını, nasıl koruduğunu ve haklarınızı açıklar.
          </p>
          <p className="mt-3 text-xs font-semibold text-[#E5C158]">
            Yürürlük ve son güncelleme tarihi: {PRIVACY_EFFECTIVE_DATE}
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <article className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
          <div className="rounded-2xl border border-[#E5C158]/30 bg-[#12241C] p-5 sm:p-6">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C158]">
              <ShieldCheck className="h-4 w-4" />
              <span>Temel İlke</span>
            </div>
            <p className="text-sm leading-relaxed text-white">
              Yalnızca hizmeti sunmak için gereken en az veri toplanır. Konumunuz, kaza çeteleniz ve zikir sayaçlarınız yalnızca
              kendi cihazınızda saklanır. Verileriniz satılmaz ve reklam profili oluşturmak için kullanılmaz.
            </p>
          </div>

          <Section title="1. Kapsam ve Quran Foundation API Kullanımı">
            <p>
              Mümin Pusulası, Mümin Pusulası Ekibi (keskindev.com) tarafından geliştirilen bağımsız bir uygulamadır ("biz").
              Uygulama; Kuran-ı Kerim metni, mealler ve tilavet (ses) kayıtları için <strong className="text-white">Quran
              Foundation API’lerini</strong> kullanır. Bu içerikler Quran Foundation’ın{' '}
              <Ext href="https://quran.com">Quran.com</Ext> ve <Ext href="https://quranreflect.com">QuranReflect</Ext>{' '}
              ekosisteminden, Quran Foundation’ın geliştirici şartlarına uygun olarak sağlanır.
            </p>
            <p>
              Mümin Pusulası, Quran Foundation’ın resmi bir uygulaması değildir. Kuran metni ve ilgili bilgiler, kullanıcılardan
              hiçbir kişisel veri toplanmadan ve Quran Foundation’a kişisel veri gönderilmeden alınır. Tilavetler dinlenirken ses,
              doğrudan Quran Foundation ses sunucularından akış olarak oynatılır. Bu bağlantı sırasında, her internet bağlantısında
              olduğu gibi IP adresiniz ilgili sunucuya teknik olarak iletilir.
            </p>
            <p>
              Uygulama şu anda Quran ID (Quran Foundation hesabı) ile giriş, yer imi, not veya okuma geçmişi gibi Quran Foundation
              kullanıcı verilerini kullanmamaktadır. Bu özellikler ileride eklenirse bu politika güncellenecek ve sizden ayrıca
              izin istenecektir.
            </p>
          </Section>

          <Section title="2. Toplanan Bilgiler ve Amaçları">
            <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
              <table className="w-full min-w-[560px] text-left text-xs sm:text-sm">
                <thead className="bg-[#12241C] text-white">
                  <tr>
                    <th className="p-3 font-semibold">Veri türü</th>
                    <th className="p-3 font-semibold">Ne toplanır</th>
                    <th className="p-3 font-semibold">Amaç</th>
                  </tr>
                </thead>
                <tbody>
                  {DATA_ROWS.map(([type, what, why]) => (
                    <tr key={type} className="border-t border-white/[0.06] align-top">
                      <td className="p-3 font-semibold text-white">{type}</td>
                      <td className="p-3">{what}</td>
                      <td className="p-3">{why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Hukuki dayanak: Hesap bilgileri sözleşmenin ifası (hizmetin sunulması); teknik ve anonim kullanım verileri hizmetin
              güvenliği ve iyileştirilmesi kapsamındaki meşru menfaat; reklam verileri ise cihazınızdaki tercihlere ve ilgili
              mevzuata (KVKK, GDPR) uygun olarak işlenir.
            </p>

            <Sub>Yasak kullanımlar ve taahhütler</Sub>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Hiçbir kullanıcı verisi reklam profili oluşturmak için kullanılmaz.</li>
              <li>
                Kullanıcı verileri ve Quran Foundation’dan gelen veriler satılmaz, veri madenciliğine konu edilmez ve burada
                belirtilen özellikler dışında bir amaçla kullanılmaz.
              </li>
              <li>
                Kullanıcıların oluşturduğu içerikler (ör. notlar, düşünceler), kullanıcının önceden verdiği açık ve özel izin
                olmadan yapay zekâ modellerinin eğitiminde kullanılmaz. Quran Foundation içeriği hiçbir şekilde yapay zekâ modeli
                eğitimi için kullanılmaz.
              </li>
            </ul>

            <Sub>Hassas veriler (dini inanca ilişkin bilgiler)</Sub>
            <p>
              Dini inanca ilişkin veriler KVKK ve GDPR başta olmak üzere birçok mevzuatta "özel nitelikli / hassas kişisel veri"
              sayılır ve daha güçlü korumaya tabidir. Kaza namazı çetelesi, zikir sayaçları gibi ibadetle ilgili kayıtlarınız
              yalnızca cihazınızda tutulur ve sunucularımıza aktarılmaz. İleride bu tür bir veriyi sunucuda işlememiz gerekirse,
              kullanım şartlarından ayrı olarak, işaretlenmemiş bir onay kutusu gibi açık ve belirli bir eyleminizle alınan açık
              rızanız olmadan işlemeyeceğiz.
            </p>
          </Section>

          <Section title="3. Uygulama İzinlerinin Amacı">
            <ul className="list-disc space-y-1.5 pl-5">
              <li><strong className="text-white">Konum İzni:</strong> Namaz vakitlerini ve kıble yönünü bulunduğunuz yere göre hesaplamak için cihaz içinde kullanılır, dışarıya aktarılmaz. İzin vermeden şehrinizi elle seçebilirsiniz.</li>
              <li><strong className="text-white">Bildirim İzni:</strong> Ezan vakitlerinde ve vakit öncesi hatırlatmalarda uyarı göstermek için.</li>
              <li><strong className="text-white">Zamanında Alarm İzni:</strong> Telefon kilitliyken dahi ezan alarmlarının tam dakikasında çalması için.</li>
              <li><strong className="text-white">Titreşim İzni:</strong> Ezan uyarısı, kıble hizası ve zikir çekiminde hafif titreşim için.</li>
              <li><strong className="text-white">Sessiz Mod İzni (Akıllı Cami Modu):</strong> Yalnızca siz açtığınızda namaz süresince telefonu sessize alıp sonra eski hâline döndürmek için.</li>
              <li><strong className="text-white">İnternet:</strong> Hesap girişi, içerik güncellemeleri, Kuran metni/meal ve çevrimiçi tilavet dinleme için.</li>
            </ul>
            <p>Uygulama mikrofon, kamera, rehber, SMS veya fotoğraf galerisi gibi ilgisiz izinleri istemez.</p>
          </Section>

          <Section title="4. Veri Paylaşımı ve Hizmet Sağlayıcılar">
            <p>Verileriniz yalnızca hizmetin sunulması için aşağıdaki hizmet sağlayıcılar (alt işleyenler) tarafından işlenir:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-white">Cloudflare, Inc.</strong>: Barındırma, sunucu ve veritabanı (hesap bilgileri).{' '}
                <Ext href="https://www.cloudflare.com/privacypolicy/">Gizlilik politikası</Ext>
              </li>
              <li>
                <strong className="text-white">Google LLC</strong>: Google ile giriş, Google Play ve AdMob reklamları.{' '}
                <Ext href="https://policies.google.com/privacy">Gizlilik politikası</Ext>
              </li>
              <li>
                <strong className="text-white">Resend</strong>: Hoş geldin e-postalarının gönderimi (e-posta adresi ve ad).{' '}
                <Ext href="https://resend.com/legal/privacy-policy">Gizlilik politikası</Ext>
              </li>
              <li>
                <strong className="text-white">Quran Foundation</strong>: Kuran metni, meal ve tilavet içeriklerinin sağlanması
                (kişisel veri gönderilmez).{' '}
                <Ext href="https://quran.foundation/privacy">Gizlilik politikası</Ext>
              </li>
            </ul>
            <p>
              Bu hizmet sağlayıcıların her biriyle, verilerinizi korumalarını zorunlu kılan veri işleme şartları (DPA)
              kapsamında çalışılmaktadır. Üçüncü tarafların İslami içerik ilkelerine saygı göstermesi gerekir; Kuran ve Kuran
              metninin kötüye kullanılması, değiştirilmesi veya yanlış temsil edilmesi yasaktır. Verileriniz yasal zorunluluk
              olmadıkça başka hiçbir üçüncü kişiyle paylaşılmaz.
            </p>
          </Section>

          <Section title="5. Veri Güvenliği">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Uygulama ile sunucularımız arasındaki tüm iletişim TLS 1.2+ ile şifrelenir.</li>
              <li>Sunucudaki veriler, barındırma sağlayıcımızın altyapısında bekleme hâlinde şifrelenmiş olarak saklanır (encryption-at-rest).</li>
              <li>Verilere erişim, en az yetki ilkesine göre yalnızca yetkili ekibimizle sınırlıdır.</li>
              <li>API anahtarları ve gizli anahtarlar uygulamanın içine gömülmez, yalnızca sunucuda saklanır; yılda en az bir kez ve herhangi bir sızıntı şüphesinde yenilenir.</li>
              <li>Bir güvenlik ihlali veya yetkisiz erişim öğrenildiği andan itibaren 24 saat içinde müdahale ve bildirim süreci başlatılır; durum Quran Foundation verileriyle ilgiliyse Quran Foundation’a 24 saat içinde bildirilir.</li>
            </ul>
            <p>
              Bu uygulama, Quran Foundation geliştirici politikalarındaki Güvenlik Kuralı 6.9 (Security Rule 6.9) gerekliliklerine
              uyar.
            </p>
          </Section>

          <Section id="veri-silme" title="6. Haklarınız ve Verilerinizin Silinmesi">
            <p>KVKK’nın 11. maddesi ve GDPR kapsamında şu haklara sahipsiniz:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Hakkınızda veri işlenip işlenmediğini öğrenme ve verilerinizin bir kopyasını isteme,</li>
              <li>Yanlış veya eksik verilerin düzeltilmesini isteme,</li>
              <li>Verilerinizin ve hesabınızın silinmesini isteme,</li>
              <li>İşlemeye itiraz etme ve verdiğiniz izinleri geri alma.</li>
            </ul>
            <Sub>Hesabımı ve verilerimi sil</Sub>
            <p>
              Hesabınızın ve sunucumuzdaki tüm verilerinizin silinmesi için, giriş yaptığınız Google e-posta adresinden{' '}
              <a href={`mailto:${CONTACT_EMAIL}?subject=Hesap%20ve%20Veri%20Silme%20Talebi`} className="text-[#E5C158] hover:underline">
                {CONTACT_EMAIL}
              </a>{' '}
              adresine "Hesap ve Veri Silme Talebi" konulu bir e-posta göndermeniz yeterlidir. Cihazınızdaki veriler uygulamayı
              kaldırdığınızda veya uygulama verilerini temizlediğinizde silinir.
            </p>
            <Sub>Erişim izinlerini geri alma</Sub>
            <p>
              Google hesabınızın Uygulamaya verdiği erişimi{' '}
              <Ext href="https://myaccount.google.com/connections">Google hesap bağlantıları</Ext> sayfasından kaldırabilirsiniz.
              Uygulamaya ileride Quran ID ile giriş eklenirse, verdiğiniz yetkiyi uygulama içinden çıkış yaparak veya Quran
              Foundation OAuth iptal uç noktası (<Ext href="https://oauth2.quran.foundation/oauth2/revoke">https://oauth2.quran.foundation/oauth2/revoke</Ext>)
              üzerinden iptal edebilirsiniz.
            </p>
          </Section>

          <Section title="7. Saklama Süresi">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Hesap bilgileriniz yalnızca hesabınız aktif olduğu sürece saklanır.</li>
              <li>Silme talebinizden itibaren en geç 30 gün içinde verileriniz kalıcı olarak silinir.</li>
              <li>Yedeklerde bulunan kopyalar en geç 90 gün içinde temizlenir.</li>
              <li>Quran Foundation hesabınızı silerseniz, Uygulamada o hesaba bağlı tüm veriler (ör. notlar, yer imleri) de silinir.</li>
              <li>Anonim kullanım olayları kişiyle ilişkilendirilemez ve istatistik amacıyla saklanır.</li>
            </ul>
          </Section>

          <Section title="8. Çocukların Gizliliği">
            <p>
              Uygulamanın hesap özellikleri 13 yaşın altındaki çocuklara yönelik değildir. 13 yaşından küçük olduğu tespit edilen
              kullanıcıların kaydı engellenir ve bu kullanıcılara ait veriler silinir. Ebeveynlerin, çocuklarının uygulamayı
              kullanımını gözetmeleri önerilir; çocuğunuzun veri paylaştığını düşünüyorsanız aşağıdaki e-posta adresinden
              iletişime geçebilirsiniz.
            </p>
          </Section>

          <Section title="9. Yurt Dışına Veri Aktarımı">
            <p>
              Hizmet sağlayıcılarımız (Cloudflare, Google, Resend) verileri bulunduğunuz ülke dışındaki sunucularda işleyebilir.
              Bu aktarımlar için AB Standart Sözleşme Maddeleri (SCC) veya eşdeğer yasal güvenceler kullanılır ve veriler GDPR
              standartlarında korunur. Kullanıcılarımızın bulunduğu ülkelerdeki veri koruma ve aktarım mevzuatına (Türkiye’de KVKK
              m. 9 dahil) uymak bizim sorumluluğumuzdadır.
            </p>
          </Section>

          <Section title="10. Reklam Şeffaflığı ve Bağımsızlık Bildirimi">
            <p>
              Mümin Pusulası ücretsiz bir uygulamadır; geliştirme giderlerini karşılamak için Google Play standartlarına uygun
              reklamlar gösterebilir.
            </p>
            <p>
              Mümin Pusulası bağımsız bir çalışmadır; T.C. Diyanet İşleri Başkanlığı, Quran Foundation veya herhangi bir resmi
              kurumla kurumsal bağı bulunmaz.
            </p>
          </Section>

          <Section title="11. Politika Değişiklikleri">
            <p>
              Bu politika zaman zaman güncellenebilir. Önemli değişiklikler uygulama içi bildirim veya banner ile ve
              gerektiğinde e-posta ile duyurulur. Her güncellemede sayfanın üstündeki yürürlük tarihi yenilenir.
            </p>
          </Section>

          <section className="rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6">
            <h2 className="text-lg font-bold text-white">12. İletişim</h2>
            <p className="mt-2 text-sm text-[#A5B8AE]">
              Gizlilikle ilgili soru ve talepleriniz için ekibimize e-posta gönderebilirsiniz. Tüm başvurulara en geç 30 gün
              içinde yanıt veririz. Veri sorumlusu: Mümin Pusulası Ekibi (keskindev.com).
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#E5C158]/40 bg-[#12241C] px-4 py-2.5 text-sm font-semibold text-[#E5C158] transition hover:border-[#E5C158]"
            >
              <Mail className="h-4 w-4" />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <p className="mt-4 text-xs text-[#8CA297]">
              Ayrıca bkz. <Link href="/kullanim-sartlari" className="text-[#E5C158] hover:underline">Kullanım Şartları</Link>
            </p>
          </section>
        </article>
      </section>
    </main>
  );
}
