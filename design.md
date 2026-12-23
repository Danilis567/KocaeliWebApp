---
document_role: portable_brand_and_ui_contract
brand: Kocaelikart
language: tr-TR
status: approved_baseline
snapshot_date: 2026-11-05
source_project: kocaelikart-web
companion_document: project-info.md
---

# Kocaelikart — Tasarım dili ve uygulama sözleşmesi

## 0. Bu belge nasıl kullanılmalı?

Bu belge, **farklı amaçlara ve yerleşimlere sahip, aynı Kocaelikart markasını kullanan projeler** içindir. Bir sayfa şablonu veya Rillo klonlama talimatı değildir. Başvuru portalı, belediye hizmet ekranı, mobil uygulama ve tanıtım sitesi aynı kimliği taşıyabilir; aynı hero veya aynı kart dizilimini tekrar etmek zorunda değildir.

Hedef okuyucu: Antigravity içinde çalışan Gemini modelleri ve projeyi devralan diğer geliştirme ajanları. Belge belirli bir modelin gizli davranışına veya otomatik dosya keşfine dayanmaz. İlk görevde bu belgeyi açıkça okutun. Model, dosyanın sadece adından otomatik yüklendiğini varsaymamalıdır.

**Okuma sırası:** Bu dosya → `project-info.md` → değiştirilecek bileşen ve stilleri → ilgili ekran görüntüleri.

Terimler:

- **MUST / ZORUNLU:** Mevcut marka sözleşmesinin şartı.
- **SHOULD / TERCİH:** Görev bağlamı aksini gerektirmedikçe uygulanacak yaklaşım.
- **MUST NOT / YASAK:** Kullanıcı ayrıca istemedikçe yapılmayacak değişiklik.
- **Mevcut:** Kaynak kodda gerçekten bulunan özellik veya değer.
- **Uyarlama:** Yeni bir proje için önerilen kullanım; mevcut kodda varmış gibi anlatılamaz.

Kullanıcının güncel ve açık talebi bu belgeden önceliklidir. Bu belgeyi kullanıcıya karşı bir engel olarak kullanmayın. Talep belirsizse değişikliği genişletmek yerine belirsiz noktayı sorun.

## 1. Markanın karakteri

Kocaelikart, Kocaeli’de ulaşım, kart yönetimi ve şehir hizmetlerini bir araya getiren dijital deneyimdir. Tonu kamusal hizmete uygun, anlaşılır ve yakın olmalıdır.

Karakter: **sade, yerel, işlevsel, güven veren, fotoğraflarla şehre bağlı.**

Marka, genel bir banka veya kripto cüzdanı gibi görünmemelidir. Gösterişli finans vaatleri, yabancı şehir fotoğrafları, uydurma kurum logoları ve her alana yayılan pazarlama sloganları kullanılmaz.

### Marka yazımı

| Bağlam | Yazım |
|---|---|
| Ürün adı / normal metin | Kocaelikart |
| Web wordmark | Mevcut `kocaeli` + `kart` tipografik bileşimi |
| Fiziksel ve dijital kart yüzü | Kocaeli |
| Bisiklet sistemi | KOBİS |
| Mevcut kart sağlayıcı yazısı | kentkart |
| Taslak bilişim sağlayıcısı | KOBİL — konsept isim, doğrulanmış şirket değil |

Rillo, yalnızca arşivdeki tarihsel tasarım referansıdır. Görünür markaya, kart yazısına, menüye veya ürün adına geri getirilmez. İlk referansta bulunan Visa, Mastercard ve Trustpilot gibi unsurlar da bu ürünün işlevi değildir.

## 2. Kaynakların önceliği

1. Kullanıcının güncel talebi ve açıkça onayladığı kararlar.
2. Çalışan projedeki onaylı Kocaelikart bileşenleri ve mevcut CSS değişkenleri.
3. `docs/ui-consistency-audit.md` ve son onaylı ekran görüntüleri.
4. Bu belge ve `project-info.md`.
5. Eski Rillo görseli: yalnızca tarihsel kökeni anlamak için.

**Önemli:** Ham Rillo ekran görüntüsündeki pill butonları, eski el fotoğrafını veya farklı marka yazılarını “orijinali düzeltiyorum” diyerek geri getirmeyin. Kullanıcı bu alanları daha sonra değiştirdi.

