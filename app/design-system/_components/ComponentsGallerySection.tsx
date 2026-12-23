import './components.css';

function CardBrandTop({ tag }: { tag: string }) {
  return (
    <div className="ds-spec-card-top">
      <span className="ds-spec-provider">
        <svg viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 3v12M13 3L5 9l8 6" />
        </svg>
        kentkart
      </span>
      <span>{tag}</span>
    </div>
  );
}

function CardBottomBar({ label, digital = false }: { label: string; digital?: boolean }) {
  return (
    <div className="ds-spec-card-bottom">
      <span>{label}</span>
      {digital ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <path d="M14 14h3v3h-3zM17 17h4v4h-4zM14 20h3" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 16a6 6 0 0 1 0-8M10 18a9 9 0 0 1 0-12M14 20a12 12 0 0 1 0-16" />
        </svg>
      )}
    </div>
  );
}

function DigitalCircuitLines() {
  return (
    <svg className="ds-spec-circuit" viewBox="0 0 320 200" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 42h92l18 18h75l22-22h113M0 148h64l24-24h95l18 18h119M210 0v54l20 20v126" strokeWidth="1.4" />
      <circle cx="92" cy="42" r="3" fill="currentColor" />
      <circle cx="185" cy="60" r="3" fill="currentColor" />
      <circle cx="230" cy="74" r="3" fill="currentColor" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  );
}

function AlertTriangleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  );
}

const CARD_FAMILY = [
  { name: 'Tam Kart', token: '#b5e000', cls: '', tag: 'KOBİL', bottom: 'ULAŞIMIN YANINDA', digital: false },
  { name: 'Öğrenci Kartı', token: '#ecefce', cls: 'is-beige', tag: 'KOBİL', bottom: 'ULAŞIMIN YANINDA', digital: false },
  { name: '65+ Kart', token: '#7bc6f2', cls: 'is-blue', tag: 'KOBİL', bottom: 'ULAŞIMIN YANINDA', digital: false },
  { name: 'Sosyal Kart', token: '#f4dc78', cls: 'is-social', tag: 'KOBİL', bottom: 'ULAŞIMIN YANINDA', digital: false },
  { name: 'Dijital Kart', token: '#122d00', cls: 'is-digital', tag: 'KOBİL', bottom: 'DİJİTAL · QR İLE GEÇ', digital: true },
] as const;

const BUTTON_MATRIX = [
  { name: 'Primary', spec: '#122d00 · Beyaz', cls: 'ds-btn-primary', label: 'Bakiye Yükle' },
  { name: 'Secondary / Lime', spec: '#b5e000 · Koyu Yeşil', cls: 'ds-btn-lime', label: 'Kart Başvurusu' },
  { name: 'Outline', spec: '1px #cbd2bd', cls: 'ds-btn-outline', label: 'Tarifeleri Gör' },
  { name: 'Ghost', spec: 'Şeffaf Zemin', cls: 'ds-btn-ghost', label: 'Detayları Aç' },
] as const;

