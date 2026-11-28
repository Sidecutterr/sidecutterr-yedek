# DURUM — T1 Kadim Ejderha (harita simülasyonu) Short — FİNAL
Kaynak: 3_Denemeler/2026-11-02_TEST_t1-harita-simulasyon (deneme geçmişi ve kullanıcı soruları orada). Kalıp: kurgu_lol.md "harita simülasyonu".

## 2026-11-02 ~23:30 — FİNAL HAZIR, kullanıcı izleyecek
- Kullanıcı "Onay, yap" (calisma/kullanici_onayi.txt). ElevenLabs 1.2, 417 kredi; Piper yedeği calisma/piper_yedek/, gönderilen metin notlar/elevenlabs_metni.txt.
- Okunuş: kanal.json'a ekli haller eklendi (T1'in, Career'ı, ShowMaker'ı, Faker/Faker'ı/Faker'ın → Feykır, Smash'in).
- Süre: ses 60,5 sn çıktı → sessizlik.py --max-gap 0.25 --keep 0.22 (yeni seçenek) ile 57,9 sn; video 59,5 sn (60 altı).
- Kapak: yardımcı ajan, Codex gpt-6-astra (2 çağrı), "40 DAKİKA ÖNDE / 18 SANİYEDE BİTTİ" + gerçek DK/T1 logoları 1-0 şeridi; Kapak defteri'ne yazıldı. HAS_COVER=true.
- 00_SONUC/video.mp4 1080p30, kontrol --final 39 madde 0 hata 2 uyarı. Telefon: cikti/telefon_720p.mp4.
- Yayın bilgileri: baslik.txt (58 kr), etiketler (10), açıklama BOŞ (etiket/açıklama testi sırası: VAR/YOK), instagram.txt.
- Sırada: kullanıcı izler → onaylarsa gün/saat sorulur (öneri 3 Kas 21:30) → YT + IG + TikTok.