Orijinal Rillo kaynak kodu, Figma token dosyası veya kesin font metadatası bu depoda yoktur. Manrope ve aşağıdaki değerler **mevcut onaylı uygulamanın** değerleridir; dış referansın birebir teknik ölçümü olarak sunulamaz.

## 3. Renk sistemi

### 3.1 Mevcut temel değişkenler

```css
:root {
  --green: #122d00;
  --lime: #b5e000;
  --blue: #7bc6f2;
  --beige: #ecefce;
  --yellow: #fadd56;
  --muted: #65715c;
}
```

| Değişken | Kullanım |
|---|---|
| `--green` | Ana metin, ana buton, koyu marka alanı |
| `--lime` | Ana vurgu, Tam Kart, sınırlı aktif durum vurgusu |
| `--blue` | 65+ kartı, indirme alanı, kontrollü ikincil vurgu |
| `--beige` | Öğrenci Kartı, tarife yüzeyi, yumuşak yardımcı yüzey |
| `--yellow` | Mevcut ikincil marka rengi; her sayfaya eklenmesi gerekmez |
| `--muted` | İkincil açıklama ve yardımcı metin |

Beyaz yüzeyler tasarımın parçasıdır. Her boş alanı renklendirmeyin. Aynı anlam için birbirine çok yakın yeni yeşiller üretmeyin.

### 3.2 Mevcut stillerden türetilmiş alias değerler

Bu değişkenler yeni bir palet değildir; projede zaten kullanılan değerleri ortaklaştırır:

```css
:root {
  --ui-surface: #f5f7ec;
  --ui-border: #cbd2bd;
  --ui-focus: #4788c0;
  --ui-control-radius: 12px;
  --ui-menu-shadow: 0 12px 30px #122d0010;
  --ui-social-card: #f4dc78;
}
```

- Sosyal Kart için `--ui-social-card` kullanılır; `--yellow` ile aynı değer değildir.
- Border: varsayılan olarak 1px ve `--ui-border`.
- Büyük normal metinler ve başlıklar `--green`; yardımcı metin `--muted`.
- Hata, başarı ve işlem durumu semantik anlam taşır. Mevcut hata rengini sırf marka paletinde ayrı değişkeni yok diye kaldırmayın.
- Durum yalnızca renkle anlatılmaz; açıklayıcı metin veya mevcut ikon da bulunur.

### 3.3 Yeni projeye aktarım

Yeni bir uygulamada bu değerleri kendi framework’ünün tema katmanına isimleri ve anlamları korunarak taşıyın. Yeni framework kullanılması farklı bir yeşil seçme gerekçesi değildir. Bu depo Tailwind kullanmaz; Tailwind’e veya başka bir UI kütüphanesine geçiş bu belgenin gereği değildir.

## 4. Tipografi

### 4.1 Aileler

- Ana font: **Manrope**, yerel `public/manrope.ttf`, değişken ağırlık aralığı 200–800.
- Pratik arayüz ağırlıkları: normal metin 400–500, ikincil başlık/etiket 600–700, güçlü başlık 750–800.
- Mevcut font fallback: `Manrope, Arial, sans-serif`.
- Editoryal vurgu: mevcut `Georgia, serif`, italic, yaklaşık 500 ağırlık.
- `PlayRoboto` / Roboto dosyaları yalnızca Google Play görünümünün kendi giydirmesine aittir; ürünün genel fontu değildir.

Fontun bulunduğu dosyaları ve lisansları taşımadan başka projede aynı görünümü garanti ettiğinizi söylemeyin. Manrope lisansı `public/manrope-OFL.txt` içindedir.

### 4.2 Rollere göre kullanım

| Rol | Mevcut örnek / yaklaşım |
|---|---|
| Tanıtım hero | Akışkan büyük Manrope; mevcut hero’da `clamp(55px, 6.8vw, 105px)` |
| Bölüm başlığı | Mevcut `.section-head h2`; masaüstünde akışkan, mobilde küçülür |
| İşlem ekranı başlığı | Daha küçük Manrope; slogan değil, yapılan işlemin adı |
| Normal açıklama | Sayfa bağlamına göre çoğunlukla 12–16px |
| Ortak buton | 13px, 750 ağırlık; mobil varyantı korunur |
| Küçük üst etiket | Mevcut `.eyebrow`; 10px / 800 / 1.6px tracking, mobilde daha küçük |
| Kart yüzü büyük yazı | `Kocaeli`, 800 ağırlık, `letter-spacing: -.075em` |

