# DURUM — LOS–LYON 8 bin altın dönüşü, harita simülasyonu Short — 480P RENDER BEKLİYOR (ana oturum alacak)
Şablon: `2_Hazirlananlar/2026-11-07_SHORT_t1-kc-harita` (kopyalandı, şablona dokunulmadı; 00_SONUC, cikti, ses, kontrol raporları, onay, goz_kontrol kopyalanmadı). Kalıp: kurgu_lol.md "harita simülasyonu". `HAS_COVER = false` (kapak finalde). Gün/saat, başlık sorulmadı.

## 2026-11-08 — ne yapıldı
- Veri: gol.gg 83690 page-game + page-timeline bugün yeniden çekildi (18 leş + konum, 8 ejder (Kadim dahil), 3 Baron, kuleler, golddatas); 83689 ve 83691 ile seri (LOS 35:06, LYON 36:42). LOS mavi, LYON kırmızı. İkinci kaynak: gosugamers 79458, team-aaa, cartacapital. Türkçe akış haberi bulunamadı. Kaynaklar `notlar/kaynaklar.md`.
- Ses: Piper `--hiz 1.2` → hizala → sessizlik: ses 44,4 sn, video 46,0 sn (satır 7 "Bu Worlds'ün İsviçre aşamasında" diye sınırlandıktan sonra yeniden alındı). ElevenLabs finalde ~%9 uzayabilir (~50 sn).
- Okunuş: kanal.json `ses.okunus`a Berserker'ın, Berserker; piper_ses.py PRON'a LOS'tan, LOS, Berserker'ın, Berserker, Yunara'sı, nexus eklendi (LOS → "los", LYON → "Layon" zaten vardı).
- Kurgu (`src/Short.tsx`, 9 sahne): S0 gerçek altın farkı eğrisi (+8.072 tepe, maç sonu hâlâ +3.077), LOS logosunda çarpı + "PEKİ NASIL KAYBETTİ?"; S1 LOS vs LYON, 5. tur · 31 Ekim · Bo3, 1. oyun LOS 35:06, "+1 galibiyet = çeyrek final"; S2–S5 harita (oyun saatine bağlı): iki LOS Baronu → 39:00 +8.072; 40:14–40:23 Berserker kavgası (3 LOS oyuncusu 9 sn) + Dağ ruhu, 41:00 +4.020; 45:53 LYON Baron, LOS Kadim Ejderha'ya, Yunara + Lulu üste (46:41 Zest, 46:45 inhibitör); 46:47 Kadim Ejderha LOS, 47:06 nexus, LYON KAZANDI; S6 "en büyük dönüş" + LYON 2-1 (LOS çarpı, ELENDİ logonun altında) + Gen.G 3-0 LYON (LYON çarpı); S7 soru: üç an (40:33 / 45:53 / 46:47) + YORUMLARA YAZ; S8 TAKİP ET + 47:06, 9-9. Üst çipte seri 1-0 → 1-1 → 1-2. Müzik chatgpt_3 (LISTE.md'ye yazıldı). Kalem/çarpı sesi yok; efektler recete.sfx, sadece anlatılan objeler (Baron, ruh, Kadim) ding.
- Geçiş: tam ekran silme kaldırıldı, yerine dar eğik şerit (ekranı hiçbir karede tamamen kaplamaz; satır başı ilk kelime boş/düz renk ekranda okunmaz). Sahne başı G37'ye göre önceki satır bitmeden başlamaz. Açılış karesi dolu (başlık + eğrinin ilk kısmı).
- Kendi kare kontrolüm: 0, 60, 100, 108, 200, 281, 300, 385, 455, 515, 560, 580, 600, 690, 760, 790, 830, 905, 945, 990, 1100, 1165, 1250, 1320 bakıldı. Düzeltilenler: S1/S6 başlık taşması, S3 "3 OYUNCU" damgası ve S5 damgalarının etikete binmesi, S4 iki hapın çakışması, S3 ejder etiketi jetonların üstünde (hidePits), S2 Baron etiketine binen jetonlar, açılış karesinde boş grafik, sahne başında boş başlık (S1, S6).
- Ön kontrol (`kontrol.py --on`, son düzeltmeden sonra): 30 madde, **0 hata**, 2 uyarı (S3 kesme işaretli adlar → ElevenLabs'te dinletilecek; S2 sesli efekt dosyaları → dinleyerek doğrula). `tsc` temiz. S4'te Baron etiketine binen LYON jetonları da kaydırıldı (kare 645 bakıldı).

## Göz kontrolü (KONTROL ajanı, 15 bulgu) — hepsi kapandı, `goz_kontrol.py goster`: GEÇTİ
- Maskot yerinde ölçeklenerek giriyor, içeriğe binmiyor (#1, #12, #13, #15). Geçiş 7 ve 8 de şerit silme, yeni sahne ilk karede dolu (#2, #14).
- "3 OYUNCU · 9 SN" gol.gg'yle doğrulandı (40:14, 40:16, 40:23); altına 3 çarpılı ikon kondu (#3). Nexus etiketleri "nexus" kelimesinde, satır 6 başında başlık var (#4).
- Sahne başı = satırın ilk kelimesi (silme 3 kare önce); geçiş 2 "İkinci"de (#5). LYON Baronu "Baronu" kelimesinde, skor ve kırmızı BARON (#6).
- 46:58 Duduhh → Saint leşi veriyle doğru, kaldı (#7). Küçük yazılar büyütüldü (#8). Kart sahnelerine alt boşlukta dev çerçeve yazı (#9, #11). Satır 3 son kelimesi: gecis_kontrol GEÇTİ (#10).
- Final turu (K-292) ElevenLabs + kapaktan sonra yapılacak.

## Metin
1. LOS bu maçta 8 bin altın öndeydi. Peki nasıl kaybetti?
2. Worlds İsviçre aşaması, son tur. LOS ilk oyunu almış, bir galibiyet daha alırsa çeyrek finalde.
3. İkinci oyunda LOS iki Baron alıyor, 39. dakikada fark 8 bin altın.
4. Kırılma 40. dakikada. Berserker'ın Yunara'sı sıyrılıyor, LOS'tan 3 oyuncu düşüyor ve LYON Dağ ruhunu alıyor. Fark yarıya iniyor.
5. 46. dakikada Baronu bu kez LYON alıyor. LOS Kadim Ejderha'ya gidince LYON'un iki oyuncusu üsse dalıyor.
6. LOS ejderhayı alıyor ama 19 saniye sonra nexus düşüyor. LYON 3 bin altın gerideyken kazanıyor.
7. Bu Worlds'ün İsviçre aşamasında kimse bu kadar geriden dönmedi. LYON seriyi 2-1 aldı, çeyrek finalde Gen.G'ye 3-0 kaybetti.
8. Sizce LOS bu maçı nerede bıraktı? Yorumlara yazın.
9. Böyle geri dönüşleri kaçırmamak için takip edin.

## Başlık önerileri (00_SONUC/baslik.txt için)
1. `LOS 8 BİN ALTIN ÖNDEYDİ, NASIL KAYBETTİ? | Worlds 2026 #lol` (HLE videosunun kalıbı; o video yayında)
2. `LYON 8 BİN ALTIN GERİDEN DÖNDÜ | Worlds 2026 #lol #worlds`

## Açık şüpheler / kullanıcıya
- "İsviçre aşamasında kimse bu kadar geriden dönmedi": 50 oyunun gol.gg verisinden kendi taramamız (8.072, ikinci 5.201). Haber kaynağında böyle bir sıralama yok. Ekranda "50 oyunun rekoru" yazıyor.
- Üsse dalan iki LYON oyuncusu: kaynaklar "iki oyuncu" diyor, isim vermiyor. Haritada Yunara + Lulu gösterildi (46:41 leşinde ikisi var); anlatımda isim yok.
- Harita yaklaşık kısımları: leş dışı hareketler, kule/inhibitör yerleri. Anlatım yer söylemiyor (Baron/ejder çukuru sabit yer).
- Ekrandaki "31 EKİM" serinin günü (TR 21:55 başladı). 2. oyunun saati kaynakta yok, anlatımda saat yok.
- Kesme işaretli adlar ElevenLabs'te dinletilecek: Berserker'ın, Yunara'sı, LOS'tan, LYON'un, Kadim Ejderha'ya.

## Sırada
Ana oturum: goz_kontrol (KONTROL ajanı) → `render.py VIDEO --dikey --onizleme` → `kontrol.py VIDEO` → kullanıcı izler. Onaydan sonra ElevenLabs + 1080p30 + kapak (`HAS_COVER=true`) + başlık/yayın saati.

## 2026-11-08 — KAPAK hazır (yardımcı ajan; tam render YOK)
- `00_SONUC/kapak.jpg` + `public/img/kapak.jpg`: "8.072 / ALTIN GERİDEN / DÖNDÜLER" (Chakra Petch) + gerçek altın farkı eğrisi (LOS logosu tepe noktasında) + LYON sevinç fotoğrafı (LoL Esports Flickr 55624092744) + "LYON KAZANDI" plakası. Pillow: `calisma/kapak/kapak.py`. Kaynak `00_SONUC/kapak_kaynak.txt`, 3:4 kontrol `00_SONUC/kapak_34_kontrol.txt`.
- `src/Short.tsx` HAS_COVER = true; kare 0 kapakla piksel piksel aynı.

## 2026-11-08 — final turu bulguları (11) kapandı (ses/metin değişmedi)
- Değişen kareler: 0–110 (kapak + S0 alt satır), 106–284 (S1 başlık), 437–685 (S3 üç leşli akış), 685–883 (S4 tek etiket), 883–1075 (S5 damga), 1075–1313 (S6 kartlar sözünde), 1313–1402 (S7 düzen). Kapak: "LYON DÖNDÜ" + "LOS ÖNDEYDİ +8.072"; kare 0 = kapak.
- `kontrol.py --on` 0 hata. goz_kontrol GEÇTİ; kapak değiştiği için `hazirla --final` tam turu ana oturumda yeniden açılacak.

## 2026-11-08 — ikinci final turu (10 bulgu) kapandı (ses/metin/kapak değişmedi)
- Değişen kareler: 0–110 (S0 başlık kelimede, altın kartı "Peki"ye kadar, KAYBETTİ? kelimede), 437–685 (Yunara kartı + ruh hapı kaydı, 3'lü akış boşluğu), 685–1075 (isim etiketleri 29 px, Baron/ejder pimi rengi kalıcı, LYON KAZANDI "kazanıyor"da), 1075–1313 (S6 başlık/kart kelimede), 1402–1478 (TAKİP ET "takip"te). Bütün başlıklarda kelime arası biraz açıldı.
- `kontrol.py --on` 0 hata; goz_kontrol GEÇTİ. Final turu: görüntü değiştiği için `hazirla --final --degisen` küçük tur ana oturumda.

## 2026-11-08 — üçüncü final turu (8 bulgu) kapandı, sadece ilgili sahneler
- Değişen kareler: 437–685 (S3: Yunara kartı harita içi sağ üst, sade 3'lü leş akışı), 810–883 (S4: LYON kesik çizgileri "iki"de), 883–1075 (S5: leş akışı satırı kaldırıldı), 1182–1313 (S6: seri kartı LOS solda 1-2). goz_kontrol GEÇTİ, `kontrol.py --on` 0 hata.

- Küçük tur #9/#11: S4 (kare 685–883) leş kartı ve Zest jetonu kaldırıldı; haritada sadece üsse dalan iki LYON ikonu. kontrol --on 0 hata.

- Küçük tur #12–14: S4–S5 başı (kare 838–895) iki LYON ikonu yan yana; S6 başı (kare 1075–1103) kart çerçeveleri ve maskot ilk karede. kontrol --on 0 hata.

## 2026-11-08 ~05:30 FİNAL HAZIR (kullanıcı izleyecek)
- 00_SONUC/video.mp4 + kapak.jpg, final turu ve kontrol --final 0 hata. Yükleme planlanmadı.

## 2026-11-08 13:4x — KULLANICI İZLEDİ: sorun yok
- Yükleme dosyaları yazıldı (başlık LOS 8 BİN ALTIN ÖNDEYDİ, NASIL KAYBETTİ? | Worlds 2026 #lol). Kullanıcı: paylaşım en sonda. Öneri 9 Kas 21:30, 3 platform, henüz planlanmadı.

## 2026-11-08 15:45 — 3 PLATFORMDA PLANLI (2026-11-09 21:30)
- YouTube zIgRn-aT2vo, API'de planlı (yayın anı kaydı `youtube.json`). Instagram + TikTok planlı ve ayrı okuma koşusuyla listede görüldü. Kullanıcı: "Bunların hepsini yüklemesini yapalım".
