import React from 'react';
import './advanced-specs.css';

interface DontUsageItem {
  id: string;
  title: string;
  desc: string;
  wordClass: string;
  previewClass?: string;
}

interface WcagPair {
  fg: string;
  bg: string;
  ratio: string;
  level: string;
  inverseBadge?: boolean;
}

interface TokenGroup {
  category: string;
  tokens: { name: string; value: string; swatch: string }[];
}

const DONT_USAGES: DontUsageItem[] = [
  {
    id: 'skew',
    title: 'Eğme / Döndürme',
    desc: 'Kelime işareti açılı veya italik eğimli kullanılmaz.',
    wordClass: 'ds-adv-dont-word ds-adv-dont-word--skew',
  },
  {
    id: 'color',
    title: 'Yanlış Renk',
    desc: 'Palet dışı veya marka kimliğine aykırı renk atanmaz.',
    wordClass: 'ds-adv-dont-word ds-adv-dont-word--color',
  },
  {
    id: 'contrast',
    title: 'Düşük Kontrast',
    desc: 'Zemin ile yeterli kontrastı olmayan tonlar seçilmez.',
    wordClass: 'ds-adv-dont-word ds-adv-dont-word--contrast',
    previewClass: 'ds-adv-dont-preview ds-adv-dont-preview--low-contrast',
  },
  {
    id: 'stretch',
    title: 'Sündürme (Oran Bozma)',
    desc: 'Yatay veya dikey ölçekleme ile oran bozulmaz.',
    wordClass: 'ds-adv-dont-word ds-adv-dont-word--stretch',
  },
];

const WCAG_PAIRS: WcagPair[] = [
  { fg: '#122D00', bg: '#FFFFFF', ratio: '15.1:1', level: 'AAA' },
  { fg: '#122D00', bg: '#B5E000', ratio: '10.8:1', level: 'AAA' },
  { fg: '#122D00', bg: '#ECEFCE', ratio: '13.2:1', level: 'AAA' },
  { fg: '#FFFFFF', bg: '#122D00', ratio: '15.1:1', level: 'AAA', inverseBadge: true },
  { fg: '#122D00', bg: '#7BC6F2', ratio: '8.9:1', level: 'AAA' },
  { fg: '#65715C', bg: '#FFFFFF', ratio: '4.9:1', level: 'AA Pass' },
];

const TOKEN_TREE: TokenGroup[] = [
  {
    category: 'Surface',
    tokens: [
      { name: '--ui-surface', value: '#f5f7ec', swatch: '#f5f7ec' },
      { name: '--beige', value: '#ecefce', swatch: '#ecefce' },
    ],
  },
  {
    category: 'Text',
    tokens: [
      { name: '--green', value: '#122d00', swatch: '#122d00' },
      { name: '--muted', value: '#65715c', swatch: '#65715c' },
    ],
  },
  {
    category: 'Accent',
    tokens: [
      { name: '--lime', value: '#b5e000', swatch: '#b5e000' },
      { name: '--blue', value: '#7bc6f2', swatch: '#7bc6f2' },
      { name: '--yellow', value: '#fadd56', swatch: '#fadd56' },
    ],
  },
  {
    category: 'Border / Focus',
    tokens: [
      { name: '--ui-border', value: '#cbd2bd', swatch: '#cbd2bd' },
      { name: '--ui-focus', value: '#4788c0', swatch: '#4788c0' },
    ],
  },
];

const KEYLINE_GRID_INDICES = Array.from({ length: 23 }, (_, i) => i + 1);

