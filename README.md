# Kocaelikart — belediye hizmetleri için web deneyimi

## Ajanlar için güncel başlangıç belgeleri

- [design.md](design.md): Aynı marka dilini kullanacak farklı projeler için tasarım sözleşmesi.
- [project-info.md](project-info.md): Bu deponun mimarisi, route'ları, örnek veri sınırları, çalıştırma ve doğrulama rehberi.

Yeni bir görevden önce bu iki dosyayı okuyun. Aşağıdaki geçmiş geliştirme notları eski sürümleri de anlatır; güncel kod ve tarihli devir belgesiyle çelişen açıklamaları mevcut özellik olarak kabul etmeyin.


Ayrı Next.js projesi. Flutter uygulamasının kaynakları değiştirilmedi.

## Çalıştırma

- `npm install`
- `npm run dev` → http://127.0.0.1:3000
- `npm run build` ve `npm start` → üretim önizlemesi
- `npm run typecheck`

## Tasarım

Koyu yeşil, lime, açık mavi ve Manrope tipografisi. Uygulamadaki Kocaeli kart yazısı, Kentkart/KOBİL sağlayıcı işaretleri ve çizgisel dijital kart kaplaması web bileşenlerine uyarlandı. Tam, Öğrenci, 65+ ve Sosyal kartlar ücretli üyelik paketleri değildir; tarife/hak sahipliği temelinde anlatılır. Dijital kart bir tarife sınıfı değildir.

Kart detayları, kullanım alanları, SSS, gizlilik ve Google Play uygulama önizlemesi yerel diyaloglarla çalışır. Form veya ödeme verisi toplanmaz. Uygulama mağaza ikonu geçici bir tipografik yer tutucudur; nihai logo tasarlanmamıştır. Yeni uygulama için indirme bağlantısı henüz yoktur.

## Doğrulanan kurumlar ve önerilen entegrasyonlar

- UlaşımPark, belediye iştirakidir: https://www.ulasimpark.com.tr/haber-duyuru/dijital-ikiz-projesi-ulasimparka-odul-getirdi
- Antikkapı belediye iştirakidir; Maide Kafe & Restoran ve Antik Kafe işletmelerini bünyesinde anlatır: https://www.antikkapi.com.tr/Hakkimizda
- Öğrenci koşulları: https://www.kocaelikart.com/page/ogrenci_kart
- Ücretsiz kartlar: https://www.kocaelikart.com/page/serbest_kartlar
- Ulaşım kullanım alanları: https://www.kocaeli.bel.tr/hizmet/kocaelikart-199.html
- 41 Kart destekleri ayrı sosyal programlardır: https://www.kocaeli.bel.tr/hizmet/41-kart-gida-destek-programi-171.html

Belediye hizmet ödemeleri ve iştiraklerde indirimli ödeme, kullanıcının istediği yeni ürün konseptidir. Mevcut canlı kabul veya indirim anlaşması olarak sunulmaz; sayfada planlanan entegrasyon etiketi ve kapsam açıklaması vardır. Sosyal Kart görünümü, hakların tek cüzdanda gösterilmesi önerisidir; resmî 41 Kart tasarımı veya her kullanıcıya ücretsiz ulaşım vaadi değildir.

KOBİL, önceki mobil tasarımda oluşturulmuş konsept bilişim sağlayıcısı adıdır; gerçek bir belediye şirketi olarak doğrulanmamıştır. Resmî kurumların gerçek logoları yerine tipografik adları kullanılır.

Görsel yönün başlangıç referansı Rixlab'ın Rillo çalışmasıydı. Eski referans görselleri yalnızca docs arşivinde yer alır; sayfa artık bu görselleri veya eski markayı kullanmaz.

## Doğrulama (5 Kasım 2026)

- Next.js üretim derlemesi ve TypeScript kontrolü başarılı.
- 1440 px masaüstü ve 390 px mobil boyutta yatay taşma yok.
- Sayfa metninde eski marka, Visa, Mastercard, Trustpilot veya App Store yok.
- İç bölüm bağlantıları, mobil menü, kart koşulları, kullanım alanları, SSS açılır içeriği ve uygulama önizlemesi tarayıcıda kontrol edildi.
- Diyalog kapatma ve Escape ile çıkış çalışıyor; gövde kaydırması geri açılıyor.
- Güncel ekran görüntüleri: docs/kocaelikart-desktop.jpg, docs/kocaelikart-mobile.jpg ve docs/kocaelikart-hero.jpg.

## Çok sayfalı yapı

