---
document_role: repository_handoff_and_product_context
project: kocaelikart-web
language: tr-TR
snapshot_date: 2026-11-05
implementation_status: interactive_frontend_prototype
companion_document: design.md
---

# Kocaelikart web — Proje bilgisi ve ajan devir belgesi

## 0. İlk okunacak özet

Bu depo, **Kocaelikart markalı çok sayfalı Next.js web sitesi ve interaktif kart başvuru portalıdır**. Çalışan bir frontend taslak uygulamasıdır. Canlı belediye kart sistemine bağlı değildir.

Depoda üç ayrı uygulama vardır: kökte Next.js web projesi, flutter-app/ altında Flutter ulaşım cüzdanı ve ekomobil-app/ altında ayrı Ekomobil Flutter uygulaması. Web görevi Flutter kodlarını değiştirme izni değildir; mobil görevi de web arayüzünü değiştirme izni değildir.

Bu belgenin ana teknik akışı Next.js uygulamasını anlatır; Flutter için aşağıdaki ayrı uygulama bölümünü ve flutter-app/README.md dosyasını okuyun. Bu dosya **proje gerçeklerini**, `design.md` ise **taşınabilir marka ve UI kurallarını** anlatır. Başka bir projede aynı marka kullanılacaksa `design.md` taşınabilir; bu dosyadaki route, state, mock veri ve bağımlılıklar otomatik olarak yeni projenin özellikleri haline gelmez.

Antigravity/Gemini ajanı bu belgeleri açıkça okumalıdır. Dosya isimlerinin IDE tarafından otomatik yüklendiği varsayılmaz. Bu belgeler gizli sistem prompt’u veya güvenlik sınırlarını aşma talimatı değildir.

### En önemli beş gerçek

1. **Tasarım referansı mevcut onaylı Kocaelikart bileşenleridir; ham Rillo tasarımı değildir.**
2. Portal girişi, başvurular, kartlar ve bildirimler örnek verilerle yerel çalışır.
3. Gerçek SMS, oturum servisi, veritabanı, ödeme veya dosya yükleme endpoint’i yoktur.
4. Ana sayfa, kartlar, kullanım alanları ve şehir yaşamı ayrı URL’lerdir; site one-page değildir.
5. Kullanıcının güncel görevini genişletmeden, küçük ve geri alınabilir değişiklikler yapılır.

## 1. Ürün ve kapsam

| Alan | Amaç |
|---|---|
| Tanıtım sitesi | Kart türlerini, ulaşımı, KOBİS’i, şehir hizmetlerini ve mobil uygulamayı anlatmak |
| Kart bilgi sayfaları | Bakiye sorgulama, kart türleri, ücretsiz ulaşım, başvuru noktaları, tarifeler ve SSS |
| Online işlemler portalı | Hesaba giriş, örnek kart başvurusu, kart listesi, profil ve başvuru takibi |
| Marka sistemi | Kocaeli kart ailesi, mevcut renkler, tipografi ve çizgisel ikon dili |

Hedef kullanıcılar: Kocaeli’de günlük ulaşımı kullanan kişiler, öğrenciler, yaşa/hak sahipliğine bağlı tarife kullanıcıları, kart başvurusu yapmak isteyenler ve şehir hizmetlerini inceleyenler.

Bu kapsam bir resmî hizmet yayını iddiası değildir. Belediye, iştirak ve ürün isimleri içerikte geçse de taslakta var olan her akışın o kurumların gerçek sistemine bağlandığı varsayılamaz.

## 2. Depo konumu ve çalışma alanı sınırı

Bu bilgisayardaki mevcut proje kökü:

```text
C:/Users/Danil/Documents/Codex/2026-11-02/se/outputs/rillo-next
```

Klasör adının `rillo-next` olması geçmişten kalır. `package.json` adı `kocaelikart-web` ve görünür ürün markası Kocaelikart’tır. Klasörü veya paketi sırf eski isim göründü diye görev dışı yeniden adlandırmayın; bağlantıları ve çalışma yollarını bozabilir.

