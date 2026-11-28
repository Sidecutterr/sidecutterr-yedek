# DURUM — Gen.G 3-0 IG sonuç harita Short — 480P RENDER BEKLİYOR (ana oturum alacak)
Şablon: `2_Hazirlananlar/2026-11-08_SHORT_t1-blg-2024-final-harita` (kopyalandı, şablona dokunulmadı). Kalıp: kurgu_lol.md "harita simülasyonu". `HAS_COVER = false`. Kapak, başlık, yayın saati ve göz kontrolü ana oturumda.

## Veri
- gol.gg seri 83713–83715 (Gen.G 3-0). Haritada **3. oyun** (83715, 40:08, IG mavi, Gen.G kırmızı). Tek şok an: **30:18 Canyon'un Wukong'u ruh için başlanan ejderi çalıyor** → 46 sn'de Ruler 4 leş + 31:10 Baron; IG +2.848 → −2.195.
- İkinci kaynaklar: Inven ve Sports Khan (çalma, 39. dk Nautilus yakalaması), Hotspawn, Strafe (KDA, final saati). Hepsi `notlar/kaynaklar.md`.
- Kasa çelişkisi: gol.gg 83638'de İsviçre 1. tur **Gen.G kazanmış** (görevdeki "IG 1-0" notu yanlış, kasa doğru); videoda geçmiyor.

## Metin (numaralı satırlar, satır = sahne)
0. Tek bir ejder çalması, IG'nin bütün oyununu tersine çevirdi.
1. Gen.G seride 2-0 önde.
2. Üçüncü oyunda IG uyanıyor. On sekizinci dakikada leş 6'ya 0, 4 bin 300 altın önde.
3. Otuzuncu dakikada hâlâ 2 bin 800 önde. Üç ejderi var, dördüncüsü ruh demek.
4. Ejdere başlıyorlar ve Canyon'un Wukong'u ejderi çalıyor.
5. Ruler 46 saniyede 4 leş alıyor, Baron da Gen.G'nin. IG artık 2 bin 200 altın geride.
6. IG ruhu sonradan alıyor ama Nautilus'un Q yeteneği Ezreal'ı yakalıyor, 7 saniyede 3 kişi yerde, nexus gidiyor.
7. Leş 18'e 16 IG'nin ama seri 3-0 Gen.G'nin.
8. Ejdere başlarken rakip ormancıyı görmüyorsanız, o ejder henüz sizin değil.
9. Gen.G 14 Kasım'da, Türkiye saatiyle yirmi ikide finalde. Sizin de ejderi böyle kaptırdığınız oldu mu? Yorumlara yazın.
10. Böyle çalınan ejderleri kaçırmamak için takip edin.