- `/`: Ana sayfa. Üst kart grubunun altındaki iki küçük açıklama kaldırıldı; hizmet ikonlarını içeren alt şerit korundu.
- `/kartlar`: Kart türleri, tarife/hak sahipliği karşılaştırması, dijital kart açıklaması ve kart başvuru SSS.
- `/kullanim-alanlari`: Otobüs, tramvay, deniz ulaşımı, KOBİS akışı ve planlanan belediye ödeme alanları.
- `/sehirde-yasam`: Kafe/tesis içerikleri, Tümü/Mola/Hareket filtreleri ve avantajların nasıl işleyeceği.

Her sayfanın ayrı URL’si ve metadata’sı var; ana menü ve alt bağlantılar sayfalar arasında dolaşır. Detay panelleri, yerel kart açıklamaları için korunur.

Fiş illüstrasyonunun yerini Kocaeli Tam Kartı tutan gerçekçi el görseli aldı. `public/kocaeli-hand.png` built-in image_gen ile üretildi. Son istem ve üretim ayrıntıları `docs/hand-image-prompt.md` içinde. Görsel dosyası proje içinde saklanır.

## Çok sayfalı sürüm doğrulaması

- Üretim derlemesi /, /kartlar, /kullanim-alanlari ve /sehirde-yasam rotalarını üretiyor.
- Masaüstü ve mobil gezinme bağlantıları tarayıcıda denendi; her rota kendi başlığını ve içeriğini gösteriyor.
- Kart koşulları diyalogları, şehir içeriği filtreleri ve açılır detaylar çalışıyor.
- Mobil karşılaştırma tablosu kendi alanında kayıyor; genel sayfada yatay taşma yok.
- Ana sayfadaki iki küçük etiket kaldırıldı, alt hizmet şeridi korundu.
- El görseli proje içinden yükleniyor; fotoğrafın kart üzerindeki yazıları gözle kontrol edildi.

## Kart fotoğrafı ve Play Store görünümü — ikinci sürüm

- El fotoğrafındaki kaplama, gerçek uygulama/web kart bileşeninin referans görüntüsüyle eşleştirildi: public/kocaeli-hand-v2.png.
- Dekoratif eski mağaza görünümü yerine Android telefon, Play Store araç çubuğu, geliştirici, yükleme alanı ve uygulama ekranları içeren ayrı PlayStorePreview bileşeni kullanılıyor.
- Store görünümü HTML/CSS/SVG ile çizilmiş bir giydirmedir; Google Play sayfasının ekran görüntüsü veya yeni sürümün yayında olduğu iddiası değildir. Uygulama ikonu geçici tipografik yer tutucudur.
- Mağaza referansı: https://play.google.com/store/apps/details?hl=tr&id=com.kentkart.kocaelikart . Belediyenin geliştirici adı ve 100 B+ indirme bilgisi bu resmî kayıtta görüldü. Yeni tasarımdaki uygulama ekranları geliştirdiğimiz konsepti gösterir.
- Üretim derlemesi/TypeScript başarılı. Mobil/masaüstü taşma kontrolü yapıldı. Güncel bölüm ekran görüntüleri: docs/play-store-v2.jpg ve docs/hand-card-v2.jpg.

## Son görsel düzenlemesi

- El fotoğrafı kaldırıldı; koyu yeşil bölümde doğrudan Card bileşeni kullanılıyor.
- Ana sayfa kart grubunda Tam Kart önde, dijital kart arkada.
- Google Play ve App Store butonları mevcut resmî mağaza kayıtlarına gider.
- Mağaza ekranındaki temsili minyatürler, kullanıcının sağladığı gerçek ana sayfa ve QR ekranlarıyla değiştirildi.
- Kullanım Alanları başlığının yanında beş fotoğraflı araç carousel’i var: otobüs, Akçaray, vapur, Kartepe teleferiği ve Gebze–Darıca metrosu. 5,5 saniye aralığı, önceki/sonraki, doğrudan seçim, duraklatma, dokunmatik kaydırma, odak/hover sırasında durma ve azaltılmış hareket desteği bulunur.
- KOBİS görseli Flutter’daki vektör çiziminden taşındı. Kaynak listesi: docs/transport-image-sources.md.

## Kart merkezi ve tam genişlik fotoğraf geçişi

