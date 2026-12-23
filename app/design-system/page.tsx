import type { Metadata } from 'next';
import './design-system.css';
import { BrandSection } from './_components/BrandSection';
import { TypographyColorSection } from './_components/TypographyColorSection';
import { FoundationsSection } from './_components/FoundationsSection';
import { ComponentsGallerySection } from './_components/ComponentsGallerySection';
import { AdvancedSpecsSection } from './_components/AdvancedSpecsSection';

export const metadata: Metadata = {
  title: 'Kocaelikart — Tasarım Sistemi & UI Dokümanı',
  description:
    'Kocaelikart web ve mobil arayüzleri için logo kuralları, tipografi, renk paleti, tasarım tokenları ve bileşen durumları.',
  robots: { index: false, follow: false },
};

export default function DesignSystemPage() {
  return (
    <div className="ds-page">
      <main className="ds-poster" id="main">
        <header className="ds-hero">
          <div className="ds-hero-top">
            <span className="eyebrow">
              KOCAELİKART · TASARIM SİSTEMİ &amp; BİLEŞEN DOKÜMANI
            </span>
            <span className="eyebrow">TASARIM · HALİL ANIK</span>
          </div>

          <div className="ds-hero-grid">
            <div>
              <h1>
                Kocaelikart <em>Tasarım</em> Sistemi.
              </h1>
              <p className="ds-hero-lead">
                Kocaelikart web ve mobil arayüzlerinde kullanılan logo kuralları, yazı
                tipi ölçeği, renk paleti, boşluk token&apos;ları ve bileşen durumları. Tüm
                tasarım ve geliştirme standartları tek sayfada belgelenir.
              </p>
            </div>
          </div>
        </header>

        <BrandSection />
        <TypographyColorSection />
        <FoundationsSection />
        <ComponentsGallerySection />
        <AdvancedSpecsSection />
      </main>
    </div>
  );
}
