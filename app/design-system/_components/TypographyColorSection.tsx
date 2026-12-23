import './type-color.css';

type ScaleItem = {
  token: string;
  sample: string;
  className: string;
  spec: string;
};

type WeightItem = {
  name: string;
  weight: number;
  className: string;
};

type SwatchItem = {
  category: string;
  token: string;
  name: string;
  hex: string;
  rgb: string;
  ratio: string;
  role: string;
  cardClass: string;
  isDark?: boolean;
};

type SemanticItem = {
  key: string;
  label: string;
  hex: string;
  bgHex: string;
  rgb: string;
  usage: string;
  className: string;
  icon: 'success' | 'warning' | 'error' | 'info';
};

const SYMBOLS = ['₺', '!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '—', '·', '/', '↗'];

const SCALE_ITEMS: ScaleItem[] = [
  {
    token: 'H1 · Hero',
    sample: 'Şehrin kartı',
    className: 'ds-scale-h1',
    spec: '76px / 4.75rem · 800 · -0.055em',
  },
  {
    token: 'H2 · Bölüm',
    sample: 'Tarifeler ve kartlar',
    className: 'ds-scale-h2',
    spec: '42px / 2.625rem · 800 · -0.045em',
  },
  {
    token: 'H3 · Kart',
    sample: 'Temassız bakiye yükleme',
    className: 'ds-scale-h3',
    spec: '24px / 1.5rem · 800 · -0.04em',
  },
  {
    token: 'H4 · Alt Başlık',
    sample: 'Kocaelikart Mobil Uygulama',
    className: 'ds-scale-h4',
    spec: '19px / 1.1875rem · 750 · -0.03em',
  },
  {
    token: 'Body 1',
    sample: 'Otobüs, tramvay, vapur ve bisiklet duraklarında tek kartla biniş.',
    className: 'ds-scale-body1',
    spec: '15px / 0.9375rem · 400/500 · 1.75',
  },
  {
    token: 'Body 2',
    sample: 'Kart bakiyenizi NFC ile sorgulayın ve online bakiye yükleyin.',
    className: 'ds-scale-body2',
    spec: '13px / 0.8125rem · 500 · 1.70',
  },
  {
    token: 'Caption / Eyebrow',
    sample: 'KOCAELİ BÜYÜKŞEHİR · TOPLU TAŞIMA KART SİSTEMİ',
    className: 'ds-scale-caption',
    spec: '10px / 0.625rem · 800 · +1.6px',
  },
];

const WEIGHT_LADDER: WeightItem[] = [
  { name: 'Light', weight: 300, className: 'ds-weight-300' },
  { name: 'Regular', weight: 400, className: 'ds-weight-400' },
  { name: 'Medium', weight: 500, className: 'ds-weight-500' },
  { name: 'SemiBold', weight: 600, className: 'ds-weight-600' },
  { name: 'Bold', weight: 700, className: 'ds-weight-700' },
  { name: 'ExtraBold', weight: 800, className: 'ds-weight-800' },
];

const SWATCHES: SwatchItem[] = [
  {
    category: 'Primary',
    token: '--green',
    name: 'Deep Green',
    hex: '#122D00',
    rgb: 'RGB(18, 45, 0)',
    ratio: '%35',
    role: '%35 · Ana metin, birincil buton ve koyu arka planlar',
    cardClass: 'ds-swatch-green',
    isDark: true,
  },
  {
    category: 'Primary',
    token: '--lime',
    name: 'Lime',
    hex: '#B5E000',
    rgb: 'RGB(181, 224, 0)',
    ratio: '%20',
    role: '%20 · Birincil vurgu, Tam Kart zemini ve ikincil buton',
    cardClass: 'ds-swatch-lime',
  },
  {
    category: 'Accent',
    token: '--blue',
    name: 'Sky Blue',
    hex: '#7BC6F2',
    rgb: 'RGB(123, 198, 242)',
    ratio: '%15',
    role: '%15 · 65+ Kart zemini ve bilgilendirme vurgusu',
    cardClass: 'ds-swatch-blue',
  },
  {
    category: 'Secondary',
    token: '--beige',
    name: 'Warm Beige',
    hex: '#ECEFCE',
    rgb: 'RGB(236, 239, 206)',
    ratio: '%12',
    role: '%12 · Öğrenci Kartı zemini ve tarife kartları',
    cardClass: 'ds-swatch-beige',
  },
  {
    category: 'Secondary',
    token: '--yellow',
    name: 'Sun Yellow',
    hex: '#FADD56',
    rgb: 'RGB(250, 221, 86)',
    ratio: '%8',
    role: '%8 · Sosyal Kart zemini ve dikkat çekici rozetler',
    cardClass: 'ds-swatch-yellow',
  },
  {
    category: 'Neutral',
    token: '--ui-surface',
    name: 'UI Surface',
    hex: '#F5F7EC',
    rgb: 'RGB(245, 247, 236)',
    ratio: '%5',
    role: '%5 · Sayfa ve kart arka planı',
    cardClass: 'ds-swatch-surface',
  },
  {
    category: 'Neutral',
    token: '--muted',
    name: 'Muted',
    hex: '#65715C',
    rgb: 'RGB(101, 113, 92)',
    ratio: '%3',
    role: '%3 · Yardımcı metin, etiketler ve alt başlıklar',
    cardClass: 'ds-swatch-muted',
    isDark: true,
  },
  {
    category: 'Neutral',
    token: '--ui-border',
    name: 'UI Border',
    hex: '#CBD2BD',
    rgb: 'RGB(203, 210, 189)',
    ratio: '%2',
    role: '%2 · 1px ayırıcı çizgi ve form çerçeveleri',
    cardClass: 'ds-swatch-border',
  },
];

const SEMANTIC_COLORS: SemanticItem[] = [
  {
    key: 'success',
    label: 'Success · Başarılı',
    hex: '#2A6F1B',
    bgHex: '#E8F5E3',
    rgb: 'RGB(42, 111, 27)',
    usage: 'Bakiye yükleme onayı, aktif kart durumu ve doğrulama',
    className: 'ds-sem-success',
    icon: 'success',
  },
  {
    key: 'warning',
    label: 'Warning · Uyarı',
    hex: '#8A5A00',
    bgHex: '#FEF5DB',
    rgb: 'RGB(138, 90, 0)',
    usage: 'Düşük bakiye uyarısı ve vize tarihi yaklaşan kartlar',
    className: 'ds-sem-warning',
    icon: 'warning',
  },
  {
    key: 'error',
    label: 'Error · Hata',
    hex: '#A33422',
    bgHex: '#FDECEA',
    rgb: 'RGB(163, 52, 34)',
    usage: 'Yetersiz bakiye, geçersiz kart numarası, form hatası',
    className: 'ds-sem-error',
    icon: 'error',
  },
  {
    key: 'info',
    label: 'Info · Bilgi',
    hex: '#1C5D8C',
    bgHex: '#E6F3FB',
    rgb: 'RGB(28, 93, 140)',
    usage: 'Hat duyuruları, tarife bilgilendirme ve sistem notları',
    className: 'ds-sem-info',
    icon: 'info',
  },
];

function SemanticIcon({ kind }: { kind: SemanticItem['icon'] }) {
  if (kind === 'success') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 12.5l2.3 2.3 4.7-4.8" />
      </svg>
    );
  }
  if (kind === 'warning') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3.5L2.8 19.5h18.4L12 3.5z" />
        <path d="M12 10v4.2" />
        <circle cx="12" cy="16.8" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (kind === 'error') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <circle cx="12" cy="8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function StarburstSeal({ className }: { className?: string }) {
  return (
    <svg
      className={className ? `ds-type-starburst ${className}` : 'ds-type-starburst'}
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <path d="M24 2C25.9 15.8 32.2 22.1 46 24C32.2 25.9 25.9 32.2 24 46C22.1 32.2 15.8 25.9 2 24C15.8 22.1 22.1 15.8 24 2Z" />
      <circle cx="24" cy="24" r="3.2" fill="currentColor" opacity="0.35" />
    </svg>
  );
}

