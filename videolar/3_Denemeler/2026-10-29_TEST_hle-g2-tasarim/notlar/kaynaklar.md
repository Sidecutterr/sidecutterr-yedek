# Kaynaklar · Worlds 2026, 30 Ekim gecesi eleme serileri (yayın önerisi 30 Ekim 21:30)
Araştırma 2026-10-29 ~12:45–13:00 TR. Türk kaynağı yok. Ekranda ve anlatımda site adı yok (skill §2).

| İddia | Kaynak | Not |
|---|---|---|
| 30 Eki 23:00 TR Team Liquid (TLAW) – LOS, Bo3; 31 Eki 02:00 TR G2 – HLE, Bo3 | https://lolesports.com/en-US/schedule?leagues=worlds (RESMÎ, 29.10 12:45 headless Chrome ekran görüntüsü, sistem saati TR) | 5. tur 31 Eki 20:00 / 23:00, 1 Kas 02:00 (TBD) |
| Dört takım da 1-2, iki seri de eleme (kaybeden elenir) | https://estnn.com/worlds-2026-results-standings-tracker/ (4. gün sonu tablo + 4. tur programı, "loser eliminated") | Resmî takvimdeki eşleşmelerle uyuşuyor |
| HLE: 1. tur TES'i yendi, 2. tur Gen.G'ye, 3. tur iG'ye kaybetti | estnn tracker (aynı sayfa) | iG–HLE 3. tur Bo1 |
| G2: DK'ya kaybetti, LOS'u yendi, TES'e kaybetti | estnn tracker | |
| TL: CFO ve BLG'ye kaybetti, AL'yi 2-0 eledi; LOS: T1 ve G2'ye kaybetti, TSW'yi 2-0 eledi | estnn tracker; https://www.strafe.com/news/read/los-eliminates-team-secret-whales-to-stay-alive-at-worlds-2026/ | Metinde sadece "1-2" kullanıldı |
| HLE küresel güç sıralamasında 2. (G2 5.); TL LCS, HLE LCK, G2 LEC | https://lolesports.com/en-US/gpr (RESMÎ Global Power Rankings, "Updated 10/29/26 8:00 AM") | |
| HLE MSI 2026 şampiyonu (12 Temmuz, finalde BLG 3-2) | GPR sayfasında MSI sütunu "1st" (resmî); https://dotesports.com/league-of-legends/news/hanwha-life-esports-win-msi-2026 ; https://rdy.gg/en/lol/news/hle-wins-msi-2026 | |
| MSI 2026'da HLE, G2'yi 3-0 yendi (üst tur 2. tur, 5 Temmuz) | https://www.invenglobal.com/articles/23446/more-famous-than-sung-sim-dang-hanwha-life-sweeps-g2 ; https://www.gosugamers.net/lol/news/78735-team-secret-whales-stun-top-esports-in-huge-msi-2026-upset-as-hle-sweep-g2 | Tarih (5 Temmuz) ikincil kaynaklardan |
| G2 Avrupa şampiyonu (LEC 2026 Yaz finali, KOI'yi 3-0, 20. LEC kupası, LEC 1. seribaşı) | https://www.invenglobal.com/articles/26330/g2-esports-wins-record-20th-lec-title-with-sweep-of-movistar-koi ; https://www.gosugamers.net/lol/news/79226-g2-esports-sweep-movistar-koi-to-win-lec-2026-summer-lead-lec-representatives-at-worlds-2026 | |
| LOS Brezilya (CBLOL) | https://www.strafe.com/news/read/los-eliminates-team-secret-whales-to-stay-alive-at-worlds-2026/ ; Brezilya basını (tribunadosertao.com.br) | GPR ilk 20'de yok |

## Görseller
- HLE logosu: Wikimedia Commons `Hanwha_Life_Esports_logo.svg` (public/logo/hle.svg). DK, Gen.G, iG logoları dünkü klasörden (Commons).
- TL, LOS, G2, TES: Commons'ta bulunamadı / aranamadı (Commons API 29.10'da hız sınırı verdi) → ad çipi. Uydurma logo yok.
- Arka planlar Data Dragon splash: Sylas, Ezreal, Gnar, Kaisa, Leona, Yone (şampiyonların takımlarla ilgisi yok, sadece fon).
- Maç yayını görüntüsü kullanılmadı (Riot'un, Content ID).

## Yayından önce (30 Ekim) tekrar bak
- lolesports takviminde saat değişti mi (23:00 / 02:00 TR).
- Metin sonuçtan bağımsız; "bu gece" ifadesi yalnızca 30 Ekim akşamı yayında doğru. Yayın 23:00'ten sonraya kayarsa metin değişmeli.

## Final öncesi (onaydan sonra)
- okunus.py: HLE, G2, LOS, MSI, "MSI'ı / MSI'da / G2'yi / TES'i / Worlds'ten" (kontrol S3 uyarısı) dinletilecek; kanal.json'da sadece BLG/TES okunuşu var.
- Kapak: notlar/kapak_fikri.md → public/kapak.png, src/Short.tsx HAS_COVER = true, 00_SONUC/kapak_kaynak.txt.
- kontrol S2 uyarısı ("sesi açık 2 klip") yeni_video.py şablonundan kalan, kullanılmayan src dosyalarından (components/, Video.tsx vb.); bu Short'ta klip yok.