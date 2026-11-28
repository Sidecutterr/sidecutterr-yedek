# DURUM — T1–KC harita simülasyonu Short — 480P RENDER BEKLİYOR (ana oturum alacak)
Şablon: `2_Hazirlananlar/2026-11-03_SHORT_blg-hle-harita` (kopyalandı, şablona dokunulmadı; eski videonun 00_SONUC, kapak, cikti, ses, kontrol raporları, onay dosyası kopyalanmadı). Kalıp: kurgu_lol.md "harita simülasyonu". `HAS_COVER = false` (kapak finalde). Gün/saat, başlık sorulmadı.

## 2026-11-07 — ne yapıldı
- Veri: gol.gg 83712 page-game + page-timeline indirilip ayrıştırıldı (25 leş + konum, 6 ejder, 2 Baron, kuleler, golddatas). 83709, 83710, 83711 ile yasaklar, süreler, 3. oyun doğrulandı. KC mavi, T1 kırmızı. Kaynaklar: `notlar/kaynaklar.md`.
- Keria'nın sıçrama + ultisi zaman çizelgesiyle eşleşmedi (yetenek olayı yok, haberde dakika yok), anlatımda yok. Sadece "Keria'nın Neeko'su 14 asist yapıyor" (0/0/14).
- Ses: Piper `--hiz 1.2` → hizala → sessizlik: ses 62,5 sn, video **64,0 sn** (sınır 70). Dikkat: BLG–HLE'de ElevenLabs, Piper'dan yaklaşık %9 uzun çıkmıştı; finalde 68–70 sn olabilir, finalden önce ölçülür.
- Okunuş: kanal.json `ses.okunus`a Miss Fortune'u, Miss Fortune, Neeko'su, Neeko, Canna'nın, 5'ini; `_sistem/araclar/piper_ses.py` PRON'a Trundle, Keria'nın, Keria, Neeko'su, Neeko, Canna'nın, Canna, 5'ini eklendi.
- Kurgu (`src/Short.tsx`, 11 sahne): S0 5 yasak tek tek düşer (Vi, Qiyana, Nocturne, Xin Zhao, Wukong, çarpı), T1 yarı finalde; S1 çeyrek final + T1'in 1. oyun şampiyonları + Oner + bütün yasaklar; S2 Trundle kartı, 29:42 sayacı, 2-0; S3 KC 2 Baron + Kadim Ejderha, 2-1, "4. OYUN"; S4–S8 harita (oyun saatine bağlı); S9 T1 + BLG logoları, KC logosunda çarpı, ELENDİ logonun dışında; S10 TAKİP ET + 17-8. Üst çipte seri 1-0, 2-0, 2-1, 3-1. Müzik gemini_1 (LISTE.md'ye yazıldı). Kalem/çarpı sesi yok; efektler recete.sfx.
- Ön kontrol: 28 madde, 0 hata, 2 uyarı (S3 kesme işaretli adlar ElevenLabs'te dinletilecek, S2 sesli efekt dosyaları). `tsc` temiz.
- Göz kontrolü (KONTROL ajanı, Opus): 18 bulgu. 17'si düzeltildi, kanıt kareleriyle kapandı (etiket/ikon binmeleri, yasak kutusu zamanlaması, maskot, harita çerçevesi, S0 ve S1 boşlukları, skor şeridi sırası T1 sol, 35. DK başlığı vb.).
- **Açık 1 bulgu, #17 `kullaniciya_soruldu`:** kullanıcı cevabına kadar bekçi tam render'ı durdurur.

## Metin
1. Karmine Corp ikinci oyunda 5 yasağın 5'ini ormancıya harcadı. T1 yine de yarı finalde.
2. Çeyrek final, 7 Kasım. İlk oyunu T1 35 dakikada aldı. Sonra Karmine Corp, Oner'i durdurmak için bütün yasakları ormancıya ayırdı.
3. Oner Trundle çıkardı ve oyun 30 dakikaya varmadan bitti.
4. Üçüncü oyunda Karmine Corp Baronlar ve Kadim Ejderha'yla seriye tutundu. Asıl hikâye dördüncü oyun.
5. Karmine Corp iyi başlıyor: ilk kan Canna'nın, 16. dakikada ejderlerde 2-1 önde.
6. Kırılma 22. dakikada. Oner ejderi alıp ölüyor ama T1 kavgayı çeviriyor, 19 saniyede Karmine Corp'un 5 oyuncusu da düşüyor.
7. Arkasından Baron, fark 4 bin 600 altın. Karmine Corp, Oner'i ve Faker'ı indirip farkı 2 bine çekiyor.
8. 27. dakikada Peyz'in Miss Fortune'u 6 saniyede 3 leş alıyor. 32. dakikada ejder ruhu, sonra ikinci Baron.
9. Maç 35 dakikada bitiyor. Peyz 11 leş alıp bir kez bile ölmüyor, Keria'nın Neeko'su 14 asist yapıyor.
10. T1 üst üste 6. kez yarı finalde. Rakip BLG, Türkiye saatiyle 9 Kasım gece birde. Sizce T1 dördüncü kupaya gider mi? Yorumlara yazın.
11. Takip etmeyi unutmayın.

## Açık sorular (kullanıcıya)
- **#17:** 10. satır "dördüncü kupaya" diyor, ekran "ÜST ÜSTE 4. KUPA?". T1'in toplam kupası daha fazla, kastedilen üst üste dördüncü. Metin verilen haliyle bırakıldı. Soru: "üst üste dördüncü kupaya" olsun mu, kalsın mı? Değişirse Piper yeniden alınır. Cevap: `goz_kontrol.py VIDEO durum 17 kabul --not "kullanıcı: ..."` ya da metin düzeltmesi.
- Müzik gemini_1 son olarak 5 Kasım KC–T1 önizlemede kullanıldı; talimatla seçildi, iki videoyu aynı gün yayınlanacaksa tekrar sayılır.
- Harita yaklaşık kısımları: kule/inhibitör yerleri ve leş dışı hareket; anlatım yer söylemiyor.

## Sırada
Ana oturum: #17 cevabı → `render.py VIDEO --dikey --onizleme` (tek şerit) → `kontrol.py VIDEO` → kullanıcı izler. Onaydan sonra ElevenLabs (süre ölçülür) + 1080p30 + kapak (`HAS_COVER=true`) + başlık/yayın saati. `calisma/kullanici_onayi.txt` YAZILMADI, final alınmadı.

## 2026-11-07 14:1x — 480P TEST HAZIR (kullanıcıda)
- cikti/onizleme.mp4, 64,7 sn; #17 Claude düzeltti: metin "üst üste dördüncü kupaya" (T1 toplam 6 kupa); Piper yenilendi; kontrol 0 hata, 3 uyarı; görülemeyen aralıklara ana oturum baktı. Öneri 7 Kas 18:30.

## 2026-11-07 — KAPAK BAĞLANDI
- 00_SONUC/kapak.jpg + public/img/kapak.jpg, ilk 4 kare (`HAS_COVER = true`, `img/kapak.jpg`); kare 0 kapakla aynı, goz_kontrol düzeltme kaydı girildi. Defter satırı yazıldı. Fikir: Trundle beş totemi parçalıyor, önde Oner-Faker-Peyz sırtları, 5 yasak çarpılı; font Impact. Kaynak: 00_SONUC/kapak_kaynak.txt. Kullanıcı kapağı henüz görmedi.

## 2026-11-07 — FİNAL KONTROL BULGULARI (sadece görsel/zamanlama)
metin.txt, voice.mp3, timeline değişmedi; tam render ana oturumda. Maç bitişi "bitiyor"da (T1 KAZANDI, 3-1, 35:15); S4 saati 16:30'da durur; S6 22:45'ten başlar; orta KULE etiketi kaydı; S3 paneli "Karmine Corp"ta; S7 başlıkları kelimede (27. DK, 32. DK, EJDER RUHU); "19 SN" + "5 OYUNCU" ayrı damga; S4 9 kare, S10 4 kare geç başlar; 17-8 yanına LEŞ. goz_kontrol düzeltme kaydı girildi.
