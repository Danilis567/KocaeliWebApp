import React from 'react';
import './brand.css';

interface BrandIconSpec {
  id: string;
  label: string;
  paths: React.ReactNode;
}

const BRAND_ICONS: BrandIconSpec[] = [
  {
    id: 'tram',
    label: 'tram',
    paths: (
      <>
        <rect x="5" y="5" width="14" height="14" rx="3" />
        <path d="M5 12h14M9 2h6m-3 0v3M8 19l-2 3m10-3 2 3M8 16h1m6 0h1" />
      </>
    ),
  },
  {
    id: 'bus',
    label: 'bus',
    paths: (
      <>
        <rect x="5" y="3" width="14" height="16" rx="3" />
        <path d="M5 11h14M8 19v2m8-2v2M8 15h1m6 0h1" />
      </>
    ),
  },
  {
    id: 'bike',
    label: 'bike',
    paths: (
      <>
        <circle cx="5.5" cy="16.5" r="4.5" />
        <circle cx="18.5" cy="16.5" r="4.5" />
        <path d="m5.5 16.5 5-9 8 9m-13 0h9l-6-12H6m9-1h4l-2 4" />
      </>
    ),
  },
  {
    id: 'cup',
    label: 'cup',
    paths: (
      <>
        <path d="M4 8h13v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm13 1h2a3 3 0 0 1 0 6h-2M3 23h16M7 2v2m5-2v2" />
      </>
    ),
  },
  {
    id: 'qr',
    label: 'qr',
    paths: (
      <>
        <path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5" />
        <path d="M7 7h3v3H7zm7 0h3v3h-3zM7 14h3v3H7zm7 0h3v3h-3z" />
      </>
    ),
  },
  {
    id: 'wave',
    label: 'wave',
    paths: <path d="M7 9q3 3 0 6m5-10q7 7 0 14m5-18q11 11 0 22" />,
  },
  {
    id: 'wallet',
    label: 'wallet',
    paths: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="3" />
        <path d="M3 8V5l14-3v3m4 7h-7v5h7m-4-2.5h.01" />
      </>
    ),
  },
  {
    id: 'check',
    label: 'check',
    paths: <path d="m5 12 4 4L19 6" />,
  },
];

const LOGO_SHOWCASES = [
  {
    num: '01',
    fig: 'FIG. 01.1',
    cardClass: 'ds-card-white ds-span-4 ds-brand-showcase',
    tag: '01.A · AÇIK ZEMİN',
    badge: 'Varsayılan',
    inverse: false,
    footerLabel: 'Primary · Light Surface',
    footerHex: '#FFFFFF / #122D00',
  },
  {
    num: '02',
    fig: 'FIG. 01.2',
    cardClass: 'ds-card-lime ds-span-4 ds-brand-showcase',
    tag: '01.B · MARKA RENGİ',
    badge: 'Vurgu',
    inverse: false,
    footerLabel: 'Brand Accent · Lime #B5E000',
    footerHex: '#B5E000 / #122D00',
  },
  {
    num: '03',
    fig: 'FIG. 01.3',
    cardClass: 'ds-card-green ds-span-4 ds-brand-showcase',
    tag: '01.C · KOYU ZEMİN',
    badge: 'Ters Kontrast',
    inverse: true,
    footerLabel: 'Inverse · Deep Green #122D00',
    footerHex: '#122D00 / #FFFFFF',
  },
];