function ScallopSwatchBadge({ ratio }: { ratio: string }) {
  return (
    <div className="ds-swatch-scallop" aria-hidden="true">
      <svg viewBox="0 0 40 40">
        <path d="M20 2.5C22.6 2.5 24.4 4.8 26.8 5.6C29.2 6.4 32 5.7 33.6 7.7C35.2 9.7 34.4 12.5 35.4 14.8C36.4 17.1 38.5 18.8 38.5 21.3C38.5 23.8 36.2 25.5 35.4 27.8C34.6 30.1 35.3 32.9 33.3 34.5C31.3 36.1 28.5 35.3 26.2 36.3C23.9 37.3 22.2 39.4 19.7 39.4C17.2 39.4 15.5 37.1 13.2 36.3C10.9 35.5 8.1 36.2 6.5 34.2C4.9 32.2 5.7 29.4 4.7 27.1C3.7 24.8 1.6 23.1 1.6 20.6C1.6 18.1 3.9 16.4 4.7 14.1C5.5 11.8 4.8 9 6.8 7.4C8.8 5.8 11.6 6.6 13.9 5.6C16.2 4.6 17.9 2.5 20 2.5Z" />
      </svg>
      <span className="ds-mono">{ratio}</span>
    </div>
  );
}

export function TypographyColorSection() {
  return (
    <>
      {/* 02 · TİPOGRAFİ SİSTEMİ */}
      <section className="ds-section" aria-labelledby="ds-type-title">
        <div className="ds-section-head">
          <div className="ds-section-title-group">
            <span className="ds-section-num">02</span>
            <div>
              <span className="ds-label">02 · TİPOGRAFİ SİSTEMİ</span>
              <h2 id="ds-type-title">Tipografi &amp; Hiyerarşi</h2>
            </div>
          </div>
          <div className="ds-section-head-right">
            <p className="ds-section-desc">
              Arayüz metinleri ve başlıklar için Manrope, yalnızca ana başlıklardaki vurgulu
              kelimeler (<code>&lt;em&gt;</code>) için Georgia Italic kullanılır.
            </p>
          </div>
        </div>

        <div className="ds-bento">
          {/* Font Ailesi Vitrini: Manrope */}
          <article className="ds-card-beige ds-span-6 ds-type-showcase">
            <div className="ds-type-showcase-head">
              <span className="ds-label">BİRİNCİL YAZI TİPİ · SANS-SERİF</span>
              <div className="ds-type-head-meta">
                <span className="ds-fig-tag ds-mono">FIG. 02.1</span>
                <span className="ds-chip">Variable 200–800</span>
              </div>
            </div>

            <div className="ds-type-bleed-stage" aria-hidden="true">
              <StarburstSeal className="ds-type-starburst-dark" />
              <div className="ds-type-specimen-manrope">Aa Bb</div>
            </div>

            <div className="ds-type-meta-row">
              <div className="ds-type-meta-item">
                <strong>Manrope</strong>
                <span>Manrope, Arial, sans-serif</span>
              </div>
              <div className="ds-type-meta-item">
                <strong>-0.055em</strong>
                <span>Başlık harf aralığı (tracking)</span>
              </div>
              <div className="ds-type-meta-item">
                <strong>200 – 800</strong>
                <span>Değişken ağırlık skalası</span>
              </div>
            </div>
          </article>

          {/* Font Ailesi Vitrini: Georgia Italic */}
          <article className="ds-card-green ds-span-6 ds-type-showcase">
            <div className="ds-type-showcase-head">
              <span className="ds-label">BAŞLIK VURGUSU · SERİF ITALIC</span>
              <div className="ds-type-head-meta">
                <span className="ds-fig-tag ds-mono">FIG. 02.2</span>
                <span className="ds-chip">Georgia · Weight 500</span>
              </div>
            </div>

            <div className="ds-type-bleed-stage" aria-hidden="true">
              <StarburstSeal className="ds-type-starburst-lime" />
              <div className="ds-type-specimen-georgia">
                Aa <span className="ds-type-specimen-georgia-sub">Bb</span>
              </div>
            </div>

            <div className="ds-type-rule-box">
              <span className="ds-type-swatch-dot ds-type-swatch-dot-blue" aria-hidden="true" />
              <span className="ds-type-swatch-dot ds-type-swatch-dot-lime" aria-hidden="true" />
              <span>
                Yalnızca hero ve bölüm başlıklarındaki <code>&lt;em&gt;</code> etiketlerinde{' '}
                <strong>#7BC6F2</strong> veya <strong>#B5E000</strong> rengiyle kullanılır.
              </span>
            </div>

            <div className="ds-type-meta-row">
              <div className="ds-type-meta-item">
                <strong>Georgia Italic</strong>
                <span>Georgia, serif · italic</span>
              </div>
              <div className="ds-type-meta-item">
                <strong>500 Medium</strong>
                <span>Sabit vurgu ağırlığı</span>
              </div>
              <div className="ds-type-meta-item">
                <strong>Hero &amp; Callout</strong>
                <span>Gövde metninde kullanılmaz</span>
              </div>
            </div>
          </article>

          {/* Karakter Seti & Glifler */}
          <article className="ds-card ds-span-5 ds-glyph-card">
            <div className="ds-type-showcase-head">
              <span className="ds-label">KARAKTER SETİ &amp; GLİFLER</span>
              <div className="ds-type-head-meta">
                <span className="ds-fig-tag ds-mono">FIG. 02.3</span>
                <span className="ds-chip">TR · Latin Genişletilmiş</span>
              </div>
            </div>

            <div className="ds-glyph-group">
              <span className="ds-glyph-label">Büyük Harfler · TR</span>
              <p className="ds-glyph-set">ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ</p>
            </div>

            <div className="ds-glyph-group">
              <span className="ds-glyph-label">Küçük Harfler · TR</span>
              <p className="ds-glyph-set ds-glyph-set-lower">abcçdefgğhıijklmnoöprsştuüvyz</p>
            </div>

            <div className="ds-glyph-group">
              <span className="ds-glyph-label">Rakamlar · Tabular Numerals</span>
              <p className="ds-glyph-set ds-glyph-set-num">0123456789</p>
            </div>

            <div className="ds-glyph-group">
              <span className="ds-glyph-label">Semboller &amp; Para Birimi</span>
              <div className="ds-glyph-symbols">
                {SYMBOLS.map((sym) => (
                  <span
                    key={sym}
                    className={sym === '₺' ? 'ds-glyph-tile ds-glyph-tile-accent' : 'ds-glyph-tile'}
                  >
                    {sym}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Hiyerarşi & Ağırlık Tablosu */}
          <article className="ds-card-white ds-span-7 ds-scale-card">
            <div className="ds-type-showcase-head">
              <span className="ds-label">HİYERARŞİ &amp; AĞIRLIK TABLOSU</span>
              <div className="ds-type-head-meta">
                <span className="ds-fig-tag ds-mono">FIG. 02.4</span>
                <span className="ds-chip">7 Ölçek · 6 Ağırlık</span>
              </div>
            </div>

            <div className="ds-scale-list">
              {SCALE_ITEMS.map((item) => (
                <div key={item.token} className="ds-scale-row">
                  <span className="ds-scale-token">{item.token}</span>
                  <span className={`ds-scale-sample ${item.className}`}>{item.sample}</span>
                  <span className="ds-scale-spec">{item.spec}</span>
                </div>
              ))}
            </div>

            <div className="ds-weight-ladder" aria-label="Font ağırlık merdiveni">
              {WEIGHT_LADDER.map((w) => (
                <div key={w.weight} className="ds-weight-chip">
                  <span className={`ds-weight-sample ${w.className}`}>Kocaeli</span>
                  <span className="ds-weight-name">{w.name}</span>
                  <span className="ds-weight-num">{w.weight}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* 03 · RENK PALETİ & YÜZEYLER */}
      <section className="ds-section" aria-labelledby="ds-color-title">
        <div className="ds-section-head">
          <div className="ds-section-title-group">
            <span className="ds-section-num">03</span>
            <div>
              <span className="ds-label">03 · RENK PALETİ &amp; YÜZEYLER</span>
              <h2 id="ds-color-title">Renk Sistemi &amp; Kontrast</h2>
            </div>
          </div>
          <div className="ds-section-head-right">
            <p className="ds-section-desc">
              Koyu yeşil ana zemin, lime vurgu rengi ve kart türlerini ayıran ikincil yüzey
              renkleri. Tüm metin-zemin eşleşmeleri WCAG AA kontrast oranını karşılar.
            </p>
          </div>
        </div>

        <div className="ds-bento">
          {/* Büyük Renk Kartları (Swatches) */}
          <div className="ds-span-12 ds-swatch-section-bar">
            <span className="ds-fig-tag ds-mono">FIG. 03.1 · PANTONE SWATCH MATRIX · KULLANIM ORANLARI (%100)</span>
            <span className="ds-fig-tag ds-mono">HEX / RGB / RATIO</span>
          </div>
          <div className="ds-span-12 ds-swatch-grid">
            {SWATCHES.map((swatch) => (
              <article
                key={swatch.token}
                className={`ds-swatch-card ${swatch.cardClass}${swatch.isDark ? ' ds-swatch-dark' : ''}`}
              >
                <div className="ds-swatch-top">
                  <span className="ds-swatch-cat">{swatch.category}</span>
                  <span className="ds-swatch-token">{swatch.token}</span>
                </div>

                <div className="ds-swatch-badge-row">
                  <ScallopSwatchBadge ratio={swatch.ratio} />
                </div>

                <div className="ds-swatch-body">
                  <h3 className="ds-swatch-name">{swatch.name}</h3>
                  <div className="ds-swatch-codes">
                    {swatch.hex}
                    <span>{swatch.rgb}</span>
                  </div>
                  <p className="ds-swatch-role">{swatch.role}</p>
                </div>
              </article>
            ))}
          </div>

          {/* İmza Gradyan (Signature Gradient) */}
          <article className="ds-card-white ds-span-7 ds-grad-card">
            <div className="ds-type-showcase-head">
              <span className="ds-label">MARKA GRADYANI VE ZEMİN GEÇİŞİ</span>
              <div className="ds-type-head-meta">
                <span className="ds-fig-tag ds-mono">FIG. 03.2</span>
                <span className="ds-chip">135deg · 3 Durak</span>
              </div>
            </div>

            <div className="ds-grad-preview-brand">
              <span>linear-gradient(135deg, #122d00 0%, #567d14 48%, #b5e000 100%)</span>
              <strong>Kocaelikart Ana Gradyanı</strong>
            </div>

            <div className="ds-grad-diagram">
              <div className="ds-grad-vector-axis" aria-hidden="true">
                <span className="ds-grad-node ds-grad-node-start" title="#122D00" />
                <span className="ds-grad-axis-label ds-mono">#122D00</span>
                <span className="ds-grad-axis-line" />
                <span className="ds-grad-axis-mid ds-mono">O ── 135° VECTOR AXIS ── O</span>
                <span className="ds-grad-axis-line" />
                <span className="ds-grad-axis-label ds-mono">#B5E000</span>
                <span className="ds-grad-node ds-grad-node-end" title="#B5E000" />
              </div>
              <svg
                className="ds-grad-svg"
                viewBox="0 0 600 84"
                role="img"
                aria-label="İmza gradyan renk durakları: %0 #122D00, %48 #567D14, %100 #B5E000"
              >
                <defs>
                  <linearGradient id="dsBrandGradLine" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#122d00" />
                    <stop offset="48%" stopColor="#567d14" />
                    <stop offset="100%" stopColor="#b5e000" />
                  </linearGradient>
                </defs>
                <rect x="24" y="20" width="552" height="10" rx="5" fill="url(#dsBrandGradLine)" />

                {/* 0% Stop */}
                <circle cx="24" cy="25" r="8" fill="#122d00" stroke="#ffffff" strokeWidth="2.5" />
                <text x="24" y="54" textAnchor="start" fill="#122d00" fontSize="11" fontWeight="800" fontFamily="Manrope, Arial, sans-serif">
                  #122D00 · 0%
                </text>
                <text x="24" y="70" textAnchor="start" fill="#65715c" fontSize="10" fontWeight="600" fontFamily="Manrope, Arial, sans-serif">
                  Başlangıç
                </text>

                {/* 48% Midpoint */}
                <circle cx="289" cy="25" r="8" fill="#567d14" stroke="#ffffff" strokeWidth="2.5" />
                <text x="289" y="54" textAnchor="middle" fill="#122d00" fontSize="11" fontWeight="800" fontFamily="Manrope, Arial, sans-serif">
                  #567D14 · 48%
                </text>
                <text x="289" y="70" textAnchor="middle" fill="#65715c" fontSize="10" fontWeight="600" fontFamily="Manrope, Arial, sans-serif">
                  Orta Nokta
                </text>

                {/* 100% Stop */}
                <circle cx="576" cy="25" r="8" fill="#b5e000" stroke="#122d00" strokeWidth="2.5" />
                <text x="576" y="54" textAnchor="end" fill="#122d00" fontSize="11" fontWeight="800" fontFamily="Manrope, Arial, sans-serif">
                  #B5E000 · 100%
                </text>
                <text x="576" y="70" textAnchor="end" fill="#65715c" fontSize="10" fontWeight="600" fontFamily="Manrope, Arial, sans-serif">
                  Bitiş
                </text>
              </svg>
            </div>

            <div className="ds-grad-preview-light">
              <div>
                <strong>Açık Zemin Geçişi (Hero Arka Planı)</strong>
                <span>linear-gradient(180deg, #ffffff 0%, #f5f7e9 100%)</span>
              </div>
              <span className="ds-chip">Bölüm Zemini</span>
            </div>
          </article>

          {/* Semantik Renkler */}
          <article className="ds-card ds-span-5 ds-sem-card">
            <div className="ds-type-showcase-head">
              <span className="ds-label">SEMANTİK RENKLER</span>
              <div className="ds-type-head-meta">
                <span className="ds-fig-tag ds-mono">FIG. 03.3</span>
                <span className="ds-chip">Durum &amp; Geri Bildirim</span>
              </div>
            </div>

            <div className="ds-sem-list">
              {SEMANTIC_COLORS.map((item) => (
                <div key={item.key} className={`ds-sem-item ${item.className}`}>
                  <div className="ds-sem-icon-wrap">
                    <SemanticIcon kind={item.icon} />
                  </div>
                  <div>
                    <div className="ds-sem-head">
                      <span className="ds-sem-title">
                        <span className="ds-sem-dot" aria-hidden="true" />
                        {item.label}
                      </span>
                      <span className="ds-sem-codes">
                        {item.hex} · BG {item.bgHex}
                      </span>
                    </div>
                    <p className="ds-sem-usage">
                      {item.rgb} — {item.usage}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
