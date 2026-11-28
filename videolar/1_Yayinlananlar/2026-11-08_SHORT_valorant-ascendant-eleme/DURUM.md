# DURUM — Valorant: Yücelik ile Türkiye elemesine girebilir misin? (Sidecutterr Short)

## 2026-11-08 — 480P RENDER BEKLİYOR (ana oturum alacak)
Yardımcı ajan hazırladı: araştırma → metin → Piper ses → kurgu → kendi kare kontrolü. Tam render alınmadı, goz_kontrol açılmadı.

### Veri (doğrulandı 2026-11-08, kaynaklar `notlar/kaynaklar.md`)
- Rütbenin resmî Türkçesi **Yücelik** (Riot tr-tr, 5 Kas duyurusu). Kendimiz çevirmedik.
- Riot 5 Kas: takımdaki herkes son 6 ayda en az Yücelik; son 30 günde hesap cezası yok; Vanguard kontrolü şart; oyuncu yayınında 2 dk gecikme (videoda yok).
- Türkiye sayfası (Riot, 15 Eki): 17 yaş; ilk 5'te en az 3 Türkiye ikametli, en fazla 2 yabancı; Eleme 1 10–13 Kas (kayıt 7 Kas'ta kapandı), Eleme 2 18–21 Kas (kayıt 11–15 Kas); her elemeden ilk 2 → playoff (8 takım, 25 Kas – 6 Ara, +4 davetli) → şampiyon EMEA Kickoff.
- Eleme 1 katılımcıları açıklanmadı (VLR/thespike TBD). 4 davetli için Riot duyurusu yok: Sheep Esports EF, PCIFIC, Fire Flux, Beşiktaş diyor → videoda isim YOK, sadece "+4 DAVETLİ".
- Karuseldeki "tek bilet / 100 bin $ / FUT-BBL partner" tarafı tekrar edilmedi.

### Metin (metin.txt)
0. Valorant'ta rütben Yücelik mi? O zaman Türkiye elemesine sen de girebilirsin.
1. Riot şartları açıkladı. Takımdaki herkes son 6 ayda en az Yücelik rütbesine çıkmış olmalı.
2. Yaş en az 17. Beş kişilik kadroda en az üç kişi Türkiye'de yaşamalı.
3. Son 30 günde hesaba ceza gelmemiş olacak, Vanguard kontrolü de şart.
4. Birinci elemenin kaydı kapandı, maçlar 10 Kasım'da. Kaçırdıysan ikinci eleme var, kayıt 11 ile 15 Kasım arasında.
5. Her elemeden ilk iki takım playoff'a çıkıyor, playoff şampiyonu da EMEA Kickoff'a gidiyor.
6. Sizin ekipte kaç kişi Yücelik? Yorumlara yazın.
7. Eleme sonuçlarını kaçırmamak için takip edin.

### Ses
- Piper `--hiz 1.2` + hizala + sessizlik: ses 34,2 sn, video ~35,7 sn (8 satır, 1,5 sn kapanış). `ses/PIPER_TEST.txt` var.
- piper_ses.py PRON'a eklendi: playoff'a/playoff, Kickoff'a/Kickoff, EMEA → "İmiya", Vanguard → "Vengard". kanal.json `ses.okunus`'a EMEA → "İmiya" eklendi. Okunuş kulakla dinlenmedi.
- Finalde (ElevenLabs) okunus.py'de bakılacak: "Kickoff'a", "Valorant'ta", "Vanguard", "playoff'a" (kontrol S3 uyarısı: kesme işaretli adlar).