export function AdvancedSpecsSection() {
  return (
    <section className="ds-section" aria-labelledby="ds-advanced-title">
      <div className="ds-section-head">
        <div className="ds-section-title-group">
          <span className="ds-section-num" aria-hidden="true">
            06
          </span>
          <div>
            <span className="eyebrow">BÖLÜM 06 · TEKNİK KURALLAR VE TOKENLAR</span>
            <h2 id="ds-advanced-title">Logo Kuralları, Ölçüler ve Tokenlar</h2>
          </div>
        </div>
        <div className="ds-section-head-right">
          <p className="ds-section-desc">
            Logo koruma alanı ve hatalı kullanımlar, 24×24px ikon ızgarası, bileşen iç
            ölçüleri, WCAG kontrast değerleri, animasyon eğrileri ve uygulama örnekleri.
          </p>
        </div>
      </div>

      <div className="ds-bento">
        {/* 1. Logo Clearspace & Don'ts */}
        <article className="ds-card-white ds-span-7">
          <div className="ds-adv-head-row">
            <span className="ds-label">06.A · LOGO KORUMA ALANI VE HATALI KULLANIMLAR</span>
            <span className="ds-fig-tag ds-mono">FIG. 06.1</span>
          </div>
          <h3 className="ds-adv-title">Güvenli Alan (1x) ve Hatalı Kullanım Kuralları</h3>
          <p className="ds-adv-sub">
            Logonun dört kenarında en az &ldquo;k&rdquo; harfi gövde yüksekliği (1x) kadar
            boşluk bırakılır. Oran, açı ve renk kontrastı değiştirilmez.
          </p>

          <div className="ds-adv-clearspace-stage">
            <div className="ds-adv-clearspace-box" role="img" aria-label="Kocaelikart 1x koruma alanı şeması">
              <span className="ds-adv-x-marker ds-adv-x-top">1x</span>
              <span className="ds-adv-x-marker ds-adv-x-bottom">1x</span>
              <span className="ds-adv-x-marker ds-adv-x-left">1x</span>
              <span className="ds-adv-x-marker ds-adv-x-right">1x</span>

              <div className="ds-adv-wordmark">
                kocaeli<span>kart</span>
              </div>
              <span className="ds-adv-x-guide">x = &ldquo;k&rdquo; gövde yüksekliği</span>
            </div>
          </div>

          <div className="ds-adv-donts-grid">
            {DONT_USAGES.map((item) => (
              <div key={item.id} className="ds-adv-dont-card">
                <div className={item.previewClass ?? 'ds-adv-dont-preview'}>
                  <span className="ds-adv-dont-badge" aria-label="Yasaklı kullanım">
                    ✕
                  </span>
                  <span className={item.wordClass}>
                    kocaeli<span>kart</span>
                  </span>
                </div>
                <div>
                  <div className="ds-adv-dont-title">{item.title}</div>
                  <p className="ds-adv-dont-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* 2. İkonografi & Çizgi Anatomisi */}
        <article className="ds-card ds-span-5">
          <div className="ds-adv-head-row">
            <span className="ds-label">06.B · İKONOGRAFİ &amp; ÇİZGİ ANATOMİSİ</span>
            <span className="ds-fig-tag ds-mono">FIG. 06.2</span>
          </div>
          <h3 className="ds-adv-title">24×24px Keyline Izgara &amp; Tram İkonu</h3>
          <p className="ds-adv-sub">
            Tüm sistem ikonları 24×24px ızgarada, kenarlardan 2px boşluk bırakılarak yuvarlak
            uç ve köşe birleşimiyle çizilir.
          </p>

          <div className="ds-adv-icon-stage">
            <svg
              className="ds-adv-keyline-svg"
              viewBox="0 0 24 24"
              role="img"
              aria-label="24x24 keyline ızgara üzerinde Kocaelikart tramvay ikonu"
            >
              {/* Unit gridlines */}
              {KEYLINE_GRID_INDICES.map((pos) => (
                <React.Fragment key={pos}>
                  <line x1={pos} y1="0" x2={pos} y2="24" stroke="#cbd2bd" strokeWidth="0.08" />
                  <line x1="0" y1={pos} x2="24" y2={pos} stroke="#cbd2bd" strokeWidth="0.08" />
                </React.Fragment>
              ))}

              {/* Outer border */}
              <rect x="0.1" y="0.1" width="23.8" height="23.8" fill="none" stroke="#9ea88e" strokeWidth="0.15" />

              {/* 2px Safe padding box */}
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                fill="none"
                stroke="#4788c0"
                strokeWidth="0.16"
                strokeDasharray="0.5 0.4"
              />

              {/* Keyline circle & diagonals */}
              <circle cx="12" cy="12" r="9" fill="none" stroke="#4788c0" strokeWidth="0.14" opacity="0.45" />
              <line x1="0" y1="0" x2="24" y2="24" stroke="#4788c0" strokeWidth="0.12" opacity="0.35" />
              <line x1="24" y1="0" x2="0" y2="24" stroke="#4788c0" strokeWidth="0.12" opacity="0.35" />

              {/* Tram icon */}
              <g
                fill="none"
                stroke="#122d00"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="5" y="5" width="14" height="14" rx="3" />
                <path d="M5 12h14M9 2h6m-3 0v3M8 19l-2 3m10-3 2 3M8 16h1m6 0h1" />
              </g>
            </svg>

            <div className="ds-adv-icon-specs">
              <div className="ds-adv-spec-tag">
                <strong>24×24px ViewBox</strong>
                <span>Birim ızgara standardı</span>
              </div>
              <div className="ds-adv-spec-tag">
                <strong>1.7px / 2px Stroke</strong>
                <span>Sabit çizgi kalınlığı</span>
              </div>
              <div className="ds-adv-spec-tag">
                <strong>Round Cap &amp; Join</strong>
                <span>Yumuşak köşe birleşimi</span>
              </div>
              <div className="ds-adv-spec-tag">
                <strong>2px Safe Padding</strong>
                <span>Aktif alan: 20×20px</span>
              </div>
            </div>
          </div>
        </article>

        {/* 3. Component X-Ray / Blueprint */}
        <article className="ds-card-white ds-span-7">
          <div className="ds-adv-head-row">
            <span className="ds-label">06.C · BİLEŞEN X-RAY / BLUEPRINT</span>
            <span className="ds-fig-tag ds-mono">FIG. 06.3</span>
          </div>
          <h3 className="ds-adv-title">Tarife Kartı İç Ölçüleri</h3>
          <p className="ds-adv-sub">
            Kart içi dolgu (padding), elemanlar arası boşluk (gap), köşe yarıçapı ve yazı tipi
            token&apos;larının yerleşimi.
          </p>

          <div className="ds-adv-xray-stage">
            <span className="ds-adv-callout ds-adv-callout--pink ds-adv-callout-pad">
              24px padding (--space-5)
            </span>
            <span className="ds-adv-callout ds-adv-callout--blue ds-adv-callout-radius">
              radius: 18px (--radius-lg)
            </span>

            <div className="ds-adv-xray-card">
              <div className="ds-adv-xray-pad-left" aria-hidden="true" />
              <div className="ds-adv-xray-pad-top" aria-hidden="true" />

              <div className="ds-adv-xray-head">
                <span className="ds-adv-xray-chip">TARİFE · TAM</span>
                <span className="ds-mono" style={{ fontSize: '10px', color: '#1d4ed8' }}>
                  16px / 800
                </span>
              </div>

              <div className="ds-adv-xray-gap-band" aria-hidden="true">
                <span className="ds-mono" style={{ fontSize: '8.5px', color: '#9d174d', fontWeight: 700 }}>
                  12px gap
                </span>
              </div>

              <div className="ds-adv-xray-title">Kocaelikart Tam</div>

              <div className="ds-adv-xray-meta">
                <span>Biniş Ücreti · ₺ 20,00</span>
                <span className="ds-mono" style={{ fontSize: '9.5px', color: '#1d4ed8' }}>
                  --green #122D00
                </span>
              </div>

              <div className="ds-adv-xray-cta">Kartı Cüzdana Ekle</div>
            </div>

            <span className="ds-adv-callout ds-adv-callout--blue ds-adv-callout-type">
              Manrope 800 · -0.055em
            </span>
            <span className="ds-adv-callout ds-adv-callout--pink ds-adv-callout-gap">
              12px gap (--space-3)
            </span>
          </div>

          <div className="ds-adv-xray-tokens">
            <div className="ds-adv-xray-token">
              --space-5
              <span>24px iç dolgu</span>
            </div>
            <div className="ds-adv-xray-token">
              --space-3
              <span>12px dikey gap</span>
            </div>
            <div className="ds-adv-xray-token">
              radius: 18px
              <span>Kart dış köşe</span>
            </div>
            <div className="ds-adv-xray-token">
              Manrope 800
              <span>Başlık ağırlığı</span>
            </div>
          </div>
        </article>

        {/* 4. WCAG Erişilebilirlik & Kontrast Rozetleri */}
        <article className="ds-card ds-span-5">
          <div className="ds-adv-head-row">
            <span className="ds-label">06.D · WCAG ERİŞİLEBİLİRLİK &amp; KONTRAST</span>
            <span className="ds-fig-tag ds-mono">FIG. 06.4</span>
          </div>
          <h3 className="ds-adv-title">Renk Çifti Kontrast Doğrulaması</h3>
          <p className="ds-adv-sub">
            Metin ve yüzey eşleşmeleri WCAG 2.1 AA (≥ 4.5:1) ve AAA (≥ 7.0:1) eşiklerine
            göre doğrulanmıştır.
          </p>

          <div className="ds-adv-wcag-grid">
            {WCAG_PAIRS.map((pair) => (
              <div
                key={`${pair.fg}-${pair.bg}`}
                className="ds-adv-wcag-tile"
                style={{ backgroundColor: pair.bg, color: pair.fg }}
              >
                <div className="ds-adv-wcag-top">
                  <span className="ds-adv-wcag-sample">Aa</span>
                  <span
                    className={
                      pair.inverseBadge
                        ? 'ds-adv-wcag-badge ds-adv-wcag-badge--inverse'
                        : 'ds-adv-wcag-badge'
                    }
                  >
                    {pair.ratio} · {pair.level}
                  </span>
                </div>
                <div className="ds-adv-wcag-hex">
                  {pair.fg} / {pair.bg}
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* 5. Design Tokens & Motion Curves (Statik SVG) */}
        <article className="ds-card-white ds-span-6">
          <div className="ds-adv-head-row">
            <span className="ds-label">06.E · DESIGN TOKENS &amp; HAREKET EĞRİLERİ</span>
            <span className="ds-fig-tag ds-mono">FIG. 06.5</span>
          </div>
          <h3 className="ds-adv-title">CSS Token Ağacı &amp; Cubic-Bezier Eğrileri</h3>
          <p className="ds-adv-sub">
            CSS kök değişkenleri (:root) ve arayüz geçişlerinde kullanılan iki temel animasyon
            eğrisi.
          </p>

          <div className="ds-adv-token-tree" aria-label="CSS Root Token Ağacı">
            <div className="ds-adv-tree-root">:root</div>
            <div className="ds-adv-tree-group">
              {TOKEN_TREE.map((group) => (
                <div key={group.category} style={{ marginBottom: '4px' }}>
                  <div className="ds-adv-tree-cat">├── {group.category}</div>
                  <div className="ds-adv-tree-group">
                    {group.tokens.map((t) => (
                      <div key={t.name} className="ds-adv-tree-row">
                        <span
                          className="ds-adv-swatch-dot"
                          style={{ backgroundColor: t.swatch }}
                          aria-hidden="true"
                        />
                        <span>{t.name}:</span>
                        <span className="ds-adv-tree-val">{t.value};</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ds-adv-curves-grid">
            {/* Curve 1: 150ms Fast — cubic-bezier(0.2, 0, 0, 1) */}
            <div className="ds-adv-curve-card">
              <svg
                className="ds-adv-curve-svg"
                viewBox="0 0 140 100"
                role="img"
                aria-label="150ms Fast cubic-bezier(0.2, 0, 0, 1) grafiği"
              >
                {/* Plot box: x 20..120, y 18..82 */}
                <line x1="20" y1="82" x2="120" y2="82" stroke="#9ea88e" strokeWidth="1" />
                <line x1="20" y1="18" x2="20" y2="82" stroke="#9ea88e" strokeWidth="1" />
                <line x1="20" y1="18" x2="120" y2="18" stroke="#dde3d1" strokeWidth="0.8" strokeDasharray="3 3" />
                <line x1="120" y1="18" x2="120" y2="82" stroke="#dde3d1" strokeWidth="0.8" strokeDasharray="3 3" />
                {/* Linear reference */}
                <line x1="20" y1="82" x2="120" y2="18" stroke="#cbd2bd" strokeWidth="1" strokeDasharray="2 3" />
                {/* Control handles */}
                <line x1="20" y1="82" x2="40" y2="82" stroke="#4788c0" strokeWidth="1.2" strokeDasharray="2 2" />
                <line x1="120" y1="18" x2="20" y2="18" stroke="#4788c0" strokeWidth="1.2" strokeDasharray="2 2" />
                {/* Bezier Curve */}
                <path d="M 20 82 C 40 82, 20 18, 120 18" fill="none" stroke="#122d00" strokeWidth="2.4" strokeLinecap="round" />
                {/* Control & anchor points */}
                <circle cx="40" cy="82" r="3" fill="#4788c0" />
                <circle cx="20" cy="18" r="3" fill="#4788c0" />
                <circle cx="20" cy="82" r="3.2" fill="#b5e000" stroke="#122d00" strokeWidth="1.2" />
                <circle cx="120" cy="18" r="3.2" fill="#b5e000" stroke="#122d00" strokeWidth="1.2" />
              </svg>
              <div>
                <div className="ds-adv-curve-title">150ms Fast</div>
                <div className="ds-adv-curve-fn">cubic-bezier(0.2, 0, 0, 1)</div>
              </div>
            </div>

            {/* Curve 2: 300ms Smooth — cubic-bezier(0.22, 1, 0.36, 1) */}
            <div className="ds-adv-curve-card">
              <svg
                className="ds-adv-curve-svg"
                viewBox="0 0 140 100"
                role="img"
                aria-label="300ms Smooth cubic-bezier(0.22, 1, 0.36, 1) grafiği"
              >
                <line x1="20" y1="82" x2="120" y2="82" stroke="#9ea88e" strokeWidth="1" />
                <line x1="20" y1="18" x2="20" y2="82" stroke="#9ea88e" strokeWidth="1" />
                <line x1="20" y1="18" x2="120" y2="18" stroke="#dde3d1" strokeWidth="0.8" strokeDasharray="3 3" />
                <line x1="120" y1="18" x2="120" y2="82" stroke="#dde3d1" strokeWidth="0.8" strokeDasharray="3 3" />
                <line x1="20" y1="82" x2="120" y2="18" stroke="#cbd2bd" strokeWidth="1" strokeDasharray="2 3" />
                {/* Control handles */}
                <line x1="20" y1="82" x2="42" y2="18" stroke="#4788c0" strokeWidth="1.2" strokeDasharray="2 2" />
                <line x1="120" y1="18" x2="56" y2="18" stroke="#4788c0" strokeWidth="1.2" strokeDasharray="2 2" />
                {/* Bezier Curve */}
                <path d="M 20 82 C 42 18, 56 18, 120 18" fill="none" stroke="#122d00" strokeWidth="2.4" strokeLinecap="round" />
                {/* Control & anchor points */}
                <circle cx="42" cy="18" r="3" fill="#4788c0" />
                <circle cx="56" cy="18" r="3" fill="#4788c0" />
                <circle cx="20" cy="82" r="3.2" fill="#b5e000" stroke="#122d00" strokeWidth="1.2" />
                <circle cx="120" cy="18" r="3.2" fill="#b5e000" stroke="#122d00" strokeWidth="1.2" />
              </svg>
              <div>
                <div className="ds-adv-curve-title">300ms Smooth</div>
                <div className="ds-adv-curve-fn">cubic-bezier(0.22, 1, 0.36, 1)</div>
              </div>
            </div>
          </div>
        </article>

        {/* 6. Marka Uygulama Vitrini (Brand in Use) */}
        <article className="ds-card ds-span-6">
          <div className="ds-adv-head-row">
            <span className="ds-label">06.F · UYGULAMA ÖRNEKLERİ</span>
            <span className="ds-fig-tag ds-mono">FIG. 06.6</span>
          </div>
          <h3 className="ds-adv-title">Fiziksel ve Dijital Kullanım Örnekleri</h3>
          <p className="ds-adv-sub">
            Açık hava afişi, mobil cüzdan ekranı ve KOBİS bisiklet duraklarında tipografi ve
            renk kullanımı.
          </p>

          <div className="ds-adv-showcase-grid">
            {/* 1. OOH Transit Poster */}
            <div className="ds-adv-poster-mini ds-adv-poster-mini--ooh">
              <span className="ds-adv-mini-eyebrow">OOH · TRAMVAY &amp; VAPUR</span>
              <div className="ds-adv-ooh-headline">
                İlk tramvaydan <span>son vapura.</span>
              </div>
              <div className="ds-adv-ooh-foot">
                <span>kocaelikart</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="5" y="5" width="14" height="14" rx="3" />
                  <path d="M5 12h14M9 2h6m-3 0v3M8 19l-2 3m10-3 2 3M8 16h1m6 0h1" />
                </svg>
              </div>
            </div>

            {/* 2. Mobile Wallet Cutout */}
            <div className="ds-adv-poster-mini ds-adv-poster-mini--wallet">
              <span className="ds-adv-mini-eyebrow">MOBİL CÜZDAN</span>
              <div className="ds-adv-wallet-box">
                <small>Güncel Bakiye</small>
                <strong>₺ 412,50</strong>
              </div>
              <div className="ds-adv-wallet-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5" />
                  <path d="M7 7h3v3H7zm7 0h3v3h-3zM7 14h3v3H7zm7 0h3v3h-3z" />
                </svg>
                <span>QR ile Geç</span>
              </div>
            </div>

            {/* 3. KOBİS City Poster */}
            <div className="ds-adv-poster-mini ds-adv-poster-mini--kobis">
              <span className="ds-adv-mini-eyebrow">KOBİS · ŞEHİR AFİŞİ</span>
              <div className="ds-adv-kobis-headline">Kısa yolları bisikletle tamamla.</div>
              <div className="ds-adv-kobis-foot">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="5.5" cy="16.5" r="4.5" />
                  <circle cx="18.5" cy="16.5" r="4.5" />
                  <path d="m5.5 16.5 5-9 8 9m-13 0h9l-6-12H6m9-1h4l-2 4" />
                </svg>
                <span className="ds-adv-kobis-tag">74 İSTASYON</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