- Web önizleme adresi: `http://127.0.0.1:3000/`.
- Önceki Flutter önizlemesinde `8080` kullanılmıştır; web sunucusuyla karıştırmayın.
- Bu projenin Git deposu kendi kökünde oluşturulmuştur.
- Flutter kaynakları flutter-app/ altında ayrı tutulur. Önceki çalışma alanındaki özgün Flutter klasörü ve diğer kullanıcı projeleri aktarım sırasında değiştirilmedi.

Başka bilgisayara taşındığında bu mutlak yol geçerli olmayabilir. Komutları yeni depo kökünden çalıştırın; eski kullanıcı adı ve dizin yapısını zorunlu bağımlılık yapmayın.

## 3. Teknoloji yığını — koddan alınan anlık durum

| Parça | Mevcut değer |
|---|---|
| Framework | Next.js 16.4.5, App Router |
| UI | React 19.3.1 / React DOM 19.3.1 |
| Dil | TypeScript; strict açık |
| Stil | Global CSS + portala ait ek CSS |
| Ana font | Yerel Manrope |
| Paket yöneticisi | npm; package-lock.json mevcut |
| Build | Next.js üretim derlemesi |
| Arka uç | Bu projede uygulanmadı |
| Test runner | package.json içinde yapılandırılmış test script’i yok |

Bu değerler 5 Kasım 2026 kaynak kodu durumudur; güncel internet sürüm önerisi değildir. Gerçek sürümler için her zaman `package.json` ve lockfile’ı okuyun. Belgeye dayanarak bağımlılık yükseltmeyin.

Tailwind, shadcn, bir üçüncü taraf ikon kütüphanesi, Supabase veya ORM bu projenin mevcut bağımlılığı değildir. Örnek kod yazarken varmış gibi import etmeyin.

## 4. Dosya haritası

```text
app/
  layout.tsx                       # Dil, temel metadata ve global stil import’u
  page.tsx                         # Ana sayfa route’u
  site.tsx                         # Ortak site ve sayfa bileşenleri; client component
  globals.css                      # Marka, sayfa, responsive ve ortak stil kuralları
  card-information.tsx             # Kart konuları, SSS ve bilgi bileşenleri
  kartlar/
    page.tsx
    bakiye-sorgulama/page.tsx
    ulasim-kartlari/page.tsx
    ucretsiz-ulasim/page.tsx
    basvuru-noktalari/page.tsx
    tarifeler/page.tsx
    sik-sorulan-sorular/page.tsx
  kullanim-alanlari/page.tsx
  sehirde-yasam/page.tsx
  giris/
    page.tsx                       # Portal metadata ve route girişi
    login.tsx                      # Giriş, hesap paneli ve başvuru state’i
    portal.css                     # Portal stilleri; mevcut tema değerlerini kullanır
public/
  manrope.ttf, manrope-OFL.txt
  roboto-regular.ttf, roboto-bold.ttf, roboto-license.txt
  app-screens/                     # Mobil uygulama PNG ekranları
  transport/                       # Gerçek ulaşım fotoğrafları
  kobis/                           # Ana fotoğraflar ve ayrı küçük resimler
  city/                            # Maide, otopark ve spor tesisi fotoğrafları
  fotograf-kaynaklari.txt           # Fotoğraf kaynak/lisans bilgileri
  kobis-bicycle.svg                 # Önceki vektör; ana KOBİS galerisi artık fotoğraflı
  kocaeli-hand*.png                 # Tarihsel üretilmiş asset’ler; aktif kullanım varsayma
docs/
  ui-consistency-audit.md           # Son tasarım tutarlılık değişiklikleri
  consistency-portal-*.jpg          # Tutarlılık sonrası ekran görüntüleri
  original-design-reference.jpg    # Tarihsel Rillo referansı
  rillo-website-reference.jpg       # Tarihsel Rillo referansı
  card-content-sources.md
  transport-image-sources.md
  ...                              # Farklı sürümlere ait kanıt görselleri
README.md                          # Çalıştırma ve tarihsel gelişim notları
design.md                          # Marka/UI sözleşmesi
project-info.md                    # Bu belge
```

`site.tsx` ve CSS dosyaları tarihsel olarak yoğun/uzun satırlıdır. Birkaç stil düzeltmesi için tüm dosyayı yeniden biçimlendirmek büyük diff üretir; görev kapsamı gerektirmiyorsa kaçının. İnceleme kolaylığı için sadece ilgili selector veya metni hedefleyin.