### Kurgu (espor yayın paketi, `src/Short.tsx`, T1–BLG kalıbından)
Renk: Valorant kırmızısı + camgöbeği örtü, ajan görselleri bulanık Ken Burns; üst şerit VALORANT · VCT 2027 · TÜRKİYE + sahne çipi; maskot (Sidecutterr) sağ altta; HAS_COVER=false.
- S0 kanca: Yücelik 1 ikonu (ilk kareden) + "RÜTBEN YÜCELİK Mİ?" + Türk bayrağı "TÜRKİYE ELEMESİ / SEN DE GİREBİLİRSİN"
- S1 rütbe: "RIOT ŞARTLARI AÇIKLADI", 5 oyuncu kartına sırayla Yücelik ikonu, "SON 6 AY İÇİNDE · EN AZ YÜCELİK", damga YÜCELİK 1+
- S2 yaş/kadro: 17+ sayacı, 5 oyuncu (3'üne bayrak, 2'si SERBEST), "EN AZ 3 TÜRKİYE İKAMETLİ / EN FAZLA 2 YABANCI", damga
- S3 hesap: SON 30 GÜN sayacı + CEZA YOK ✓, kalkan çizimi + VANGUARD KONTROLÜ ŞART (Vanguard logosu değil, genel kalkan), damga HESAP TEMİZ OLMALI
- S4 takvim: 1. ELEME kayıt KAPANDI ✕, maçlar 10–13 Kasım; 2. ELEME kayıt 11–15 Kasım, maçlar 18–21 Kasım; damga KAYIT AÇILIYOR
- S5 yol haritası (Riot'un VCT sahnesi görseli): iki eleme → İLK 2 TAKIM → PLAYOFF (8 takım, 25 Kasım – 6 Aralık, +4 DAVETLİ) → ŞAMPİYON GİDİYOR · EMEA KICKOFF
- S6 soru: "SİZİN EKİPTE KAÇ KİŞİ YÜCELİK?" 5 oyuncu "?" + YORUMLARA YAZ
- S7 takip: özet kart (Yücelik 1+, 17+, 3 Türkiye, 2. eleme kaydı 11–15 Kasım) + TAKİP ET, maskot selam
- Müzik chatgpt_5 (30 sn) döngüde, 30. saniyede yumuşak kısılıp yeniden açılıyor (LISTE.md işlendi). Efektler recete.sfx (konuşma üstü ×0.5), çarpı sesi yok.
- Takım adı geçmediği için logo yok.

### Kontrol
- tsc temiz. `kontrol.py --on`: 30 madde, 0 hata, 2 uyarı (S3 kesme işaretli adlar: "EMEA Kickoff'a", "Valorant'ta" → finalde dinlet; S2 "sesi açık 4 klip": videoda klip yok, sadece ses/müzik/efekt; dinleyerek bakılmalı). 15 karelik sahne sayfalarına baktım. Kendi kare bakışım: S0'da "Mİ?" kartın arkasına düşüyordu, S5'te maskot "EMEA KICKOFF" yazısına biniyordu, S0'da maskot kart köşesine biniyordu, S4'te 2. eleme kartı ilk anda boştu → hepsi düzeltildi, karelerle yeniden bakıldı.

### Açık şüpheler / kullanıcıya
- Yücelik ikonu Riot görselinden küçük kırpıldı (kaynakta ~95 px, 5x büyütüldü): 480p'de iyi, 1080p'de hafif yumuşak olabilir. Daha büyük resmî ikon bulunamadı (topluluk siteleri kural gereği kullanılmadı).
- Video ~35,7 sn (hedef 20–35'in hemen üstü).
- Yayın en geç 10 Kas sabahı olmalı ("maçlar 10 Kasım'da", "kayıt açılıyor"); 15 Kas'tan sonra metin eskir. Eleme 2 kayıt tarihi yayından önce bir kez daha bakılmalı (resmî sayfada "daha sonra açılacak" notu da var).
- 4 davetlinin adı videoda yok (Riot açıklamadı); istenirse resmîleşince eklenebilir.

### Başlık önerileri (00_SONUC/baslik.txt)
1. `YÜCELİK MİSİN? TÜRKİYE ELEMESİ SANA AÇIK | Valorant #valorant #vct`
2. `VALORANT TÜRKİYE ELEMESİ: ŞARTLAR BELLİ | VCT 2027 #valorant`

### Sıradaki (ana oturum)
`render.py VIDEO --dikey --onizleme` → kontrol.py → goz_kontrol (KONTROL ajanı) → kullanıcıya test. Video notu `_sistem/bilgi/Videolar/` henüz açılmadı.

## 2026-11-08 — GÖZ KONTROLÜ DÜZELTMELERİ (yardımcı ajan; tam render YOK) — 480P RENDER BEKLİYOR
- 19 bulgu: 18 düzeltildi (kanıt kareli), 1 kabul (#9 ilk kare: finalde kapak ilk 0,13 sn; ayrıca ikon + Valorant logosu artık ilk karede). Açık bulgu yok. `kontrol.py --on`: 0 hata, 2 uyarı (S3 kesme işaretli adlar, S2 "4 klip": klip yok).
- Ses: satır aralarına 0,3 sn sessizlik eklendi (`calisma/satir_boslugu.py VIDEO 0.30`, sessizlik.py çıktısının üstüne; voice_pre_bosluk.mp3 / timeline_pre_bosluk.json yedek). Ses 35,2 sn, video 36,8 sn. **Finalde (ElevenLabs) sessizlik.py'den sonra bu betik yeniden çalıştırılmalı**, yoksa satır başları yine boş ekrana düşer.
- Geçiş: silme 8 kare (`WIPE = 4`, sahne başı = önceki satır sonu + 4 kare), ekranı tamamen kaplayan düz renk 1 kare; şerit rengi altın/kırmızı/camgöbeği, açtığı sahnenin renginden farklı, lacivert yok. Her satırın ilk kelimesinde yeni sahne açık (kare 123, 284, 416, 540, 746, 886, 980 bakıldı).
- Dev "TAKVİM" çerçeve yazısı kaldırıldı. S5 halka kaldırıldı, EMEA KICKOFF kartında 44 px kenar payı.
- Logolar (hepsi Riot resmî; `Kanal/varliklar/takim_logolari/KAYNAK.md`): Valorant logotipi (riotgames.com/en/press VALORANT Logos zip) üst şeritte ve kancada; Riot Games logosu (aynı sayfa, Riot Logos for Web) S1 hapında; "TURKIYE KICKOFF · VCT" rozeti S4'te, "BERLIN KICKOFF · VCT" rozeti S5'te (valorantesports.com Türkiye elemesi makalesinin görsellerinden kırpıldı). **Vanguard'ın resmî logosu bulunamadı** → kalkan/tik çizimi kaldırıldı, sadece "VANGUARD" yazısı + "KONTROLÜ ŞART" hapı.
- "CEZA YOK" tikinin yarım çizilme animasyonu kaldırıldı (tam tik pop ile gelir).
- Not: Berlin rozeti Riot'un kendi görselinde; EMEA Kickoff'un Berlin'de olduğu artık resmî (eskiden tek kaynaktı). Anlatımda Berlin geçmiyor.

## 2026-11-08 — KAPAK hazır (yardımcı ajan; tam render YOK)
- `00_SONUC/kapak.jpg` + `public/img/kapak.jpg`: düz Valorant kırmızısı grafik afiş, "RÜTBEN / YÜCELİK Mİ?" (Big Shoulders Display) + Yücelik ikonu + resmî Jett + şartlar plakası + "2. ELEME KAYDI 11–15 KASIM" + VCT Türkiye Kickoff rozeti. Pillow: `calisma/kapak/kapak.py`. Kaynak `00_SONUC/kapak_kaynak.txt`, 3:4 kontrol `00_SONUC/kapak_34_kontrol.txt`.
- `src/Short.tsx` HAS_COVER = true; `render.py --dikey --kare 0` kapakla piksel piksel aynı.

## 2026-11-08 — FİNAL GÖZ TURU DÜZELTMELERİ (yardımcı ajan; ses/metin aynı, render yok)
- 4 bulgu kapandı: takvimde maskot 36 px aşağı (2. ELEME kartına değmiyor); S1 "Riot şartları açıkladı" anında büyük Riot Games logosu + 5 kesik çizgili kadro iskeleti; alt boşlukta dev çerçeve yazı S0 "ELEME", S3 "HESAP", S6 "YORUM" (sol altta, hiçbir şeyin arkasında değil).
- `kontrol.py --on` 0 hata. Görüntü final turundan sonra değişti → bekçi `goz_kontrol.py VIDEO hazirla --final --degisen ...` ister (S0, S1, S3, S4, S6), sonra final render.

## 2026-11-08 — İKİNCİ FİNAL TURU DÜZELTMELERİ (yardımcı ajan; ses/metin/kapak aynı, render yok)
- 11 bulgu: 7 düzeltildi, 4 kabul (Vanguard logosu yok ×2; "maçlar 10 Kasım'da" ile ekrandaki 10–13 Kasım tutarlı; Berlin Kickoff rozeti Riot'un 2027 eleme makalesinden, doğrulandı ve kaldı).
- S0 başlık kelimeleri söz zamanında; S2 "TÜRKİYE'DE YAŞAMALI" ve S3 "HESAP TEMİZ OLMALI" damgaları kaldırıldı (S2 alta "KADRO" çerçeve yazısı); S1 kadro iskeleti ilk karede silüetli; S3 "HESABA" sözüyle geliyor.
- 2026-11-08 son tur #12: S1 öğeleri ilk karesinden tam opak (geçişte yarı saydam görünmüyor), kare 118–120 bakıldı.
- 2026-11-08 final turu: TAKİP ET düğmesi + pop 'takip' sözünde (S7, kare ~1001–1083), ŞARTLARI AÇIKLADI 'şartları' sözünde (S1, kare ~130–150).

## 2026-11-08 13:4x — KULLANICI İZLEDİ: sorun yok
- Yükleme dosyaları yazıldı (başlık YÜCELİK MİSİN? TÜRKİYE ELEMESİ SANA AÇIK | Valorant #vct). Eleme 2 kayıt 11–15 Kas Riot sayfasından doğrulandı (8 Kas; sayfada genel "daha sonra açılacak" notu da var).
- Kullanıcı: paylaşım en sonda, hepsi bitince. Öneri 9 Kas 18:30, 3 platform, henüz planlanmadı.

## 2026-11-08 15:45 — 3 PLATFORMDA PLANLI (2026-11-09 18:30)
- YouTube 43fguZZEmKw, API'de planlı (yayın anı kaydı `youtube.json`). Instagram + TikTok planlı ve ayrı okuma koşusuyla listede görüldü. Kullanıcı: "Bunların hepsini yüklemesini yapalım".
