import { Link } from "react-router";
import { CONTACT } from "../data/contact";
import { ReadingAssistantLayout } from "./ReadingAssistantLayout";

export function ReadingAssistantPrivacyPage() {
  return (
    <ReadingAssistantLayout>
      <title>Okuma Asistanı Gizlilik Politikası</title>
      <h1 className="section-title">Okuma Asistanı Gizlilik Politikası</h1>

      <p className="policy-updated">
        Son güncelleme: <time dateTime="2026-12-13">13 Aralık 2026</time>
      </p>

      <div className="privacy-sections">
        <section className="support-card">
          <h2>Görsellerden metin çıkarma</h2>
          <p>
            Fotoğraf çektiğinizde, galeriden bir görsel seçtiğinizde veya belge
            taradığınızda, uygulama bu görseli metin çıkarmak için kullanır.
            İşlem sırasında cihazınızda geçici görsel kopyaları oluşabilir.
            Belge tarama Android’de Google Play Hizmetleri, iOS’ta Apple’ın
            VisionKit teknolojisi üzerinden çalışır.
          </p>
          <p>
            Görselden metin çıkarma işlemi Google ML Kit ile cihazınızda
            yapılır. Google’ın açıklamasına göre ML Kit, bu işlemde kullanılan
            görselleri ve çıkarılan metni Google sunucularına göndermez.
          </p>
        </section>

        <section className="support-card">
          <h2>Teknik kullanım bilgileri</h2>
          <p>
            Google ML Kit, performansı ölçmek, hataları incelemek ve hizmeti
            iyileştirmek için cihaz modeli, işletim sistemi sürümü, işlem süresi
            ve hata kodları gibi teknik bilgileri Google’a iletebilir.
          </p>
        </section>

        <section className="support-card">
          <h2>Sesli okuma</h2>
          <p>
            Sesli okuma sırasında uygulama metni cihazınızda seçili sesli okuma
            hizmetine iletir. Bu hizmetin internet kullanımı, hizmet
            sağlayıcısına, seçtiğiniz sese ve cihaz ayarlarınıza bağlı olabilir.
          </p>
        </section>

        <section className="support-card">
          <h2>Kayıtları saklama ve silme</h2>
          <p>
            Kaydettiğiniz metinler, görseldeki satırların konum bilgileri,
            kategorileriniz, okuma konumunuz, ayraçlarınız ve tercihleriniz
            cihazınızda saklanır. Kayıtlı sayfaları ve belgeleri uygulama
            içinden silebilirsiniz.
          </p>
        </section>

        <section className="support-card">
          <h2>Yedekleme ve cihaz aktarımı</h2>
          <p>
            Cihaz ayarlarınıza bağlı olarak kayıtlarınız sistem yedeğine dahil
            edilebilir veya yeni cihazınıza aktarılabilir. Uygulamadan yedek
            alırken şifresiz veya parola ile şifrelenmiş bir dosya
            oluşturabilirsiniz. Dosyayı kaydettiğiniz konumu siz seçersiniz. Bu
            konum bir bulut klasörü de olabilir.
          </p>
          <p>
            Uygulamadan bir kaydı silmek, önceden dışa aktardığınız yedekleri
            silmez. Bu dosyaları kaydettiğiniz konumdan ayrı olarak
            silebilirsiniz. Telefonunuzun sistem yedekleme seçeneklerini cihaz
            ayarlarından kontrol edebilirsiniz.
          </p>
        </section>

        <section className="support-card">
          <h2>İletişim</h2>
          <p>
            Okuma Asistanı’nın geliştiricisi <strong>Emre Ekinci</strong>’dir.
            Gizlilikle ilgili sorularınız için{" "}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> üzerinden
            bize ulaşabilirsiniz. Destek için e-posta gönderirseniz, adresinizi
            ve mesajınızı talebinize yanıt vermek için kullanırız.
          </p>
          <p className="support-related-link">
            <Link to="/okuma-asistani/destek">Destek</Link>
          </p>
          <p className="support-related-link">
            <Link to="/okuma-asistani/kullanim-kosullari">
              Kullanım Koşulları
            </Link>
          </p>
        </section>
      </div>
    </ReadingAssistantLayout>
  );
}