Bu tablo her metne zorunlu tek boyut dayatmaz. Önce aynı işlevdeki mevcut bileşeni bulun. Yeni bir ekranı mevcut ana sayfanın dev başlıklarıyla doldurmayın.

### 4.3 Serif vurgu sınırı

Georgia italic, marka dilinde vardır; genel bir hata değildir. Ancak her başlığın ikinci yarısını italic yapmak otomatik bir sayfa üretme kalıbına dönüşür.

- Tanıtım ve mevcut editoryal vurgu yerlerinde kullanılabilir.
- Form etiketi, hata mesajı, işlem durumu, tablo ve uzun gövde metninde kullanılmaz.
- Mevcut onaylı hero vurgusunu temizlik gerekçesiyle değiştirmeyin.

## 5. Yerleşim ve boşluk

### Mevcut durum

Tek bir matematiksel spacing token ölçeği tanımlı değildir. Sık kullanılan 12, 16, 20, 24, 25, 30, 32px değerleri vardır. Bunların hepsini 8px grid’e zorlamak mevcut tasarımı değiştirir.

- Ana içerik: `.wrap`, `width: min(1280px, 88%)`.
- Mobil ana içerik genişliği çoğunlukla %89.
- Ana bölümler: masaüstünde 110px dikey boşluk; mobilde 70px. Büyük ekran varyantı vardır.
- Ana breakpoint’ler: 760px ve 1100px; bazı alanlarda 1600px üstü varyant.
- Portalın kendi sidebar ve içerik grid’i vardır. Tanıtım sayfası grid’ine zorlanmaz.

### Yeni bileşen kuralı

1. Aynı işlevli mevcut bileşenin padding/gap değerini örnek al.
2. Bileşen içi boşluk ile sayfa bölümleri arasındaki boşluğu ayır.
3. Bilgi yoğunluğu daha yüksek bir portalı tanıtım sayfası kadar seyrek yapma.
4. Her içeriği ortalamak veya bütün sütunları simetrik yapmak zorunda değilsin.
5. Mevcut layout, DOM sırası ve responsive davranış kullanıcı istemeden değiştirilmez.

Ana sayfadaki üç adımda tek üst çizgi ve sütunlar arasında dikey ayraç bulunur. Mobilde ayraçlar satırlar arasına geçer. Her kartın üstüne ikinci bir çizgi eklenmez.

## 6. Köşe, border, yüzey ve gölge

| Bileşen | Referans |
|---|---|
| Ortak kontrol / buton | 12px radius |
| Ana fiziksel kart | 18px radius; küçük gösterimlerin mevcut varyantları korunur |
| Tarife karşılaştırma kartı | 22px radius |
| Ek bilgi paneli | Mevcut 22px karşılığı |
| Fotoğraf / editoryal alan | Mevcut bileşene göre küçük, kontrollü köşe; bütün fotoğrafları 24–32px yapma |
| Form kontrolü | İlgili mevcut form bileşenini örnek al; orijinal referansta evrensel input örneği yok |
| Ayraç | 1px, açık border; gereksiz çift çizgi yok |
| Açılır menü | `--ui-menu-shadow`, yalnızca gerekli katmanda |

- Glassmorphism, glow, backdrop blur ve ağır gölge varsayılan stil değildir.
- Bütün yüzeylere gölge eklenmez.
- Pill buton ürünün güncel varsayılanı değildir.
- Daireler avatar, radyo, gerçek dairesel kontrol ve anlamlı durum göstergesinde kullanılabilir.
- Fotoğraf üstü koyu gradient, okunabilirlik için mevcut bir istisnadır. Mor/mavi/pembe dekoratif gradientlerle karıştırmayın.

## 7. Buton, bağlantı ve form sözleşmesi

### Ortak buton örneği