## 5. Route haritası

| URL | İşlev | Kaynak |
|---|---|---|
| `/` | Ana tanıtım sayfası | app/page.tsx → SitePage |
| `/kartlar` | Kart karşılaştırması ve açıklamalar | app/kartlar/page.tsx → SitePage |
| `/kullanim-alanlari` | Ulaşım, metro projesi, KOBİS ve planlanan hizmetler | app/kullanim-alanlari/page.tsx → SitePage |
| `/sehirde-yasam` | Şehir içerikleri ve tür filtresi | app/sehirde-yasam/page.tsx → SitePage |
| `/kartlar/bakiye-sorgulama` | Resmî bakiye sorgulama kanalına bilgi/yönlendirme | card-information.tsx |
| `/kartlar/ulasim-kartlari` | Kart türü bilgileri | card-information.tsx |
| `/kartlar/ucretsiz-ulasim` | Hak sahipliği bilgileri | card-information.tsx |
| `/kartlar/basvuru-noktalari` | Başvuru noktası kanalları | card-information.tsx |
| `/kartlar/tarifeler` | Güncel tarife kanallarına bağlantılar | card-information.tsx |
| `/kartlar/sik-sorulan-sorular` | 13 özet soru/yanıt | card-information.tsx |
| `/giris` | Giriş ve aynı route içinde değişen hesap/başvuru ekranları | app/giris/login.tsx |

`/giris` içindeki hesap görünümü, kart seçimi veya takip ekranı ayrı bir URL değildir. Bunlar React state ile değişir. `/dashboard` veya `/basvuru` route’u varmış gibi bağlantı eklemeyin; route’u gerçekten oluşturmak ayrı bir işlevsel değişikliktir.

## 6. Ortak bileşenler

### SitePage

- `page` prop’u ana sayfa, kartlar, kullanım alanları, şehir yaşamı veya kart alt konusu seçer.
- Header, mobil menü, footer ve yerel diyalogları barındırır.
- Header’daki `Giriş yap` `/giris` route’una gider.
- Mobil menünün açık/kapalı state’i vardır.
- Diyalogda `showModal`, gövde kaydırma kontrolü ve önceki odağı geri verme davranışı vardır.
- Diyalog/menü davranışını görsel temizlik sırasında değiştirmeyin.

### Card ve MiniCard

- `Card`: ana sayfa ve kart anlatımında kullanılan referans bileşen; `site.tsx` içinde.
- `MiniCard`: portalda kullanılan karşılık; `login.tsx` içinde.
- Türler: Tam, Öğrenci, Dijital, 65+, Sosyal. Portal başvuru seçenekleri dört fiziksel karttır; Dijital Kart başvuru türü değildir.
- Bu yardımcılar ortak bir export edilmiş tasarım sistemi paketi değildir. Başka projeye taşırken kaynak ve lisans dosyalarını açıkça dahil edin; hayalî package import’u yazmayın.

### Kart bilgi bileşenleri

`CardSubnav`, `CardServiceLinks`, `CardInformation`, `OfficialFaq` aynı konuların farklı sayfalarda tutarlı kullanımını sağlar. `cardTopics` konuların isimlerini ve slug’larını tanımlar.

### TransportCarousel

- Beş fotoğraf: 41K otobüs, Akçaray, vapur, Kartepe teleferiği, Gebze–Darıca metro projesi.
- Otomatik aralık 5500ms.
- Sekme görünür değilken yeni slayt seçilmez.
- Reduced-motion ve duraklatma desteği vardır.
- Duraklatma kontrolü klavye odağında görünür; standart görünümde fotoğraf üzerinde büyük kontrol paneli yoktur.
- Fotoğraf arka plan, metin üstündedir. Eski ayrı başlık + ayrı slider düzenini geri getirmeyin.

### KobisGallery