- Kullanım Alanları sayfasında, başlık ile giriş metni arasında kenardan kenara otomatik fotoğraf geçişi. Sayaç, görsel üstü başlık, alt araç sekmeleri ve görünür kontroller kaldırıldı. Klavyeyle odaklanınca erişilebilen duraklatma kontrolü ve azaltılmış hareket desteği var.
- İlk fotoğraf artık resmî kaynaktan alınmış turkuaz 41K körüklü otobüsü.
- Ekosistem alanında fotoğraflı UlaşımPark, Antikkapı, Akçapark ve belediye spor tesisleri kartları var. Onaylanan KOBİS vektörü korunuyor.
- Altı yeni /kartlar alt sayfası: bakiye-sorgulama, ulasim-kartlari, ucretsiz-ulasim, basvuru-noktalari, tarifeler, sik-sorulan-sorular.
- Kartlar sayfası ve alt bilgi alanı bu sayfalara bağlanır. Kart alt sayfalarında ortak yatay gezinme bulunur.
- SSS, UlaşımPark’ın 13 konusuyla eşleştirildi; yanıtlar özetlenip kaynak bağlantısı eklendi. Resmî içerik ve fotoğraf kaynakları docs/card-content-sources.md içinde.
- Masaüstünde altı sayfanın başlıkları, gezinme ve SSS açma işlemi kontrol edildi; mobil SSS ve yatay alt menüde genel sayfa taşması yok.

## Fotoğraf arka planı ve gerçek KOBİS galerisi

- Kullanım Alanları başlığı, açıklaması ve kart bağlantısı artık hareketli araç fotoğraflarının üzerinde. Fotoğraflar arka planı doldurur; ayrı başlık/fotoğraf blokları kaldırıldı.
- KOBİS vektörü yerine üç gerçek fotoğraf kullanılıyor. Galeri parmakla yatay kayar; küçük fotoğraflar, oklar ve klavye yön tuşları ile seçilebilir.
- Beğenilen belediye hizmetleri alanı değiştirilmedi.
- Şehirde Yaşam başlığındaki fincan/halka çizimi yerine Maide ve KOBİS fotoğraflarıyla kolaj hazırlandı.

KOBİS fotoğraf kaynakları (belediyenin resmî sayfaları):

- public/kobis/bikes.jpg: https://www.kocaeli.bel.tr/files/uploads/1747029929-19494a2a70.jpeg — https://www.kocaeli.bel.tr/haber/kobis-hem-yenileniyor-hem-de-buyuyor-47945.html
- public/kobis/station.jpg: https://www.kocaeli.bel.tr/files/uploads/news/default/45016-kocaelinin-alternatif-ulasimi-kobis-20231229-153245-kocaelibel_haberler_1040x562.jpg — https://www.kocaeli.bel.tr/haber/kocaelinin-alternatif-ulasimi-kobis-45016.html
- public/kobis/ride.jpg: https://www.kocaeli.bel.tr/files/uploads/1761893649-2dcf4843a6.jpg — https://www.kocaeli.bel.tr/haber/kobis-ile-179-bin-vatandas-yazin-tadini-cikardi-49405.html

Yeni fotoğraflar değiştirilmeden indirilmiştir; yerleşimde yalnızca CSS ile kırpılır. Yapay görsel üretilmedi.

5 Kasım güncellemesi: Üst menüdeki CTA /giris sayfasına bağlandı. Telefon → örnek doğrulama (123456) → kart türü seçimi akışı yalnızca istemci önizlemesidir; SMS, hesap oluşturma veya gerçek başvuru servisi içermez. Gerçek başvuru resmî kanala yönlendirilir. Mobilde yatay taşma olmadığı ve kart seçimi akışı kontrol edildi. Üretim derlemesi 13/13 sayfayla başarılı.
KOBİS galerisinin fotoğraf altı başlık ve açıklamaları kaldırıldı. Tramvay fotoğrafı 4032 piksel orijinalden 2400 piksele optimize edildi; vapur fotoğrafı 1920 × 1280 orijinaliyle değiştirildi. Metro daha net TRT Haber fotoğrafıyla değiştirildi (1280 × 720). Diğer mevcut fotoğraflar 1200 piksel. Fotoğraflar geçişte birlikte görünmez; tek fotoğraf belirerek açılır. Fotoğraf atıfları public/fotograf-kaynaklari.txt dosyasında ve site footer bağlantısında yer alır.

