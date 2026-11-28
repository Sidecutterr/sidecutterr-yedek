# DURUM — T1–BLG Worlds 2024 finali harita simülasyonu Short — 480P RENDER BEKLİYOR (ana oturum alacak)
Şablon: `2_Hazirlananlar/2026-11-07_SHORT_t1-kc-harita` (kopyalandı, şablona dokunulmadı; 00_SONUC, cikti, ses, kapak, kontrol raporları, onay dosyası, goz_kontrol kayıtları, eski voice/timeline/muzik kopyalanmadı). Kalıp: kurgu_lol.md "harita simülasyonu". `HAS_COVER = false` (kapak finalde). Yayın hedefi 8 Kas 18:30 (maç TR 9 Kas 01:00); gün/saat kullanıcıya sorulmadı.

## 2026-11-08 — ne yapıldı (yardımcı ajan)
- Veri: gol.gg seri 62816–62820 (notta yazan 62819–62820 doğru; 4. ve 5. oyun). 4. ve 5. oyun page-game + page-timeline ayrıştırıldı (leşler + konum, ejder/Baron, kule, golddatas). İkinci kaynak: ONE Esports (Sylas ulti çalma, MVP, "BLG match point"), ESTNN (5. oyun 28. dk kavgası), Wikipedia (süreler, kadrolar). Türkçe kaynakta maç içi ayrıntı bulunamadı. Hepsi `notlar/kaynaklar.md`.
- Seçim: haritada **5. oyun** (kupa oyunu; 25. dk T1 sadece +592, 28:50 BLG açıyor, Gumayusi + Keria düşüyor, sonra 24 sn'de BLG'nin 5'i, Oner 3 leş, Baron, fark +4.599). **4. oyun** paket sahnesinde (BLG kupaya bir oyun uzakta, ~20. dk Faker'ın Sylas'ı Rakan ultisini çalıyor, Elk + Knight, Baron, 2-2).
- Dikkat (doğru veri): 5. oyunda BLG altında hiç ciddi öne geçmedi (en çok dk 4 +460); "BLG öndeydi" denmedi, "T1 sadece 600 altın önde" denildi.
- Önizleme videosuyla tekrar yok: o metin "T1 3 ikiyle kupayı aldı" diyordu; burada seri 1-2'den dönüş ve oyun içi anlar anlatılıyor.
- Ses (2. tur, göz kontrolünden sonra): Piper `--hiz 1.2` → hizala → `sessizlik.py --max-gap 0.3 --keep 0.2` (satır arası boşluk silmeye yetsin diye kanal reçetesinden biraz uzun): ses **52,6 sn**, video **~54,1 sn**. `ses/PIPER_TEST.txt` duruyor.
- Okunuş: `piper_ses.py` PRON'a Sylas, Galio, MVP, Gumayusi; kanal.json `ses.okunus`a Faker'dan, Oner'in, Sylas'ı, Galio'su, Xin Zhao'su, MVP'si ("em vi pisi") eklendi. Okunuş kulakla dinlenmedi.
- Kurgu (`src/Short.tsx`, 10 sahne; şablonun yedeği `calisma/Short_sablon.tsx`): S0 BLG paneli ✓ ✓ ? + KUPAYA 1 OYUN; S1 Londra · 2 Kasım 2024, T1 vs BLG, 1./2./3. oyun çipleri, 1-2; S2 Sylas kartı, Rakan ultisi (Seri Cazibe) Sylas'a uçuyor + ÇALDI, Ziggs/Smolder çarpılı, BARON T1, 2-2; S3–S7 harita (oyun saatine bağlı; BLG mavi, T1 kırmızı); S8 Worlds 2026 yarı final kartı 9 KASIM · 01:00 (TR) + "BLG RÖVANŞI ALIR MI?" (tahmin yok); S9 TAKİP ET + 2024 final kartı (BLG logosunda çarpı, KAYBETTİ logonun dışında). Üst şeritte seri 1-2 → 2-2 → 3-2; S8'de "WORLDS 2026 · YARI FİNAL", seri çipi yok. Sahne başları önceki satır bitmeden başlamıyor (G37). Müzik gemini_2 (LISTE.md işlendi). Efektler recete.sfx (konuşma üstünde ×0,5), kalem/çarpı sesi yok, arena coşkusu nexusta.
- Görseller: Data Dragon 16.22.1 (14 şampiyon ikonu, SylasR, RakanR, Galio/Sylas/XinZhao splash, map11); logolar t1.svg, blg.png.
- Kontrol: tsc temiz. Ön kontrol 1. tur: 8 hata (5× G37 erken geçiş, 3× G32 etiket binmesi: S7'de T1 KAZANDI damgası BARON / T1 ÜSSÜ'ne, MVP kartı BLG NEXUS'a) → düzeltildi; S0 ilk 1,8 sn boş paneli baştan gösterildi; sahne başları bütün geçişlerde satır sonu + 1 + 8 kare. **Son ön kontrol: 30 madde, 0 hata, 2 uyarı** (S3 kesme işaretli adlar ElevenLabs'te dinletilecek; S2 sesli efekt dosyaları dinleyerek doğrulanacak). Kare özetleri (`calisma/kontrol_sahne_1-5.jpg`) ve `cikti/kare_20/345/1140/1215.png` (`calisma/kendi_kareler.jpg`) Read ile bakıldı: binme, kesik yüz, karanlık, okunmayan yazı görülmedi. (Göz kontrolü sonradan yapıldı, aşağıya bak.)

## Metin
1. İki yıl önceki Worlds finalinde BLG kupaya bir oyun uzaktaydı.
2. Londra, 2 Kasım 2024. BLG birinci ve üçüncü oyunu aldı, T1 seride 1-2 geride.
3. Dördüncü oyunda Faker'ın Sylas'ı, Rakan'ın ultisini çalıp BLG'nin iki taşıyıcısını yakalıyor. Arkasından Baron, seri 2-2.
4. Beşinci oyunda ilk kanı Knight, Faker'dan alıyor. 25. dakikada T1 sadece 600 altın önde.
5. 28. dakikada BLG kavgayı açıyor, Gumayusi ve Keria düşüyor.
6. Ama T1 kavgayı çeviriyor. Oner'in Xin Zhao'su 4 leş alıyor, 24 saniyede BLG'nin 5 oyuncusu da yerde.
7. Baron T1'in, fark birden 4 bin 600 altına çıkıyor.
8. Son kavgada Faker'ın Galio'su 2 leş alıyor ve maç 32 dakikada bitiyor. Kupa T1'in, finalin MVP'si Faker.
9. Bu iki takım 9 Kasım, Türkiye saatiyle gece birde yarı finalde yine karşılaşıyor. Sizce BLG bu sefer rövanşı alır mı? Yorumlara yazın.
10. Böyle geri dönüşleri kaçırmamak için takip edin.

## Başlık önerileri (00_SONUC/baslik.txt için, kullanıcı seçer)
- BLG KUPAYA 1 OYUN UZAKTAYDI, T1 DÖNDÜ | Worlds #lol #worlds
- FAKER RAKAN'IN ULTİSİNİ ÇALDI, KUPA T1'İN | Worlds #lol #worlds

## Açık şüpheler / kullanıcıya
- "T1 üç kişiyle çevirdi" bilerek söylenmedi (kaynakta yok, sadece ölüm süresinden çıkarım).
- Harita yaklaşık kısımları: kule/inhibitör yerleri ve leş dışı hareket (Baron'a yürüyüş, üsse iniş); anlatım yer söylemiyor.
- Ekranda olup anlatımda geçmeyenler: "20. DK" ve Faker 4. oyun 6/2/2 (S2), 32:13 (S7), 9 KASIM · 01:00 (TR).
- Video notu `_sistem/bilgi/Videolar/` açılmadı (kasa: Konular/Worlds 2026.md'ye tablo satırı + video satırı yazıldı).

## Sırada
Ana oturum: goz_kontrol (KONTROL ajanı) → `render.py VIDEO --dikey --onizleme` (tek şerit) → `kontrol.py VIDEO` → kullanıcı izler. Onaydan sonra ElevenLabs 1.2 (süre ölçülür; Piper'dan ~%9 uzun çıkabilir → ~57 sn) + 1080p30 + kapak (`HAS_COVER=true`) + başlık/yayın saati (8 Kas 18:30 önerisi, maçtan önce zorunlu).

## 2026-11-08 — GÖZ KONTROLÜ DÜZELTMELERİ (12 bulgu, ana oturum kararlarıyla; tam render yok)
- Xin Zhao: gol.gg 62820 zaman çizelgesi 28:53 ON, 29:07 XUN, 29:12 Bin, 29:17 Elk → kavgada Oner **4 leş** (ilk metindeki 3 hatalıydı; oyun toplamı 5). Metin "4 leş", kart "ONER · 4 LEŞ".
- Skor: anlatım ekrana uyduruldu: "T1 seride 1-2 geride" (kart 1-2 bu kelimede). İki satır için Piper sesi yeniden alındı.
- Açılış: kare 0'da BLG kartı (✓ ✓ ?) ve "WORLDS 2024 FİNALİ" tam görünür.
- Geçişler: silme 6 kare (B−3…B+3, şerit 1700 px), ekranı tam kaplama ≤1 kare; sahne başı = önceki satır sonu + 1 + 3 kare → yeni sahne satırın ilk kelimesinde ekranda (S3'te ses boşluğu 0,03 sn olduğu için ~4 kare sonra). Kapanış da aynı silmeyle (WIPE_AT 1,2,3,8,9).
- Kapanış S9 dolu: TAKİP ET + 2024 final kartı (BLG logosu net, ince yarı saydam çarpı, KAYBETTİ logonun dışında) + "BLG RÖVANŞI ALIR MI?" + "YARI FİNAL · 9 KASIM · 01:00 (TR)" + maskot. Üst şerit S8–S9'da "WORLDS 2026 · YARI FİNAL".
- 25. dakika: harita kararıyor, öne altın kartı (T1 43,0 bin – BLG 42,4 bin, fark +592) çıkıyor.
- Altın sayacı dakika noktaları arasında doğrusal ara değer (tam dakikada gol.gg değeri aynen).
- Harita resmi çerçevenin 22 px içine alındı: köşe üs daireleri kesilmiyor. Üs etiketi her yerde "BLG ÜSSÜ" (nexusta kırmızı yanıyor).
- "24 SN" ve "5 OYUNCU" damgaları haritanın içinde, BLG ÜSSÜ etiketini kapatmıyor. S4/S5/S7 ikonları açıldı, kavga ve son itiş sahnelerinde BARON/EJDER etiketleri gizli (ikonlara binmesin). S8 maskotu karta binmiyor.
- Kontrol: tsc temiz, `kontrol.py --on` 0 hata 2 uyarı; goz_kontrol 19 kaydın (12 bulgu + 7 kural tekrarı) hepsi kanıt kareyle "duzeltildi" → GEÇTİ. Kanıt kareleri `cikti/kare_*.png`, özet `calisma/kanit_a…e.jpg`.

## 2026-11-08 — KAPAK hazır (yardımcı ajan)
- `00_SONUC/kapak.jpg` + `public/img/kapak.jpg` (1080x1920): gerçek Worlds 2024 finali sahne fotoğrafı (LoL Esports Flickr 54114592933; T1 solda, BLG sağda, ortada kupa) + "KUPAYA / 1 OYUN / KALMIŞTI" (Cinzel) + T1 1-2 BLG plakası + "4. OYUN · FAKER ULTİYİ ÇALDI" (Sylas ikonu) + altta Sylas splash. Pillow: `calisma/kapak/kapak.py`. Kaynak `00_SONUC/kapak_kaynak.txt`, 3:4 kontrol `00_SONUC/kapak_34_kontrol.txt`.
- `src/Short.tsx` HAS_COVER = true (ilk 4 kare). `render.py --dikey --kare 0` = kapakla piksel piksel aynı (fark 0). Tam render alınmadı.

## 2026-11-08 — FİNAL GÖZ TURU DÜZELTMELERİ (8 bulgu + 2 kural kaydı; ses/metin/kapak değişmedi, tam render yok)
- 25:00 altın kartı opak; şerit kart açılınca 25:00'te donuk (+592). Baron sahnesinde şerit 30:00'da donuk, hap ve şerit +4.599.
- Kalabalık kavga sahnelerinde (S4, S5, S7) haritadaki isim etiketleri kapalı (isimler leş akışında).
- Leş akışı: iki kayıtta sadece oyuncu adı 32 px; tek kayıtta şampiyon adı 23 px. Skor şeridi yeniden düzenlendi, bütün yazılar ≥22 px.
- Maskot sadece açılışta ve kapanışta kayarak giriyor; S3/S8'de karta basmıyor, yerinde başlıyor.
- S5 başlığı "AMA T1" satırın ilk karesinde.
- Boş alt yarı: S0 büyük kupa kartı + "T1 · 1 GALİBİYET" satırı; S2 aşağı yayıldı, skor kutusu baştan (1-2 → 2-2); S8 büyük maç kartı + "Son Worlds maçı 2024 finali 3-2" şeridi + soru aşağıda.
- ONER · 4 LEŞ (kare 1010) ve FAKER · 2 LEŞ (kare 1300) kartlarına bakıldı, okunuyor.
- kontrol.py --on 0 hata 2 uyarı; goz_kontrol bütün kayıtlar duzeltildi → GEÇTİ. K-292 final turu görüntü değiştiği için yeniden gerekiyor (`hazirla --final --degisen ...` ya da tam tur), ana oturum karar verecek.

## 2026-11-08 — 2. FİNAL GÖZ TURU (9 kayıt, hepsi kanıtla duzeltildi; ses/metin/kapak aynı, tam render yok)
- S0: T1 satırı kaldırıldı, kupa kartı büyüdü. S1: skor kutusu baştan, 0-0 → 0-1 → 1-1 → 1-2 (üst şerit de aynı); çipler kelimesine kadar "?" iskelet. S2: Rakan ve yakalananlar satırlarının "?" iskeleti baştan. S3: +592 kart açılınca sayıyor, "600"de duruyor; hap kartla geliyor. S8: büyük maç kartı + 9 KASIM / 01:00, soru gelince yukarı kayıyor. S9: TAKİP ET "takip" kelimesinde.
- Değişen kare aralıkları: 0-546, 640-760, 1460-1850. kontrol --on 0 hata; goz_kontrol GEÇTİ.

## 2026-11-08 — 3. final turu: üst şerit SERİ S1 boyunca 1-2; 25:00 kartı sayarken şerit aynı sayıyı gösteriyor. Değişen kareler 114-314, 640-729. kontrol --on 0 hata, goz_kontrol GEÇTİ.

## 2026-11-08 — 4. final turu: S1 boyunca üst şeritteki SERİ hapı gizli, ortadaki kart 1-2 olunca (kare ~222) beliriyor. Değişen kareler 114-314. kontrol --on 0 hata, goz_kontrol GEÇTİ.

## 2026-11-08 ~03:10 KULLANICI İZLEDİ (final) — notlar, henüz uygulanmadı
- "Xin Zhao'su" okunuşu hatalı (ElevenLabs "Şin Jaosu"): doğrusu "Zin Zaosu". kanal.json ses.okunus düzeltilecek.
- Dakika söylemlerinde duraksama var, büyük ihtimalle "25." / "28." noktası yüzünden: ses metninde sıra sayısı yazıyla/ekle okunacak.
- Uygulama: kullanıcı "bitti" deyince; sadece etkilenen satırların sesi yeniden + değişen sahne turu.

## 2026-11-08 — 5. final turu (yeni final ses 58,5 sn): S0 BLG logosu/adı "BLG" sözüyle (önce "KUPA YOLU" + altın kutular); S8 9 KASIM / TÜRKİYE SAATİ / 01:00 kendi kelimelerinde; S4 saati 25:00dan 28:36ya akıyor, şerit altını gösterilen tam saniyeye bağlı (saat durunca altın durur); LONDRA SERİ hapı kelimeye bağlı. #5 (600 / 4 bin 600 yuvarlaması) kullanıcıya soruldu. Değişen kareler 0-113, 730-760, 1408-1500 (+ şerit altını bütün harita sahnelerinde, 550-1400).

## 2026-11-08 — 6. final turu: KUPA YOLU kartında çizili kupa ikonu (BLG logosu "BLG" sözünde); yarı final kartı tarih gelene kadar kısa, tarihle uzuyor; YORUMLARA YAZ hapı 72 px. İlk kan (18,7–20,5 sn) ve FAKER · 2 LEŞ (41–43 sn) karelerine bakıldı. Değişen kareler 0-60, 1408-1700. kontrol --on 0 hata.

## 2026-11-08 ~04:40 FİNAL ONAYLANDI
- 00_SONUC/video.mp4 (60,1 sn, ElevenLabs, Zin Zao + dakikalar yazıyla). Kullanıcı: "evet olmuş bu video". Yükleme: bugün 18:30 YT+IG+TT, yüklemeler en sonda sırayla.

## 2026-11-08 13:40 — 3 PLATFORMDA PLANLI (8 Kas 18:30)
- YouTube 4inuCrKz5qI, publishAt 15:30Z = 18:30 TR (API). Başlık kullanıcı seçti: FAKER RAKAN'IN ULTİSİNİ ÇALDI, KUPA T1'İN | Worlds 2024 #lol.
- Kapak Studio'da ilk kare, indirilip görüldü. Instagram ve TikTok ayrı salt okuma koşusuyla 18:30 doğrulandı (`instagram.json`, `tiktok.json`).
- Etiket/açıklama testi: YOK/YOK.