- Altı gerçek fotoğraf, scroll-snap, oklar, klavye yön tuşları ve küçük önizlemeler.
- Ana dosyalar: bikes, station, ride, renewal, coast, daily.
- Her fotoğrafın `*-thumb.jpg` karşılığı vardır.
- Altında büyük açıklama kartı yoktur.
- `onScroll` seçili önizlemeyi günceller.
- Mevcut web galerisi statik yerel fotoğraflardır; istasyon API’sine bağlı harita değildir.

### LifeGuide

Tümü / Mola / Hareket filtreleri yerel içerik dizisini filtreler. Açılır detaylar native `details` kullanır. Fotoğraf ve içerik konusu eşleşmelidir.

## 7. Portalın durumu ve işlem akışı

### 7.1 Giriş

`auth`: `phone` → `code` → `account`.

- Telefon doğrulama kuralı: rakamlar ayıklandıktan sonra `^5\d{9}$`.
- Kod: **123456**, sabit örnek değer.
- SMS gönderilmez.
- `Örnek hesapla keşfet` doğrudan örnek hesaba geçer.
- Bu bir güvenlik sınırı veya gerçek kimlik doğrulaması değildir.
- Örnek isim Halil Anık; örnek e-posta `halil.anik@example.com`.

Test sırasında gerçek kullanıcı telefonu, kimlik belgesi veya özel e-posta kullanmak gerekmez. `5000000000`, 123456 ve örnek belgeler yeterlidir.

### 7.2 Hesap görünümleri

`view`: overview / applications / cards / profile / help.

- Genel bakış: gerçek yerel fotoğraf, iki örnek kart, başvuru özeti ve devam eden örnek başvuru.
- Başvurularım: mevcut oturumdaki kayıtlar ve varsa taslak.
- Kartlarım: Tam ve Öğrenci örnek kartı, öncelikli kart seçimi.
- Kişisel bilgiler: ad, soyad, e-posta, doğum tarihi düzenlemesi.
- Yardım: başvuru, belge ve teslimat soruları.
- Bildirim menüsü: örnek bildirimler.

Başlangıç verileri ürünün gerçek müşteri kayıtları veya güncel kart bakiyeleri değildir.

### 7.3 Yeni başvuru — beş adım

| İndeks | Ekran | Kontrol |
|---|---|---|
| 0 | Kart türü | Tam / Öğrenci / 65+ / Sosyal seçimi |
| 1 | Kişisel bilgiler | Ad, soyad, doğum tarihi ve e-posta alanları |
| 2 | Belgeler | Kart türüne göre gerekli dosya adları |
| 3 | Teslimat | Merkezden veya adrese; adres seçildiyse boş olmaması |
| 4 | Onay | Özet bilgilerin gösterilmesi ve yerel tamamlanma |

Belgeler:

- Tam: vesikalık fotoğraf.
- Öğrenci: vesikalık fotoğraf ve öğrenci belgesi.
- 65+: vesikalık fotoğraf ve kimlik belgesi.
- Sosyal: vesikalık fotoğraf ve hak sahipliği belgesi.

Bu, mevcut taslağın örnek belge modelidir; güncel resmî başvuru gereklilikleri olarak sunulamaz.

Dosya input’u JPEG, PNG, PDF kabul eder; istemcide 5 MB boyut kontrolü vardır. Gerçekte dosya içeriği sunucuya gönderilmez. State’te dosya adı tutulur. `Örnek belgelerle doldur` gerçek dosya seçmeyi gerektirmeden akışı denetir. Input `accept` ve istemci kontrolü üretim güvenliği veya gerçek dosya doğrulaması değildir.

Teslim merkezleri, UI içindeki örnek seçeneklerdir. Gerçek adres, çalışma saati veya hizmet kapsamı doğrulanmış veri olarak varsayılmaz.

### 7.4 Tamamlama ve takip

- Başvuru tamamlanınca oturumdaki `apps` listesine eklenir.
- Örnek numara `KK-2026-...` biçiminde üretilir; kurumsal benzersizlik garantisi yoktur.
- Örnek tarih sabittir; canlı sistem zamanı değildir.
- Durum: Başvuru alındı; başlangıç örneğinde İnceleniyor kaydı da vardır.
- Takip ekranında başvuru, belge kontrolü, kart hazırlama ve teslim adımları görünür.
- Durumlar gerçek üretim veya kargo olaylarından gelmez.
- “Kart tesliminde ödeme” görsel bir tercih bilgisidir; ödeme işlemi yapılmaz.

