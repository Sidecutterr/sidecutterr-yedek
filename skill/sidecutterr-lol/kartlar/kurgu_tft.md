# sidecutterr-lol · TFT kurgusu

Ne zaman: TFT Shorts/Reels kurgusunda; render'dan önce okunmuş olmalı (bekçi zorlar).

> **K-331 TEK TUVAL (kesin):** TFT Shorts/Reels de tek tuval; kural `_sistem/bilgi/Tek tuval anlatımı.md`, kit `_sistem/sablon/tek_tuval/tuval.tsx`. Şampiyon kartları ve eşyalar tuvalde dönüşerek gelir.

## TFT Shorts
- Üst şerit yok ("TEAMFIGHT TACTICS · EN İYİ KOMPOLAR" gibi).
- Şampiyon kartı TFT tarzı: portre, maliyet rengine göre çerçeve (1 gri, 2 yeşil, 3 mavi, 4 mor, 5 altın), altında adı, yıldız seviyesi. TFT YouTuber örneklerinden fikir alınır, birebir kopyalanmaz; canlı, "vay" dedirten tasarım.
- İçerik pratik tavsiye: komp nasıl oynanır (hangi seviyede ne yapılır), taşıyıcıların eşyaları portrenin altında ikonlarıyla. İstatistik kaynak adı olmadan ("ilk 4'e girme oranı yüksek"). İleride tek komp + eşyalar + oynanış derinleşen Shorts'lar.
- Adlar Riot'un Türkçe verisinden (Data Dragon tr_TR `tft-champion/tft-trait/tft-item.json`): kendimiz çevirmeyiz, oyunda nasıl yazıyorsa öyle.
- Arka plan: konuşulan şampiyonun görseli (TFT oynanış kaydı gelince arkada oyun görüntüsü).
- Etiket/isim plakası görselin kenarına binmez (kontrol.py G14).
- Diğer birimler telefonda okunur: 7 birim tek satıra sıkıştırılmaz; 4'lü iki satır, portre ~190 px, isim 25–35 px canlı altın sarısı plaka (#FFDB4D→#F5B800) üstünde koyu lacivert kalın yazı, birim eşyaları 44 px. Ana taşıyıcı kompakt (portre ~270), oranlar eşyaların altında. Eşyalı birim ilk satırda; ikinci satır y 1450'yi geçmez.
- Komp başlığı satırı doldurur: render'da ölçülüp başlık başına boyut verilir (ör. 93/100/112/94), sağ kenara değmez.
- Hızlı tek komp Reels'i: videoda tek komp, hızlı anlatım. "En iyi komplardan biri" diye açılır; birimler eşyalarıyla hızla dizilir, kazanma/ilk 4 oranı söylenir, kısa oynanış ipucu. Amaç: izlensin, beğenilsin, yorum yapılsın, komp denensin. TFT'ye özel süre sınırı yok.
- 6 hareket tekniği (25 Kas, uzun + Shorts): TFT'de de gereken yerde (birimler stagger, oranlar ticker, birimden eşya kartına shared element); kod ve tablo `YOUTUBE KANALLARI/Motha AI/Kanal/varliklar/promax_tiplemeler/` (`hareket/`, SECKI.md).
- Tek şekil (kesmeden dönüşerek akış anlatır) ve mimari tipografi (kelimeler yapı parçası) (K-301, uzun + Shorts): konuya oturursa kullan, zorlama; mimari tipografi videoda en fazla bir kez, her seferinde yeniden tasarla. Kod: `YOUTUBE KANALLARI/Motha AI/3_Denemeler/2026-11-09_DEMO_vitrin/src/vitrin/B1Sekil.tsx`, `B3Yapi.tsx`.
