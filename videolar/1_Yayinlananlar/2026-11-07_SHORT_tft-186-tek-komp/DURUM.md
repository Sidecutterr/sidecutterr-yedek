# TFT 18.6 tek komp (Öncü Morgana & Gözcü) · DURUM

Son güncelleme: 2026-11-07. Durum: **480p test render bekliyor** (ana oturum alacak; tek şerit).

## Yapılanlar
- Veri: tactics.tools + MetaTFT 18.6 Elmas+ tutarlı, lolchess v18.6 rehberi aynı tahta. Ayrıntı: `notlar/kaynaklar.md`.
- Metin: `metin.txt`, 8 satır. Piper (`--hiz 1.2`) + `hizala` + `sessizlik`: ses 28,87 sn, video 29,67 sn (son kart 0,8 sn).
- Kurgu: 28 Ekim tek komp Short'unun kalıbı (`2026-10-28_SHORT_tft-tek-komp-korkabuk`; 25 Ekim şablonu uzun "nasıl oynanır" kalıbı olduğu için seçilmedi). Müzik `public/muzik.mp3` = chatgpt_2 (LISTE.md'ye yazıldı). `HAS_COVER=false`.
- Kontrol: `tsc` temiz, `kontrol.py --on` çalıştırıldı, ayrı KONTROL ajanı 20 bulgu verdi, hepsi düzeltildi ve kanıt kareyle kapatıldı.
- Kasa: `_sistem/bilgi/Konular/TFT.md` güncel (18.6 resmî tablo, 18.6 meta, son_kontrol 2026-11-07).

## Sırada
1. Ana oturum: `python _sistem/araclar/render.py VIDEO --dikey --onizleme`, sonra `kontrol.py VIDEO`.
2. Kullanıcı izler. Onay gelirse: ElevenLabs (`ses.py`, `--hiz 1.2`), 1080p 30 fps, kapak ilk karede (`HAS_COVER` true + kapak), planlı yükleme (gün ve saat sorulur).
3. ElevenLabs öncesi `okunus.py`: Alune'a, Morgana'ya, Rabadon'un, Shojin'in, TFT'de, Warmog'un kesmeli adları; Fiddlesticks, Morellonomikon, Silahkılıcı okunuşu.

## Açık şüpheler
- Sayılar değişir: yayın öncesi iki siteden tekrar bakılmalı (bir sonraki yama 18.6B, takvime göre 11 Kasım). Video süresi ElevenLabs'te 30 sn'yi geçerse (recete.tft_reels) metin kısalır.
- Riot EN notunu okuyan araç üstte "6 ve 10 Kasım ara yama, sadece hata düzeltmesi" gösterdi; TR sürümde yok, 10 Kasım ileri tarih. Denge içermiyor, videoyu etkilemiyor; yine de doğrulanmadı.
- Alune'un 3. eşyası sitelere göre değişiyor (Rabadon = MetaTFT en yaygın üçlü). Morgana'nın 3. eşyası da (Silahkılıcı = MetaTFT; tactics.tools'ta Kırmızı Güçlendirme önde).
- "18.6'da Gözcü kalkanı %10 ⇒ %12" sadece ekranda, anlatımda yok (süre için çıkarıldı).
- Üst şerit: "TFT · YAMA 18.6" ve "ELMAS VE ÜSTÜ" hapları üstten alta alındı; kullanıcı bakınca kalsın mı karar verir.
- Düzeltmelerden sonraki kareleri ayrı kontrolcü değil, işi yapan gördü.

## Dokunulmadı
ElevenLabs yok, final yok, `calisma/kullanici_onayi.txt` yok, tam render yok. Piper sesi yayınlanmaz (`ses/PIPER_TEST.txt`).

## 2026-11-07 14:1x — 480P TEST HAZIR (kullanıcıda)
- cikti/onizleme.mp4, 29,7 sn; Audio remotion import (25 ms kayma düzeltildi); kontrol 0 hata, 2 uyarı. Öneri 9 Kas 18:30, yayın öncesi sayılar yeniden bakılır (18.6B 11 Kas).

## 2026-11-07 — KAPAK BAĞLANDI
- 00_SONUC/kapak.jpg + public/img/kapak.jpg, ilk 4 kare (src/Kisa.tsx `HAS_COVER = true`); kare 0 kapakla aynı, goz_kontrol düzeltme kaydı girildi. Defter satırı yazıldı. Fikir: gökte hex tahta, chibi Morgana + Gözcü, küçük efsaneler; font Segoe UI Black. Kaynak: 00_SONUC/kapak_kaynak.txt. Kullanıcı kapağı henüz görmedi. Hapta %17 / %53 var: yayın öncesi sayılar değişirse kapak da değişir.

## 2026-11-07 gece — K-292 TURU BİTTİ, YENİ FİNAL KULLANICIDA
- Sayılar yeniden okundu: tactics.tools %53,4 / %17,1, MetaTFT %52,9 / %19,6. %53 ve %17 doğru.
- Hata + neden + çözüm (K-293): geçiş 4 yerde son kelimeyi kesiyordu (`lineStart` -5 kare + ElevenLabs kısa satır arası): sahne önceki satır bitmeden başlamıyor, şablon `lol_liste_short.tsx`e de eklendi. S9 0:01.9 gerçekti (vurgu efekti 0.2): 0.07. Yanlış ad: "Hextech Silahkılıcı" ekranda → Silahkılıç (Data Dragon).
- Görsel: oran kartları sahne başından "%?" ile duruyor, sayı sözle gelir; 9 "hızlı"da; altın bandı önce ortada; arka plan blur 9→5; mini kartlarda 2 yıldız + büyük harf; kalkan şeridi "18.6: GÖZCÜ KALKANI CANIN %10 ⇒ %12", sahne başından. Kapak %20 yakın, başlık y 278.
- 2 ayrı kontrol ajanı baktı, göz kontrolü GEÇTİ. kontrol --final 41 madde, 0 hata, 2 uyarı (S3 okunuş, S2 klip). Süre 32,6 sn.
- Sırada: kullanıcı izler, "planlayayım mı" sorulur (öneri 8 Kas 12:30, 3 platform). Sonraki yama 18.6B 11 Kas.


## 2026-11-08 — YAYIN
- YouTube O72jkRxlcoE ve Instagram 11:00'de çıktı. Kapak: Studio ilk kare, i.ytimg.com'dan doğrulandı (`00_SONUC/youtube_kapak_secildi.txt`).
- TikTok 11:00'e yetişmedi (Chrome kapalıydı). Kullanıcı 15:00 dedi: planlandı, `tiktok.json`, ayrı salt okuma koşusuyla Studio listesinde 15:00 + Herkes görüldü.