## Ses
Piper `--hiz 1.2` → `hizala.py` → `sessizlik.py --max-gap 0.3 --keep 0.2`. Ses **48,5 sn**, video **~50,0 sn** (hedef 30–45'ten biraz uzun; ElevenLabs ~%9 uzatabilir). `ses/PIPER_TEST.txt` duruyor. Müzik `chatgpt_2` (40 sn, döngüde, LISTE.md işlendi). Okunuş: `piper_ses.py` PRON + `kanal.json ses.okunus` (Canyon, Wukong'u, Ruler, Nautilus'un, Ezreal'ı, Gen.G'nin).

## Sahneler (`src/Short.tsx`; 11 sahne)
S0 Wukong splash kanca + IG logosu "OYUNU DÖNDÜ" · S1 Gen.G–IG 2-0, oyun çipleri (3. oyun ?) · S2 harita, 18:00 kartı 6-0 / +4.335 · S3 30:00, IG ejder kutuları ✓✓✓ RUH? · S4 30:18 ÇALDI · S5 Ruler 4 leş, 46 SN, BARON, GEN.G +2.195 · S6 RUH IG → NAUTILUS Q → 7 SN 3 KİŞİ → NEXUS · S7 leş 16/18 + seri 3-0 IG ELENDİ · S8 RAKİP ORMANCI? O EJDER HENÜZ SENİN DEĞİL · S9 Gen.G 14 KASIM 22:00 + soru · S10 TAKİP ET + 3-0 kartı, maskot. Rakip logosu hiçbir yerde yok; T1–BLG hakkında söz yok.

## Kontrol
tsc temiz. `kontrol.py --on`: 30 madde, 0 hata, 2 uyarı (S3 kesme işaretli adlar ElevenLabs'te dinletilecek; S2 sesli efekt dosyaları). Kare özetleri ve `calisma/kendi_kareler*.jpg` bakıldı. Tam render yok.

## Başlık önerileri (00_SONUC/baslik.txt, kullanıcı seçer)
- CANYON EJDERİ ÇALDI, IG FİNALİ KAÇIRDI | Worlds 2026 #lol
- IG 4 BİN ALTIN ÖNDEYDİ, TEK EJDERLE BİTTİ | Worlds 2026 #lol

## Açık şüpheler / kullanıcıya
- Süre 50 sn, hedefin üstünde; kısaltılacaksa ilk aday 8. satır (ders) ya da 7. satır.
- Dereceli dersi (8. satır) benim yorumum, Görüşlerim'de yok; son izlemede rötuşlanabilir.
- Yuvarlamalar anlatımda (4 bin 300, 2 bin 800, 2 bin 200); ekranda tam sayı.
- Harita leş dışı hareketleri yaklaşık; leş yerleri gol.gg.

## Sırada
Ana oturum: goz_kontrol (KONTROL ajanı) → `render.py VIDEO --dikey --onizleme` → `kontrol.py VIDEO` → kullanıcı izler.

## 2026-11-08 — Göz kontrolü (13 bulgu kapatıldı; ses/metin değişmedi, tam render yok)
S2'ye gol.gg'deki 6 leş ikonlarla eklendi (11:24–16:41), +4.335 sayacı kaldırıldı (şerit oyun saatine bağlı); kart "leş"te açılıyor, "IG ÖNDE" kelimesinde. ÇALDI S5'e taşıyor (~1,2 sn). S7 üst kart "seri"ye kadar dolu, sonuç kartı + çarpı + "IG ELENDİ" "seri"de açılıyor. Ekran yazıları "siz" (HENÜZ SİZİN DEĞİL, KAPTIRDINIZ MI?, YORUMLARA YAZIN, TAKİP EDİN). S9 kart kayması yumuşak, 14 KASIM satırı ortada. Kill feed ve alt çipler haritadan ayrıldı.

## 2026-11-08 14:15 - 480P TEST KULLANICIDA
- cikti/onizleme.mp4, 50,0 sn; goz_kontrol 13 bulgu kapandi, kontrol 0 hata 2 uyari. Onay gelirse ElevenLabs + kapak + final turu + baslik (oneriler yukarida). Video notu _sistem/bilgi/Videolar yuklemeden once acilacak.

## 2026-11-08 14:40 — FİNAL KULLANICIDA
- Kullanıcı testi onayladı. ElevenLabs 412 kredi, 54,3 sn, kapak "CANYON EJDERİ ÇALDI" (Pillow, Wukong splash). Hizalama satır 2–3'te kaymıştı (whisper sayı/kelime), sessizlik sınırlarından düzeltildi (`calisma/timeline_orig_hizala_bozuk.json` yedek). Göz turu ve kontrol --final 0 hata.
- Başlık CANYON EJDERİ ÇALDI, IG FİNALİ KAÇIRDI | Worlds 2026 #lol; açıklama, etiket, instagram.txt yazıldı (A/B VAR/VAR). Yükleme bekliyor, öneri 8 Kas 20:00. Video notu yüklemeden önce açılacak.

## 2026-11-08 15:45 — 3 PLATFORMDA PLANLI (2026-11-08 20:00)
- YouTube biKAZ_6vBos, API'de planlı (yayın anı kaydı `youtube.json`). Instagram + TikTok planlı ve ayrı okuma koşusuyla listede görüldü. Kullanıcı: "Bunların hepsini yüklemesini yapalım".
