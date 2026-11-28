# DURUM — BLG–HLE harita simülasyonu Short — 480p PİPER TEST HAZIR
Şablon: `2_Hazirlananlar/2026-11-02_SHORT_t1-kadim-ejderha` (kopyalandı, şablona dokunulmadı). Kalıp: kurgu_lol.md "harita simülasyonu". Yayın hedefi: 5 Kasım (DK–BLG çeyrek finalinden önce; maç TR 6 Kas 01:00). Gün/saat henüz sorulmadı.

## 2026-11-03 — ne yapıldı
- Kopya temizlendi (T1'e ait 00_SONUC, calisma/kapak, normal_ses_yedek, piper_yedek, goz_kontrol*, kontrol*, kullanici_onayi.txt, cikti, ses, public/voice*, timeline*, kapak.png, elevenlabs_metni.txt, eski ikonlar → Geri Dönüşüm Kutusu).
- Veri: gol.gg 83692 page-game + page-timeline (37 leş, 7 ejder, 1 Baron, kuleler, golddatas). Kaynaklar ve saatler: `notlar/kaynaklar.md`.
- **Yeni bulgu:** gol.gg zaman çizelgesinde her leşin mini harita noktası var (`point_N` left/top, 512×512, map11.png ile aynı yön; kontrol edildi). Kavgalar artık gol.gg'nin gösterdiği yerde; ikonlar üst üste binmesin diye biraz açıldı. Kule yerleri yaklaşık (kule olaylarında konum yok). kurgu_lol.md'deki "gol.gg'de konum verisi yok" satırı güncellenmeli → kullanıcıya sorulacak (kural sadece istenince).
- Metin: `metin.txt` 12 satır (aşağıda). Okunuş: kanal.json `ses.okunus`a BLG'nin, Xun'un, Knight'ın, Knight, Viper eklendi; Piper testi için `_sistem/araclar/piper_ses.py` PRON'a BLG/HLE/Xun/Knight/Viper/MSI/Orianna eklendi.
- Ses: Piper --hiz 1.2 → hizala → sessizlik (Shorts sıkı ayar): ses 56,7 sn, video **58,3 sn** (60 altı).
- Kurgu: `src/Short.tsx` (CH, KILLS, DRAGONS, BARONS, GOLD, TOTAL, END=2511, 10 harita sahnesi CFG). Yeni: sahnede birden çok ejder halkası, `places` (kule/inhibitör etiketi yıkan takımın renginde), `killTo` (5. dk sahnesinde 8:52'deki ilgisiz leş gösterilmesin), `hidePits` (son kavgada EJDER etiketi isimlerin altında kalmasın), Lee Sin/Orianna ulti kartları (Data Dragon spell ikonu + tr_TR adı), altın grafiği çizgisi öne geçen takımın renginde. Elenen HLE logosuna çarpı + "ELENDİ"/"KAYBETTİ" logonun dışında (G36), sadece sonuç sahnelerinde (maç simülasyonunda değil).
- Görseller: Data Dragon 16.21.1 (map11, 10 şampiyon ikonu, Corki/Orianna splash, LeeSinR, OrianaDetonateCommand); logolar blg.png, hle.svg, dk.svg.
- Ses efektleri şablondaki yeni kurala göre: kalem/çarpı sesi YOK; seyirci efekti (elevenlabs_arena_coskusu_1) Knight anında, konuşurken 0.04, arada 0.06; ding (ejder/Baron), vurgu (kanca, ace, nexus), geçiş. Müzik: gemini_1 (LISTE.md'ye yazıldı).
- Göz kontrolü: KONTROL ajanı (Opus) 20 bulgu → hepsi düzeltildi, kanıt kareleriyle kapandı; ayrıca kendi kare özetimde boş başlık satırları (sahne 3, 7, 8) düzeltildi (#21). goz_kontrol: GEÇTİ.
- 480p test: `cikti/onizleme.mp4` (480×854, 58,3 sn). kontrol.py: 35 madde, 0 hata, 2 uyarı (S3 kesme işaretli adlar → ElevenLabs'te dinletilecek; S2 sesli efekt dosyaları → dinleyerek doğrula). S9 efekt bastırma maddesi geçti.

## Metin
1. HLE bu maçta beş bin altın öndeydi ve BLG'nin üssüne girmişti. Peki bu maçı nasıl kaybetti?
2. İsviçre aşamasının son turu, bir Kasım. MSI finalinin rövanşı ve kaybeden eleniyor.
3. Beşinci dakikada ilk kanı Xun alıyor, ama ilk iki ejderi HLE topluyor.
4. On altıncı dakikada ortadaki savaşı HLE kazanıyor ve ilk kuleyi yıkıyor.
5. BLG ise ejder topluyor. Otuzuncu dakikada üçüncüsü geliyor, ruha bir ejder kaldı.
6. Ama HLE bırakmıyor. Sıradaki ejderi kendisi alıp ruhu engelliyor, ardından Baronu da alıyor.
7. Baronla BLG'nin üssüne giriyorlar. Fark beş bin iki yüz altın.
8. Kırkıncı dakikada ejder yine doğuyor. Xun alıyor ve BLG ejder ruhunu kapıyor.
9. Hemen ardından Xun'un ultisi ve Knight'ın Orianna ultisi HLE'yi dağıtıyor. Knight dört saniyede dört leş alıyor, beşinciyi Viper indiriyor.
10. BLG oradan direkt üsse yürüyor ve maç kırk iki dakikaya varmadan bitiyor.
11. BLG ikinci oyunu da alıp HLE'yi eledi. Çeyrek finalde rakibi DK. Sizce kim kazanır? Yorumlara yazın.
12. Takip etmeyi unutmayın.

## Açık sorular (kullanıcıya)
- Metin ve görüntü onayı (test izlenecek).
- Son kavga 41:04'te Gumayusi'nin Bin'i indirmesiyle başlıyor; leş şeridinde bu görünüyor, anlatımda yok (gerçek veri, bilerek bırakıldı).
- "MSI kazanıp aynı yıl Worlds eleme turuna kalamayan ilk takım" bilgisi iki kaynakta var (gosugamers + team-aaa) ama metne konmadı (süre). İstenirse 11. satıra eklenebilir (~2 sn).
- Çeyrek final tarihi sadece ekranda (6 KASIM · 01:00); anlatımda yok (süre için çıkarıldı).
- kurgu_lol.md'deki "gol.gg'de konum verisi yok" cümlesi güncellensin mi?
- Final: ElevenLabs (upbeat sürüm mü, normal mi — T1 videosunda upbeat beğenilmişti), kapak, başlık, yayın saati (5 Kasım) — onaydan sonra.

## Sırada
Kullanıcı izler → geri bildirim → onaylarsa ElevenLabs 1.2 + 1080p30 + kapak (HAS_COVER=true) + yayın bilgileri → 5 Kasım planlı yükleme (gün/saat sorulacak).

## 2026-11-03 ~05:00 — ONAY alındı, final yarıda (kullanıcı: "şu an render yapma")
- Kullanıcı testi izledi: "gayet güzel", "onaylıyorum, uygun saatlere planlayalım" (calisma/kullanici_onayi.txt). Ses tonu upbeat (kanal.json), MSI bilgisi EKLENMEDİ (cevap gelmedi, süre).
- ElevenLabs 1.2 alındı (540 kredi), Piper yedeği calisma/piper_yedek/. hizala + sessizlik: ses 61,8 sn (video ~63 sn; kullanıcı 62–63 sn'ye "sorun değil" demişti).
- Göz kontrolü (Opus): zamanlama yeni seste doğru; #2 YORUMLARA YAZ wf(14)→wf(12), #3 İLK İKİ EJDER wf(10)→wf(9) düzeltildi; #4, #5 testte izlenip onaylandığı için kabul; #1/#6 kapak eklendi → GEÇTİ.
- Kapak 1 (calisma/kapak/k1.png, public/kapak.png, 00_SONUC/kapak.jpg, HAS_COVER=true): chatgpt.com altın dağı + Orianna şok dalgası, Gumayusi/Knight Flickr kartları. Kullanıcı: "kapaklar güzel ama arka plan daha çok League of Legends'la alakalı olmalı" → ARKA PLAN DEĞİŞECEK: Sihirdar Vadisi üssü/kuleleri net, maçın gerçek şampiyonları (Orianna/Lee Sin vs Cassiopeia/Jarvan IV/Corki), splash refleri calisma/kapak/ref/ (Data Dragon). Kartlar + başlık + şerit aynı kalır (birlestir.py sahne dosyasını değiştir).
- Final render (1080p) başlatılmıştı, kullanıcı isteğiyle DURDURULDU; 00_SONUC/video.mp4 YOK.
- Yayın bilgileri yazıldı: baslik.txt (+ baslik_secenekleri.txt 4 seçenek), aciklama.txt (test sırası: açıklama VAR, etiket YOK), instagram.txt, kategori kisiler. Öneri yayın: 5 Kas 18:30 YT+IG+TikTok.

## Sırada
Kullanıcı "render olur" deyince: yeni arka plan (chatgpt.com) → birlestir.py → kapak kontrol → goz_kontrol duzeltme kaydı → render.py --dikey (tam final) → kontrol.py --final → göz kontrolü kare özeti → kullanıcıya gönder → beğenirse planla (5 Kas 18:30 önerisi; gün/saat teyit) → Studio Shorts kapağı.
## 2026-11-03 ~05:10 — FİNAL HAZIR, kullanıcıya gönderildi
- Kapak 2 (LoL üssü + maçın şampiyonları, k2.png) videoda; göz kontrolü #7 düzeltme kaydı GEÇTİ.
- render.py --dikey → 00_SONUC/video.mp4 (1080p30, 63,3 sn, 1898 kare, -14 LUFS); telefon: cikti/telefon_720p.mp4.
- kontrol.py --final: 40 madde, 0 hata, 5 uyarı (S3 kesme işaretli adlar, S2 klip sesi, S9 vurgu efekti 0:21.6 / 0:48.5 / 0:52.3 — dinleyerek doğrulanacak).
- Sırada: kullanıcı izler → beğenirse başlık seçimi + planlama (öneri 5 Kas 18:30 YT+IG+TikTok) → Studio Shorts kapağı.

## 2026-11-03 ~05:25 — PLANLANDI (her yerde 5 Kas 18:30 TR)
- Kullanıcı: 'Güzel olmuş, bilgisayarı kapatacağım, son tur bu videoyu yükleyelim' → başlık önerilen 1. seçenek.
- YouTube: https://youtu.be/hxuxV52VyQ0 (planlı, kapak API + Studio 'videodan seç' ilk kare, doğrulandı). Açıklama VAR, etiket YOK (test satırı eklendi).
- Instagram: Chrome 'İçeriği planla' 5 Kas 18:30, scheduled_content'te görüldü (00_SONUC/instagram.json).
- TikTok: Studio 'Planla' 5 Kas 18:30 GMT+3, içerik listesinde görüldü (00_SONUC/tiktok.json). Parçalar Geri Dönüşüm Kutusu'nda.
- Kalan: yayından sonra ilgili video gerekmez (tek Short); sonuçlar haftalık analizde. Açık sorular: kurgu_lol 'gol.gg konum yok' satırı, MSI bilgisi (eklenmedi).
