# DURUM — Gen.G–IG yarı final önizlemesi (Sidecutterr Short)

## 2026-11-07 (yardımcı ajan)
- Maç: TR 8 Kas 01:00 (7 Kas 22:00 UTC), Bo5. Yayın önerisi 7 Kas 21:30 (maçtan önce zorunlu; saat kullanıcıdan). Metin değiştirilmedi.
- Şablon: 2026-11-05_SHORT_kc-t1-onizleme (espor yayın paketi). HAS_COVER=false, kapak finalde.
- Ses: Piper --hiz 1.2 + hizala + sessizlik. Ses 48,0 sn, video ~49,5 sn (hedef ≤60). Okunuşlar piper_ses.py PRON'a eklendi (Gen.G, IG, LYON'u, TheShy, Rookie, Wei, Jayce, Naafiri, FunPlus Phoenix). ses/PIPER_TEST.txt duruyor: bu ses yayınlanmaz.
- Kurgu, 8 sahne (metin.txt satırları): 0 kanca (THESHY + ROOKIE ad kartı, IG logosu, 2018 → 2026 sayaç), 1 çarpışma + 8 KASIM 01:00 TR + BO5 + KAZANAN FİNALE, 2 Gen.G yolu (İsviçre 3-0, LYON 3-0 çarpı + ELENDİ logonun altında, HİÇ SERİ KAYBETMEDİ), 3 IG yolu (TES 3-1 çarpı, 2019'DAN BERİ İLK YARI FİNAL, FPX logo + ad), 4 ilk maç (23 EKİM, BO1, KAZANDI, TEK OYUN → BU KEZ BEŞ MAÇ 5 kare), 5 KÂĞIT ÜSTÜNDE Gen.G ÖNDE → WEI ORMANCI, JAYCE 3. oyun, NAAFIRI 4. oyun (ikon adı geçtiği kelimede), 6 soru + YORUMLARA YAZ, 7 TAKİP ET + maç kartı. Ekranda sonuç tahmini yok ("Gen.G ÖNDE" metindeki "kâğıt üstünde" yorumunun karşılığı).
- Varlıklar: logolar takim_logolari'nden; **fpx.png yeni** (Wikimedia Commons, KAYNAK.md'ye yazıldı). Jayce/Naafiri ikonları önceki klasörlerden (Data Dragon). Müzik chatgpt_1, LISTE.md'ye yazıldı. Efektler kısa, konuşma üstünde ×0.5 (recete.sfx); özel efekt yok.
- **Oyuncu fotoğrafı yok, ad kartı kullanıldı.** LoL Esports resmî Flickr'ında 2018 Worlds finali fotoğrafları var ("IG THESHY", ör. 44721217744, 45288924111), ama indirilmedi: bu klasörde indirme izni yok, KC–T1 notu da Flickr için kullanıcı izni bekliyor, lisans "All rights reserved". İzin gelirse S0'daki ad kartlarına fotoğraf girer.
- Tarih kontrolü: Gen.G–IG açılış maçı planı 23 Eki 17:00 UTC = TR 23 Eki 20:00, ekrandaki "23 EKİM" TR'de de doğru. Tek kaynak sıralamanın kesinleşmediğini yazıyordu, gün kesin. Ayrıntı notlar/kaynaklar.md.
- Kontrol: tsc temiz; ön kontrol 28 madde, 0 hata, 2 uyarı (S3 kesmeli adlar: IG'nin, LYON'u, Top Esports'u, ElevenLabs'te dinlenecek; S2 efekt uyarısı).
- Göz kontrolü: KONTROL ajanı 16 bulgu. 15'i düzeltildi, kanıt cikti/kare_*.png. Yapılanlar: WEI süsü artık adı geçince; S6 iki eş kart + VS rozeti; Gen.G paneli koyulaştı, ad ve başlıklar plaka üstünde; çarpı güçlendi, logo altında soluyor; ELENDİ takımın altında; hap puntoları büyüdü; perde 0,8 → 0,64, bulanıklık 7 → 4; çapraz bant yumuşak; süs yazısı küçüldü ve aşağı indi; üst çip INVICTUS GAMING; silme geçişi daraldı (ekranı tam kapatma ~1 kare).
- **Açık: #15** (arka planda şampiyon yüzü seçilmiyor) `kullaniciya_soruldu`. Düzeltilmedi: splash kapladığı için yüzler kartların arkasına düşüyor, kalıbın kendi yapısı (kullanıcının onayladığı KC–T1'de de aynı). Kullanıcı "kalsın" derse: `goz_kontrol.py VIDEO durum 15 kabul --not "kullanıcı: ..."`. Bu kapanmadan bekçi render'ı durdurur.
- #12 (kontrol sayfalarında görülmeyen aralıklar) için aradaki kareleri işi yapan ben baktım, bağımsız kontrolcü değil; 0:15–0:18 ve 0:42 gibi aralıklar için kanıt kareleri cikti/ içinde.

