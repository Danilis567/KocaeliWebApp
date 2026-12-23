# UI tutarlılık temizliği — 5 Kasım 2026

## Sabit referans ve geri dönüş

Referans: Kullanıcının onayladığı mevcut Kocaelikart ana tasarımı. Ham Rillo görselindeki pill butonlar veya eski marka tekrar getirilmedi.

Temizlik öncesi kayıt: `4122a4d` — `Save approved UI before consistency cleanup`.
Etiket: `ui-before-consistency-2026-11-05`.

## Referans değerler

- Manrope; mevcut Georgia italic vurguları korundu. Yeni font yok.
- Yeşil #122d00, lime #b5e000, mavi #7bc6f2, bej #ecefce, sarı #fadd56, ikincil metin #65715c.
- Ana kartın mevcut sosyal rengi #f4dc78 portalda da kullanıldı.
- Ortak buton: 12px köşe, 52px minimum yükseklik, 13px / 750 yazı. Mobil mevcut boyutlandırma korunur.
- Çizgisel SVG işaretleri: 1.7 stroke; mevcut sağlayıcı logosu çizgisi 3.
- Border için mevcut #cbd2bd; ek bilgi yüzeyi için mevcut #f5f7ec; focus için mevcut #4788c0; menü gölgesi için mevcut 0 12px 30px #122d0010 değerleri alias değişkenler üzerinden yeniden kullanılır.
- Ana tasarımda tek spacing ölçeği bulunmadığı için yeni spacing sistemi icat edilmedi; grid, gap, bölüm boyutları ve sıralama korunur.

## Sapmalar ve yapılanlar

| Dosya | Önce | Sonra |
|---|---|---|
| app/giris/portal.css | #183007, #294614 ve benzer ayrı yeşiller; çok sayıda yakın ikincil metin ve border tonu | Anlamı aynı olanlar mevcut green, muted, yüzey ve border değişkenlerine bağlandı |
| app/giris/portal.css | Öğrenci #e9edc7, 65+ #82c6e9, sosyal #f3dc7c | Ana karttaki #ecefce, #7bc6f2, #f4dc78 |
| app/giris/portal.css | Ayrı 9px / 48px buton, yeşil 2px focus | Ortak 12px / 52px buton ve mevcut 3px focus; portal hover hareketi kaldırıldı |
| app/giris/portal.css | Bildirimde 0 12px 50px gölge | Mevcut menünün daha hafif gölgesi |
| app/giris/login.tsx | Temassız simge yerine ))) ve ayrı sağlayıcı yazımı | Ana karttan alınan mevcut SVG işaretleri; küçük kartlarda orantılı boyut |
| app/giris/login.tsx | Başvuru alındığında slogan başlık; işlem alanlarında pazarlama metinleri | Başvurun alındı, Başvuru durumu, Yardım ve destek gibi kısa başlıklar |
| app/globals.css | Ek sayfalarda farklı yüzey/border tonları, 24px panel köşesi | Mevcut yüzey/border alias değerleri ve mevcut 22px köşe |
| app/globals.css | Ek rehber fotoğraflarında hover scale, hizmet linklerinde hover lift, slaytta dekoratif zoom | Bu ek hareketler kaldırıldı; fotoğraf geçişi, reduced-motion ve gezinme davranışı korundu |
| app/globals.css | Şehir fotoğraf kolajında 0 14px 35px gölge | Mevcut menü gölgesi; kompozisyon ve yerleşim korundu |
| app/card-information.tsx | Slogan biçimli alt sayfa başlıkları | Bakiye sorgulama, Ulaşım kartları, Ücretsiz ulaşım, Başvuru noktaları, Güncel tarifeler, Sık sorulan sorular |

## Korunanlar

- app/site.tsx dosyası temizlik öncesi Git kaydıyla aynıdır (satır sonları normalleştirilerek karşılaştırıldı).
- Hero, kart yelpazesi, ana kart, header, marka, ana gezinme, ana buton, tarife kartları, koyu tanıtım alanı, indirme alanı ve footer kuralları önceki kayıtla karşılaştırıldı; değişiklik yok.
- Portalın state tanımları ve işlem fonksiyonları birebir aynı. Akış, validasyon, taslak kaydı, başvuru kaydı ve menü davranışı değiştirilmedi.
- Yeni kütüphane, ikon seti, renk paleti veya font eklenmedi.
- İşlevsel durum etiketleri ve hata rengi korunur. Fotoğraf üstü okunabilirlik gradientleri korunur.
- Orijinal input karşılığı kesin olmadığından input boyutları ve yerleşimi değiştirilmedi; yalnızca açıkça ortak olan border ve focus renkleri eşlendi.
- Kullanıcıdan öğe silme onayı alınmadığı için hiçbir bölüm veya işlev kaldırılmadı.

## Kontroller

- TypeScript kontrolü başarılı.
- Son Next.js üretim derlemesi başarılı, 13/13 sayfa.
- Git karşılaştırması: korunan pazarlama kuralları, ana site JSX'i ve portal state/actions değişmedi.
- Portal butonunun hesaplanan değeri: 12px radius, 52px min-height, 750 font-weight. Metin rengi rgb(18,45,0).
- Portal kart renklerinin dört tür için ana kartla eşleştiği doğrulandı.
- 390px mobilde dört kart seçeneği görünür; yatay taşma yok.
- Kart seçimi sonrası kişisel bilgi adımına geçiş çalışıyor.
- SSS başlığı sadeleşti; soru açıldığında details[open] sayısı 1, taşma yok.
- Görseller: docs/consistency-portal-desktop.jpg, docs/consistency-portal-mobile.jpg.
