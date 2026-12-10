import { Link } from "react-router";
import { CONTACT } from "../data/contact";
import { FooterSection } from "./home/footer-section/FooterSection";
import "./ReadingAssistantSupportPage.css";

export function ReadingAssistantSupportPage() {
  return (
    <div className="support-page" lang="tr">
      <title>Okuma Asistanı Destek</title>
      <header className="support-header">
        <div className="logo">
          <Link to="/">Emre Ekinci</Link>
        </div>
        <Link className="support-home-link" to="/">
          Ana sayfa
        </Link>
      </header>

      <main className="support-main">
        <div className="container support-container">
          <h1 className="section-title">Okuma Asistanı Destek</h1>
          <p className="support-intro">
            Okuma Asistanı, sayfaları tarayarak metne dönüştürmenize ve metni
            sesli dinlemenize yardımcı olan bir uygulamadır.
          </p>

          <div className="support-grid">
            <section className="support-card">
              <h2>Tarama</h2>
              <p>
                Sayfayı iyi aydınlatın, kamerayı sabit tutun ve metnin tamamının
                görüntüye sığdığından emin olun. Kamera açılmıyorsa cihazınızın
                uygulama izinlerini kontrol edin.
              </p>
            </section>
            <section className="support-card">
              <h2>Metin çıkarma</h2>
              <p>
                Metin eksik veya hatalıysa daha net bir görüntüyle tekrar
                deneyin; gölgelerden ve bulanıklıktan kaçının.
              </p>
            </section>
            <section className="support-card">
              <h2>Sesli okuma</h2>
              <p>
                Ses duymuyorsanız cihazınızın ses seviyesini ve metin okuma
                ayarlarını kontrol edin. Gerekirse uygulamayı yeniden başlatın.
              </p>
            </section>
          </div>

          <section className="support-contact">
            <h2>Sorun mu yaşıyorsunuz?</h2>
            <p>
              Sorunu kısaca açıklayarak cihaz modelinizi, işletim sistemi
              sürümünüzü ve uygulama sürümünü e-postanıza yazın.
            </p>
            <a className="btn support-email" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </section>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
