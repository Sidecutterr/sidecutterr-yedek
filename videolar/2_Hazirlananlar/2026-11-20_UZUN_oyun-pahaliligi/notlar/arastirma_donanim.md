# Araştırma: DONANIM (PC parçaları + konsollar) — 20 Kasım 2026

Video: "Oyun oynamak neden bu kadar pahalandı? 2026'da Türk oyuncunun hesabı"
Yöntem: Yalnızca okuma (WebSearch + WebFetch). İndirme, hesap, form yok.
Başlangıç: `Kanal/gundem_turkiye_2026-11-20.md` + `gundem_dunya_2026-11-20.md` (doğrulandı, derinleştirildi).

**Durum işaretleri:** ✅ iki bağımsız kaynak · 🔎 tek kaynak (ya da birincil veri tek sitede) · ⚠️ kaynaklar çelişiyor
**Akakçe notu:** Akakçe fiyat geçmişi tabloları 25.05.2026'dan başlıyor; daha eskisi sayfada yok. Akakçe "en düşük satıcı fiyatı" gösterir, resmî tavsiye fiyatı değildir; günlük oynar. Okuma tarihi: 20.11.2026.
**Kur kaynağı:** TCMB gösterge kurları, Bigpara (Hürriyet) arşiv sayfalarından okundu (TCMB sitesi bağlantıyı kesti). Hesaplarda **satış** kuru kullanıldı.

---

## 0. Videoyu değiştirecek 3 uyarı (önce bunu oku)

1. **"RAM bir yılda %171" iddiası 2025'e ait ve perakende değil.** Rakam, Tayvan'ın CTEE gazetesinin aktardığı **DRAM sözleşme (toptan) fiyatı, 2025 3. çeyrek, yıllık bazda +%171,8**. NTV haberi **5 Aralık 2025** tarihli (2026 değil) ve kaynak göstermiyor. Videoda "bir yılda %171" diye 2026 rakamı gibi kullanılmamalı. (Ayrıntı: Bölüm 1.2)
2. **Türkiye'de konsol, asgari ücrete göre 2020'den PAHALI DEĞİL.** PS5 2020'de 3,57 asgari ücretti, bugün diskli Slim 1,83 asgari ücret. Çünkü 2020 fiyatında geçici %50 ek gümrük vergisi vardı ve asgari ücret dolardan hızlı arttı. "Konsol pahalandı" tezi ABD fiyatlarında ve PS5 Pro'da doğru; Türkiye'de standart PS5 için asgari ücrete göre doğru değil. Asıl patlama **PC parçalarında** (RAM ve ekran kartı). (Bölüm 5)
3. **ABD'de konsollar yaşlandıkça pahalanıyor; bu tarihte ilk.** Bunu kaynaklı söyleyebiliriz (Engadget, TechRadar). (Bölüm 3.3)

---

## 1. RAM krizi

### 1.1 Neden arttı (kaynaklı mekanizma)