## Sıradaki
- #15'i kullanıcıya sor → tam 480p render (`render.py VIDEO --dikey --onizleme`, ana oturum, tek şerit) → `kontrol.py VIDEO` → kullanıcı izler. Onaydan sonra ElevenLabs 1.2 + kapak (HAS_COVER=true) + 1080p30. `calisma/kullanici_onayi.txt` yazılmadı.

## 2026-11-07 14:1x — 480P TEST HAZIR (kullanıcıda)
- cikti/onizleme.mp4, 49,6 sn; #15 arka plan splash soluk doku + takım tonu ile çözüldü; kontrol 0 hata, 2 uyarı. Öneri 7 Kas 21:30 (maç TR 8 Kas 01:00).

## 2026-11-07 — KAPAK BAĞLANDI
- 00_SONUC/kapak.jpg + public/img/kapak.jpg, ilk 4 kare (`HAS_COVER = true`, `img/kapak.jpg`); kare 0 kapakla aynı, goz_kontrol düzeltme kaydı girildi. Defter satırı yazıldı. Fikir: solmuş eski şampiyonlar merdiven çıkıyor, tepede siyah-altın dev, kupa arkada; font Palatino Bold. Oyuncu fotoğrafı yok (Flickr izni). Kaynak: 00_SONUC/kapak_kaynak.txt. Kullanıcı kapağı henüz görmedi.

## 2026-11-07 ~15:40 — FİNAL KONTROL BULGULARI DÜZELTİLDİ (yardımcı ajan; tam render yok, ana oturumda)
- metin.txt, voice.mp3, timeline değişmedi. Arka plan (takım tonu + soluk splash) korundu. Süre aynı.
- Geçiş: `sceneStart` artık önceki satırın son kelime bitişi + 6 kare; silme son kelimenin bitişinde başlıyor, kesme ortasında, toplam 12 kare. Bitişler timeline'dan: 6,47 / 13,53 / 21,71 / 28,91 / 35,47 / 44,16 / 49,84. (Bulgulardaki 6,3 / 13,3 … eski silmenin başlangıçlarıydı, onlar kullanılmadı; "yazın" 49,84'e kadar dursun maddesiyle de uyumlu olan bu.)
- BEŞ MAÇ "kez"de, 5 kare "bu"dan başlıyor; YORUMLARA YAZ "eder?" bitişinde (48,79) girip 49,84'e kadar duruyor; FPX kartı `wf(15)-2`; ELEMİŞTİ 28,91'e kadar görünüyor.
- S5: Gen.G kartı sahne başından, "Gen.G ÖNDE" `wf(2)`'de, kart "Ama"dan "IG'nin"e kadar solarak çıkıyor. Ek (bulgu dışı, aynı boşluk sorunu): S2'de Gen.G kartı "Gen.G'ye"de giriyor, İSVİÇRE hapı kendi kelimesinde.
- LYON koyu karo, solma yok; TES solma 0,78 (kırmızı çarpı ayrılsın diye). Damga girişi 2,3 → 1,2 (kenardaki iki damga 1,12, sol kenardan büyür).
- Hayalet 3-0 "3" kelimesinde, 2018 yazısı kendi kelimesinde; sayaç sadece 2018, dönüş "yine"de; ilk saniyedeki yıl akışı kalktı. Kanca aksanı mavi (altın sızıntı gitti). Maskot yarı saydam girmiyor, silme bitince beliriyor.
- Kontrol: tsc temiz, ön kontrol 29 madde 0 hata 2 uyarı (S3, S2). Kareler cikti/kare_{129,150,203,435,597,738,860,1060,1107,1122,1287,1480}.png bakıldı; `goz_kontrol.py duzeltme` kaydı girildi.
- Sıradaki: tam final render (zamanlama bütün sahnelerde değişti) + kontrol.py --final, S9'da efekt ölçümüne bak (geçiş sesi artık satır bitişinde).