Mevcut web projesinde önce `.button`, `.green`, `.white`, `.outline` sınıflarını inceleyin. Aşağıdaki örnek yeni projeye aktarım içindir; bu depoda aynı kuralları ikinci kez ekleme talimatı değildir.

```css
.brand-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  min-height: 52px;
  padding: 15px 23px;
  border: 1px solid transparent;
  border-radius: var(--ui-control-radius);
  font-family: inherit;
  font-size: 13px;
  font-weight: 750;
  color: white;
  background: var(--green);
}
```

- Navigasyon `<a>` / framework link’i; yerel işlem `<button>`.
- Her butonda dekoratif ok bulunması gerekmez. Mevcut karşılığını örnek alın.
- Birincil ve ikincil işlemler ayırt edilir; her aksiyon büyük yeşil buton olmaz.
- Portal butonları hover’da sıçramaz. Mevcut ana tanıtım butonunun onaylı hover davranışı ayrıdır.
- Odak halkası görünürdür. Ana referans: 3px `--ui-focus`, 5px offset.
- Form etiketleri görünür olmalıdır; placeholder etiketin yerine geçmez.
- Hata mesajı ilgili alanın yakınında, kısa ve yapılabilir olmalıdır.
- Seçili, disabled, hata ve işlem sonrası durumları düşünülür. Sadece normal görünüm çizilmez.
- Input için doğrulanmış tek bir orijinal tasarım yoktur. Bu yüzden bütün input boyutlarını keyfî biçimde tek ölçüye refactor etmeyin.

## 8. İkon sistemi

Mevcut ürün, JSX içinde tanımlı çizgisel SVG kullanır:

```jsx
<svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.7"
  strokeLinecap="round"
  strokeLinejoin="round"
  aria-hidden="true"
>
  {/* Aynı işleve ait mevcut path */}
</svg>
```

Kaynaklar: `app/site.tsx` içindeki `Icon`, `app/giris/login.tsx` içindeki `Glyph`.

- Mevcut işlevler: ok, otobüs, tramvay, vapur, bisiklet, fincan, bina, QR, onay, temassız işareti, cüzdan; portalda kullanıcı, belge, konum, bildirim ve çıkış.
- Yeni bir ikon kütüphanesi eklemeyin; emojiyle boşluk doldurmayın.
- Otobüse otobüs, tramvaya tramvay, vapura gemi/bot işareti gerekir.
- Kullanılmayan bir ikonun varmış gibi import edilebildiğini varsaymayın; mevcut yardımcılar export edilmiş ortak paket değildir.
- Temassız işareti `)))` metni değildir. Mevcut `wave` SVG’sini kullanın.
- KOBİL işareti mevcut `viewBox="0 0 20 22"`, `M3 3v16M16 3l-8 8 8 8` yoludur; marka çizgisinin 3 stroke kalınlığı normal ikonlardan farklıdır.
- Tek başına tıklanan ikonun erişilebilir adı olmalı; dekoratif SVG ekran okuyucudan gizlenmelidir.

## 9. Kart tasarımı

### Fiziksel kartlar

- Yatay oran yaklaşık 1.62.
- Üstte kart türü, karşı tarafta sağlayıcı.
- Ortada güçlü `Kocaeli` yazısı.
- Altta küçük `ULAŞIMIN YANINDA` ve gerçek temassız işareti.
- Arka planda düşük opaklıklı halka; glow değildir.

| Tür | Renk | Anlam |
|---|---|---|
| Tam Kart | `--lime` | Standart tarife |
| Öğrenci Kartı | `--beige` | Öğrenci hakkına bağlı tarife |
| 65+ Kart | `--blue` | Yaş ve mevzuat kapsamındaki hak |
| Sosyal Kart | `--ui-social-card` | Programa ve hak sahipliğine bağlı destek |
| Dijital Kart | `--green` + mevcut çizgisel kaplama | Fiziksel karta alternatif kullanım; yeni tarife paketi değil |

Ana sayfadaki yelpazede **Tam Kart öndedir**. Dijital Kart kendiliğinden premium veya daha avantajlı kart olarak öne alınmaz. “Yedek Kart” geri getirilmez.

Küçük önizlemelerde logo, temassız işareti ve yazı orantılı küçülür. 100px genişlikteki minyatürde 19px boyutlu sabit bir ikon kullanıp kartı bozmayın. Ana kartı farklı renkle yeniden yorumlamayın.

