# DURUM — TCL şampiyonu neden Worlds'e gidemiyor? (Sidecutterr Short, uzun videoya yönlendiren 2)

Uzun video: `2_Hazirlananlar/2026-11-13_UZUN_turkiye-worlds` (youtu.be/0WlqObWtfKY). Başlık önerisi metin.txt'de.

## 2026-11-15 — 480p TEST HAZIR (Piper, asla yayınlanmaz)
- Test: `cikti/onizleme.mp4` (26,4 sn, 791 kare, 1080x1920 30 fps kompozisyon "Short", 480p render).
- Ses: piper_ses.py --hiz 1.2 → hizala (56/66 kelime eşleşti, kalan kelime zamanları ara değer) → sessizlik (24,9 sn ses). `ses/PIPER_TEST.txt` var.
- Müzik: chatgpt_1 (60 sn, sinematik) → public/muzik.mp3, recete.muzik 0.06/0.11. LISTE.md'ye yazıldı. Sfx kısık (gecis/pop/vurgu/ding/carpi/tik, konuşma üstünde ×0.5).
- Kurgu: `src/Short.tsx` (6 sahne, dedektif panosu dikey: mantar pano, iğneli kâğıt, damga, el yazısı) + `src/kit2.tsx` (uzun videodan; Stamp metni ReactNode yapıldı). Sahneler: soru (TCL ŞAMPİYONU ≠ WORLDS) → Kasım 2022 takvim + Avrupa/Türkiye/çevresi → EMEA → eskiden bilet / şimdi davetiye (bilet grileşir, çarpı, zarfa dönüşür) → Worlds yolu + bariyer + ÇIKIŞ YOK → şüpheliler panosu (EMEA KARARI + para/izleyici/oyuncu göçü, tik) → TAMAMI UZUN VİDEODA + uzun videonun kapağı + TAKİP ET. Kapanışta uzun videonun kendi kapağı (public/img/uzun_kapak.jpg = uzun video 00_SONUC/kapak.jpg).
- Kapak: `public/img/kapak.jpg` konunca ilk 4 kare otomatik (getStaticFiles). Şu an dosya yok → ilk sahne görünüyor.
- Göz kontrolü: 3 tur (KONTROL ajanı, opus). Düzeltilenler: Ç'siz ÇIKIŞ, oynat düğmesi başlığa biniyordu, son karede kararma, boş açılış/boş pano anları, üst çip geç değişiyordu / sözden önce KASIM 2022, ok zarfın arkasında, damga çizginin üstünde, ≠ rozeti karta biniyordu, geçiş süresi 10→6 kare.
  Kabul edilenler (görev talimatı / K-307): kapak finalde; görsel dil dedektif panosu (maskot yok, kanal.json shorts.maskot false); TCL/EMEA Masters/Worlds gerçek logoları yok (uzun videoda da yoktu) → finalden önce karar; kısa geçiş artıkları (0,1–0,2 sn, sahneler kayarak geçerken).
- kontrol.py (test): 0 hata, 2 uyarı (kesme işaretli adlar EMEA Masters'a/Worlds'e — finalde okunuşu dinlet; S2 "sesi açık klip" yanlış alarm, klip yok).
- EMEA görüntüsü kısa (~0,3 sn): "EMEA" satırın son kelimesi, sonraki satır hemen başlıyor. Final seste aradaki boşluğa göre tekrar bak.

## SIRADAKİ
Kullanıcı testi izler → düzeltmeler → onay → ElevenLabs (ses.py --hiz 1.2; okunuş EMEA "Emea", TCL "Tiesel" kanal.json'da) → kapak (chatgpt.com) public/img/kapak.jpg → final göz turu (--final) → 1080p30 → planlı yükleme YT+IG+TikTok.
- 2026-11-15 19:55 FİNAL: K-309 kapanış + "YouTube'daki videoda"; ElevenLabs 231 kredi, kapak (zincirli altın bilet), final göz turu geçti, 1080p 00_SONUC/video.mp4 (28 sn), kontrol --final 0 hata (S9 uyarı 0:02.9). SIRADAKİ: onay → 23:00 YT + IG + TikTok.
- 2026-11-15 20:20 PLANLANDI 23:00: YouTube MORQ3UZmBPc (kapak + ilgili video uzun), Instagram @sidecutterrz, TikTok 7708448652993318164; üçü de sayfadan doğrulandı.