export function BrandSection() {
  return (
    <section className="ds-section" aria-labelledby="ds-brand-title">
      <div className="ds-section-head">
        <div className="ds-section-title-group">
          <span className="ds-section-num" aria-hidden="true">
            01
          </span>
          <div>
            <span className="eyebrow">BÖLÜM 01 · LOGO VE MARKA KULLANIMI</span>
            <h2 id="ds-brand-title">Logo, Sembol ve Yüzey Deseni</h2>
          </div>
        </div>
        <div className="ds-section-head-right">
          <p className="ds-section-desc">
            Kocaelikart logosunun açık ve koyu zemin kullanımları, uygulama ikonu, KOBİL
            sembolü ve 1.7px çizgi kalınlığına sahip sistem ikonları.
          </p>
        </div>
      </div>

      <div className="ds-bento">
        {/* 1. 3'lü Ana Logo Vitrini */}
        {LOGO_SHOWCASES.map((item) => (
          <article key={item.tag} className={item.cardClass}>
            <div className="ds-brand-showcase-top">
              <div className="ds-brand-top-left">
                <span className="ds-brand-num ds-mono">{item.num}</span>
                <span className="ds-label">{item.tag}</span>
              </div>
              <span className="ds-fig-tag ds-mono">{item.fig}</span>
            </div>

            <div className="ds-brand-stage">
              <div
                className={
                  item.inverse
                    ? 'ds-brand-wordmark ds-brand-wordmark-inverse'
                    : 'ds-brand-wordmark'
                }
                role="img"
                aria-label="Kocaelikart — Şehrin Dijital Cüzdanı logosu"
              >
                kocaeli<span>kart</span>
                <b className="ds-brand-sub">ŞEHRİN DİJİTAL CÜZDANI</b>
              </div>
            </div>

            <div className="ds-brand-showcase-foot">
              <span>{item.footerLabel} · {item.badge}</span>
              <span className="ds-brand-code">{item.footerHex}</span>
            </div>
          </article>
        ))}

        {/* 2. Isotipo / Logomark & Anatomi */}
        <article className="ds-card-white ds-span-7 ds-anatomy-card">
          <div className="ds-anatomy-head">
            <div>
              <span className="ds-label">01.D · UYGULAMA İKONU, GÜVENLİ ALAN VE SİSTEM İKONLARI</span>
              <h3>Sembol Yapısı ve İkon Çizgi Kuralları</h3>
            </div>
            <div className="ds-brand-head-meta">
              <span className="ds-fig-tag ds-mono">FIG. 01.4</span>
              <span className="ds-chip ds-mono">1.7PX STROKE · ROUND CAP</span>
            </div>
          </div>

          <div className="ds-anatomy-grid">
            {/* k. App Icon Specimen */}
            <div className="ds-anatomy-box">
              <div className="ds-anatomy-canvas">
                <span className="ds-anatomy-ratio">ORAN 1:1</span>
                <div className="ds-safezone-frame">
                  <span className="ds-safezone-tag">x = 12px</span>
                  <span className="ds-safezone-tag-side">x</span>
                  <div
                    className="ds-app-squircle"
                    role="img"
                    aria-label="Kocaelikart uygulama ikonu: k."
                  >
                    k.
                  </div>
                </div>
                <span className="ds-anatomy-dim">69×69px · r:17px</span>
              </div>
              <div className="ds-anatomy-meta">
                <strong>Uygulama İkonu (k.)</strong>
                <span>Manrope 800 · #B5E000 / #122D00</span>
              </div>
            </div>

            {/* KOBİL Geometric K Mark */}
            <div className="ds-anatomy-box">
              <div className="ds-anatomy-canvas">
                <span className="ds-anatomy-ratio">VIEWBOX 0 0 20 22</span>
                <div className="ds-kobil-stage">
                  <svg
                    className="ds-kobil-svg"
                    viewBox="0 0 20 22"
                    aria-hidden="true"
                  >
                    <path d="M3 3v16M16 3l-8 8 8 8" />
                  </svg>
                  <span className="ds-kobil-word">KOBİL</span>
                </div>
                <span className="ds-anatomy-dim">stroke-width: 3</span>
              </div>
              <div className="ds-anatomy-meta">
                <strong>KOBİL Geometrik K</strong>
                <span>M3 3v16M16 3l-8 8 8 8</span>
              </div>
            </div>
          </div>

          <div className="ds-icon-spec-wrap">
            <div className="ds-icon-spec-head">
              <span className="ds-label">KOCAELİKART İKON SETİ · 24×24 VIEWBOX</span>
              <span className="ds-brand-code">strokeWidth=&quot;1.7&quot; · strokeLinecap=&quot;round&quot;</span>
            </div>
            <div className="ds-icon-grid" role="list" aria-label="Temel Kocaelikart ikonları">
              {BRAND_ICONS.map((icon) => (
                <div key={icon.id} className="ds-icon-cell" role="listitem">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {icon.paths}
                  </svg>
                  <span>{icon.label}</span>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* 3. Marka Dokusu (Brand Pattern) */}
        <article className="ds-card-green ds-span-5 ds-pattern-card">
          <div className="ds-pattern-head">
            <div>
              <span className="ds-label">01.E · ARKA PLAN DESENİ</span>
              <h3>Halka ve Devre Çizgileri</h3>
            </div>
            <div className="ds-brand-head-meta">
              <span className="ds-fig-tag ds-mono">FIG. 01.5</span>
              <span className="ds-chip">Pattern System</span>
            </div>
          </div>

          <div className="ds-pattern-stage">
            <svg
              className="ds-pattern-circuits"
              viewBox="0 0 400 250"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              {Array.from({ length: 8 }, (_, i) => (
                <g key={i}>
                  <path
                    d={`M${210 + i * 20} -5v80l-40 55v130`}
                    fill="none"
                    stroke="#b5e000"
                    strokeWidth="1.2"
                  />
                  <circle cx={170 + i * 20} cy="190" r="3" fill="#7bc6f2" />
                </g>
              ))}
            </svg>

            <div className="ds-pattern-orbit" aria-hidden="true" />
            <div className="ds-pattern-orbit-inner" aria-hidden="true" />
            <div className="ds-pattern-orbit-outer" aria-hidden="true" />

            <div className="ds-pattern-swatch-row">
              <span className="ds-pattern-pill">
                <i className="ds-pattern-dot ds-pattern-dot-green" aria-hidden="true" />
                #122D00
              </span>
              <span className="ds-pattern-pill">
                <i className="ds-pattern-dot ds-pattern-dot-lime" aria-hidden="true" />
                #B5E000
              </span>
              <span className="ds-pattern-pill">
                <i className="ds-pattern-dot ds-pattern-dot-blue" aria-hidden="true" />
                #7BC6F2
              </span>
            </div>

            <div className="ds-pattern-seal-wrap">
              <p className="ds-pattern-caption">
                Fiziksel kartlarda kullanılan 23px dairesel halkalar ve dijital kartlardaki
                45° devre çizgilerinden oluşan arka plan deseni.
              </p>
            </div>
          </div>

          <div className="ds-pattern-foot">
            <span>Orbit Ring (23px) + Circuit Paths</span>
            <span className="ds-brand-code">M...v80l-40 55v130</span>
          </div>
        </article>
      </div>
    </section>
  );
}
