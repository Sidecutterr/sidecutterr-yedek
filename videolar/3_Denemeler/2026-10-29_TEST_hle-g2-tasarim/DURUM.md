# DURUM — HLE–G2 Short, TASARIM DENEMESİ (Sidecutterr, yayınlanmaz)

## 2026-10-29 (yardımcı ajan)
- Ne: onaylı HLE–G2 eleme Short'unun (`2_Hazirlananlar/2026-10-29_SHORT_30eki-worlds-hle-g2-eleme`) aynı metin + aynı Piper test sesiyle, espor yayın grafiği tarzında alternatif kurgusu. Kullanıcı: "daha iyi, mükemmel bir şey çıkarabiliyor muyuz; maskot yine olsun, tasarımda ekstra şeyler denesin."
- `YAYINLANMAZ.txt` + `ses/PIPER_TEST.txt` var: bu klasör hiçbir kanala yüklenmez.
- Ses/hizalama: orijinalin `calisma/piper_yedek/` kopyası (Piper). Metin değişmedi.
- Çıktı: `cikti/onizleme.mp4` (480p, 45,4 sn, 30 fps). `kontrol.py`: 0 hata, 2 uyarı (S3 kesme işaretli adlar, S2 şablondan kalan kullanılmayan bileşenler). Kare özeti `calisma/kontrol_ozet_1.jpg`.
- Kod: `src/Short.tsx` (tamamı yeniden yazıldı). Bütün zamanlama `public/timeline.json`'dan geliyor; ElevenLabs sesi + yeni hizalama konursa yazılar kendiliğinden yeni kelime zamanlarına oturur.
- `src/QAProbe.tsx`: şablona tek ek — ölçümden önce web fontlarının yüklenmesini bekliyor (Google font geç yükleniyor, ölçüm yedek fontla yapılınca sahte G23 "görsel yazının üstünde" hatası çıkıyordu). Şablona (`_sistem/sablon/qa/QAProbe.tsx`) taşınması ana oturumun/kullanıcının kararı.

## Farklar (orijinale göre)
Kinetik başlıklar (kelime zamanına senkron, Barlow Condensed italik), kalıcı üst yayın şeridi + ilerleme çubuğu + seri çipi, takım renkli çapraz VS panelleri (TL–LOS, G2–HLE çarpışan karolar + flaş + halka), slot-roll saatler (23:00 / 02:00), sayan skorlar (1-2, 3-0) ve çizilen ✓/✗, KAZANDI/KAYBETTİ damgaları, Bo3 bracket çizgisi, MSI "flashback" (sepya + köşe çerçeve), her sahne arası renkli whip wipe, Ken Burns splash + çizgi deseni + ışık sızıntısı + grain + arka planda dev çerçeve yazı, maskot her sahnede başka poz + kelimeye tepki (sasirma/gulme/sirt), kısık SFX (gecis/pop/vurgu/ding/click).

## Nerede kaldı
- Kullanıcı izleyecek. Beğenirse: bu tasarım orijinal klasöre taşınır mı, sonraki Worlds Shorts'ları için kalıp mı olur — kullanıcıya sorulacak.
- Bilinen eksikler: G2/TL/LOS/TES için gerçek logo yok (ad karosu); SFX kulakla dinlenmedi; Studio'da elle oynatılmadı, sadece kare/özet kontrolü.