### 7.5 Taslak ve veri ömrü

- `draft` ve `draftStep` aynı oturumda kaldığı adıma dönüşü sağlar.
- State React `useState` ile bellektedir.
- Sayfa yenilendiğinde başlangıç durumuna dönülür.
- localStorage, sessionStorage, sunucu kaydı veya kalıcı kullanıcı profili yoktur.
- Ajan, kalıcılığı veya gerçek oturumu varmış gibi anlatmamalıdır.

## 8. Entegrasyon matrisi

| Konu | Mevcut durum | Ajanın yapmaması gereken |
|---|---|---|
| Kart başvurusu | Yerel interaktif prototip | Gerçek başvuru gönderildi demek |
| Giriş/SMS | Sabit örnek doğrulama | 123456’yı üretim kimlik doğrulaması olarak kullanmak |
| Belgeler | Dosya adı ve örnek belge state’i | Gerçek dosya depolaması varmış gibi davranmak |
| Ödeme | Gerçek ödeme yok | Kart bilgisi toplamak veya ödeme alındı demek |
| Bakiye | Bilgilendirme/resmî bağlantı | Hayalî API sonucu üretmek |
| KOBİS | Web’de fotoğraf ve tanıtım | Canlı uygun bisiklet/istasyon sayısı uydurmak |
| Belediye tesisleri | Planlanan ödeme/indirim entegrasyonu | Bugün her tesiste kart geçiyor demek |
| Metro | Gebze–Darıca proje bilgisi | Aktif sefer/kart kabulü veya açılış tarihi uydurmak |
| Mağaza bağlantıları | Mevcut resmî uygulama kayıtlarına dış bağlantı | Yeni tasarım mağazada yayında demek |
| Play Store telefonu | HTML/CSS giydirme + uygulama ekranları | Gerçek mağaza ekran görüntüsü sanmak |

flutter-app/lib/kobis_data.dart, Ruti API KOBİS istasyon verisini ve konum akışını içerir; paketlenmiş JSON yedeği vardır. Bu, Next.js projesinde aynı API bağlantısının uygulanmış olduğu anlamına gelmez. Bir API görevi gelirse ilgili uygulamanın kaynaklarını inceleyin.

## 9. İçerik ve kurum doğruluğu

- UlaşımPark ve Antikkapı, içerikte belediye iştirakleri olarak ele alınır.
- Spor tesisleri ayrıca şirket adı gibi sunulmaz; belediye hizmeti olarak ayrılır.
- KOBİL bu tasarım için oluşturulmuş konsept sağlayıcı adıdır.
- Sosyal Kart ile 41 Kart sosyal destek programlarının bütün koşulları aynı kabul edilmez.
- Dijital Kart yeni tarife veya premium paket değildir.
- İndirim, ücretsiz süre/km, sefer bilgisi, yaş koşulu, şirket işletmesi veya tesis tarifesi değişebilen konulardır. Yeni gerçek bilgi eklenecekse güncel resmî kaynak kontrol edilir.
- Mevcut örnek veri, içerik kaynağı yerine geçmez.
- SSS metni UlaşımPark’ın konu başlıklarına göre özetlenmiştir; tam kaynak kopyası değildir.

Kaynak belgeler:

- `docs/card-content-sources.md`
- `public/fotograf-kaynaklari.txt`
- `docs/transport-image-sources.md` — tarihsel kayıt; bazı kullanım açıklamaları daha eski sürüme aittir.
- `docs/tram-license.json`

Wikimedia Akçaray fotoğrafı Sakhalinio / CC BY-SA 4.0 atfıyla kaydedilmiştir. Başka projeye taşırken kaynak ve lisans notlarını koruyun. İnternetten indirilen diğer görselleri otomatik olarak kamu malı saymayın; yayına hazırlıkta hak kontrolü ayrı yapılır.

## 10. Çalıştırma ve doğrulama

Depo kökünde:

```powershell
npm ci
npm run dev
```

Önizleme: `http://127.0.0.1:3000/`.

Üretim kontrolü:

