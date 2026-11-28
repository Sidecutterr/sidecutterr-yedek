# DURUM · Karusel · "Worlds'te 4 takım kaldı" (2026-11-07)

**Durum:** 7 sayfa hazır, kullanıcı onayı bekliyor. YÜKLENMEDİ, PLANLANMADI. Gün ve saat kullanıcıya sorulacak.
**Son geçerlilik:** Gen.G–IG TR 8 Kasım 01:00'da başlıyor; yayın bundan önce olmalı. Sonrasına kalırsa 2., 3. ve 6. sayfa ile açıklama güncellenir.

## Teslim
- `00_SONUC/1.png … 7.png` (1080x1350, 4:5) · `00_SONUC/instagram.txt` · `00_SONUC/kapak_kaynak.txt` · kaynaklar `notlar/kaynaklar.md`
- Render (klasör içinden): `node "D:/Youtube Otomasyon/node_modules/@remotion/cli/remotion-cli.js" still src/index.ts S1 cikti/1.png --browser-executable="D:/Youtube Otomasyon/_sistem/chrome/win64/chrome-headless-shell-win64/chrome-headless-shell.exe"`

## Sayfalar
1. Kapak: WORLDS'TE 4 TAKIM KALDI · dört eğik şampiyon paneli + 4 logo · "Kim kimle, ne zaman?" · KAYDIR
2. Gen.G (Azir): İsviçre 3-0, çeyrek final 3-0 LYON (çarpılı), hiç seri kaybetmedi, 4'te 4
3. IG (Jayce): İsviçre 3-1, çeyrek final 3-1 Top Esports (çarpılı), 2019'dan beri ilk yarı final, TheShy + Rookie 2018
4. T1 (Ahri): İsviçre 3-1, çeyrek final 3-1 KC (çarpılı), üst üste 3 kupa, 6 yıldır yarı final
5. BLG (Orianna): İsviçre 3-2 + HLE çarpılı, çeyrek final 3-0 DK çarpılı, T1'i MSI 3-2 ve EWC'de yendi
6. Takvim, Türkiye saati: Gen.G–IG 8 Kas 01:00, T1–BLG 9 Kas 01:00, final 14 Kas 22:00 Barclays Center, Brooklyn, New York; Bo5; Gen.G ve T1 ancak finalde karşılaşabilir
7. KUPAYI KİM ALIR? · 4 logo · Yorumlara yaz · Takip et @sidecutterrz · maskot (Jinx arka planda, koyu)

## Kontrol
- Final saati ve yeri strafe sayfasıyla karşılaştırıldı: 14 Kas 14:00 EST = TR 22:00, kaynakta "Barclays Center in Brooklyn, New York". Sayfaya bu yazım kondu.
- 7 sayfa Read ile tam boy bakıldı. Düzeltilenler: kapakta Ahri'nin yüzü kadraj dışıydı, 2. sayfada tek kelimelik son satır, çarpı çizgisi logoyu fazla kapatıyordu, boşluklar, maskotun sayfa numarasına yakınlığı.
- `goz_kontrol.py` / KONTROL ajanı çalıştırılmadı (bu işte istenmedi); ana oturum kontrolü bekliyor.

## Açık konular
- **Oyuncu fotoğrafı yok.** Kart (Editör gözü) takım formalı oyuncu görseli istiyor. LoL Esports Flickr çeyrek final albümlerinden fotoğraflar seçildi ama toplu liste çekimi sonrası `live.staticflickr.com` 429 verdi; 20 dakika beklemek ve sonraki denemeler açmadı. Yerine brief'in izin verdiği Data Dragon splash kullanıldı. Splash seçimi renk ve hava için; o takımın oynadığı şampiyon iddiası yok.
- Sınır kalkarsa seçilen fotoğraflar (hepsi `_k`, 2048 px): Gen.G Chovy 55632963289, zafer yürüyüşü 55633151208 · IG TheShy 55630884079, TheShy/Rookie/Wei sırtları 55629795477 · T1 Faker 55637385155, sahnede 55637686795 · BLG Viper 55635323428, takım 55635101139. `Takim` ve `Panel` bileşenlerinde `splash(id)` yerine fotoğraf yolu verilir.
- ChatGPT kapağı istenirse ana oturum yapar; Chrome'a dokunulmadı.
- Kapak defterine satır yazıldı.