## 10. Fotoğraf ve görsel kullanımı

- Gerçek Kocaeli, gerçek ulaşım aracı, gerçek KOBİS ve gerçek tesis fotoğrafları tercih edilir.
- Fotoğraf ile metnin konusu eşleşir. Havuz fotoğrafı kafe haberi olarak kullanılmaz.
- Tramvay, 41K, körfez vapuru, Kartepe teleferiği ve Gebze–Darıca metro projesi ayrı konulardır.
- Yanlış şehre ait araç veya dekoratif stok bisiklet bu ürünün yerine geçmez.
- Hero fotoğrafının çözünürlüğünü gerçekten kontrol edin. Küçük görseli büyütüp yüksek kaliteli diye sunmayın.
- Görselin aspect ratio ve `object-position` değerleri hedef ekranda kontrol edilir.
- Yerel asset kullanımı tercih edilir; uzak URL’nin sürekli çalışacağı varsayılmaz.
- Kaynak ve lisans kaydı korunur. Belediyenin haberinde yer alması otomatik sınırsız yeniden kullanım lisansı değildir.
- KOBİS galerisinde fotoğraf altı büyük başlık/açıklama yoktur; oklar, küçük önizlemeler ve erişilebilir adlar vardır.
- Küçük resimler ayrı `*-thumb.jpg` dosyalarıdır ve eager yüklenir.
- Geçmişte üretilen el fotoğrafları arşivde bulunur; bu onların hâlen sayfada kullanıldığı anlamına gelmez.

## 11. Hareket ve etkileşim

- Hareket bilgiye hizmet eder; sayfayı “canlı” göstermek tek başına gerekçe değildir.
- Eklenen rehber fotoğraflarında hover zoom ve bilgi kartlarında hover lift kaldırılmıştır. Geri getirmeyin.
- Mevcut ana kart yelpazesinin onaylı hareketini genel temizlik sırasında değiştirmeyin.
- Ulaşım fotoğraf geçişi korunur; dekoratif sürekli zoom eklenmez.
- Aynı anda iki ulaşım fotoğrafının çift pozlama gibi görünmesini engelleyin.
- `prefers-reduced-motion` desteklenir.
- Klavye ile kontrol, duraklatma ve dokunmatik kaydırma ilgili bileşende korunur.
- İşlevsel carousel’i “animasyonları temizliyorum” diyerek sabit resme çevirmeyin.

## 12. Metin tonu

Kısa, Türkçe, kullanıcıya ne yapacağını anlatan metin yazın. Bilgi ekranında işlem adını kullanın.

| Kaçınılacak | Uygun karşılık |
|---|---|
| Finansal özgürlüğünün kilidini aç | Kart başvurusu |
| Şehir deneyimini bir üst seviyeye taşı | Kartlarını yönet |
| Kartına bir adım daha yakınsın | Başvurun alındı |
| Yolculuğunun tarifesi, açık ve net | Güncel tarifeler |
| Seamless / Unlock / Elevate / Powerful | Somut Türkçe işlev adı |

Mevcut tanıtım hero’sunda onaylanmış marka cümleleri vardır; hepsini “AI metni” sayarak değiştirmeyin. İşlem ekranının tonu ile tanıtım alanının tonu farklıdır.

- Kullanıcı adı: örnek hesapta Halil Anık.
- Dil: `tr-TR`; para birimi TL / ₺. Yeni para tutarlarında yerel format kullanın.
- Sabit mock tarihleri canlı zaman veya gerçek işlem tarihi gibi sunmayın.
- İndirim, ücretsiz kullanım, kart kabulü ve kampanya koşulu uydurmayın.
- KOBİL’i gerçek belediye şirketi olarak tanıtmayın.

## 13. Tek marka, farklı proje

### Taşınacaklar

Palet ve semantik roller, fontlar, kart ailesi, wordmark, ikon çizgi dili, buton/focus yaklaşımı, Türkçe ton, yerel fotoğraf kullanımı.

### Aynen taşınması gerekmeyenler

