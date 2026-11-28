# DURUM — CS2 efsane maç: Aurora 3-2 Legacy, PGL Bükreş 2025 finali (Sidecutterr Short)

## 2026-11-08 — 480P RENDER BEKLİYOR (ana oturum alacak)
Tam render alınmadı. Sıradaki adımlar: göz kontrolü (`goz_kontrol.py VIDEO hazirla` → KONTROL ajanı → `kaydet`), sonra `render.py VIDEO --dikey --onizleme`, ardından `kontrol.py VIDEO`.

### Konu seçimi (Claude seçti)
- Adaylar: (1) Aurora–Legacy, Bükreş 2025 finali; (2) EF, EPL S20 çeyrek finalinde Vitality'yi eledi (bir harita 4 uzatmada 22-20, Mart 2024); (3) EF, Kopenhag Major 2024 playoff'unda NAVI'ye 0-2.
- Seçilen: (1). Kadronun beşi de Türk ve maç bir final. Nuke'ta 8-11 geriden 13-11'lik dönüş, XANTARES'in kariyerindeki ilk LAN MVP'si de bu maçta geldi. Bu kadrodan üç oyuncu 24 Kasım'da başlayan Singapur Major'ına gidiyor; bu sayede Major'a bağlanıyor. Rakip analizine göre "Türk oyuncu + tek an" konusu en çok izlenen tür. (2) ve (3) için ikinci kaynak bulunamadı.

### Veri (hepsi notlar/kaynaklar.md'de, en az iki kaynaklı)
- Maç 1 Kasım 2025'te oynandı, Bo5. Haritalar: Dust2 13-11 ve Mirage 13-8 Aurora'nın; Train 17-19 (uzatma) ve Inferno 8-13 Legacy'nin; Nuke 13-11 Aurora'nın.
- Nuke'ta Legacy 11-8 öndeydi, Aurora son 5 raundu aldı. İlk 19 raundun sırası hiçbir kaynakta yok; videoda o kısım tek blok olarak gösteriliyor.
- XANTARES finalde 103 leş aldı (103-83), sunucunun en yükseği. Turnuvanın MVP'si oldu; kariyerindeki ilk LAN MVP'si.
- Kullanılmayanlar: ödül miktarı (kaynaklar çelişiyor), rating (1.36 ve 1.38 diye iki farklı değer var), "B bölgesini iki kez geri aldılar" bilgisi (tek kaynak).

### Metin (metin.txt)
0. Aurora, kupayı kaybetmeye iki raunt uzaktaydı.
1. Arkadaşlar, 1 Kasım 2025, PGL Bükreş finali. Aurora ilk iki haritayı, Dust2 ve Mirage'ı aldı.
2. Ama Legacy geri döndü. Train'i uzatmalarda, Inferno'yu da aldı. Seri eşitlendi.
3. Son harita Nuke. Legacy 11'e 8 öne geçti, kupaya çok yaklaştı.
4. Ama Aurora son beş raundu üst üste aldı ve 13'e 11 kazandı. Kupa Aurora'nın.
5. Finalde en çok leşi XANTARES aldı, 103 leş. Kariyerinde ilk kez bir LAN turnuvasında MVP seçildi.
6. Kadroda beş Türk vardı. Bu kadrodan XANTARES, woxic ve Wicadia hâlâ Aurora'da ve 24 Kasım'da başlayan Singapur Major'ına gidiyor.
7. Sizce Aurora, Singapur'da bunu bir kez daha yapabilir mi? Yorumlara yazın.
8. Major'da Türk takımlarını kaçırmamak için takip edin.

### Ses
- Piper, `--hiz 1.2` + hizala + sessizlik ile alındı. Ses 41,8 sn, video ~43,3 sn. `ses/PIPER_TEST.txt` duruyor.
- Hizalama sorunu düzeldi. İlk sürümde "Seri 2 iki" Piper'da bozuk okunuyordu, metin değiştirildi; eşleşme şimdi Part 2'de 57/86 kelime, Part 3'te 16/18. Part 1 ise 2/6, ama satır tek ve kısa olduğu için sorun çıkarmıyor. Satır zamanları doğru.
- Okunuş: PRON'a (piper_ses.py) ve kanal.json okunus'a CS adları eklendi (XANTARES "Ksantares", MAJ3R "Meycır", jottAAA "Cota", PGL, Major'ına/Major'da). Kulakla dinlenmedi. Piper "Nuke"u "yok" gibi okuyor; bu yalnızca testi etkiler.

