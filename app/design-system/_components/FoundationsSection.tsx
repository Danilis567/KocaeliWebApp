import "./foundations.css";

interface SpacingToken {
  token: string;
  px: number;
  rem: string;
  usage: string;
  dark?: boolean;
}

interface RadiusToken {
  name: string;
  px: string;
  cssValue: string;
  usage: string;
  isPill?: boolean;
}

interface ElevationLevel {
  level: string;
  name: string;
  role: string;
  css: string;
  modifier: string;
}

const SPACING_TOKENS: SpacingToken[] = [
  { token: "--space-1", px: 4, rem: "0.25rem", usage: "İkon–etiket arası mikro boşluk" },
  { token: "--space-2", px: 8, rem: "0.5rem", usage: "Chip & kompakt bileşen içi" },
  { token: "--space-3", px: 12, rem: "0.75rem", usage: "Rozet, etiket & liste aralığı" },
  { token: "--space-4", px: 16, rem: "1rem", usage: "Form alanı & standart gap" },
  { token: "--space-5", px: 24, rem: "1.5rem", usage: "Şehir kartı iç padding", dark: true },
  { token: "--space-6", px: 32, rem: "2rem", usage: "Bento panel & blok boşluğu" },
  { token: "--space-7", px: 48, rem: "3rem", usage: "Bölüm içi dikey ritim" },
  { token: "--space-8", px: 64, rem: "4rem", usage: "Ana bölüm ve sayfa üstü boşluğu", dark: true },
];

const RADIUS_TOKENS: RadiusToken[] = [
  { name: "XS", px: "4px", cssValue: "4px", usage: "Küçük rozet & kod etiketi" },
  { name: "SM", px: "8px", cssValue: "8px", usage: "İkincil çip & tablo hücresi" },
  { name: "MD", px: "12px", cssValue: "12px", usage: "Controls (Buton & Input)" },
  { name: "LG", px: "18px", cssValue: "18px", usage: "City Card & mobil panel" },
  { name: "XL", px: "22px", cssValue: "22px", usage: "Bento Panel & ana kart" },
  { name: "Full", px: "9999px", cssValue: "9999px", usage: "Pill, rozet & avatar", isPill: true },
];

const ELEVATION_LEVELS: ElevationLevel[] = [
  {
    level: "L0",
    name: "Level 0 · Flat",
    role: "Kenarlıklı düz yüzey",
    css: "border: 1px solid #cbd2bd",
    modifier: "ds-fd-elev-item--0",
  },
  {
    level: "L1",
    name: "Level 1 · Subtle Card",
    role: "Standart kart ve liste",
    css: "box-shadow: 0 2px 8px rgba(18, 45, 0, 0.04)",
    modifier: "ds-fd-elev-item--1",
  },
  {
    level: "L2",
    name: "Level 2 · Dropdown / Menu",
    role: "Açılır menü ve liste gölgesi",
    css: "box-shadow: 0 12px 30px rgba(18, 45, 0, 0.08)",
    modifier: "ds-fd-elev-item--2",
  },
  {
    level: "L3",
    name: "Level 3 · Floating Card",
    role: "Öne çıkan kart ve mobil önizleme",
    css: "box-shadow: 0 18px 40px rgba(18, 45, 0, 0.14)",
    modifier: "ds-fd-elev-item--3",
  },
  {
    level: "L4",
    name: "Level 4 · Modal Dialog",
    role: "Modal pencere ve üst katman",
    css: "box-shadow: 0 30px 100px rgba(0, 0, 0, 0.2)",
    modifier: "ds-fd-elev-item--4",
  },
];

const GRID_COLUMNS = Array.from({ length: 12 }, (_, index) =>
  String(index + 1).padStart(2, "0")
);