```powershell
npm run typecheck
npm run build
npm start
```

- `dev` ve `start` aynı 3000 portunu kullanır; aynı anda başlatmayın.
- Mevcut süreç varsa ikinci bir sunucuyu körlemesine açmayın.
- Windows’ta açık Next üretim süreci `.next` çıktılarıyla çakışabilir. Yeniden build öncesi yalnızca bu projeye ait süreç olduğunu doğrulayın.
- `docs/preview.pid`, `preview.log`, `preview-error.log` çalışma yardımcılarıdır; PID dosyasındaki sayı yeni oturumda doğru kabul edilmez.
- Bütün node süreçlerini kapatmayın. Kullanıcının diğer uygulamalarına müdahale etmeyin.
- Arka plan sunucusu açılacaksa Windows’ta gizli pencere tercih edin.
- Derleme hatasını gizlemek için lockfile silmeyin veya paketleri görev dışı yükseltmeyin.

Son kaynak durumu Next.js üretim derlemesinde 13/13 üretim işini başarıyla tamamlamıştır. Bu sayı yukarıdaki herkese açık route sayısı olarak yorumlanmamalıdır; framework içi sayfalar da build çıktısına dahil olabilir.

## 11. Test yaklaşımı

Yapılandırılmış unit/e2e test runner yoktur. Yapıldı denebilecek kontroller yalnızca gerçekten çalıştırılanlardır.

### Stil düzeltmesinde

- TypeScript ve üretim build.
- Etkilenen görünümün masaüstü ve 390px mobil kontrolü.
- Yatay taşma kontrolü.
- Focus, hover, seçili durum ve hata durumu.
- İlgili işlemin çalıştığını gösteren kısa test.
- Korunacak alanların Git diff veya stiller üzerinden karşılaştırılması.

### Başvuru akışı test senaryosu

1. `/giris` → Örnek hesapla keşfet.
2. Yeni kart başvurusu → Öğrenci Kartı.
3. Kişisel bilgilerden sonraki adıma geç.
4. Belgeler boşken devam etmeyi dene; açıklama görünmeli.
5. Örnek belgelerle doldur → teslimat.
6. Adrese teslim seç, boş adresle devam etmeyi dene.
7. Uydurma test adresi gir → onay → başvuruyu tamamla.
8. Yeni kayıt ve takip ekranını doğrula.
9. Ayrı denemede bir adımı taslak kaydet; Başvurularım’dan aynı adıma dön.
10. Profil kaydı ve öncelikli kart seçiminin durum mesajlarını kontrol et.

Bu senaryo gerçek kimlik belgesi, canlı SMS veya ödeme bilgisi istemez.

### Site test senaryosu

- Ana menü ve mobil menü doğru route’a gider.
- Ana sayfada kaldırılmış belediye ekosistem bölümü geri gelmemiştir; kalan hizmet alanı vardır.
- Üç adımda tek üst çizgi ve aradaki ayraçlar korunur.
- KOBİS’in altı ana fotoğrafı ve küçük resimleri yüklenir; ok/seçim çalışır.
- Şehir yaşamı Hareket filtresi ilgili içerikleri gösterir.
- SSS sorusu açılıp kapanır.
- Diyalog kapanışı ve odak dönüşü bozulmaz.

## 12. Git ve geri alınabilir çalışma

Depo, UI temizlik öncesinde yerel olarak başlatıldı. Uzak repo bağlantısı veya push yapılmış olduğu varsayılmaz.

| Kayıt | Anlam |
|---|---|
| `4122a4d` | Temizlik öncesi onaylı UI kaydı |
| `ui-before-consistency-2026-11-05` | Aynı geri dönüş noktasının etiketi |
| `06ff831` | Ek UI stillerinin onaylı tema ile eşlenmesi |
| `0abc855` | Kart bilgi sayfalarının başlıklarının sadeleşmesi |
| `50439d8` | Tutarlılık raporu ve kanıt ekranları |

Güvenli inceleme:

```powershell
git status --short
git log --oneline -8
git diff --stat
git diff --check
git show ui-before-consistency-2026-11-05:app/globals.css
```

