import { useEffect, type ReactNode } from "react";
import { Link } from "react-router";
import { FooterSection } from "./home/footer-section/FooterSection";
import "./ReadingAssistantSupportPage.css";

export function ReadingAssistantLayout({ children }: { children: ReactNode }) {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <div className="support-page" lang="tr">
      <header className="support-header">
        <div className="logo">
          <Link to="/">Emre Ekinci</Link>
        </div>
        <Link className="support-home-link" to="/">
          Ana sayfa
        </Link>
      </header>
      <main className="support-main">
        <div className="container support-container">{children}</div>
      </main>
      <FooterSection />
    </div>
  );
}
