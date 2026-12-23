import type { Metadata } from 'next';
import './web-sunum.css';
import SitePage from '../site';

export const metadata: Metadata = {
  title: 'Kocaelikart — Web Sunumu',
  description:
    'Kocaelikart ana sayfasının mevcut masaüstü ve mobil görünümlerinin yan yana sunumu.',
  robots: { index: false, follow: false },
};

export default function WebSunumPage() {
  return (
    <div className="ws-canvas">
      <header className="ws-header">
        <div>
          <span className="ws-header-kicker">KOCAELİKART · WEB ARAYÜZ SUNUMU</span>
          <h1>Kocaelikart Web Sunumu</h1>
          <p>
            Mevcut ana sayfanın masaüstü ve 390px mobil ekranlardaki gerçek görünümü.
          </p>
        </div>
        <span className="ws-header-author">Tasarım: Halil Anık</span>
      </header>

      <div className="ws-grid">
        <section aria-label="Masaüstü görünümü">
          <span className="ws-col-label">MASAÜSTÜ GÖRÜNÜMÜ (1440PX)</span>
          <div className="ws-desktop-frame">
            <SitePage page="home" />
          </div>
        </section>

        <section aria-label="Mobil görünüm">
          <span className="ws-col-label">MOBİL GÖRÜNÜM (390PX)</span>
          <div className="ws-mobile-frame">
            <iframe
              src="/"
              title="Kocaelikart Mobil Görünüm"
              className="ws-mobile-iframe"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