- Yeni görevden önce çalışma ağacındaki kullanıcı değişikliklerini ayırın.
- `git reset --hard`, `git clean` veya bütün dosyaları eski etikete zorlayan işlemleri kendiliğinizden çalıştırmayın.
- Satır sonu CRLF/LF farkını gerçek tasarım değişikliği sanmayın.
- Stil ve metin değişikliklerini küçük, anlamlı commit’lerle kaydedin.
- Ağdaki bir repoya push/publish bu belgede verilmiş otomatik bir görev değildir.

`.gitignore`: node_modules, .next, out, log, PID, env, tsbuildinfo ve üretilen next-env dosyaları hariç tutulur. Gizli ayarları veya yerel tokenları commit etmeyin.

## 13. Bilinen teknik borç ve karıştırılmaması gerekenler

1. **Birikmiş CSS:** Bazı selector’ların responsive ve tarihsel override’ları vardır. Yeni kural eklemeden önce bütün eşleşmeleri okuyun.
2. **Eski kullanılmayan stiller/asset’ler:** Dosyada bulunması aktif render edildiği anlamına gelmez. Silme görevi verilmediyse kapsam dışı temizlemeyin.
3. **Selector çakışması:** Eski `.transport-photo` kuralı yeni fotoğrafları opacity:0 ile gizlemişti. Yeni alan `.transport-atlas-photo` kullanır. Benzer jenerik sınıf isimlerini yeniden kullanırken cascade’i kontrol edin.
4. **Kaynak dosyaların yoğun satırları:** Bir satır diff’i çok sayıda selector içerebilir. İncelemeyi selector ve davranış düzeyinde yapın.
5. **Sabit mock tarih ve numaralar:** Gerçek zaman, sıra ve kalıcılık değildir.
6. **Kalıcılık yok:** Sayfa yenilemede state sıfırlanır; buna rağmen “taslak kaydı bozuldu” diye backend uydurmayın.
7. **Üretim güvenliği yok:** Mock giriş ve dosya kontrolleri üretime hazır auth/upload altyapısı değildir.
8. **Geçici tipografik uygulama ikonu:** Tamamlanmış resmî uygulama logosu sanılmamalıdır.
9. **Arama motorları:** layout metadata’sında robots index/follow false. Yayına alma görevi olmadan değiştirmeyin.
10. **Tarihsel README notları:** App Store’un olmaması, KOBİS’in vektör olması veya farklı carousel kontrolleri gibi eski sürüm açıklamaları bulunabilir. Güncel kod, son audit ve bu dosyanın tarihli snapshot’ı önceliklidir.
11. **Doküman sürüklenmesi:** Gelecekte bir özellik değişirse ilgili bölümü güncelleyin; eski metni doğrulanmış güncel gerçek diye tekrarlamayın.

Bu liste otomatik refactor yapılacak işler listesi değildir. Kullanıcının verdiği kapsam dışında bunlara müdahale etmeyin.

## 14. Yapılacak iş türüne göre sınırlar

| Görev | Yapılabilecek | Ayrı karar gerektiren |
|---|---|---|
| UI tutarlılığı | Mevcut değerlerle CSS ve kısa metin düzeltmesi | Layout/state/API refactor |
| Yeni marka uyumlu ekran | design.md’ye göre mevcut örneklerden türetme | Yeni palet/font/kütüphane |
| Yeni işlev | Gerekli component/state geliştirmesi, açık kapsamla | Gerçek kurum entegrasyonu varsayımı |
| Backend bağlantısı | Mevcut mock sınırlarının belgelenmesi, API kontratının istenmesi | Sabit kodu gerçek auth gibi yayınlamak |
| Yayına hazırlık | İstenen build ve kontrol raporu | Kullanıcı istemeden deploy/push, gerçek SMS veya ödeme |

## 15. Devir teslim çıktısı

Bir işi tamamlayan ajan şunları raporlamalıdır:

- Hangi dosyalar değişti, neden?
- Hangi referans bileşen kullanıldı?
- Hangi görünüm ve davranış korundu?
- Hangi kontroller gerçekten çalıştırıldı?
- Gerçek servis bağlantısı var mı, yoksa mock mu?
- Hangi belirsizlik veya eksik bilgi kaldı?
- Git commit ve geri dönüş noktası nedir?

