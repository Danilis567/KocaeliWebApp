# Kocaeli kartını tutan el — üretim notu

Built-in image_gen aracıyla üretildi (CLI kullanılmadı).

Çıktı: public/kocaeli-hand.png. Webde kullanıldığı yerler: ana sayfa ve /sehirde-yasam sayfasındaki koyu yeşil şehir yaşamı bölümü. Yeni görseldir, üçüncü tarafın fotoğrafı düzenlenmedi.

## Kullanılan istem

Use case: product-mockup. Create a photorealistic premium website product photograph of a natural adult human hand holding a lime green Kocaeli transit card, on a perfectly flat solid dark forest green background #122D00. Portrait 4:5 composition, single card large in the center tilted counterclockwise around 22 degrees, hand enters from the lower right and grips card at its right lower edge with thumb on front, believable anatomy, realistic warm skin and soft studio lighting. Card is a real matte plastic rounded rectangle landscape aspect ratio 1.62, bright lime #B5E000. Exact printed typography: small 'Tam Kart' at upper left, small bold 'kentkart' at upper right, very large dark green bold tightly spaced sans-serif 'Kocaeli' centered left; small letterspaced 'ULAŞIMIN YANINDA' at bottom left, a small contactless wave mark bottom right. Card background has a subtle darker lime oversized thin circular ring at lower right, matching minimalist municipal smart transit card design. No chip, no payment network logo, no Visa, no Rillo, no receipt, no other props, no extra text. Card typography sharp and accurately readable. Background must match #122D00 flat and uncluttered so image integrates into website dark section. Hand/card take most of the frame but leave breathing space near the top and left.

## İkinci sürüm — mevcut kart kaplamasıyla eşleştirme

Built-in image_gen edit modu kullanıldı. Hedef: public/kocaeli-hand.png; destek referansı: docs/tam-card-reference-v2.png. Son çıktı: public/kocaeli-hand-v2.png. Web bileşenleri yeni dosyayı kullanır.

Son istem:

Edit image 1 only. Preserve the photographic hand, grip, card perspective, framing, lighting and flat dark green background exactly. Replace ONLY the card's printed design with the EXACT lime card artwork visible in image 2's dialog. Image 2 is a supporting artwork reference: use only its lime rounded rectangular card, ignore the white dialog and every other surrounding element. Critically the current image1 oversized Kocaeli lettering is wrong. Match image2 typography size and composition exactly: Kocaeli should be medium large bold Manrope sans, occupy around 51% of card width, centered vertically and left aligned at 8% from edge, leaving generous open right half. Tiny regular 'Tam Kart' top left at 8%, small bold 'kentkart' top right. Tiny letterspaced 'ULAŞIMIN YANINDA' bottom left; small subtle contactless icon bottom right. An oversized thick very faint darker lime ring occupies right half and is clipped by bottom/right edges, exactly like image2 (not a thin outlined circle). Matte uniform lime #B5E000 and dark #122D00 ink. Warp this exact reference card artwork realistically onto the physical card in image1. Do not enlarge the card label or text for readability. Hand stays unchanged, including thumb occlusion. No new objects or other changes.