Ana sayfanın kart yelpazesi, portal sidebar’ı, belirli hero yüksekliği, aynı bölüm sırası, aynı fotoğraf veya aynı örnek kullanıcı verisi.

### Karar örnekleri

- **Spor tesisi randevu uygulaması:** Mevcut renk ve kontrol dili; saat, kapasite ve rezervasyon bilgisi. Ana sayfa kart yelpazesini sırf marka benzesin diye ekleme.
- **Kart başvuru portalı:** Daha yoğun ve soldan hizalı işlem alanı; adım göstergesi, belge durumu, teslimat. Pazarlama hero’sunu her adıma kopyalama.
- **KOBİS ekranı:** İstasyon, uygun bisiklet, iade ve yolculuk bilgisi. Mağaza tipi “bisiklet satın al” ürün listesiyle karıştırma.
- **Tanıtım sitesi:** Büyük marka tipografisi, gerçek fotoğraflar ve net bağlantılar. Her bölümde aynı üç kart kalıbını tekrarlama.

Bu örnekler yeni proje uyarlamalarıdır; şu anda çalışan entegrasyon listesi değildir.

## 14. Ajan çalışma protokolü

1. İstenen kapsamı belirle: stil düzeltmesi mi, yeni işlev mi, yeni proje mi?
2. İlgili mevcut bileşeni bul ve computed/source stil değerlerini oku.
3. Değiştirilmeyecek bileşenleri açıkça listele.
4. Emin olmadığın kaynak veya davranışı değişiklik yapmadan sor.
5. Küçük ve geri alınabilir patch yap; genel selector’larla bütün siteyi etkileme.
6. Bilgi ekranı için gerekiyorsa metni sadeleştir; hukuki veya işlevsel anlamı değiştirme.
7. Masaüstü, 390px mobil, klavye ve ilgili işlem durumunu kontrol et.
8. Yapılan değişiklikleri dosya bazında raporla; yapılmayan testi yapıldı diye yazma.

Bir sayfa benzerliği sorunu görüp bileşen ağacını, form state’ini veya API kontratını stil görevi içinde yeniden yazmak yasaktır.

### Tamamlama kontrol listesi

- [ ] Yeni renk/font/kütüphane eklenmedi veya kullanıcı tarafından açıkça istendi.
- [ ] Kart renkleri ve marka yazımı doğru.
- [ ] Uygun mevcut komponent referans alındı.
- [ ] Görsel kaynakları ve alt metinleri doğru.
- [ ] Tekrarlayan gereksiz badge, ikon ve hero eklenmedi.
- [ ] Hover scale, glow, blur ve ağır gölge geri gelmedi.
- [ ] Mevcut işlev ve layout korundu.
- [ ] Mobilde sayfanın tamamı yatay taşmıyor.
- [ ] Görünür label ve klavye focus var.
- [ ] Mock ile canlı hizmet ayrımı doğru.
- [ ] Değişiklik ve doğrulama raporu somut.

## 15. Antigravity / Gemini için başlangıç görevi

Aşağıdaki metin, bu dosyalar yeni bir projeye eklendikten sonra kullanılabilir:

```text
Önce design.md ve project-info.md dosyalarını oku.
Bu proje Kocaelikart markasını kullanıyor. Mevcut onaylı Kocaelikart
bileşenlerini referans al; eski Rillo görünümünü geri getirme.

Önce ilgili dosyaları ve stil sapmalarını listele. Görev stil düzeltmesiyse
layout, bileşen hiyerarşisi, state ve işlevleri değiştirme.
Yeni renk, font veya ikon kütüphanesi ekleme. Belgedeki mevcut değerleri kullan.
Bilmediğin entegrasyonu varmış gibi yazma. Mock verileri canlı sistem sanma.
Belirsiz noktayı sor; küçük patch yap; ilgili masaüstü/mobil durumları doğrula.
Sonunda dosya bazında neyi değiştirdiğini ve hangi kontrolleri yaptığını yaz.
```

Bu bir başlangıç prompt’udur; IDE’nin özel konfigürasyon dosyası değildir. Antigravity’de ayrıca bir kural dosyası kullanılacaksa kurulu sürümün gerçek davranışı doğrulanmalı ve bu iki belgeye referans verilmelidir. Otomatik yükleme varmış gibi varsayım yapmayın.
