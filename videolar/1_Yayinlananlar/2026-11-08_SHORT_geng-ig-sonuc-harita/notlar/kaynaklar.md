# Kaynaklar — harita simülasyonu, Worlds 2026 yarı final Gen.G 3-0 IG (haritada 3. oyun)

Araştırma ve doğrulama 2026-11-08. Ekranda ve anlatımda site adı yok.

## Seri (Bo5, Allen/Texas, 7 Kas 22:00 UTC = TR 8 Kas 01:00)
- gol.gg maç listesi: IG 0-3 Gen.G, yarı final, 2026-11-07, game ID 83713. Oyunlar (page-game, sayfa başlıklarında "game 1/2/3 ... SEMIFINALS"):
  - 1. oyun Gen.G 33:38 (29-9): https://gol.gg/game/stats/83713/page-game/
  - 2. oyun Gen.G 29:16 (26-9): https://gol.gg/game/stats/83714/page-game/
  - 3. oyun Gen.G 40:08 (leş IG 18-16, kule Gen.G 9-5, ejder IG 4-2, Baron Gen.G 1-0, altın Gen.G 78,2 bin - 71,7 bin): https://gol.gg/game/stats/83715/page-game/
- Inven Global (oyun oyun anlatım): https://www.invenglobal.com/articles/28310/first-time-in-9-years-since-samsung-era-geng-defeats-ig-to-reach-finals
- Sports Kyunghyang (3. oyun ayrıntılı, "around 30 minutes"): https://sports.khan.co.kr/en/article/202611081010007/
- Hotspawn: https://www.hotspawn.com/league-of-legends/news/gen-g-vs-ig-worlds-2026
- Strafe (skor, KDA, final saati): https://www.strafe.com/news/read/geng-become-first-team-to-reach-worlds-2026-final-after-3-0-sweep-of-ig/
- GosuGamers (sonuç, ödül): https://www.gosugamers.net/lol/news/79482-gen-g-sweep-ig-to-become-first-team-to-advance-to-the-worlds-2026-grand-finals
- Türk kaynağı arandı (iki Türkçe arama), yarı final için Türkçe haber çıkmadı; yukarıdaki yabancı kaynaklar + gol.gg.

## Çelişkiler (şüpheli satırlar yazılı)
- İsviçre 1. tur: görevde "IG 1-0 Gen.G" olabilir diye not vardı. gol.gg 83638: **Gen.G KAZANDI**, IG LOSS, 26:01, 22-10 (2026-10-23). Kasadaki satır (Gen.G>iG) doğru, görev notu yanlış. Videoda bu bilgi kullanılmadı.
- Süre: gol.gg 40:08, Strafe 40:13. Anlatımda süre söylenmiyor, ekranda 40:08 → gol.gg.
- Leş 6-0: gol.gg zaman çizelgesiyle 18:00'de 6-0 (11:24, 11:26, 14:48, 16:19, 16:34, 16:41); 18:15'te 7-0, 18:17'de Gen.G'nin ilk leşi. Inven / Sports Khan "6-0" diyor, tutarlı.
- Final tarihi: Sports Khan "15 Kasım" (Kore saati), Strafe 14 Kasım 14:00 ET = TR 14 Kasım 22:00. TR için 14 Kasım.
- Samsung/Gen.G final geçmişi videoda söylenmedi (kaynaklar 2017'den beri ilk final diyor, GosuGamers "ilk final" diyor).

## 3. oyun (harita) — gol.gg 83715, IG mavi, Gen.G kırmızı
- IG: TheShy Gnar 3/4/8, Wei Naafiri 1/2/13, Rookie Locke 11/2/5, JiaQi Ezreal 3/3/5, meiko Alistar 0/5/12. Gen.G: Kiin Camille 4/3/4, Canyon Wukong 2/3/10, Chovy Taliyah 3/3/11, Ruler Yunara 7/3/7, Duro Nautilus 0/6/11.
- Taraf: zaman çizelgesi blueside = IG (Wei, RooKie...), redside = Gen.G.
- Ejderler (gol.gg): 7:34 IG Okyanus, 12:59 IG Hextech, 18:57 Gen.G Dağ, 24:19 IG Dağ (IG 3 ejder), **30:18 Gen.G Dağ (Canyon, çalma)**, 35:53 IG Dağ (IG'nin 4. ejderi = Dağ ruhu). Baron: **31:10 Canyon**.
- Çalma anı: Inven "IG struck the Dragon that leads to Mountain Soul first, but Gen.G dove in at the right moment, stole it"; Sports Khan "IG started the dragon to complete the Mountain Dragon Soul, but Kim Geon-bu's Wukong stole it". gol.gg 30:18 ejder Canyon'un. İki bağımsız kaynak + veri.
- Leşler: **30:21 Ruler → meiko (342,299), 30:26 Ruler → JiaQi (357,351), 30:34 Ruler → Wei (261,338), 31:07 Ruler → TheShy (182,184)** = 46 saniyede Ruler 4 leş; 31:10 Baron. **39:11 Ruler → JiaQi (260,231), 39:14 Kiin → TheShy (253,210), 39:18 Kiin → meiko (273,276)** = 7 sn 3 IG. Nautilus'un JiaQi'yi yakalaması Inven + Sports Khan (39. dk). 40:03 Ruler → Rookie, 40:08 nexus.
- Bütün 34 leş `src/Short.tsx` KILLS (IG 18, Gen.G 16).
- Altın (golddatas, IG − Gen.G, dakika): dk 18 +4.335 · dk 30 +2.848 · dk 31 +123 · dk 32 −2.195 · dk 39 −1.872 · dk 40 −5.694 · son −6.489.
- Yuvarlamalar (anlatım): 4 bin 300 (4.335), 2 bin 800 (2.848), 2 bin 200 (2.195). Ekranda şerit ve kart tam sayı.
- Nautilus Q adı Data Dragon 16.22.1 tr_TR: "Demir At". Wukong Data Dragon id MonkeyKing.
- Görseller: Data Dragon 16.22.1 (10 ikon, NautilusQ), splash Wukong/Yunara/Taliyah/Nautilus, map11. Logolar geng.svg, ig.png (`Kanal/varliklar/takim_logolari`). jungle.png (`Kanal/varliklar/koridor_ikonlari`).
- Haritada yaklaşık olanlar: leş dışı hareketler (ejdere yürüyüş, Baron'a gidiş, üsse iniş), IG'nin ejderdeki diziliş yerleri. Leş yerleri gol.gg konumu.

## Final
- Gen.G 14 Kasım, Türkiye saatiyle 22:00 (14:00 ET), New York (Barclays Center). Rakip videoda söylenmiyor. Strafe + Sports Khan + kasa satırı.