export function ComponentsGallerySection() {
  return (
    <section className="ds-section" aria-labelledby="ds-components-title">
      <div className="ds-section-head">
        <div className="ds-section-title-group">
          <span className="ds-section-num">05</span>
          <div>
            <span className="eyebrow">BÖLÜM 05 · BİLEŞENLER VE KARTLAR</span>
            <h2 id="ds-components-title">Kart Anatomisi &amp; Arayüz Elemanları</h2>
          </div>
        </div>
        <div className="ds-section-head-right">
          <p className="ds-section-desc">
            Kocaelikart kart türlerinin yerleşim kuralları ile buton, form alanı, açılır
            menü, seçici ve uyarı bileşenlerinin tüm durumları.
          </p>
        </div>
      </div>

      <div className="ds-bento">
        {/* 1. Cards Anatomy & Variants */}
        <article className="ds-card-white ds-span-12">
          <div className="ds-comp-head-row">
            <div>
              <span className="ds-label">01 · ÖZEL KARTLARIMIZ &amp; TARİFE KARTI</span>
              <h3>Fiziksel &amp; Dijital Kart Anatomisi</h3>
              <p className="ds-comp-sub">
                Tüm kartlar 1.62 en-boy oranını, 18px köşe yarıçapını ve dört bölgeli
                yerleşim düzenini kullanır.
              </p>
            </div>
            <div className="ds-spec-pills">
              <span className="ds-fig-tag ds-mono">FIG. 05.1</span>
              <span className="ds-chip">Oran: 1.62 : 1</span>
              <span className="ds-chip">Radius: 18px</span>
              <span className="ds-chip">5 Kart Varyantı</span>
            </div>
          </div>

          <div className="ds-anatomy-grid">
            <div className="ds-anatomy-stage">
              <div className="ds-anatomy-diagram">
                <div className="ds-spec-card" aria-hidden="true">
                  <div className="ds-spec-orbit" />
                  <CardBrandTop tag="KOBİL" />
                  <div className="ds-spec-wordmark">Kocaeli</div>
                  <CardBottomBar label="ULAŞIMIN YANINDA" />
                </div>

                <div className="ds-callouts-list">
                  <div className="ds-callout-item">
                    <span className="ds-callout-num">01</span>
                    <div>
                      <strong>Üst Şerit · kentkart / KOBİL</strong>
                      <span>Sağlayıcı logosu ve kurumsal platform etiketi (11px, 800 weight).</span>
                    </div>
                  </div>
                  <div className="ds-callout-item">
                    <span className="ds-callout-num">02</span>
                    <div>
                      <strong>Ana Wordmark · Kocaeli</strong>
                      <span>Manrope 800, -0.075em harf aralığı ile kartın ana başlık alanı.</span>
                    </div>
                  </div>
                  <div className="ds-callout-item">
                    <span className="ds-callout-num">03</span>
                    <div>
                      <strong>Yörünge / Devre Motifi</strong>
                      <span>Fiziksel kartlarda dairesel yörünge, Dijital Kart&apos;ta devre çizgisi.</span>
                    </div>
                  </div>
                  <div className="ds-callout-item">
                    <span className="ds-callout-num">04</span>
                    <div>
                      <strong>Alt Bant · Slogan &amp; Teknoloji İkonu</strong>
                      <span>ULAŞIMIN YANINDA / DİJİTAL · QR İLE GEÇ ve temassız/QR simgesi.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ds-family-strip" aria-hidden="true">
                {CARD_FAMILY.map((card) => (
                  <div key={card.name} className="ds-family-item">
                    <div className={`ds-spec-card ${card.cls}`}>
                      {card.digital ? <DigitalCircuitLines /> : <div className="ds-spec-orbit" />}
                      <CardBrandTop tag={card.tag} />
                      <div className="ds-spec-wordmark">Kocaeli</div>
                      <CardBottomBar label={card.bottom} digital={card.digital} />
                    </div>
                    <div className="ds-family-meta">
                      <strong>{card.name}</strong>
                      <code>{card.token}</code>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Service / Tariff Content Card Specimen */}
            <div className="ds-tariff-specimen-wrap">
              <div className="ds-comp-head-row" style={{ marginBottom: 0 }}>
                <div>
                  <span className="ds-label">İÇERİK KARTI ÖRNEĞİ</span>
                  <h3>Tarife &amp; Hizmet Kartı</h3>
                </div>
                <span className="ds-chip">Radius: 22px</span>
              </div>

              <div className="ds-tariff-specimen" aria-hidden="true">
                <div className="ds-tariff-visual-slot">
                  <div className="ds-tariff-icon-box">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="5" width="20" height="14" rx="3" />
                      <path d="M2 10h20" />
                    </svg>
                  </div>
                  <div className="ds-tariff-slot-meta">
                    <span>Görsel / İkon Alanı</span>
                    <strong>1.62 Kart veya 44px İkon Slotu</strong>
                  </div>
                </div>

                <span className="ds-tariff-badge">Standart tarife</span>
                <h4>Tam Kart</h4>
                <p>Şehir içi otobüs, tramvay ve vapur hatlarında kullanılan standart tarife kartı.</p>

                <ul className="ds-tariff-checklist">
                  <li>
                    <CheckIcon />
                    <span>Otobüs, tramvay ve deniz ulaşımında tek kartla geçerli</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Online bakiye yükleme ve aktarma indirimi</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Kayıp veya çalıntı bildiriminde bakiye koruması</span>
                  </li>
                </ul>

                <div className="ds-tariff-cta">
                  <span>Koşulları incele</span>
                  <span aria-hidden="true">→</span>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* 2. Button Matrix */}
        <article className="ds-card-white ds-span-7">
          <div className="ds-comp-head-row">
            <div>
              <span className="ds-label">02 · BUTON MATRİSİ</span>
              <h3>5 Varyant × 4 Durum</h3>
              <p className="ds-comp-sub">
                Tüm butonlar 12px köşe yarıçapı (<code>--ui-control-radius</code>) ve en az 44px
                dokunma yüksekliği ile tanımlanır.
              </p>
            </div>
            <div className="ds-spec-pills">
              <span className="ds-fig-tag ds-mono">FIG. 05.2</span>
              <span className="ds-chip">min-height: 44px</span>
            </div>
          </div>

          <div className="ds-btn-matrix" aria-hidden="true">
            <div className="ds-btn-matrix-row ds-btn-matrix-head">
              <span>Varyant</span>
              <span>Default</span>
              <span>Hover</span>
              <span>Active</span>
              <span>Disabled</span>
            </div>

            {BUTTON_MATRIX.map((btn) => (
              <div key={btn.name} className="ds-btn-matrix-row">
                <div className="ds-btn-var-label">
                  {btn.name}
                  <small>{btn.spec}</small>
                </div>
                <div className={`ds-btn-spec ${btn.cls} is-default`}>{btn.label}</div>
                <div className={`ds-btn-spec ${btn.cls} is-hover`}>{btn.label}</div>
                <div className={`ds-btn-spec ${btn.cls} is-active`}>{btn.label}</div>
                <div className={`ds-btn-spec ${btn.cls} is-disabled`}>{btn.label}</div>
              </div>
            ))}

            <div className="ds-btn-matrix-row">
              <div className="ds-btn-var-label">
                Icon Button
                <small>46 × 46px Kare</small>
              </div>
              {(['is-default', 'is-hover', 'is-active', 'is-disabled'] as const).map((stateCls) => (
                <div key={stateCls} className="ds-btn-icon-cell">
                  <div className={`ds-btn-spec ds-btn-icon ${stateCls}`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* 3. Inputs & Form Elements */}
        <article className="ds-card-white ds-span-5">
          <div className="ds-comp-head-row">
            <div>
              <span className="ds-label">03 · INPUT &amp; FORM ELEMANLARI</span>
              <h3>Metin Alanı Durumları</h3>
            </div>
            <div className="ds-spec-pills">
              <span className="ds-fig-tag ds-mono">FIG. 05.3</span>
              <span className="ds-chip">Focus: #4788c0</span>
            </div>
          </div>

          <div className="ds-inputs-stack" aria-hidden="true">
            <div className="ds-field-spec">
              <div className="ds-field-head">
                <span className="ds-field-label">Adınız Soyadınız</span>
                <span className="ds-state-tag">Default</span>
              </div>
              <div className="ds-input-box is-placeholder">Adınız Soyadınız</div>
            </div>

            <div className="ds-field-spec">
              <div className="ds-field-head">
                <span className="ds-field-label">Kart Sahibi</span>
                <span className="ds-state-tag is-focus">Focused · 3px Ring</span>
              </div>
              <div className="ds-input-box is-focused">Halil Anık</div>
            </div>

            <div className="ds-field-spec">
              <div className="ds-field-head">
                <span className="ds-field-label">Telefon Numarası</span>
                <span className="ds-state-tag">Filled · +90 Prefix</span>
              </div>
              <div className="ds-input-box ds-input-phone">
                <span className="ds-input-prefix">+90</span>
                <span className="ds-input-phone-val">532 000 41 41</span>
              </div>
            </div>

            <div className="ds-field-spec">
              <div className="ds-field-head">
                <span className="ds-field-label">T.C. Kimlik Numarası</span>
                <span className="ds-state-tag is-error">Error · #a33422</span>
              </div>
              <div className="ds-input-box is-error">
                <span>12345678900</span>
                <span className="ds-input-error-icon">
                  <AlertTriangleIcon />
                </span>
              </div>
              <div className="ds-field-error-msg">
                <AlertTriangleIcon />
                <span>Geçerli bir T.C. Kimlik Numarası giriniz.</span>
              </div>
            </div>
          </div>
        </article>

        {/* 4. Open Dropdown & Accordions */}
        <article className="ds-card-white ds-span-6">
          <div className="ds-comp-head-row">
            <div>
              <span className="ds-label">04 · AÇIK DROPDOWN &amp; ACCORDION</span>
              <h3>Açılır Menü &amp; Bilgi Blokları</h3>
              <p className="ds-comp-sub">
                Açılır menüde <code>--ui-menu-shadow</code> gölgesi kullanılır; akordeon
                bileşeninin açık ve kapalı durumları gösterilir.
              </p>
            </div>
            <span className="ds-fig-tag ds-mono">FIG. 05.4</span>
          </div>

          <div className="ds-drop-acc-grid" aria-hidden="true">
            <div className="ds-dropdown-spec">
              <span className="ds-field-label">Kart Türü Seçimi</span>
              <div className="ds-dropdown-trigger">
                <span>Tam Kart</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 15l6-6 6 6" />
                </svg>
              </div>
              <div className="ds-dropdown-menu">
                <div className="ds-dropdown-item is-active">
                  <span>Tam Kart</span>
                  <CheckIcon />
                </div>
                <div className="ds-dropdown-item is-hover">
                  <span>Öğrenci Kartı</span>
                  <span className="ds-micro-pill">Hover</span>
                </div>
                <div className="ds-dropdown-item">
                  <span>65+ Kart</span>
                </div>
                <div className="ds-dropdown-item">
                  <span>Sosyal Kart</span>
                </div>
              </div>
            </div>

            <div className="ds-accordion-stack">
              <div className="ds-accordion-card is-open">
                <div className="ds-accordion-head">
                  <strong>Kayıp kart bakiyemi nasıl aktarabilirim?</strong>
                  <span className="ds-accordion-icon">−</span>
                </div>
                <div className="ds-accordion-body">
                  Kayıp bildirimi yapıldığında kartınızdaki bakiye dondurulur ve yeni
                  kartınıza 24 saat içinde aktarılır.
                </div>
              </div>

              <div className="ds-accordion-card">
                <div className="ds-accordion-head">
                  <strong>Dijital kart ile aktarma indirimi geçerli mi?</strong>
                  <span className="ds-accordion-icon">+</span>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* 5. Selectors, Slider, Badges & Alerts */}
        <article className="ds-card-white ds-span-6">
          <div className="ds-comp-head-row">
            <div>
              <span className="ds-label">05 · SEÇİCİLER, SLİDER &amp; ROZETLER</span>
              <h3>Kontroller, Rozetler &amp; Uyarı Kutuları</h3>
            </div>
            <span className="ds-fig-tag ds-mono">FIG. 05.5</span>
          </div>

          <div className="ds-controls-grid" aria-hidden="true">
            {/* Checkboxes, Radios, Toggles */}
            <div className="ds-selectors-row">
              <div className="ds-selector-group">
                <span className="ds-selector-title">Checkbox</span>
                <div className="ds-check-row">
                  <span className="ds-checkbox-box is-checked">
                    <CheckIcon />
                  </span>
                  <span>Checked</span>
                </div>
                <div className="ds-check-row">
                  <span className="ds-checkbox-box" />
                  <span>Unchecked</span>
                </div>
                <div className="ds-check-row is-disabled">
                  <span className="ds-checkbox-box" />
                  <span>Disabled</span>
                </div>
              </div>

              <div className="ds-selector-group">
                <span className="ds-selector-title">Radio</span>
                <div className="ds-check-row">
                  <span className="ds-radio-circle is-selected" />
                  <span>Selected</span>
                </div>
                <div className="ds-check-row">
                  <span className="ds-radio-circle" />
                  <span>Unselected</span>
                </div>
                <div className="ds-check-row is-disabled">
                  <span className="ds-radio-circle" />
                  <span>Disabled</span>
                </div>
              </div>

              <div className="ds-selector-group">
                <span className="ds-selector-title">Toggle</span>
                <div className="ds-check-row">
                  <span className="ds-toggle-track is-on">
                    <span className="ds-toggle-thumb" />
                  </span>
                  <span>On</span>
                </div>
                <div className="ds-check-row">
                  <span className="ds-toggle-track">
                    <span className="ds-toggle-thumb" />
                  </span>
                  <span>Off</span>
                </div>
                <div className="ds-check-row is-disabled">
                  <span className="ds-toggle-track">
                    <span className="ds-toggle-thumb" />
                  </span>
                  <span>Disabled</span>
                </div>
              </div>
            </div>

            {/* Segmented Control & Range Slider */}
            <div className="ds-seg-slider-row">
              <div>
                <span className="ds-selector-title" style={{ display: 'block', marginBottom: 8 }}>
                  Segmented Control
                </span>
                <div className="ds-segmented">
                  <span className="ds-seg-btn is-active">Tümü</span>
                  <span className="ds-seg-btn">Mola</span>
                  <span className="ds-seg-btn">Hareket</span>
                </div>
              </div>

              <div className="ds-slider-wrap">
                <span className="ds-selector-title">Otomatik Yükleme Limiti</span>
                <div className="ds-slider-track-area">
                  <span className="ds-slider-tooltip">₺250</span>
                  <div className="ds-slider-track">
                    <div className="ds-slider-fill" />
                    <div className="ds-slider-thumb" />
                  </div>
                </div>
                <div className="ds-slider-scale">
                  <span>₺50</span>
                  <span>₺500</span>
                </div>
              </div>
            </div>

            {/* Tags / Badges */}
            <div className="ds-badges-row">
              <span className="ds-badge is-active">Aktif</span>
              <span className="ds-badge is-planned">Planlanan</span>
              <span className="ds-badge is-free">Ücretsiz</span>
              <span className="ds-badge is-discount">İndirimli</span>
              <span className="ds-badge is-new">Yeni</span>
            </div>

            {/* 4 Alert Boxes */}
            <div className="ds-alerts-grid">
              <div className="ds-alert is-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8.5 12.5l2.5 2.5 4.5-5" />
                </svg>
                <div>
                  <strong>Bakiye yüklendi</strong>
                  <p>Kartınıza ₺250 bakiye yüklendi.</p>
                </div>
              </div>

              <div className="ds-alert is-info">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4M12 8h.01" />
                </svg>
                <div>
                  <strong>Hat güncellemesi</strong>
                  <p>41K hattı hafta sonu sefer saatleri güncellendi.</p>
                </div>
              </div>

              <div className="ds-alert is-warning">
                <AlertTriangleIcon />
                <div>
                  <strong>Düşük bakiye uyarısı</strong>
                  <p>Kart bakiyeniz ₺20&apos;nin altına düştü.</p>
                </div>
              </div>

              <div className="ds-alert is-error">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M15 9l-6 6M9 9l6 6" />
                </svg>
                <div>
                  <strong>İşlem onaylanmadı</strong>
                  <p>Banka doğrulaması zaman aşımına uğradı. Lütfen tekrar deneyin.</p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
