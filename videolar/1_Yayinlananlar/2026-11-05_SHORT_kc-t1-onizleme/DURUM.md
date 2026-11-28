# DURUM — KC–T1 çeyrek final önizlemesi, "rövanş" (Sidecutterr Short)

## 2026-11-05 (yardımcı ajan)
- Maç: TR 7 Kas 01:00 (6 Kas 22:00 UTC), Bo5. Yayın önerisi 6 Kas 21:30 (saat yüklemeden önce kullanıcıya sorulur).
- Araştırma: kasa [[Worlds 2026]] + yeni doğrulama: MSI 2026 Play-In (29 Haziran, Daejeon) T1 3-0 KC → 2026'da seriler 1-1. EWC yarı final: 1. oyun T1, 2–3 KC (Inven: 27. dk 10 bin+ altın; kasadaki 13 bin geekslands kaynaklı, videoda sayı yok). Kaynaklar notlar/kaynaklar.md.
- Metin (9 satır, sonuç tahmini yok, kapanış sorusu "kim kazanır, kaç kaç") → Piper 1.2 + hizala + sessizlik: 41,5 sn ses, video ~42,3 sn.
- Okunuş: kanal.json ses.okunus'a KC / KC'ye / KC'nin / KC'yi → "Karmine Corp…", MSI'da → "emesayda", T1'e → "Ti vana" eklendi. Metinde tam ad "Karmine Corp" kullanıldı (2 Kas finalinde ElevenLabs düz okudu).
- Kurgu: src/Short.tsx = espor yayın paketi (çeyrek final Short'undan), 9 sahne: kanca Clash + RÖVANŞ damgası, maç saati/Bo5/kazanan yarı finale, MSI 3-0 skor kartı, EWC 2-1 skor kartı (oyun kareleri), 1-1 özeti, İsviçre ✓/✗ yolu (canlı skor), KC ilk Worlds + T1 FAVORİ, soru (3-0/3-1/3-2 çipleri), takip + maç kartı. Logolar gerçek (t1.svg, kc.svg). Kısa efektler konuşma üstünde ×0.5 (recete.sfx). Müzik gemini_1. HAS_COVER=false (kapak finalde).
- Göz kontrolü: KONTROL ajanı 12 bulgu (6 asıl + kural satırları) → hepsi düzeltildi, kanıt cikti/kare_*.png. Ön kontrol 0 hata 2 uyarı (kesme işaretli adlar — ElevenLabs finalinde dinlenecek; sfx).
- BEKLİYOR: tam 480p render (`render.py VIDEO --dikey --onizleme`) — render şeridi boşalınca ana oturumun "başla"sıyla; sonra kontrol.py + kullanıcıya test.
- Onaydan sonra: ElevenLabs 1.2 + ChatGPT kapağı (HAS_COVER=true) + 1080p30 → YT/IG/TikTok aynı saatte, planlı.
- 2026-11-05: 480p TEST render bitti → cikti/onizleme.mp4. kontrol.py 36 madde 0 hata 2 uyarı (kesme işaretli adlar, sfx); kontrol_render_1.jpg bakıldı, sorun yok. Bekleyen: kullanıcı izlesin.

## 2026-11-05 — FİNAL SES (ElevenLabs 1.2, upbeat)
- ses.py --hepsi --hiz 1.2: 3 parça 728 karakter, 395 kredi. hizala + sessizlik: ses 44,8 sn (video ~46,3 sn). Piper yedeği calisma/piper_yedek/. Okunuş: KC tam ad, Karmine Corp'a/'u/'un kesmesiz (Karmine Corpa/Corpu/Corpun), Worlds'te/'ü listeye eklendi.
- Render 26.22'nin üçünden sonra; kapak (HAS_COVER) kapak ajanında.

## 2026-11-05 ~19:10 — FİNAL HAZIR (yüklenmedi; yayın önerisi 6 Kas 21:30, saat kullanıcıdan)
- Kapak ilk karede (HAS_COVER=true, kare_0 bakıldı).
- Göz kontrolü (Opus, yeni ses + kapak): 4 bulgu → #1 İsviçre sayacı işaret çizilmeden artıyordu, artık işaretle birlikte (+ELEME etiketleri kendi işaretiyle) (kare_1020); #3 KC'nin ilk Worlds sahnesinde T1 solda/KC sağda yapıldı (kare_1185); #2 yeşil bandın oturmuş hâli tam genişlik (kare_310), #4 kapanış — test onaylı, kabul. GEÇTİ.
- kontrol.py --final ilk ölçüm: S9 HATA 0:00.5 (+0,2 dB, kanca vurgusu) + 0:26.9 -3,8 dB → kanca vurgu 0.5→0.15, pop 0.35→0.25, geçiş 0.45→0.14, "bir bir" vurgusu 0.4→0.18; yeniden render: 39 madde, 0 hata, 2 uyarı (S3 kesmeli adlar, S2).
- Final: 00_SONUC/video.mp4 (1080p30, 46.400000 sn). **Telefon kopyası: cikti/telefon_720p.mp4**.
- Okunuşta dinlenecek: "Karmine Corp'a/'u/'un" (Corpa/Corpu/Corpun), "Worlds'te" (Vörldste), "Worlds'ü" (Vörldsü), "Esports World Cup", "Paris'te". Whisper kancayı "Virtus The Revenge gelir mi" diye duydu → "Worlds'te rövanş" kulakla kontrol edilmeli.
- Not: espor paketinin "alt boşluk dev yazı" maddesi KC'de MSI/EWC sahnelerinde var, diğerlerinde maskot; Güçlenenler/Mel'deki gibi tüm sahnelere yayılmadı (istenirse yapılır).

## 2026-11-05 — FİNAL göz düzeltmesi (2 bulgu + maskot)
- #1 0:34 KC satırı: "ELEME" artık dairesi ve tiki tamamen çizildikten sonra (+9 kare) küçükten büyüyerek geliyor (kare_1020: yok, kare_1034: 4. dairenin altında, 5. çizilirken etiket yok).
- #2 0:43 "?" süsü: sol kenardan 70 px içeride (eskiden 30), dolgu 0.5 + 6 px mor çizgi, belirgin (kare_1290). Bg'ye ghostInset/ghostStrong eklendi, MSI/EWC süsleri değişmedi.
- Maskot tüm sahnelerde 25 px yukarı (ayaklar ~1405, sınır 1450).
- goz_kontrol: 2 bulgu duzeltildi, GEÇTİ. Maskot her sahnede değiştiği için tam final render (1080p30, 46,4 sn). Ses değişmedi.
- kontrol.py --final: 39 madde, 0 hata, 2 uyarı (S3 kesmeli adlar, S2); kontrol_render_1.jpg bakıldı. Telefon kopyası yenilendi: cikti/telefon_720p.mp4. Yüklenmedi.

## 2026-11-05 ~17:10 — PLANLANDI (YT + IG + TikTok, 6 Kas 21:30 TR)
- Kullanıcı: "seste sorun yok" → 6 Kas 21:30. Final 46,4 sn.
- YouTube: https://youtu.be/8dN6ZwPspYQ (private, publishAt 2026-11-06T18:30Z), @sidecutterr. A/B: etiket YOK / açıklama VAR (etiket taslağı calisma/etiketler_taslak_AB_oncesi.txt). Eksik kategori.txt (kisiler) ve instagram.txt kart kuralına göre oluşturuldu. Shorts kapağı Studio'da ilk kare, yenileyip doğrulandı.
- Instagram (sidecutterrz): İçeriği planla 6 Kas 2026 Cum 21:30, Orijinal, kapak ilk kare, AI etiketi kapalı, SHA eşleşti.
- TikTok (@sidecutterr): Planla 6 Kas 21:30 GMT+3, SHA eşleşti, listede planlı rozetiyle.
- Temizlik YAPILMADI.