export function FoundationsSection() {
  return (
    <section className="ds-section" aria-labelledby="ds-foundations-title">
      <div className="ds-section-head">
        <div className="ds-section-title-group">
          <span className="ds-section-num" aria-hidden="true">
            04
          </span>
          <div>
            <span className="eyebrow">BÖLÜM 04 · TASARIM TEMELLERİ</span>
            <h2 id="ds-foundations-title">Boşluk, Derinlik, Köşe &amp; Grid</h2>
          </div>
        </div>
        <div className="ds-section-head-right">
          <p className="ds-section-desc">
            4px katları üzerine kurulu boşluk ölçeği, bileşen boyutuna göre köşe
            yarıçapları, 5 seviyeli gölge sistemi ve 12 kolonlu sayfa ızgarası.
          </p>
        </div>
      </div>

      <div className="ds-bento">
        {/* 1. Spacing (Boşluk) Sistemi */}
        <article className="ds-card-white ds-span-6">
          <div className="ds-fd-card-head">
            <div>
              <span className="ds-label">04.1 · SPACING SCALE</span>
              <h3 className="ds-fd-card-title">Boşluk (Spacing) Sistemi</h3>
              <p className="ds-fd-card-sub">
                4px temel birim üzerine kurulu 8 adımlı boşluk ölçeği.
              </p>
            </div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <span className="ds-fig-tag ds-mono">FIG. 04.1</span>
              <span className="ds-chip">Base: 4px (0.25rem)</span>
            </div>
          </div>

          <div className="ds-fd-space-list" role="list" aria-label="Boşluk ölçeği">
            {SPACING_TOKENS.map((item) => {
              const widthPercent = (item.px / 64) * 100;
              return (
                <div className="ds-fd-space-row" role="listitem" key={item.token}>
                  <span className="ds-fd-space-token">{item.token}</span>
                  <span className="ds-fd-space-px">{item.px}px</span>
                  <span className="ds-fd-space-rem">{item.rem}</span>
                  <div className="ds-fd-space-track" aria-hidden="true">
                    <div
                      className={`ds-fd-space-bar${
                        item.dark ? " ds-fd-space-bar--dark" : ""
                      }`}
                      style={{ width: `${widthPercent}%` }}
                    />
                  </div>
                  <span className="ds-fd-space-note">{item.usage}</span>
                </div>
              );
            })}
          </div>
        </article>

        {/* 2. Border Radius (Köşe Yuvarlaklığı) */}
        <article className="ds-card ds-span-6">
          <div className="ds-fd-card-head">
            <div>
              <span className="ds-label">04.2 · BORDER RADIUS</span>
              <h3 className="ds-fd-card-title">Köşe Yuvarlaklığı</h3>
              <p className="ds-fd-card-sub">
                Bileşen boyutuna ve iç içe yerleşime göre belirlenen 6 köşe yarıçapı değeri.
              </p>
            </div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <span className="ds-fig-tag ds-mono">FIG. 04.2</span>
              <span className="ds-chip">6 Token · XS–Full</span>
            </div>
          </div>

          <div className="ds-fd-radius-grid">
            {RADIUS_TOKENS.map((item) => (
              <div className="ds-fd-radius-item" key={item.name}>
                <div className="ds-fd-radius-stage">
                  <div
                    className={`ds-fd-radius-box${
                      item.isPill ? " ds-fd-radius-box--pill" : ""
                    }`}
                    style={{ borderRadius: item.cssValue }}
                  >
                    {item.px}
                  </div>
                </div>
                <div className="ds-fd-radius-meta">
                  <div className="ds-fd-radius-name">
                    <span>{item.name}</span>
                    <code>{item.px}</code>
                  </div>
                  <span className="ds-fd-radius-usage">{item.usage}</span>
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* 3. Elevation (Gölge & Yüzey Derinliği) */}
        <article className="ds-card ds-span-5">
          <div className="ds-fd-card-head">
            <div>
              <span className="ds-label">04.3 · ELEVATION</span>
              <h3 className="ds-fd-card-title">Gölge &amp; Yüzey Derinliği</h3>
              <p className="ds-fd-card-sub">
                Düz kenarlıklı yüzeyden modal pencereye kadar 5 gölge seviyesi.
              </p>
            </div>
            <span className="ds-fig-tag ds-mono">FIG. 04.3</span>
          </div>

          <div className="ds-fd-elev-list">
            {ELEVATION_LEVELS.map((item) => (
              <div className={`ds-fd-elev-item ${item.modifier}`} key={item.level}>
                <div className="ds-fd-elev-badge">{item.level}</div>
                <div className="ds-fd-elev-body">
                  <div className="ds-fd-elev-title">
                    <span>{item.name}</span>
                    <span className="ds-fd-elev-role">{item.role}</span>
                  </div>
                  <code className="ds-fd-elev-css">{item.css}</code>
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* 4. 12-Kolon Grid & Breakpoints */}
        <article className="ds-card-white ds-span-7">
          <div className="ds-fd-card-head">
            <div>
              <span className="ds-label">04.4 · LAYOUT &amp; BREAKPOINTS</span>
              <h3 className="ds-fd-card-title">12-Kolon Grid &amp; Kırılım Noktaları</h3>
              <p className="ds-fd-card-sub">
                Maksimum 1280px genişlikte, 18px kolon aralığına sahip 12 kolonlu sayfa düzeni.
              </p>
            </div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <span className="ds-fig-tag ds-mono">FIG. 04.4</span>
              <span className="ds-chip">max-width: 1280px · gap: 18px</span>
            </div>
          </div>

          <div className="ds-fd-grid-diagram" aria-label="12 kolonlu grid şeması">
            <div className="ds-fd-grid-ruler">
              <span>12 Kolon (repeat(12, minmax(0, 1fr)))</span>
              <span className="ds-fd-mono">gutter: 18px</span>
            </div>

            <div className="ds-fd-grid-cols">
              {GRID_COLUMNS.map((col, idx) => (
                <div className="ds-fd-grid-col" key={col}>
                  <span>{col}</span>
                  {idx < 11 ? (
                    <span className="ds-fd-grid-gutter-tag">18</span>
                  ) : (
                    <span className="ds-fd-grid-gutter-tag">px</span>
                  )}
                </div>
              ))}
            </div>

            <div className="ds-fd-grid-sample-spans" aria-hidden="true">
              <div className="ds-fd-span-bar ds-fd-span-bar--5">.ds-span-5 (5 Kolon)</div>
              <div className="ds-fd-span-bar ds-fd-span-bar--7">.ds-span-7 (7 Kolon)</div>
            </div>
          </div>

          <div className="ds-fd-bp-grid">
            {/* Mobile */}
            <div className="ds-fd-bp-card">
              <div className="ds-fd-bp-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                  <line x1="10.5" y1="18" x2="13.5" y2="18" />
                </svg>
              </div>
              <div>
                <div className="ds-fd-bp-name">Mobile</div>
                <div className="ds-fd-bp-range">&lt;= 760px · 1 col</div>
              </div>
              <div className="ds-fd-bp-meta">
                Tek kolon yerleşim, 16px kenar boşluğu ve 18px kart köşe yarıçapı.
              </div>
            </div>

            {/* Tablet */}
            <div className="ds-fd-bp-card">
              <div className="ds-fd-bp-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="18" rx="2.5" />
                  <circle cx="12" cy="17.5" r="0.8" fill="currentColor" />
                </svg>
              </div>
              <div>
                <div className="ds-fd-bp-name">Tablet</div>
                <div className="ds-fd-bp-range">761px–1100px · 6 col</div>
              </div>
              <div className="ds-fd-bp-meta">
                6 kolonlu düzen; span-6 tam genişlik, span-3 yarım genişlik kaplar.
              </div>
            </div>

            {/* Desktop */}
            <div className="ds-fd-bp-card ds-fd-bp-card--active">
              <div className="ds-fd-bp-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2.5" y="4" width="19" height="13" rx="2" />
                  <line x1="8" y1="20" x2="16" y2="20" />
                  <line x1="12" y1="17" x2="12" y2="20" />
                </svg>
              </div>
              <div>
                <div className="ds-fd-bp-name">Desktop</div>
                <div className="ds-fd-bp-range">&gt;= 1101px · 12 col · max 1280px</div>
              </div>
              <div className="ds-fd-bp-meta">
                12 kolonlu tam masaüstü düzeni ve 18px sabit kolon aralığı.
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