| Bilgi | Tarih | Kaynak | Durum |
|---|---|---|---|
| Bellek üreticileri kapasiteyi yapay zekâ sunucularına (HBM + sunucu DRAM'i) kaydırıyor; HBM aynı kapasite için DDR5'e göre ~3 kat wafer alanı tüketiyor (Micron'un açıklaması) | 2025–2026 | Tom's Hardware "HBM is eating your RAM": https://www.tomshardware.com/pc-components/ram/hbm-is-eating-your-ram · Tom's Hardware (Micron, fark büyüyor): https://www.tomshardware.com/tech-industry/semiconductors/micron-says-the-silicon-gap-between-hbm-and-ddr5-is-widening-with-every-generation | 🔎 (iki yazı aynı yayından; makale gövdesi okunamadı, arama özeti) |
| Micron, 30 yıllık tüketici markası **Crucial**'ı kapattığını açıkladı; gerekçe yapay zekâ veri merkezi talebi. Tüketici sevkiyatı Şubat 2026 sonunda bitti | 3 Ara 2025 | Tom's Hardware: https://www.tomshardware.com/pc-components/dram/micron-is-killing-crucial-ssds-and-memory-in-ai-pivot-company-refocuses-on-hbm-and-enterprise-customers · BetaNews: https://betanews.com/2025/12/03/crucial-brand-to-disappear-as-micron-shifts-focus-to-ai-data-center-memory/ | ✅ |
| TrendForce: 4Ç26'da konvansiyonel DRAM sözleşme fiyatı **çeyreklik +%10–15**, NAND +%15–20. Üreticiler ileri süreç kapasitesini sunucu ürünlerine ayırıyor; **PC DRAM arzı 2027'de azalabilir** (kapasite sunucuya kayıyor) | 30 Eyl 2026 | TrendForce basın bülteni: https://www.trendforce.com/presscenter/news/20260930-13258.html · Evertiq: https://evertiq.com/news/2026-10-02-ai-keeps-memory-prices-climbing-in-q4-as-consumer-demand-weakens | ✅ |
| TrendForce haber sayfası başlığı: "DRAM fiyatları 4Ç26'da %20 artabilir" (HBM dahil gibi görünüyor; 10–15% ile farkı net değil) | 20 Eki 2026 | https://www.trendforce.com/news/2026/10/20/news-dram-prices-seen-rising-20-qoq-in-4q26-despite-slower-gains-ai-demand | ⚠️ (10–15 vs 20; kapsam farkı) |
| **SK hynix:** DRAM ve HBM hacmi **2029'a kadar fiilen satıldı**; 14 büyük müşteriyle uzun vadeli anlaşma, 2027–28 kapasitesinin yarısından fazlası bağlı. 3Ç26 faaliyet kârı 83,33 trilyon won (rekor, yıllık +%632). DRAM ortalama satış fiyatı çeyreklik "yüzde 20'lerin üst kısmı" arttı | 28 Eki 2026 | Korea JoongAng Daily: https://koreajoongangdaily.com/business/sk-hynix-says-dram-hbm-booked-through-2029-as-profit-soars-to-62b/12942008 · Decrypt: https://decrypt.co/382114/sk-hynix-record-quarter-ai-memory-demand | ✅ |
| **Micron (CEO Sanjay Mehrotra):** "Bellek arz-talep koşullarının 2027 ve 2028'de 2026'dan çok daha sıkı olmasını bekliyoruz." "Arz-talebin ne zaman dengeye döneceğini göremiyoruz." 2027 üretiminin %75'inden fazlası bağlı | 30 Eyl 2026 (çağrı), haber 1 Eki 2026 | CIO: https://cio.com/article/4229625/memory-squeeze-set-to-tighten-through-2028-micron-says.html · TheNextWeb: https://thenextweb.com/news/micron-record-quarter-memory-shortage-2028 | ✅ |
| **Samsung (Kim Jaejune, bellek bölümü EVP):** Kıtlık "2026 boyunca ve 2027'nin içlerine kadar" sürecek | 31 Tem 2026 | PCWorld: https://www.pcworld.com/article/3203764/samsung-warns-the-ram-shortage-will-last-through-2027-maybe-2028.html | 🔎 |
| **Microsoft (Xbox):** "Konsol depolama ve bellek fiyatları 2,5 kattan fazla arttı; 2027 sonbaharına kadar bir kez daha ikiye katlanmasını bekliyoruz" | 25 Haz 2026 | Xbox Wire (resmî): https://news.xbox.com/en-us/2026/06/25/xbox-console-price-update/ · Thurrott: https://www.thurrott.com/games/337919/microsoft-announces-up-to-150-price-increases-for-xbox-consoles-starting-on-august-1 | ✅ |
| **Sony:** "Artan bellek fiyatları malzeme maliyetini (BOM) artırıyor, PS5 üretim maliyetini kötüleştiriyor" (yatırımcı çağrısı alıntısı) | haber 11 Eki 2026 | Engadget: https://engadget.com/2280620/how-much-playstation-5-cost-2020-vs-2026/ | 🔎 |

### 1.2 "RAM bir yılda %171" — kaynağı ve neyi ölçtüğü

| Bilgi | Tarih | Kaynak | Durum |
|---|---|---|---|
| Rakamın aslı: **"Q3 2025 DRAM sözleşme fiyatları yıllık +%171,8"** — CTEE (Tayvan, Commercial Times) aktarımı. Toptan sözleşme fiyatı; perakende RAM kiti fiyatı DEĞİL | 5–6 Kas 2025 | Guru3D (5 Kas 2025): https://www.guru3d.com/story/dram-prices-surge-roughly-as-global-memory-shortage-deepens · TheFPSReview (6 Kas 2025): https://www.thefpsreview.com/?p=145710 · Tom's Hardware başlığı: https://www.tomshardware.com/pc-components/dram/dram-prices-surge-171-percent-year-over-year-ai-demand-drives-a-higher-yoy-price-increase-than-gold | ✅ |
| NTV "RAM fiyatları son bir yılda ortalama %171 arttı" — haber **5 Aralık 2025**, metinde veri kaynağı yok | 5 Ara 2025 | NTV: https://www.ntv.com.tr/teknoloji/yapay-zeka-ram-fiyatlarini-ucurdu-telefon-bilgisayar-ve-diger-cihazlar-nasil-etkilenecek-1701859 | ⚠️ (NTV "ortalama RAM fiyatı" diyor; asıl veri sözleşme fiyatı) |

**Videoda doğru kullanım:** "Bellek üreticilerinin toptan sözleşme fiyatları 2025'in üçüncü çeyreğinde bir yıl öncesine göre yüzde 171 arttı (Tayvan basını, CTEE)." 2026 için güncel rakam olarak aşağıdaki perakende verilerini kullan.

### 1.3 Somut: 32 GB DDR5 (2×16, 6000 MT/s) — ABD

| Bilgi | Tarih | Kaynak | Durum |
|---|---|---|---|
| ABD ortalama 32 GB DDR5-6000: **108 $ (Ağu 2025) → 572 $ (Ağu 2026), +%429** (PCPartPicker listeleri + izleme; Tom's Hardware "yaklaşık" diyor) | 17 Ağu 2026 | GadgetScout (Tom's Hardware analizini aktarıyor): https://www.gadgetscout.co.uk/articles/ddr5-ram-prices-jump-by-up-to-485-in-a-year.html · HWBusters (Tom's takibine atıf): https://hwbusters.com/?p=111430 | 🔎 (kaynağın kendisi Tom's; iki aktarım) |
| En ucuz 32 GB DDR5-6000 kit: **449,97 $** (Tom's Hardware günlük takibi). Ağustos'ta 400 $'dı | 14 Eki 2026 | Tamindir: https://www.tamindir.com/haber/ddr5-ram-fiyatlari-450-dolar_112307/ | 🔎 |
| Amazon'da en ucuz 32 GB DDR5 masaüstü kiti 479,99 $; izlenen en düşük fiyat 72 $ | 2 Kas 2026 | Arama özeti, izleme siteleri (rampricehistory.com 503 verdi, okunamadı) | 🔎 düşük güven |
| 2025 başı (Ocak) için ABD'de tarihli kit fiyatı | — | **Bulunamadı.** En yakın: Ağu 2025 ortalaması 108 $ | — |

### 1.4 Somut: Türkiye (Akakçe en düşük satıcı fiyatı)

| Ürün | 25.05.2026 | Kasım 2026 | Değişim | Kaynak | Durum |
|---|---|---|---|---|---|
| Kingston Beast RGB 32 GB (2×16) DDR5-6000 CL30 (KF560C30BBEAK2/32TR) | 29.808 TL (≈652 $) | **42.822,62 TL** (13.11.2026) (≈848 $) | **+%43,7 (6 ayda)** | https://www.akakce.com/ram/en-ucuz-kingston-beast-rgb-32-gb-2x16-6000-mhz-cl30-kf560c30bbeak2-32tr-ddr5-fiyati,931280187.html | 🔎 (birincil fiyat verisi) |
| Kingston Beast 32 GB **tek modül** DDR5-6000 CL30 (KF560C30BBE-32TR) | 24.999 TL | **39.557,32 TL** (19.11.2026) | **+%58,2** | https://www.akakce.com/ram/en-ucuz-kingston-beast-black-expo-32-gb-6000-mhz-cl30-kf560c30bbe-32tr-ddr5-fiyati,680063007.html | 🔎 |
| Aynı tek modül: Cimri 31.601,91 TL (10.09.2026), Epey/Idefix 31.999 TL | Eyl 2026 | arama özeti (Cimri 403) | — | 🔎 |
| Türkiye 2025 başı TL fiyatı | — | **Bulunamadı** (Akakçe geçmişi Mayıs 2026'dan başlıyor, Wayback okunamadı) | — | — | — |

Not: Türkiye'de 2×16 kit ≈ 848 $; ABD'de en ucuz ≈ 450–480 $. Türkiye'de RAM, ABD'nin yaklaşık 1,8 katı (hesap: 848/~465).

### 1.5 Ne zaman düzelir? (HEPSİ TAHMİN)

| Tahmin | Kim | Tarih | Kaynak | Durum |
|---|---|---|---|---|
| 2027 ve 2028, 2026'dan daha sıkı; denge görünmüyor | Micron CEO | 30 Eyl 2026 | CIO (yukarıda) | ✅ |
| DRAM/HBM 2029'a kadar satıldı; talep 2030'a kadar arzı aşacak | SK hynix | 28 Eki 2026 | Korea JoongAng Daily, Decrypt | ✅ |
| 2027 1. çeyrekte DRAM ortalama fiyatı +%17 daha | Eugene Investment & Securities | 28 Eki 2026 | Korea JoongAng Daily | 🔎 |
| Bellek ve depolama fiyatı 2027 sonbaharına kadar bir kez daha ikiye katlanır | Microsoft | 25 Haz 2026 | Xbox Wire | 🔎 (şirket beklentisi) |
| "2027'nin ikinci yarısında fiyatların düzeldiği bir senaryo yok" | adı okunamayan araştırma şirketi | 12 Mar 2026 | PC Gamer: https://www.pcgamer.com/hardware/memory/there-is-no-scenario-where-memory-prices-correct-in-the-second-half-of-2027-according-to-new-market-research | 🔎 |
| Gartner: 2027 1Ç'de dengelenme, 2027 2Y'de küçük düşüş | Gartner | Mar 2026 | Yalnızca derleme tablosu (arama özeti) | 🔎 düşük güven, kullanma |

**Özet cümle (videoya uygun):** Üç büyük üretici de kıtlığın en az 2027'nin içine, Micron ve SK hynix 2028 ve sonrasına uzanacağını söylüyor. Bunlar şirket beklentisi, kesin değil.

---

## 2. Ekran kartları

### 2.1 Lansman fiyatları (ABD, NVIDIA)

| Model | ABD çıkış fiyatı | Kaynak | Durum |
|---|---|---|---|
| RTX 5090 | 1.999 $ (Oca 2025) | Borncity/TechSpot (aşağıda) | ✅ (yaygın bilinen, iki aktarım) |
| RTX 5070 | 549 $ | Digital Trends/arama özeti; teknoblog TR | ✅ |
| RTX 5060 | 299 $ | PC Gamer listesi | 🔎 |
| RTX 5050 | 249 $ | Borncity/TechSpot | 🔎 |

### 2.2 2026 zamları (tarih ve yüzde)

| Bilgi | Tarih | Kaynak | Durum |
|---|---|---|---|
| NVIDIA, kart üreticilerine sattığı **GPU kitlerine (çip + bellek) %20–30 zam**; 7 ayda **3. zam** (önceki: Ocak ve Mayıs 2026). Gerekçe bellek krizi. NVIDIA resmî olarak teyit etmedi (kaynak: Tayvan Economic Daily) | 28 Tem 2026 | PCGH: https://www.pcgameshardware.de/Grafikkarten-Grafikkarte-97980/News/Geforce-Preise-dritte-Erhoehung-30-Prozent-Speicherkrise-1549517/ · Teknoblog: https://www.teknoblog.com/nvidia-ekran-kartlarina-yuzde-30-zam-geldi/ | ✅ (oran resmî değil) |
| **MSI %20'yi aşan zam** (RTX 50'den RTX 30'a tüm GeForce). Örnek: RTX 5080 +2.100 yuan (>300 $), RTX 5060/5060 Ti 8GB +90–100 $. **Şimdilik Çin pazarında** | 6 Ağu 2026 | DonanımHaber: https://www.donanimhaber.com/msi-da-ekran-kartlarina-zam-yapti-fiyatlar-yuzde-20-artiyor--208961 · Chip: https://www.chip.com.tr/guncel/ekran-karti-almak-isteyenlere-kotu-haber-msidan-yuzde-20yi-asan-zam_182505.html | ✅ (dikkat: Çin fiyatı) |
| ABD Newegg medyan fiyatı, Haziran → Ağustos 2026: **RTX 5070 659,99 → 899,99 $ (+%36)**, RTX 5060 Ti 16GB 569,99 → 804,99 $ (+%41), 5060 Ti 8GB +%13 | 12 Ağu 2026 | PCGamesN (Tom's Hardware'den): https://www.pcgamesn.com/nvidia/rtx-50-graphics-cards-prices-august-2026 | ✅ (iki yayın, tek veri seti) |
| "RTX 50'de ABD'de %39'a varan artış" (Türkiye notundaki hisse.net) = aynı Haziran–Ağustos medyan verisi | Ağu 2026 | https://www.hisse.net/haber/amp/bilgisayar-fiyatlarinda-zam-sinyali-fiyat-artisi-yuzde-39-u-buldu-88132 | ✅ |
| **Ekim 2026, 10 ülke:** GPU'lar ortalama **tavsiye fiyatın %44 üstünde** (ABD/Kanada %58). 14 ana modelin hiçbiri tavsiye fiyattan bulunamıyor. Ağustos +%15, Eylül +%7, Ekim +%10 (en üst model hariç). RTX 5090 ABD ort. 9.400 $ (1.999 $'dan, +%370); RTX 5050 249 → 420 $; RX 9060 XT 16GB 349 → 620 $ | 3 Kas 2026 (TechSpot 4Ç26 anketi) | Borncity: https://borncity.com/news/grafikkarten-preise-liegen-im-oktober-in-zehn-maerkten-44-prozent-ueber-uvp/ · DigitalCitizen (5090 %370): https://www.digitalcitizen.life/nvidia-rtx-5090-prices-surge-370-above-msrp-as-entire-rtx-50-series-becomes-more-expensive/ | ✅ |
| AMD: Çin'de 4Ç önerilen fiyatlar: RX 9070 +700 yuan (≈+%12,5), RX 9060 XT 16GB +600 yuan; gerekçe: GDDR6'lı paketlere %10 zam. AMD resmî teyit etmedi (Board Channels sızıntısı) | 8 Eki 2026 | TweakTown: https://www.tweaktown.com/news/113991/amd-raises-gpu-prices-in-china-radeon-rx-9070-up-104/index.html | 🔎 |
| Colorful, Kasım 2026'da Çin'de RTX 50 bayi maliyetini artırdı (RTX 5070 +600–900 yuan) | Kas 2026 | Tamindir: https://www.tamindir.com/haber/rtx-50-ekran-karti-zam-kasim-2026_112611/ | 🔎 |
| NVIDIA "GeForce'u bırakmıyoruz" dedi; aynı haberde RTX 5090 stok/fiyat sorunu | 16 Kas 2026 | DH: https://www.donanimhaber.com/nvidia-acikladi-geforce-ekran-kartlarini-birakacak-mi--212963 | 🔎 (gündem notundan, tekrar okunmadı) |

**RAM krizinin GPU'ya etkisi (özet):** Ekran kartı belleği (GDDR6/GDDR7) de DRAM. NVIDIA ve AMD karta çipi bellekle paket olarak satıyor; bellek pahalanınca paket fiyatı artıyor (PCGH, TweakTown). Bu yüzden zamlar 8 GB → 12 GB → 16 GB arttıkça büyüyor (PCGH: 600 / 900 / 1.200 yuan ek ücret).

### 2.3 Türkiye TL fiyatları

| Model | Önceki | Şimdi | Değişim | Kaynak | Durum |
|---|---|---|---|---|---|
| RTX 5070 — NVIDIA Türkiye resmî "başlayan" fiyatı | **25.649 TL** (7 Oca 2025) | — | — | Teknoblog: https://www.teknoblog.com/nvidia-geforce-rtx-50-serisi-turkiye-fiyatlari-resmi-web-sitesinde-yayinlandi/ | ⚠️ (Tamindir/NTV'de 5070 ve 5070 Ti rakamları karışık: 34.959 TL 5070 Ti'nin fiyatı) |
| RTX 5070 — MSI Shadow 2X OC, Akakçe en düşük | 36.099 TL (25.05.2026) | **61.889 TL** (20.11.2026) | **+%71,4 (6 ayda)** | https://www.akakce.com/ekran-karti/en-ucuz-msi-rtx-5070-shadow-2x-oc-g5070-12s2c-192-bit-gddr7-12-gb-fiyati,967732773.html | 🔎 (birincil veri, 61 satıcı) |
| RTX 5060 8GB — MSI Ventus 2X OC, Akakçe en düşük | 17.899 TL (25.05.2026) | **32.499 TL** (19.11.2026) | **+%81,6** | https://www.akakce.com/ekran-karti/en-ucuz-msi-rtx-5060-8g-ventus-2x-oc-g5060-8v2c-128-bit-gddr7-8-gb-fiyati,1049330153.html | 🔎 (18.11'de 25.710 TL'ye inmiş; oynak) |
| Bir yıl önce (Kasım 2025) Akakçe fiyatı | — | **Bulunamadı** (geçmiş Mayıs 2026'dan başlıyor) | — | — | — |

Dolar karşılığı (hesap, TCMB satış): RTX 5070 Oca 2025 tavsiye 25.649 / 35,32 ≈ **726 $** → 20.11.2026 61.889 / 50,47 ≈ **1.226 $**. ABD çıkış 549 $, ABD medyan Ağu 2026 899,99 $.
Akakçe RTX 5070 grafiği: Ağustos sonu–Ekim arası sert sıçrama (22.08: 38.881 → 15.10: 57.999 TL) MSI zammı ve NVIDIA kit zammıyla aynı döneme denk geliyor (zamanlama çakışması; nedensellik kanıtlanmadı).

---

## 3. Konsollar

### 3.1 ABD fiyat geçmişi

**PlayStation 5**

| Tarih | Diskli | Dijital | Pro | Gerekçe | Kaynak | Durum |
|---|---|---|---|---|---|---|
| Kas 2020 (çıkış) | 499 $ | 399 $ | — | — | Engadget: https://engadget.com/2280620/how-much-playstation-5-cost-2020-vs-2026/ · TweakTown 2020: https://www.tweaktown.com/news/75207/sony-confirms-playstation-5-price-399-digital-499-standard/index.html | ✅ |
| Kas 2023 (Slim) | 499,99 $ | 449,99 $ | — | yeni model | Engadget | 🔎 |
| Kas 2024 | — | — | 699,99 $ | çıkış | Engadget; Webtekno TR | ✅ |
| **21 Ağu 2025** | 549,99 $ | 499,99 $ | 749,99 $ | "zorlu ekonomik ortam", ABD gümrük tarifeleri | Fortune: https://fortune.com/2025/08/20/sony-playstation-5-price-increase-tariff-costs/ · Digitimes: https://www.digitimes.com/news/a20250821PD226.html | ✅ |
| **2 Nis 2026** | **649,99 $** | **599,99 $** | **899,99 $** | "küresel ekonomik ortamdaki süren baskılar" (Isabelle Tomatis); haberlerde bellek maliyeti | TheSixthAxis: https://www.thesixthaxis.com/2026/03/27/sony-increases-the-price-of-ps5-ps5-pro-and-playstation-portal/ · Washington Times: https://m.washingtontimes.com/news/2026/mar/27/sony-hikes-ps5-600-ps5-pro-900-starting-april/ · Webtekno: https://www.webtekno.com/playstation-5-fiyatlari-dunya-genelinde-zamlandi-h214313.html | ✅ |

⚠️ Webtekno, Pro'nun ABD'deki eski fiyatını 799,99 $ yazıyor; diğer kaynaklar 749,99 $ (Ağu 2025 zammı sonrası). 799,99 Avrupa'daki € fiyatı; Webtekno karıştırmış olabilir.
Toplam (çıkıştan bugüne, ABD): Diskli **+%30,3** (499 → 649,99), Dijital **+%50,4** (399 → 599,99), Pro **+%28,6** (699,99 → 899,99).

**Xbox Series**

| Tarih | Series X | Series S (512 GB) | Gerekçe | Kaynak | Durum |
|---|---|---|---|---|---|
| Kas 2020 (çıkış) | 499 $ | 299 $ | — | Windows Central/Gosugamers (aşağıda) | ✅ |
| Mayıs 2025 | 599,99 $ | 379,99 $ | "piyasa koşulları" (ABD tarifeleri olarak okundu) | Windows Central: https://www.windowscentral.com/gaming/xbox/tariffs-bite-xbox-fans-even-harder-as-microsoft-once-again-increases-xbox-series-x-s-prices · Gosugamers: https://www.gosugamers.net/entertainment/news/77355-microsoft-announces-another-round-of-u-s-xbox-price-increases-months-after-the-last-one | ✅ |
| 3 Eki 2025 | 649,99 $ | 399,99 $ | "makroekonomik ortamdaki değişiklikler" | Tom's Hardware: https://www.tomshardware.com/video-games/xbox/microsoft-hikes-xbox-series-x-price-again-to-usd649-second-price-increase-of-2025-comes-as-shifting-tariffs-continue-to-plague-tech-prices · Windows Central | ✅ |
| **1 Ağu 2026** | **799,99 $** | **499,99 $** | Bellek+depolama 2,5 kat (resmî) | Xbox Wire (+150 $ / +100 $): https://news.xbox.com/en-us/2026/06/25/xbox-console-price-update/ · Game Informer (yeni fiyatları hesapladı): https://gameinformer.com/2026/06/25/xbox-consoles-are-getting-another-price-increase-in-august | ✅ (artış miktarı resmî; nihai fiyat türetilmiş) |

⚠️ Thurrott "mevcut" fiyatları farklı yazıyor (S 349 → 449, X 599 → 749); diğer kaynaklarla uyuşmuyor, kullanma.
Toplam: Series X **+%60,3** (499 → 799,99), Series S **+%67,2** (299 → 499,99). TechRadar: Series X bugün çıkış fiyatından 300 $ pahalı (https://www.techradar.com/gaming/consoles-used-to-get-cheaper-with-age-so-why-are-ps5-xbox-and-switch-2-going-the-other-way-heres-what-four-industry-analysts-think-about-the-current-console-landscape).

**Nintendo Switch 2**

| Tarih | Fiyat | Gerekçe | Kaynak | Durum |
|---|---|---|---|---|
| 5 Haz 2025 (çıkış) | 449,99 $ | — | Nintendo Wire / VGC (aşağıda) | ✅ |
| Japonya zammı | +10.000 yen, 25/26 Mayıs 2026 | bellek maliyeti + zayıf yen (Reuters Japonya) | Nintendo Wire: https://nintendowire.com/news/2026/05/08/nintendo-announces-price-increase-for-switch-2-effective-september-1-2026/ | ⚠️ (25 mi 26 Mayıs mı) |
| **1 Eyl 2026 (ABD)** | **499,99 $** (+50 $, +%11,1); Avrupa 499,99 € | Nintendo: "piyasa koşullarındaki değişim"; Furukawa: zam "tüm maliyet artışlarını karşılamıyor" | Nintendo Wire (8 May 2026) · VGC: https://www.videogameschronicle.com/news/nintendo-confirms-switch-2-price-rises-consoles-now-500-in-the-us/ · GamesRadar: https://www.gamesradar.com/games/this-is-your-last-chance-to-buy-a-switch-2-before-nintendo-raises-prices-to-usd500/ | ✅ |
| 5 Kas 2026 | Furukawa: "şimdilik yeni zam yok, bellek tedarikini sağladık" | — | GamesRadar: https://www.gamesradar.com/hardware/tech/no-more-switch-2-price-hikes-yet-nintendo-president-says-as-the-company-weathers-the-ai-driven-memory-shortage/ | 🔎 (gündem notundan) |
| Ek: eski Switch de Ağu 2025'te ABD'de zamlandı (299 → 339 $; OLED 349 → 399 $) | Ağu 2025 | Kotaku: https://kotaku.com/switch-2-price-increase-nintendo-ram-shortage-2000658946 | 🔎 |

### 3.2 Türkiye fiyat geçmişi

| Bilgi | Tarih | Kaynak | Durum |
|---|---|---|---|
| **PS5 (diskli) Türkiye çıkış tavsiye fiyatı 8.299 TL**; Digital Edition o gün satışta yoktu. Fiyatı yükselten: 2020'deki geçici %50 ek gümrük vergisi | 19 Kas 2020 | BirGün: https://www.birgun.net/haber/playstation-5-in-turkiye-satis-fiyati-8-bin-tl-nin-uzerinde-319534 · Ekonomist: https://www.ekonomist.com.tr/teknoloji/playstation-5-turkiye-fiyati-belli-oldu.html | ✅ |
| PS5 Digital Türkiye: 5.999 TL (tarih büyük ihtimalle 2021) | ? | Webtekno: https://www.webtekno.com/playstation-5-digital-edition-turkiye-fiyati-h105767.html | 🔎 (tarih okunmadı) |
| PS5 Slim, Bilkom garantili ilk resmî stok (Vatan): Dijital 32.299 TL, Diskli 32.499 TL | 20 Oca 2024 | Tamindir: https://www.tamindir.com/haber/bilkom-anlasmasi-sonrasi-playstation-5-fiyati_85781/ | ⚠️ (başka Tamindir haberinde diskli 29.999 / dijital 30.999 TL: https://www.tamindir.com/haber/playstation-5-slim-turkiye-fiyati_85364/) |
| PS5 Pro Türkiye ön sipariş: **49.999 TL** | 7 Kas 2024 | Webtekno: https://www.webtekno.com/playstation-5-pro-turkiye-on-siparise-acildi-fiyati-h151518.html · Tamindir: https://www.tamindir.com/haber/playstation-5-pro-turkiye-satisa-cikti_91248/ | ✅ |
| Nisan 2026 küresel zammı: Bilkom'un yeni resmî TL listesi | Nis 2026 | **Bulunamadı.** Webtekno (27 Mar 2026) "Bilkom 2 Nisan'dan itibaren güncelleyecek" dedi | — |
| **Bugün (Akakçe en düşük):** PS5 Slim Dijital 825 GB **43.999 TL**; Slim Diskli 1 TB **51.299,05 TL** (25.05.2026: 34.452 TL, **+%48,9**); PS5 Pro 2 TB **94.899 TL** (25.05.2026: 50.319 TL, **+%88,6**) | 20 Kas 2026 | https://www.akakce.com/ps5/en-ucuz-slim-standart-edition-1-tb-ssd-oyun-konsolu-fiyati,321436654.html · https://www.akakce.com/ps5/en-ucuz-pro-2-tb-oyun-konsolu-fiyati,760463233.html · Milli Gazete (14 Kas, ilan derlemesi: Slim Dijital 40.999 TL'den, Pro 90–110 bin TL) | ✅ (Akakçe + Milli Gazete aynı bandı veriyor) |
| Turkcell Pasaj (tedarikçi Bilkom, resmî distribütör garantili) PS5 Slim Dijital 825 GB: 56.999 TL (stokta yok) | okundu 20 Kas 2026 | https://www.turkcell.com.tr/pasaj/hobi-oyun/oyun-konsolu/ps5/sony-playstation-5-slim-digital-surum-oyun-konsolu-bilkom-resmi-distributor-garantili | 🔎 (resmî garantili fiyat, ithalatçı garantiliden ~13 bin TL yüksek) |
| Xbox Series S 512 GB **31.999 TL**; Series X 1 TB **54.999 TL** (Akakçe en düşük) | 20 Kas 2026 | https://www.akakce.com/arama/?q=xbox+series+x+1tb+konsol | 🔎 (geçmiş okunmadı) |
| Switch 2 (ithalatçı garantili) en düşük ~**35.000–39.000 TL** | 20 Kas 2026 | https://www.akakce.com/arama/?q=nintendo+switch+2+konsol | 🔎 (Nintendo'nun Türkiye resmî fiyatı yok; gündem notundaki 37.000 / 39.999 / 42.999 TL rakamları tarihsiz ⚠️) |

PS5 Pro, Türkiye'de çıkıştan bugüne: 49.999 → 94.899 TL (**+%89,8**). Dolar karşılığı: 49.999 / 34,24 ≈ **1.460 $** (Kas 2024) → 94.899 / 50,47 ≈ **1.880 $** (Kas 2026). ABD'de aynı dönem 699,99 → 899,99 $.

### 3.3 Konsollar eskiden ucuzlardı: kaynaklı karşılaştırma

| Konsol | Çıkış (ABD) | Sonraki fiyatlar | Kaynak | Durum |
|---|---|---|---|---|
| PS2 | 299 $ (Eki 2000) | **199 $ (14 May 2002)** → 149 $ (2004) → **129 $ (Nis 2006)** → **99 $ (2009)** | Sony basın bülteni 2002: https://sony.mediaroom.com/2002-05-14-Sony-Computer-Entertainment-America-Expands-the-Market-With-Aggressive-New-Pricing-Structure · Engadget 2006: https://www.engadget.com/2006/04/20/sonys-playstation-2-now-only-129-99/ · GameSpot 2009: https://gamespot.com/articles/sony-dropping-ps2-price-to-9999/1100-6207106/ | ✅ (2004 ayı tartışmalı) |
| PS4 | 399 $ (2013) | PS4 Slim 299 $ (2016) | Engadget (11 Eki 2026) · TechRadar (6 Kas 2026) | ✅ |
| PS5 | 499 / 399 $ (2020) | 649,99 / 599,99 $ (2026) | yukarıda | ✅ |
| Genel iddia | "PS5, zamanla ucuzlamak yerine pahalanan ilk Sony konsolu" (Engadget); "Konsollar ilk kez yaşlandıkça pahalanıyor" (Tom's Hardware başlığı) | Engadget · Tom's Hardware: https://www.tomshardware.com/video-games/console-gaming/gaming-consoles-are-becoming-more-expensive-as-they-age-for-the-first-time-in-history-gamers-blame-tariffs-for-playstation-xbox-and-switch-price-increases | ✅ |

TechRadar 4 analistle konuştu (Alinea, Omdia, Ampere, Circana); analistlerin cevapları okunamadı (sayfa kesildi).

---

## 4. Türkiye'ye özel: gümrük, vergi, kur

### 4.1 30 € gümrük muafiyetinin kalkması

| Bilgi | Tarih | Kaynak | Durum |
|---|---|---|---|
| Posta/hızlı kargo ile bireysel alışverişte 30 €'ya kadar gümrük muafiyeti kaldırıldı. **10813 sayılı Cumhurbaşkanı Kararı** (karar tarihi 6 Oca 2026), **Resmî Gazete 7 Oca 2026**; yürürlük yayımdan 30 gün sonra (**≈6 Şub 2026**). 4458 sayılı Gümrük Kanunu uygulama kararı md. 126'dan "30 Avro'yu aşan ancak" ifadesi çıkarıldı | 7 Oca 2026 | Webrazzi: https://webrazzi.com/2026/01/07/yurt-disi-alisverislerde-gumruk-muafiyeti-kaldirildi-30-euro-limiti-tarihe-karisti/ · NTV: https://www.ntv.com.tr/ntvpara/gumruksuz-alisveris-donemi-bitti-30-euro-limiti-de-kaldirildi-1706402 · Ekonomist: https://www.ekonomist.com.tr/gundem/yeni-donem-resmen-basladi-30-euroluk-gumruk-muafiyeti-kaldirildi-70837 | ✅ (karar no. Webrazzi + Karar.com) |
| Resmî Gazete sayı numarası | — | **Okunamadı** | — |
| Limitin geçmişi: 150 € → 30 € (21 Ağu 2024); kargo bedeli limite dahil (27 Ara 2024) | 2024 | DH: https://www.donanimhaber.com/yurt-disindan-gumruksuz-alisveris-donemi-bitti-30-euro-limiti-ka--200561 (arama özeti) · Webrazzi | 🔎 (tarihler tek kaynakta) |
| Ticari olmayan eşyada tek ve maktu vergi: **AB'den %30, diğer ülkelerden %60**; ÖTV listesindeki ürünlerde ayrıca **%20** | NTV, 7 Oca 2026 | NTV · Habertürk/Birfatura (gündem notunda) | ⚠️ (NTV bu oranları kararın öncesi bağlamında veriyor; 2026 mevzuatından teyit edilmedi) |

### 4.2 Konsol / elektronik vergileri

| Bilgi | Tarih | Kaynak | Durum |
|---|---|---|---|
| **KDV genel oranı %18 → %20**; 7346 sayılı karar, Resmî Gazete 7 Tem 2023 (sayı 32241), yürürlük 10 Tem 2023 | 2023 | Alomaliye: https://www.alomaliye.com/2023/07/07/katma-deger-vergisi-oranlari-karar-sayisi-7346/ · PwC: https://www.pwc.com.tr/tr/hizmetlerimiz/vergi/dolayli-vergi/bultenler/kdv-otv-bultenleri/2023/kdv-oranlarinda-degisiklik.html | ✅ |
| Konsollara (GTİP 9504.50) **ilave %50 gümrük vergisi**, 18 Nis 2020'den; 1 Oca 2021'e kadar uzatıldı, sonra %20 | 2020 | BloombergHT: https://www.bloomberght.com/turkiye-de-oyun-konsollarina-yuzde-50-ilave-gumruk-vergisi-getirildi-2253292 · Webtekno (PS5 vergi hesabı): https://www.webtekno.com/playstation-5-ne-kadar-vergi-alinacagi-belli-oldu-h99825.html | ✅ |
| Konsollarda **ÖTV oranı** | — | %20: GİB özelgesi (2015, Lexpera): https://www.lexpera.com.tr/mevzuat/ozelgeler/39044742-135-82635-sayili-ozelge + BloombergHT 2020 · %50: Webtekno 2024 ve Tamindir 2024 (PS5 Pro haberleri) | ⚠️ **ÇELİŞKİ.** Tamindir aynı haberde KDV'yi %18 yazıyor (2024'te %20'ydi), güvenilirliği düşük. Güncel resmî ÖTV (IV) listesi okunamadı. Videoda oran SÖYLENMESİN ya da mevzuattan teyit edilsin |
| Bugünkü ilave gümrük vergisi oranı (konsol) | — | **Doğrulanamadı** | — |

### 4.3 Dolar/TL kuru (TCMB gösterge, satış)

| Tarih | USD/TL | EUR/TL | Kaynak (Bigpara, TCMB tablosu) |
|---|---|---|---|
| 19 Kas 2020 (PS5 TR çıkışı) | **7,68** | 9,09 | https://bigpara.hurriyet.com.tr/doviz/merkez-bankasi-doviz-kurlari/19-kasim-2020/ |
| 20 Kas 2023 (Steam'in dolara geçişi) | **28,76** | 31,41 | https://bigpara.hurriyet.com.tr/doviz/merkez-bankasi-doviz-kurlari/20-kasim-2023/ |
| 7 Kas 2024 (PS5 Pro TR) | 34,24 | 36,82 | https://bigpara.hurriyet.com.tr/doviz/merkez-bankasi-doviz-kurlari/7-kasim-2024/ |
| 2 Oca 2025 | 35,32 | 36,55 | https://bigpara.hurriyet.com.tr/doviz/merkez-bankasi-doviz-kurlari/2-ocak-2025/ |
| 25 May 2026 (Akakçe geçmişinin başı) | 45,71 | 53,22 | https://bigpara.hurriyet.com.tr/doviz/merkez-bankasi-doviz-kurlari/25-mayis-2026/ |
| 19 Kas 2026 | **50,47** | 55,46 | https://bigpara.hurriyet.com.tr/doviz/merkez-bankasi-doviz-kurlari/19-kasim-2026/ |

Durum: 🔎 (TCMB verisi, tek aracı site; 17 Kas 2026 için hisse.net 50,3942 satış veriyor, tutarlı ✅). 2020 → 2026: dolar **6,57 kat** (7,68 → 50,47).

---

## 5. Kıyas: asgari ücret ve "kaç asgari ücret?"

### 5.1 Net asgari ücret (resmî)

| Dönem | Net | Brüt | Kaynak | Durum |
|---|---|---|---|---|
| 2020 | 2.324,70 TL | 2.943,00 TL | CNBC-e: https://www.cnbce.com/altin/asgari-ucretin-yillara-gore-seyri-yeni-rakamla-kac-gram-altin-alabilirsiniz-h7978 · Milliyet tablosu: https://milliyet.com.tr/galeri/yillara-gore-asgari-ucret-tablosu-2019-2020-2021-2022-2023te-asgari-ucret-ne-kadardi-7259444 | ✅ |
| 2023 Ocak–Haziran | 8.506,80 TL | — | aynı | ✅ |
| 2023 Temmuz–Aralık | 11.402,32 TL | — | aynı | ✅ |
| 2024 | 17.002,12 TL | 20.002,50 TL | aynı (Ayboğa Hukuk tablosu da) | ✅ |
| 2025 | 22.104,67 TL | 26.005,50 TL | NTV: https://www.ntv.com.tr/turkiye/2025-asgari-ucreti-22-bin-104-tl-olarak-belirlendi,LWnbCEhrMUSewwvw-l0znw | ✅ |
| **2026** | **28.075,50 TL** | **33.030,00 TL** (günlük 1.101 TL) | BloombergHT: https://www.bloomberght.com/2026-asgari-ucret-resmi-gazete-de-yayimlandi-3764782 · CNN Türk (26 Ara 2025, günlük 1.101 TL): https://www.cnnturk.com/ekonomi/2026-asgari-ucret-resmi-gazetede-yayimlandi-2377320 | ✅ |
| 2026 Temmuz ara zammı | — | Temmuz haberlerine göre **yapılmadı**; sonrası kontrol edilmedi | Habertürk: https://www.haberturk.com/asgari-ucret-ara-zam-son-dakika-temmuz-2026-asgari-ucret-ara-zam-var-mi-ek-zam-yapilacak-mi-asgari-tespit-komisyonu-toplantisi-yapilacak-mi-3898526 | 🔎 |

Asgari ücret dolar karşılığı (hesap): Kas 2020 2.324,70 / 7,68 ≈ **303 $** · Kas 2023 11.402,32 / 28,76 ≈ **396 $** · Kas 2026 28.075,50 / 50,47 ≈ **556 $**.
2020 → 2026: asgari ücret **12,08 kat**, dolar **6,57 kat**.

### 5.2 Hesaplar (formül: **Ürün fiyatı (TL) ÷ o dönemin net asgari ücreti = kaç asgari ücret**)

| Ürün | Fiyat | Net asgari ücret | Sonuç | Not |
|---|---|---|---|---|
| PS5 diskli, TR çıkış (19 Kas 2020) | 8.299 TL | 2.324,70 | **3,57** | %50 ek gümrük dönemi |
| PS5 Slim diskli, Bilkom/Vatan (Oca 2024) | 32.499 TL | 17.002,12 | **1,91** | |
| PS5 Pro, TR çıkış (Kas 2024) | 49.999 TL | 17.002,12 | **2,94** | |
| PS5 Slim Dijital 825 GB, Akakçe (20 Kas 2026) | 43.999 TL | 28.075,50 | **1,57** | ithalatçı garantili olabilir |
| PS5 Slim Dijital, Turkcell/Bilkom resmî garantili (20 Kas 2026) | 56.999 TL | 28.075,50 | **2,03** | stokta yok |
| PS5 Slim diskli 1 TB, Akakçe (20 Kas 2026) | 51.299,05 TL | 28.075,50 | **1,83** | |
| PS5 Pro 2 TB, Akakçe (20 Kas 2026) | 94.899 TL | 28.075,50 | **3,38** | |
| RTX 5070, NVIDIA TR tavsiye (7 Oca 2025) | 25.649 TL | 22.104,67 | **1,16** | tavsiye fiyat |
| RTX 5070, Akakçe (20 Kas 2026) | 61.889 TL | 28.075,50 | **2,20** | piyasa en düşük; karşılaştırma tavsiye↔piyasa, dikkatli söyle |
| 32 GB DDR5 2×16, Akakçe (13 Kas 2026) | 42.822,62 TL | 28.075,50 | **1,53** | tek başına RAM > 1,5 asgari ücret |

**Orta seviye oyun PC'si (örnek sepet, Akakçe en düşük fiyatlar, okuma 20 Kas 2026):**

| Parça | Ürün | Fiyat (TL) |
|---|---|---|
| İşlemci | AMD Ryzen 5 7600 (kutusuz) | 7.727,08 |
| Anakart | Gigabyte B650M S2H | 4.418,35 |
| RAM | Kingston Beast RGB 32 GB (2×16) DDR5-6000 CL30 (13.11.2026) | 42.822,62 |
| Ekran kartı | MSI RTX 5060 8G Ventus 2X OC | 32.499,00 |
| SSD | Crucial E100 1 TB NVMe | 7.953,03 |
| Güç kaynağı | MSI MAG A650BNL 650 W | 3.264,36 |
| Kasa | Cougar MX360 RGB | 2.199,90 |
| **Toplam** | | **100.884,34 TL** |

- Kaç asgari ücret: 100.884,34 ÷ 28.075,50 = **3,59**
- Dolar: 100.884,34 ÷ 50,47 ≈ **1.999 $**
- **RAM sepetin %42,4'ü** (42.822,62 ÷ 100.884,34). İşlemci (7.727 TL) RAM'in beşte biri bile değil.
- Durum: 🔎 (fiyatlar Akakçe'den, tek gün; monitör/klavye/Windows hariç). Daha ucuz RAM seçeneği (tek 16 GB modül, XPG Lancer Blade ~14.625 TL, tarihsiz) ile toplam ≈72.700 TL ≈ 2,59 asgari ücret; ama tek kanal, önerilmez.
- Not: Akakçe'deki bazı 2×16 kit ilanları uç değerli (100–220 bin TL); bunlar sepete alınmadı.

### 5.3 Hesaplardan çıkan dürüst tablo (metin için)

- **PC parçaları gerçekten patladı:** RTX 5070 asgari ücrete göre 1,16 → 2,20 (Oca 2025 → Kas 2026). Akakçe'de 6 ayda RTX 5070 +%71, RTX 5060 +%82, 2×16 DDR5 +%44.
- **Konsol, Türkiye'de asgari ücrete göre karışık:** Standart PS5 2020'de 3,57 asgari ücretti, bugün 1,83 (daha ucuz). PS5 Pro ise 2,94 → 3,38 (pahalandı). Mayıs → Kasım 2026'da Akakçe'de Slim diskli +%49, Pro +%89 (GTA 6 talebi + Nisan zammı aynı döneme denk geliyor; neden ayrımı kanıtlanmadı).
- **ABD'de konsollar net pahalandı:** Xbox Series X +%60, PS5 Dijital +%50, Switch 2 +%11 (bir yılda).

---

## 6. Çelişkiler (özet)

1. "%171": sözleşme fiyatı, 3Ç25 (CTEE) ↔ NTV "ortalama RAM fiyatı, son bir yıl" (Ara 2025). 2026 rakamı değil.
2. TrendForce 4Ç26: %10–15 (30 Eyl bülteni) ↔ %20 (20 Eki haber başlığı).
3. PS5 Pro ABD eski fiyat: 749,99 $ (çoğunluk) ↔ 799,99 $ (Webtekno).
4. Xbox ABD fiyatları: Game Informer/Pure Xbox (X 649,99 → 799,99) ↔ Thurrott (X 599 → 749).
5. Konsol ÖTV'si: %20 (GİB özelgesi 2015, BloombergHT 2020) ↔ %50 (Webtekno/Tamindir 2024).
6. PS5 Slim TR ilk resmî fiyatı: 32.299/32.499 TL ↔ 29.999/30.999 TL (iki Tamindir haberi).
7. RTX 5070 TR lansman: 25.649 TL (Teknoblog, NVIDIA TR sitesi) ↔ 34.959 TL'nin 5070'e yazıldığı haberler (aslında 5070 Ti).
8. Switch 2 Japonya zammı 25 ↔ 26 Mayıs 2026.

## 7. Doğrulanamayanlar / bulunamayanlar

- 2025 başı (Ocak) aynı 32 GB DDR5 kitin **ABD ve Türkiye** fiyatı (tarihli). ABD için en yakın veri Ağu 2025 ortalaması 108 $.
- Kasım 2025 (bir yıl önce) Türkiye GPU/RAM/konsol TL fiyatları: Akakçe geçmişi Mayıs 2026'dan başlıyor; Cimri 403, Wayback erişilemedi.
- Bilkom'un Nisan 2026 zammı sonrası resmî PS5 TL fiyat listesi.
- Konsollarda bugünkü ÖTV ve ilave gümrük vergisi oranı (resmî liste okunamadı).
- 30 € kararının Resmî Gazete sayı numarası; 2026'da bireysel ithalatta uygulanan güncel %30/%60/+%20 oranlarının mevzuat metni.
- Nintendo'nun Türkiye resmî Switch 2 fiyatı (resmî dağıtım görünmüyor; ithalatçı garantili satılıyor).
- TechRadar'daki 4 analistin (Alinea, Omdia, Ampere, Circana) "fiyatlar ne zaman düşer" cevapları (sayfa kesik).
- NVIDIA'nın 2026 kit zamlarını resmî teyidi (yok; Tayvan basını + kart üreticisi kanalları).