“Modernleştirildi”, “optimize edildi” gibi ölçülemeyen tek cümleler yerine somut dosya ve davranış bilgisi verin. Ekran değişikliği varsa mümkün olduğunda güncel ekran görüntüsüyle gösterin.

## 16. Ajan için hızlı başlangıç komutu

```text
Bu depoda çalışmaya başlamadan project-info.md ve design.md dosyalarını oku.
Önce git status ve ilgili kaynak dosyalarını kontrol et.
README'deki eski sürüm notlarıyla güncel kod çelişirse güncel kodu incele;
çelişkiyi sessizce bir varsayımla kapatma.

Görev yalnızca stil ise başvuru state'ini, route yapısını ve component
hiyerarşisini değiştirme. Mevcut Kocaelikart bileşenlerini örnek al.
Mock giriş/SMS/başvuruyu gerçek backend gibi sunma.
Çalışmayı küçük değişikliklerle yap, ilgili ekranları doğrula ve dosya bazında raporla.
```


## 17. Ayrı Flutter uygulaması — flutter-app/

Güncel Flutter prototipi aynı Git deposuna ayrı klasör olarak eklendi. Kaynak outputs/rillo; daha eski outputs/kocaeli_wallet kopyası kullanılmadı. Next.js kaynakları yerinde kaldı.

### Kaynak yapısı

- pubspec.yaml / pubspec.lock: paket adı rillo; sürüm 1.1.0+2; Dart >=3.10.0 <4.0.0.
- lib/: cüzdan, profil, kampanyalar, istatistik, KOBİS veri/UI ve kamera.
- assets/: avatar, KOBİS JSON yedeği, Manrope/Roboto ve lisansları.
- android/: Android kaynakları; mevcut Java 17 ve Gradle yapılandırması.
- web/: Flutter web başlangıcı ve ikonları.
- test/: widget ve KOBİS veri testleri.
- tool/: ekran yakalama testi; docs/: Flutter ekran kanıtları.

### Web prototipinden farkları

Flutter örnek bakiye ve tercihleri SharedPreferences ile saklar. Next.js portalı sayfa yenilemede sıfırlanan React state kullanır. Bu veri modellerini karıştırmayın.

Flutter KOBİS alanında gerçek harita/istasyon koordinatları, izinli cihaz konumu ve mobile_scanner ile kamera vardır. Kiralama ve kilit açma demodur; canlı bisiklet/boş park sayısı ve gerçek kilit bağlantısı yoktur. Kamera akışı herhangi bir QR veya elle 12135656 ile kiralama özetine geçebilir. Kart dondurma doğrulaması web girişinden ayrıdır; mobil README’yi okuyun.

Android namespace/applicationId com.rillo.wallet tarihsel teknik kimliktir; görev dışında yeniden adlandırmayın. Release mevcut haliyle debug imzası kullanır. Bu, mağazaya hazır imzalama yapılandırması değildir.

### Çalıştırma

flutter-app içinde: flutter pub get, flutter analyze, flutter test, flutter run -d chrome. Android için yerel SDK ve cihaz/emülatörle flutter run. APK build ayrı görevdir. Yerel SDK yolları, Gradle yardımcıları ve imza anahtarları kaynak aktarımına dahil değildir.

Flutter, Next.js build sürecinin parçası değildir. İki uygulamayı birlikte değiştirmek için görev kapsamı bunu içermelidir.


## Ekomobil — ayrı Flutter uygulaması (6 Kasım 2026)

Kaynak kodu ekomobil-app/ klasöründedir. Bu uygulama mevcut web ve ulaşım cüzdanından bağımsız çalışır. Tasarım dili ortak design.md dosyasına dayanır. Ekomobil görevlerinde ekomobil-app/README.md ve ekomobil-app/project-info.md belgelerini okuyun. Ruti arşivi 26 Haziran 2026 tarihli durak/hat/şekil kayıtlarıdır; canlı araç varışı veya doğrulanmış aktarma planlama servisi olarak sunulmaz. Ayrıntılı veri eşleştirme kuralları ekomobil-app/docs/ruti-integration.md içindedir.