5 Kasım — şehir rehberi düzeni:
- Ulaşım alanı ikon kutularından dört fotoğraflı şehir rehberine dönüştü. Gebze–Darıca metrosu, belediye proje kaynağına bağlı ayrı bir proje olarak gösterildi; mevcut kart kabul iddiası yapılmadı. Kaynak: https://www.gebze.bel.tr/proje-detay_gebze-osb-darica-metro-hatti_10.html .
- KOBİS galerisi altı fotoğrafa çıkarıldı. Küçük resimler ayrı JPEG dosyaları olarak üretildi ve eager yükleniyor. Mobilde altıncı fotoğraf seçimi ve önceki fotoğraf kontrolü denendi; altı küçük resmin de yüklendiği doğrulandı.
- Yeni KOBİS fotoğrafları: https://www.kocaeli.bel.tr/files/uploads/1747029941-dabbfa2f15.jpeg , https://www.kocaeli.bel.tr/files/uploads/1761893660-790f8f00df.jpg , https://www.kocaeli.bel.tr/files/uploads/1761893672-37cf9a33ae.jpg . Kaynak haberler: https://www.kocaeli.bel.tr/haber/kobis-hem-yenileniyor-hem-de-buyuyor-47945.html ve https://www.kocaeli.bel.tr/haber/kobis-ile-179-bin-vatandas-yazin-tadini-cikardi-49405.html .
- Ana sayfaya dört hızlı kart işlemi eklendi. Hizmet alanları ve şehir hikayeleri gerçek fotoğraflarla yenilendi. Genel sloganlar sadeleştirildi; arka plan kutuları ve büyük ikonlar azaltıldı.
- Masaüstünde dört ulaşım fotoğrafı görünür ve yüklenmiş. 390px mobilde ana sayfa, kullanım alanları ve şehir yaşamı yatay taşma olmadan çalışıyor. Şehir yaşamında Hareket filtresi iki ilgili içeriği gösteriyor. Son üretim derlemesi başarılı (13/13).

Kart başvuru portalı — 5 Kasım 2026:
/giris sayfası yeni portal.css ile yeniden tasarlandı. Akçaray fotoğraflı giriş, örnek hesapla giriş, fotoğraflı hesap özeti, kartlar, bildirimler, kişisel bilgiler ve destek eklendi. Resmî başvuruya yönlendiren ara adım kaldırıldı. Beş adımlı yerel başvuru akışı kart türü → kişisel bilgiler → belgeler → teslimat → onay şeklindedir. Tamamlanan başvuru numara alır ve bu oturumdaki listeye eklenir; takip zaman çizelgesi açılır. Taslak kaydı tam kaldığı adıma geri döner. Dosyaların yalnızca isimleri istemcide gösterilir; içerik sunucuya yüklenmez. Gerçek kimlik doğrulaması, SMS, ödeme veya başvuru servisi yoktur; bu durum tek bir kalıcı footer notunda belirtilir. Durum sayfa yenilemede sıfırlanır.
Doğrulama: 390px mobilde adres eksikliği ve belge eksikliği kontrolleri, örnek belge doldurma, adrese teslim, başvuruyu tamamlama, listeye kayıt, dört adımlı takip, öncelikli kart seçimi, kişisel bilgi kaydı ve taslak adımına dönüş denendi. Masaüstü hesap paneli görsel olarak incelendi. Son üretim derlemesi 13/13 sayfayla başarılı.


## Depodaki üç uygulama

- Depo kökü: Next.js Kocaelikart tanıtım sitesi ve başvuru portalı.
- [flutter-app/](flutter-app/README.md): KOBİS haritası, kamera QR tarama ve ulaşım cüzdanını içeren güncel Flutter prototipi. Kaynak sürüm: önceki çalışma alanındaki outputs/rillo.

Flutter ayrı çalıştırılır: önce flutter-app klasörüne gir, ardından flutter pub get ve flutter run -d chrome çalıştır. Android cihaz/emülatör için flutter run; kaynak analizi ve test için flutter analyze ve flutter test kullanılır. SDK ve cihaz kurulumu yerel ortama aittir. Android release yapılandırması şu anda debug imzasını kullanır; mağaza yayınına hazır değildir.

Paket adı rillo ve Android applicationId com.rillo.wallet tarihsel teknik adlardır; aktarım sırasında değiştirilmedi. Görünür marka Kocaelikart’tır. Flutter SharedPreferences verileri Next.js portalının bellek içi verilerinden bağımsızdır.

Kaynaklar, kilit dosyası, font lisansları ve ekran kanıtları dahil edildi. build, .dart_tool, .gradle, local.properties, imzalama anahtarları ve yerel dosyalar yüklenmez. Bu aktarımda yeni APK üretilmedi ve APK eklenmedi.

- [ekomobil-app/](ekomobil-app/README.md): Kocaelikart tasarım diliyle hazırlanan ayrı Ekomobil Flutter uygulaması. Ruti arşivindeki gerçek duraklar, hatlar ve GTFS güzergâh geometrileri kullanılır; canlı varış/ödeme servisi bağlı değildir.

Ekomobil uygulamasını çalıştırmak için `cd ekomobil-app`, `flutter pub get`, ardından `flutter run -d chrome --web-port 8090`. Kaynak veri sınırları ve yenileme komutları uygulamanın README ve project-info belgelerindedir.

# KocaeliWebApp
