# sidecutterr-lol · satır sınıflaması (Faz 2, 2026-10-29)

Okunmaz; bakım dosyası. Eski SKILL.md'nin 132 dolu satırı birebir taşındı (`_sistem/araclar/kapsam_kontrol.py` → eksik 0).
Kural: ölçülebilir → `kanal.json` recete + `kontrol.py` / bekçi; yargı → kart; geçmiş anlık görüntü → `arsiv.md`.

## Ölçülebilir ve makinede
| Kural | Kart | Nerede |
|---|---|---|
| Yama listesi sadece Riot özet görselinden | arastirma | bekçi (notlar/riot_ozet* yoksa metin.txt yazılmaz) |
| Ekranda kaynak/site adı yok | arastirma | kontrol.py G15, Y6 |
| Heyecan etiketi yok, ilk cümle ünlemsiz | metin_ses | kanal.json ses.etiket_yok + kontrol.py M11 |
| Ses hızı 1.2, dışarıdan hızlandırma yok; onaysız final yok; Piper yayınlanmaz | metin_ses, render_kontrol | bekçi |
| Shorts ≤60 sn; TFT Reels 15–30 sn | çekirdek, kurgu_tft | recete.shorts + recete.tft_reels + kontrol.py / bekçi |
| Shorts başlığı uzunluğu | yukleme | recete.shorts.baslik_max + kontrol.py Y8 |
| Instagram hashtag | yukleme | kontrol.py Y7 |
| İsim plakası görsele binmez | kurgu_tft | kontrol.py G14 |
| Kapak ilk ~0,13 sn'de, kapak_kaynak.txt, kapak defteri | kapak_gorsel | kontrol.py G10 / G10d + bekçi |
| Final kontrol, yükleme planlı, ≤10 etiket, etiket/açıklama testi, video notu | yukleme, render_kontrol | bekçi |
| TikTok / Instagram'a gitmemiş video, hikâye stoğu, Studio kapak seçimi | yukleme | hatırlatma yok (K-328); istenirse `bekci.py takvim` |

## Ölçülebilir — 2026-10-29'da makineye eklendi (kullanıcı "hepsini ekle", inceltme Faz 3 madde 5)
- Anlatımda geçen oyun öğesi ekranda → kontrol.py G24 (recete.shorts.esya_listesi; public'te item_<id> ikonu; TFT hariç).
- Shorts'ta y ≈ 1450 altı boş → zaten kanal.json recete.shorts.guvenli_alan_y [200, 1450], kontrol.py G7 bunu okuyor.
- Instagram açıklaması ≤2200 karakter, ≤30 hashtag. → kontrol.py --final Y13.
- Shorts kategori Kişiler ve Bloglar → kontrol.py --final Y14 (recete.shorts.kategori).
- Koridor: ikinci koridor payı >%25 (koridor_probuilds.py çıktısı, kontrol yok). ADAY KALDI: 29 Eki listesinde kullanıcıya sorulmadı.

## Çelişkiler (kanal.json kazanır)
- Yayın saatleri ve sıklık: kart "11:00 / 16:00 / 21:00, günde en fazla 3" (2026-10-25) ve "günde 2" (2026-10-28) ↔ kanal.json yayin.shorts 18:30 + 21:30, shorts_gunluk_en_fazla 2 (2026-10-28).
- Kapak: eski "oturan tarif" (altın YAMA NOTLARI plaketi) ↔ "Kapak çeşitliliği (2026-10-29) — ÖNCELİKLİ": plaket bir örnektir, şablon değil. Yenisi geçerli.
- Kapak modeli: "Codex gpt-5.6-sol" (2026-10-24) ↔ "Codex gpt-6-astra image_gen" (2026-10-29).

## Arşive giden
- Kanal verisi (2026-10-24 anlık görüntü), TikTok ilk tur listesi (2026-10-25).