## 2026-11-03 gece — Kullanıcı izledi, GERİ BİLDİRİM (henüz uygulanmadı, "bitti mi" sorulacak)
- Kalem sesi (carpi.mp3, Pixabay/freesound marker strokes; her leşte + 1. satırda logolar gelirken 0.4×0.7) → bu videoda TAMAMEN kaldır. Kullanıcı: bu tarz (harita anlatımı) videoda efekte gerek yok.
- Seyirci/arena efekti (elevenlabs_arena_coskusu_1, kendi ElevenLabs üretimimiz) hâlâ sesi bastırıyor: bu videoda 0.3 sabit kalmış (HLE v2'deki 0.04 konuşurken / 0.06 arada düzeltmesi bu şablona taşınmamış — kaçak). Kaldır ya da çok kıs.
- "Tek bir savaş" anındaki efekt = vurgu.mp3 (Pixabay film-special-effects-cinematic-impact-hit-352702, şablondan). Kullanıcı sordu.
- Ses: UPBEAT sürüm beğenildi ("enerjik, güzel") → bu videoda 3_Denemeler/2026-10-29_TEST_ses-enerji/9_t1_upbeat.mp3 kullanılacak (yeni kredi yok; hizala + sıkı boşluk).
- Boşluklar: Shorts'ta bilerek konmamış nefes boşlukları kesilsin, seri anlatım (Motha + Sidecutterr için kural olsun mu soruldu).
- KAPAK BEĞENİLMEDİ: "ejderha ateş püskürtüyor, 4-5 silüet: basit, bomboş". İstenen: LoL'e özgü, konunun takımı ve öne çıkan oyuncuları (Faker vb.) ile görkemli, merak uyandıran görsel; takım logoları kalsın.

## 2026-11-03 gece — düzeltmeler uygulandı, final render yeni; KAPAK yine değişecek
- Uygulandı: enerjik (upbeat) ses (9_t1_upbeat, normal ses yedeği calisma/normal_ses_yedek), sıkı boşluk 54,4 sn (video ~56 sn), kalem/çarpı sesi kaldırıldı, arena 0.04/0.06, kısa efektler konuşurken ×0.5. 00_SONUC/video.mp4 yeni; kontrol --final 40 madde 0 hata; S9 uyarı 0:03.4 (-0.8 dB) ve 0:44.2 (-2.1 dB) = "vurgu" vuruşları (kullanıcı vurgu için alternatif dinliyor: vurgu_1/3/4).
- Kapak 2 (calisma/kapak2, Faker Wikimedia CC BY fotosu + Lucid/Smash şampiyonları) → kullanıcı: Wikimedia fotoğrafı kalitesiz; Riot/LoL Esports'un kendi HD fotoğrafları, iki takımdan oyuncular (sadece Faker değil), sahne chatgpt.com'da (Chrome), açıklamada kaynak YOK (aciklama.txt boşaltıldı, instagram.txt'ten atıf satırı silindi).
- Sırada: kapak 3 → render (sadece ilk kareler değişir: --aralik 0-10 yeterli) → izlet → saat sor.

## 2026-11-03 ~01:40 — KAPAK 3 HAZIR, videoya kondu
- Kullanıcının "sitede atmıştım" dediği site bulunamadı; Riot'un kendi fotoğrafları LoL Esports resmî Flickr'ından (flickr.com/photos/lolesports) alındı: maç günü (24 Eki, Swiss Day 2) DK sevinci 55610261251 + T1 sahneden çıkış 55610283874 (2048 px).
- Kompozisyon: üstte DK (KAZANDI), ortada chatgpt.com Kadim Ejderha (calisma/kapak3/sahne1.png), altta T1 Oner/Peyz/Faker sırtları (KAYBETTİ), altta skor şeridi. Script calisma/kapak3/birlestir.py → public/kapak.png + 00_SONUC/kapak.jpg. Kaynak 00_SONUC/kapak_kaynak.txt, Kapak defteri satırı eklendi.
- render.py --aralik 0-10 → 00_SONUC/video.mp4 güncel (önceki calisma/aralik/onceki_video.mp4). goz_kontrol #24 düzeltme kaydı GEÇTİ; kontrol --final 40 madde 0 hata, 4 uyarı (S3 okunuş, S2 klip sesi, S9 vurgu 0:03.4 / 0:44.2 — vurgu alternatifi kullanıcıda). Telefon: cikti/telefon_720p.mp4.
- Sırada: kullanıcı kapağı + videoyu görür → onaylarsa gün/saat sorulur → YT + IG + TikTok.

## 2026-11-07 gece — Studio kapağı TAMAM
- Terra dosyadan yükledi (K-298, videodan seçilen kareler eşleşmedi), i.ytimg.com küçük resmi Claude gözle doğruladı. Herkese açık kaldı. Sonuç: Instagram 5.704, YouTube 1.109 görüntüleme (7 Kas).

## 2026-11-03 ~03:35 — PLANLANDI 3 Kas 21:30 (YT + IG + TikTok)
- YouTube: https://youtu.be/MYr3MggWEm8 planlı 21:30 (etiket VAR / açıklama YOK — test sırası), küçük resim API ile gönderildi. Shorts kapağı Studio'da SEÇİLEMEDİ: video yeni işlendiği için 'Videodan seç' sadece 3 öneri kare gösteriyor, ilk kare yok → işlenme bitince (yayından önce) tekrar dene. Studio için Chrome'da adres sonuna ?authuser=1 (sidecutterr@ hesabı).
- Instagram: Chrome 'İçeriği planla' 3 Kas 21:30, oran Orijinal, AI etiketi kapalı, scheduled_content'te doğrulandı (00_SONUC/instagram.json).
- TikTok: TikTok Studio 'Planla' 3 Kas 21:30 (GMT+3), içerik listesinde doğrulandı (00_SONUC/tiktok.json).
- Kalan: Studio Shorts kapağı (ilk kare), sonra 00_SONUC/youtube_kapak_secildi.txt; yayından sonra ilgili video gerekirse; Kanal/test_etiket_aciklama.md satırı eklendi.
