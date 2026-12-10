import { Link } from "react-router";
import { CONTACT } from "../data/contact";
import { ReadingAssistantLayout } from "./ReadingAssistantLayout";

export function ReadingAssistantPrivacyPage() {
  return (
    <ReadingAssistantLayout>
      <title>Okuma Asistanı Gizlilik Politikası</title>
      <h1 className="section-title">Okuma Asistanı Gizlilik Politikası</h1>
      <div className="privacy-sections">
        <section className="support-card">
          <h2>Görseller ve cihazda işleme</h2>
          <p>
            Kamera, galeri ve belge tarayıcıdan alınan görseller metin çıkarmak
            için kullanılır. İşlem sırasında geçici kopyalar oluşabilir. Metin
            çıkarma işlemi Google ML Kit kullanılarak cihazda gerçekleştirilir.
            Belge tarama Android'de Google Play Hizmetleri, iOS'ta VisionKit
            üzerinden çalışır. Sesli okuma için okunacak metin cihazın seçili
            seslendirme motoruna iletilir.
          </p>
        </section>
        <section className="support-card">
          <h2>SDK ve hizmet sağlayıcıları</h2>
          <p>
            Google’ın açıklamasına göre ML Kit, işlediği görselleri veya
            çıkardığı metni Google sunucularına göndermez. Google, ML Kit’in
            performans ve kullanım ölçümlerini tanılama, bakım ve iyileştirme
            amacıyla işleyebilir. Seslendirme motorunun ağ kullanımı, seçilen
            motora ve cihaz ayarlarına bağlı olabilir.
          </p>
        </section>
        <section className="support-card">
          <h2>Cihazda saklanan bilgiler</h2>
          <p>
            Kaydedilen metin, OCR satır bilgileri, kategoriler, okuma konumu,
            ayraçlar ve tercihler cihazda saklanır. Kayıtlarınızı uygulamadan
            silebilirsiniz.
          </p>
        </section>
        <section className="support-card">
          <h2>Yedekleme ve cihaz aktarımı</h2>
          <p>
            Sistem yedekleme ve cihaz aktarımı, cihaz ayarlarına bağlı olarak
            kayıtlarınızı içerebilir. Uygulamadan dışa aktarılan yedek şifresiz
            JSON veya isteğe bağlı parolalı bir dosya olabilir. Yedek dosyasını
            bir bulut klasörüne kaydedebilirsiniz. Uygulamadaki bir kaydı
            silmek, önceden dışa aktarılan yedek kopyalarını silmez.
          </p>
        </section>
        <section className="support-card">
          <h2>İletişim</h2>
          <p>
            Gizlilikle ilgili sorularınız için{" "}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> adresine
            ulaşabilirsiniz.
          </p>
          <p className="support-related-link">
            <Link to="/okuma-asistani/destek">Okuma Asistanı Destek</Link>
          </p>
        </section>
      </div>
    </ReadingAssistantLayout>
  );
}
