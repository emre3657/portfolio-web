import { Link } from "react-router";
import { CONTACT } from "../data/contact";
import { ReadingAssistantLayout } from "./ReadingAssistantLayout";

export function ReadingAssistantTermsPage() {
  return (
    <ReadingAssistantLayout>
      <title>Okuma Asistanı Kullanım Koşulları</title>
      <h1 className="section-title">Okuma Asistanı Kullanım Koşulları</h1>

      <p className="policy-updated">
        Son güncelleme: <time dateTime="2026-12-13">13 Aralık 2026</time>
      </p>

      <div className="privacy-sections">
        <section className="support-card">
          <h2>Uygulama hakkında</h2>
          <p>
            Okuma Asistanı, <strong>Emre Ekinci</strong> tarafından
            geliştirilen, görsellerden metin çıkarmanıza, metinlerinizi
            düzenlemenize, kaydetmenize ve sesli dinlemenize yardımcı olan bir
            uygulamadır.
          </p>
          <p>
            Uygulamayı mevcut sürümünde ücretsiz olarak ve kullanıcı hesabı
            oluşturmadan kullanabilirsiniz.
          </p>
        </section>

        <section className="support-card">
          <h2>Kullanım kuralları</h2>
          <p>
            Uygulamayı yürürlükteki yasalara ve başkalarının haklarına uygun
            şekilde kullanmalısınız. Uygulamaya eklediğiniz görsel ve metinleri
            kullanırken telif haklarına ve kişisel bilgilerin gizliliğine dikkat
            etmelisiniz.
          </p>
        </section>

        <section className="support-card">
          <h2>Metin çıkarma ve sesli okuma</h2>
          <p>
            Görsellerden çıkarılan metinlerde eksiklikler veya hatalar
            oluşabilir. Sesli okuma sırasında telaffuz hataları yaşanabilir.
            Sonuçlar görselin kalitesine, metnin yapısına ve cihazınızın
            özelliklerine bağlı olarak değişebilir.
          </p>
          <p>
            Önemli bilgileri kullanmadan önce orijinal metinle karşılaştırmanız
            önerilir.
          </p>
        </section>

        <section className="support-card">
          <h2>Kayıtlar ve yedekleme</h2>
          <p>
            Uygulamadaki kayıtlar cihazınızda saklanır. Cihaz değişikliği,
            uygulamanın kaldırılması veya teknik sorunlar nedeniyle
            kayıtlarınıza erişiminizi kaybedebilirsiniz. Önemli kayıtlarınızı
            düzenli olarak yedeklemeniz önerilir.
          </p>
          <p>
            Parola ile şifrelenmiş bir yedeğin parolasını unutmanız durumunda
            yedeği geri yükleyemezsiniz.
          </p>
        </section>

        <section className="support-card">
          <h2>Üçüncü taraf hizmetleri</h2>
          <p>
            Uygulama, metin çıkarma, belge tarama ve sesli okuma işlemlerinde
            Google ve Apple gibi hizmet sağlayıcılarının teknolojilerinden
            yararlanır. Bu özelliklerin kullanılabilirliği cihazınıza, işletim
            sistemi sürümüne ve ilgili hizmetlere bağlı olarak değişebilir.
          </p>
        </section>

        <section className="support-card">
          <h2>Güncellemeler</h2>
          <p>
            Uygulamanın özellikleri, uyumluluğu ve kullanım koşulları zaman
            içinde güncellenebilir. Güncel kullanım koşullarına bu sayfa
            üzerinden ulaşabilirsiniz.
          </p>
        </section>

        <section className="support-card">
          <h2>Kullanıcı hakları</h2>
          <p>
            Bu kullanım koşulları, yürürlükteki yasalar kapsamında sahip
            olduğunuz zorunlu tüketici haklarını sınırlandırmaz.
          </p>
        </section>

        <section className="support-card">
          <h2>İletişim</h2>
          <p>
            Kullanım koşullarıyla ilgili sorularınız için{" "}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> adresinden
            bize ulaşabilirsiniz.
          </p>
          <p className="support-related-link">
            <Link to="/okuma-asistani/destek">Destek</Link>
          </p>
          <p className="support-related-link">
            <Link to="/okuma-asistani/gizlilik">Gizlilik Politikası</Link>
          </p>
        </section>
      </div>
    </ReadingAssistantLayout>
  );
}
