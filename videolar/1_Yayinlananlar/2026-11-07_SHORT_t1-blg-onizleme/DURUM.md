# DURUM — T1–BLG yarı final önizlemesi (Sidecutterr Short)

## 2026-11-07 (yardımcı ajan)
- Maç: TR 9 Kas 01:00 (8 Kas 22:00 UTC), Bo5. Yayın önerisi 8 Kas 18:30 ya da 21:30 (maçtan önce; saat kullanıcıdan). Sonuç tahmini ekranda yok. Metin DEĞİŞMEDİ.
- Ses: Piper 1.2 + hizala + sessizlik: 54,1 sn ses, video ~55,6 sn. PRON'a ekleme gerekmedi. Okunuş kulakla dinlenmedi.
- Kurgu: espor yayın paketi, KC–T1'den ayrı görünüm: T1 kırmızısı + BLG mavisi zemin, dev logo filigranı, büyük skor kartları ve sayaçlar, skorda kazanan solda. Sahneler: 0 Faker alıntısı + 2-0, 1 dikey çarpışma + saat, 2 MSI seri çubuğu + ALT TABLOYA, 3 "12 GÜN SONRA" sayacı + EWC tek oyun, 4 HİÇ KAYBETMEDİ + 2024 finali + kupa ikonu, 5 form (DK/HLE/KC çarpılı, ELENDİ dışarıda), 6 ÜST ÜSTE 4. KUPA kutuları, 7 soru + maç kartı, 8 takip + maç kartı. HAS_COVER=false.
- Fotoğraf: Faker sırtı, LoL Esports resmî Flickr 55614357785, adı ceketinde yazıyor (T1 Kadim Ejderha klasöründeki adaydan, yeni indirme yok). Kırpımlar public/img/faker_dik.jpg, faker_genis.jpg.
- Müzik chatgpt_4 (LISTE.md işlendi). Efektler recete.sfx (konuşma üstü ×0.5), çarpı sessiz.
- Bilerek: MSI serisinde 2., 3., 4. oyunun kazananı kaynakta yok (Inven makalesi de vermiyor); o üç oyun tek nötr blok, skor sayacı arada "?-?". Uydurma ara skor yok.
- Ekranda olup anlatımda geçmeyen sayılar: BLG–HLE 2-0 (İsviçre 5. tur, kaynak gosugamers) ve EWC'de TEK OYUN, BLG 1-0 T1 (kazananlar maçı Bo1, kaynak esportsworldcup.com). Kaynaklar notlar/kaynaklar.md.
- Göz kontrolü: KONTROL ajanı 13 bulgu, hepsi düzeltildi ve kanıtla kapatıldı. DK logosu şüphesi: Worlds 2026 formasındaki amblemle aynı, cikti/kanit_dk_forma.jpg.
- BEKLİYOR: tam 480p render (`render.py VIDEO --dikey --onizleme`), tek şerit, ana oturum alacak; sonra kontrol.py + kullanıcıya test.
- Onaydan sonra: ElevenLabs 1.2 + kapak (HAS_COVER=true, public/kapak.png) + 1080p30 → YT/IG/TikTok aynı saatte, planlı. Finalde: kanal.json okunus'ta yalın "Worlds" yok (Worlds'e/'te/'ü var), okunus.py'de bakılmalı; zamanlar yeni sese göre kayar, satır sonu damgaları (KUPA T1'İN, üçüncü ELENDİ, YORUMLARA YAZ) geçişten önce görünüyor mu yeniden bakılmalı. Video notu `_sistem/bilgi/Videolar/` henüz açılmadı.

## 2026-11-07 14:1x — 480P TEST HAZIR (kullanıcıda)
- cikti/onizleme.mp4, 55,7 sn; kontrol 0 hata, 2 uyarı; ?-? MSI ara oyunları kaynakta yok. Öneri 8 Kas 21:30.

## 2026-11-07 — KAPAK BAĞLANDI
- 00_SONUC/kapak.jpg + public/img/kapak.jpg, ilk 4 kare (`HAS_COVER = true`, `COVER_FILE = img/kapak.jpg`); kare 0 kapakla aynı, goz_kontrol düzeltme kaydı girildi. Defter satırı yazıldı. Fikir: Faker sırtı, omuzlarında iki mavi kılıçla kalkan kızıl dev, söz tırnakta "muhtemelen" dahil; font Bahnschrift Bold Condensed. Kaynak: 00_SONUC/kapak_kaynak.txt. Kullanıcı kapağı henüz görmedi. Faker kesimi 1,75x büyütülmüş, hafif yumuşak.

## 2026-11-07 — FİNAL KONTROL DÜZELTMELERİ (yardımcı ajan; ses ve metin değişmedi, tam render yok)
- Silme geçişi artık önceki satırın son kelimesi bitince başlıyor (sceneStart = satır sonu + 8 kare, sahne geçişin ortasında değişiyor).
- Form satırları kelimeye bağlandı: takım logosu + adı DK'yi / HLE'yi / Karmine'de, 3-0 ve 3-1 sayı kelimesinde; KC çarpısı "3" kelimesinden 2 kare önce, ELENDİ geçişten ~0,75 sn önce görünüyor.
- 5. OYUN BLG kutusu "BLG" kelimesinde. Son iki sahnede saat sabit 01:00, dönüş sadece maç kartı sahnesinde.
- BEKLİYOR: tam final render ana oturumda, sonra kontrol.py --final.

## 2026-11-08 — ARKA PLAN ESPOR ŞABLONUNA ALINDI (yan oturum, render yok)
- `src/Short.tsx` `Bg`: espor yayın paketi katmanları (HLE–G2 / KC–T1 Bg: Ken Burns splash + takım rengi örtü + vurgu şeridi + çizgiler + ışık sızıntısı + hayalet yazı). Dev logo filigranı kalktı; örtü T1 kırmızısı / BLG mavisi, beyaz başlıklar okunuyor. Eski hali `calisma/Short_espor_bg_oncesi.tsx`. tsc temiz, 8 kare bakıldı.
- Planlı yüklenen final (8 Kas 21:30) ESKİ arka planla; yenisi için göz kontrolü + K-292 final turu + final render + yeniden yükleme gerekir (karar kullanıcıda).
