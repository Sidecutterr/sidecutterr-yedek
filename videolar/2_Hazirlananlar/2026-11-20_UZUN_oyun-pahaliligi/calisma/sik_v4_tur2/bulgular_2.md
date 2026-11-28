# Sık kare denetimi · parça 2/4 · TUR 2 (s_042–s_082 = 2:44–5:27) · onizleme.mp4 (17:32)
Not: Zamanlar ffmpeg ile tek tek kare çekilerek doğrulandı. Söz zamanları public/timeline.json kelime zamanlarından. at()'nin 0,2 sn erkenliği ve ekranda mağaza TL fiyatının aynen kalması kural gereği hata sayılmadı.

## Tur 1 bulgularının durumu
4:10.9–4:13.4 | Neon sunucu animasyonunun başa sarması / panellerin kaybolması: KAPANDI. 252,6–253,45 arası karakter şaşkın pozda kalıyor, sunucu ışıkları yanık, "OYUNCULAR" / "YAPAY ZEKÂ SUNUCULARI" panelleri yerinde; 253,6'da düzgün geçişle Micron sahnesine geçiyor | kapandı
4:49.2–4:53.4 | Neon mağaza animasyonunun başa sarması: KAPANDI. 291,0–293,1 arası karakter RAM kutusuyla şaşkın pozda, etiket ışıltısı duruyor, "1,5 ASGARİ ÜCRETTEN FAZLA" hapı 291,4'te ("1,5" 291,5) geliyor; 293,3'te geçiş | kapandı
2:46.0 | "GTA 6 · AMERİKA 80 $": KAPANDI (166,5'te kart yok, "80" 166,7) | kapandı
3:19.6 / 3:22.0 | "6,6 KAT" 200,5'te ("6,6" 200,6), "12 KAT" 203,1'de ("12" 203,2) beliriyor | kapandı
3:26.1 | "619 TL → 3.999 TL" kartı 208,9'da ("4.000" 208,9) | kapandı
4:24.6–4:30.6 | SK hynix kartı: büyük ölçüde KAPANDI (kart 267,7'de "yarısından" kelimesinde açılıyor). Kalan küçük kayma aşağıda düşük olarak yazıldı | kapandı (kalıntı düşük)
4:39.1 | Mağaza etiketi: KISMEN kapandı, aşağıda orta olarak duruyor
5:23.3 | "GEÇEN YIL ~30 BİN TL" 325,5'te ("30" 325,5) | kapandı
4:33.3 | Samsung kartı 277,3'te ("aşacağını" 277,2) | kapandı
4:46–4:53 | "42.823 TL" kuruş yuvarlaması: kural gereği hata değil (mağaza fiyatı ekranda aynen) | düşmüş
genel | at() 6 kare erken: kural gereği hata değil | düşmüş

## Açık bulgular
4:41.7–4:45.4 | Mağaza etiketi "TÜRKİYE · EN DÜŞÜK FİYAT / 32 GB DDR5" 281,7'de "32" kelimesinde tamamen geliyor; "DDR5" 283,2'de, "Türkiye'de en düşük" 284,7–285,4'te okunuyor → üst satır ~3 sn, DDR5 ~1,5 sn sözden önce | önem: orta
4:28.0 | SK hynix kartının alt satırı "Uzun vadeli sözleşmelerle bağlı" kartla birlikte 268,0'de geliyor; "uzun vadeli" 268,9, "sözleşmelerle bağlandığını" 269,7–270,6'da okunuyor (~1–2,5 sn önce) | önem: düşük
3:59.3 | "FABRİKA KAPASİTESİ SINIRLI" hapı "kapasitesi" kelimesinde (239,3) geliyor, "sınırlı" 240,5'te okunuyor (~1,2 sn önce) | önem: düşük
4:01.9 | "ÖNCELİK SUNUCULARDA" hapı "önceliği"nde (241,9) geliyor, "sunucularına" 242,9'da okunuyor (~1 sn önce) | önem: düşük
4:19.7 | "Gerekçe: yapay zekâ veri merkezlerinin talebi" "gerekçe" kelimesinde tam açılıyor; "yapay zekâ" 260,5, "talebini" 262,2'de okunuyor (~0,8–2,4 sn önce) | önem: düşük
5:04.3 | "EKRAN KARTI BELLEĞİ DE AYNI ÜRETİCİLERDEN" "belleği"nde geliyor, "aynı üreticilerden" 304,6–305,7'de okunuyor (~0,3–1,4 sn önce) | önem: düşük
5:23.5 | "Kendi baktığım ilanlar" alt yazısı "3090"la birlikte geliyor, "ilanlarına bakmıştım" 324,2–324,9'da okunuyor (~1 sn önce) | önem: düşük

## İlk turdan aynen duranlar (düşük)
2:48–2:50 | Kırmızı "ASGARİ ÜCRETLE" bölüm damgası | aynen duruyor | önem: düşük
3:17–3:19 | "2020 → 2026" başlığı "2020'den"de çıkıyor | aynen duruyor | önem: düşük
3:35.0 | "30 EKİM 2025 · TÜRKİYE" "30"da, yıl ~0,8 sn önce | aynen duruyor | önem: düşük
3:58–4:02 | "YAPAY ZEKÂ SUNUCULARI" panel etiketi ~4 sn önce | aynen duruyor | önem: düşük
3:44–3:48 | "GEREKÇE: LİRADA DALGALANMA VE ENFLASYON" hapı ortalı değil | aynen duruyor | önem: düşük
3:36–3:48 ve 4:24–4:38 | Logo stili tutarsız (LoL plakasız / Valorant plakalı; SK hynix plakalı / Samsung plakasız) | aynen duruyor | önem: düşük
3:59–4:13 | Neon sunucu sahnesinde karakterin bacakları/sepeti alttaki koyu banda giriyor | aynen duruyor | önem: düşük
4:09–4:13 | "FABRİKA KAPASİTESİ SINIRLI" sönünce hap grubu sağa kayık kalıyor | aynen duruyor | önem: düşük
3:53–3:56, 5:00–5:18, 5:23–5:28 | Silüetin başının üstüne RAM / ekran kartı çizimi oturuyor | aynen duruyor | önem: düşük
4:13.6–4:15.6 ve 5:19–5:23 | Boş an (Micron öncesi ~2 sn, "İKİNCİ ELDE BİLE" 3–4 sn yalnız başlık) | aynen duruyor | önem: düşük
4:55–4:59 | Alıntı kutusunun tırnak işareti çok küçük ("duraklat" ikonu gibi), kutu yazı dolana kadar yarı boş | aynen duruyor | önem: düşük

Doğrulanan, sorun olmayanlar: 79 $ kartı 164,6'da ("79" 164,7); %27/%14/%9/%7 çubukları sözle; "SEBEP: YAPAY ZEKÂ" 236,6'da tamamlanıp geçişe giriyor; 42.823 TL 286,1 ("43 bin" 286,2); Microsoft alıntısında "2,5" 297,4'te sözle; RTX 5060 307,6; 17.899 TL 312,3; 32.499 TL 315,2; +%82 317,5. Bozuk Türkçe/İ-ı, taşan/kesik yazı, geçişte hayalet görülmedi. Reklam gibi ürün yönlendirmesi yok.