### Kurgu (src/Short.tsx, espor yayın paketi, kendi çizimimiz)
- Maç görüntüsü, Valve harita görseli ve splash kullanılmadı. Arka plan takım rengi, kendi "radar" çizimimiz ve şablondaki şerit/ışık katmanları. Logolar gerçek (Liquipedia, KAYNAK.md). Oyuncu fotoğrafı yok (kanal kuralı: atıf isteyen ya da Wikimedia fotoğrafı kullanılmaz); XANTARES kartı Aurora logosu + bayrak + isim.
- Sahneler: S0 Nuke 8-11 + raunt çubuğu (Legacy'nin son 2 kutusu yanıp sönüyor) + "KAYBETMEYE 2 RAUNT", ilk kareden dolu. S1 seri tablosu: Dust2, Mirage, 2-0. S2 Train (UZATMA), Inferno, 2-2. S3 Nuke 8-11 + "KUPAYA 2 RAUNT". S4 5 kutu tek tek dolar, 13-11; "kazandı" kelimesinde Legacy logosuna çarpı; "KUPA AURORA'NIN". S5 XANTARES logo + isim kartı: 103 leş sayacı, ilk LAN MVP'si, MVP damgası. S6 5 Türk oyuncu (bayrak + isim); MAJ3R ve jottAAA gri, diğer üçüne Aurora logosu; Major kartı (24 Kasım). S7 soru + YORUMLARA YAZ + Major kartı. S8 Major kartı + TAKİP ET.
- Bugünkü göz kontrolü kuralları uygulandı:
  - Silme bandı daraltıldı; ekranı tamamen kaplayan düz renk ≤1 kare. Silme, önceki satırın son kelimesinden sonra başlıyor.
  - Kartlar opak (yarı saydam kart yok), yer tutucular ve elenen oyuncu kartları da opak gri.
  - Başlık kelimeleri söylendikleri kelimede geliyor; damgalar kendi kelimelerinde.
  - Maskot sağ alt köşede (x≥790, y≥1160/1190), hiçbir kartla çakışmıyor.
  - En küçük yazı 26 px. 1450 altı boş.
- Müzik elevenlabs_1 (ud + ney; LISTE.md'ye yazıldı). Efektler recete.sfx'e göre (konuşma üstünde ×0,5). Çarpı ve kalem sesi yok. `HAS_COVER = false`.

### Kontrol
- tsc temiz. `kontrol.py --on`: 0 hata, 2 uyarı. S3 uyarısı kesmeli adlar için (finalde okunuş dinlenmeli). S2 uyarısı "sesi açık 4 klip": src içinde ses seviyesi verilmiş <Audio> satırlarını (müzik, efektler) sayıyor; klip değil. public/clips boş, Short.tsx klip kullanmıyor.
- 9 sahnenin kareleri tek tek ve 17 kontrol karesi (kontrol_sahne_1-5) görüldü; binme, boş sahne ya da kesik yüz yok.
- `public/img` içinde LoL splash'ları ve kapak.jpg, `public/logo` içinde eski logolar kullanılmadan duruyor (silme korumalı).

### Başlık önerileri (00_SONUC/baslik.txt için)
1. AURORA 8-11 GERİDEYDİ, KUPAYI ALDI | CS2 #cs2 #aurora
2. XANTARES'İN İLK LAN MVP'Sİ | Aurora CS2 #cs2 #xantares

### Açık şüpheler / kullanıcıya sorulacaklar
- Okunuş ("Ksantares") ve müzik (elevenlabs_1, ud + ney): kullanıcı testte dinleyecek.
- Video notu (`_sistem/bilgi/Videolar/`) henüz açılmadı.

## 2026-11-08 — Göz kontrolü bulguları kapatıldı (14/14 düzeltildi, kanıt kareleri cikti/), hâlâ 480P RENDER BEKLİYOR
- Kadro: kalan üç oyuncu (XANTARES, woxic, Wicadia) sol sütunda, başlarında "HÂLÂ AURORA'DA". Ayrılanlar sağ sütunda; bayrakları renkli, kartları ve adları soluk. Dev "KADRO" yazısı kaldırıldı (kare_1040).
- Soru kartı ilk kareden "AURORA" yazısıyla geliyor; diğer satırlar söylendiği kelimede ekleniyor (kare_1064). 8-11 skoru 0-0'dan sayıyor ve "8" kelimesinde yerine oturuyor (kare_445).
- Silme bandı 560 px'lik dar şerit oldu; artık tam ekran düz renk kare yok (kare_668). S5 leş paneli ve logo kartı sahne başında dolu geliyor (kare_675).
- Kapanış: dev MAJOR yazısı kaldırıldı, maskot sağ altta. "Türk takımları" sözünde Aurora, Eternal Fire ve FUT logoları çıkıyor (kare_1240). Liquipedia PGL/2026/Singapore'a göre: EF 1. aşamadan, FUT 2. aşamadan davetli, başlangıç 2026-11-24. Metin çoğul kaldı, ses değişmedi.
- Harita görseli: Valve'ın herkese açık resmî harita ikonu yok (sadece oyun dosyalarında). Sade harita adı kartı yeterli görüldü, kanıt kare_395.
- tsc temiz, `kontrol.py --on` 0 hata.

## 2026-11-08 ~03:15 KULLANICI İZLİYOR — notlar, henüz uygulanmadı
- XANTARES okunuşu: ses metninde "Xantares" (küçük harfli, kelime gibi) yazılırsa ElevenLabs doğru okuyor (kullanıcı denedi). kanal.json ses.okunus: XANTARES → Xantares (ekli halleri de). Finalde videonun bütününde dinlenip kontrol edilecek.

## 2026-11-08 — KAPAK hazır (yardımcı ajan; tam render YOK)
- `00_SONUC/kapak.jpg` + `public/img/kapak.jpg`: "8-11 / GERİDEYDİ" (Black Ops One) + Valve resmî CS2 görselinden CT operatörü + raunt çubuğu (ilk 19 raunt 8-11, 20–24 Aurora, 13-11) + Aurora 3-2 Legacy, KUPA AURORA'NIN / MVP: XANTARES. Atıf istemeyen resmî fotoğraf bulunamadı → oyuncu fotoğrafı yok. Pillow: `calisma/kapak/kapak.py`. Kaynak `00_SONUC/kapak_kaynak.txt`, 3:4 kontrol `00_SONUC/kapak_34_kontrol.txt`.
- `src/Short.tsx` HAS_COVER = true; kare 0 kapakla piksel piksel aynı.

## 2026-11-08 — Final turu (ElevenLabs ~47,5 sn + kapak), 8 bulgu
- Dev çerçeve yazılar artık alt boşlukta (y≈1195–1440) ve kendi sözlerinde geliyor: "2-2" eşitlendi'de (k≈436), "8-11" sayaç bitince (k≈518), "13-11" 13'e'de (k≈680), "MVP" MVP'de (k≈914). Haplar, kupa ve MVP damgası bu yazının üstüne kaydırıldı. Ayrılanların sütununa "AYRILDI" hapı eklendi. Kanıt kareleri: 445, 525, 570, 730, 930, 1080.
- Kapakta alt kutu y 1240–1420'ye çekildi, raunt plakası 930–1200'e (calisma/kapak/kapak.py; eski sürüm kapak_v1_alt1650.py). 00_SONUC/kapak.jpg, public/img/kapak.jpg ve kapak_34 kontrolü yenilendi; kare 0 kapakla aynı (kare_0).
- Harita ikonu bulguları (#8, #9): durum "soruldu".
- `kontrol.py --on` 0 hata. Ses ve metne dokunulmadı.
- Oyuncu fotoğrafı (kullanıcı isteği) EKLENMEDİ, ana oturumun kararı bekleniyor. Resmî kaynak PGL'nin SmugMug galerisi (https://photos.pglesports.com/PGL-Masters-Bucharest-2025; Liquipedia, PGL fotoğraflarının kaynağı olarak photos.pglesports.com'u gösteriyor; fotoğrafçı SC PGL Esports, "All rights reserved"). Galeri içeriği JavaScript ile yükleniyor; sitenin kendi API'siyle listeleme otomatik izin denetiminde reddedildi, aşılmaya çalışılmadı. Aurora için resmî basın görseli bulunamadı.

## 2026-11-08 — PGL resmî fotoğrafları eklendi (kullanıcı isteği)
- Kapak: DSC00885 kupa kaldırma (y 780–1262). Alt kutu y 1282–1448, raunt plakası kaldırıldı. Kare 0 kapakla piksel piksel aynı (fark 0). kapak_34 yenilendi.
- S4: "Kupa" kelimesinde DSC00887 kupa kartı açılıyor (≈k719–753). S5: XANTARES kartında DSC00823; sırtındaki "XANTARES 99" yazısı okunuyor (≈k760–957). S6: sağ sütunda DSC00845 takım sevinci (≈k958–1205).
- Formalardaki bahis sponsoru (1XBET) dört fotoğrafın kopyasında bulanıklaştırıldı (calisma/foto_bulanik/bulanik.py, Pillow). Orijinaller kaynak/pgl_final_buyuk/ içinde duruyor. Yüzler ve XANTARES adı etkilenmedi; zoom ile bakıldı, hiçbir karede okunmuyor (cikti/yan_bulanik.jpg). Kapak ve kapak_34 yenilendi, kare 0 = kapak.
- `kontrol.py --on` 0 hata. Ses ve metne dokunulmadı.

## 2026-11-08 — Final turu 4 bulgu kapatıldı (k≈759–960 S5, k≈960–1210 S6)
- XANTARES kartı: yalnızca sırttan "XANTARES 99" kadrajı (DSC00823, bulanık kopya), kimsenin yüzü görünmüyor. Fotoğraf kartın tamamını dolduruyor, isim şeridi geldiğinde fotoğrafın içinde kalıyor; boş yeşil bant kalmadı. Leş sayısı "103" kelimesine kadar görünmüyor, sonra sayarak geliyor (kare_765, kare_935).
- Kadro sahnesi: takım fotoğrafı iki sütunun altında, tam genişlikte ayrı bir şeritte (y 935–1155). Major kartı y 1170–1380'e indi (kare_1185).
- `kontrol.py --on` 0 hata.
- (2026-11-08) S5 XANTARES kartı, yüzü net görünen PGL fotoğrafı DSC00504 ile değişti (sponsor yazıları bulanık). Leş sayısı gelene kadar kesik çizgili "?" sayaç çerçevesi duruyor, "103" sözünde sayarak geliyor (kare_765, 810, 935). Değişen aralık k≈759–960. `kontrol.py --on` 0 hata.

## 2026-11-08 ~05:30 FİNAL HAZIR (kullanıcı izleyecek)
- 00_SONUC/video.mp4 + kapak.jpg, final turu ve kontrol --final 0 hata. Yükleme planlanmadı.

## 2026-11-08 13:4x — KULLANICI: "Dust to diyor, Dust İki olsun"
- kanal.json okunus Dust2 → "Dust İki". Part 2'de sadece o cümle yeniden seslendirildi (26 kredi), ses `calisma/Part_02_dust_oncesi.mp3` yedek, kalan söz aynı. hizala + sessizlik: ses 47,7 sn, video 49,2 sn, gecis_kontrol GEÇTİ.
- Sırada: goz_kontrol final turu → final render → kontrol --final. Yükleme dosyaları yazıldı (başlık AURORA 8-11 GERİDEYDİ, KUPAYI ALDI | CS2 #cs2 #aurora). Paylaşım en sonda, öneri 10 Kas 18:30.

## 2026-11-08 14:40 — SON FİNAL (kullanıcıda)
- Hata + neden + çözüm (K-293): "Xantares" düzeltmesi finale girmemişti; kanal.json ses.okunus'ta XANTARES iki kez vardı, sondaki "Ksantares" kazanmış. Fazla satır silindi, XANTARES geçen iki cümle yeniden seslendirildi (73 kredi; yedek `calisma/Part_02_xantares_oncesi.mp3`).
- Kapakta Legacy logosu tam çarpı; S6/S7 Singapur Major adı sözle. kontrol --final 0 hata, 49,4 sn. Yükleme bekliyor, öneri 10 Kas 18:30.

## 2026-11-08 15:45 — 3 PLATFORMDA PLANLI (2026-11-10 18:30)
- YouTube ZdmXPC_m10I, API'de planlı (yayın anı kaydı `youtube.json`). Instagram + TikTok planlı ve ayrı okuma koşusuyla listede görüldü. Kullanıcı: "Bunların hepsini yüklemesini yapalım".
