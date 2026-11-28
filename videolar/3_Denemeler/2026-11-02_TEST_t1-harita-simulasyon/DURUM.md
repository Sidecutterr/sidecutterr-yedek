# DURUM — DENEME: harita simülasyonu (DK 1-0 T1, Worlds 2026 İsviçre 2. tur)

## 2026-11-02 (yardımcı ajan)
- Yeni anlatım tarzı denemesi: maç, Riot'un Sihirdar Vadisi haritası (Data Dragon 16.21.1 `map11.png`) üstünde Data Dragon şampiyon ikonlarıyla oynatılıyor. Yayına gitmez.
- Maç: gol.gg 83652, Dplus KIA–T1, Bo1, 41:31. Neden: T1 ~40 dk önde, Kadim Ejderha savaşında ace yiyip kaybediyor; dakika dakika olay + altın grafiği gol.gg'de tam; invenglobal + gosugamers akışı doğruluyor. Kaynaklar `notlar/kaynaklar.md`.
- Metin: 12 satır = 12 sahne. Piper 1.2 + hizala + sessizlik: ses 55,8 sn, video 57,3 sn (ilk taslak 68,9 sn idi, kısaltıldı).
- Kurgu `src/Short.tsx` (şablon: 2026-11-02_SHORT_worlds-hle-elendi, espor yayın paketi; eski Short.tsx `calisma/sablon_yedek/`). Her şey OYUN SAATİNE bağlı: sahne başına saat anahtarları (kelime → oyun saniyesi); leş sayacı, ejder/Baron sayısı, altın farkı, ikon konumları, X'ler ve vuruş çizgileri gol.gg zaman çizelgesinden hesaplanıyor.
- Konumu kaynakta olmayan anlar (3:19 nehir kavgası, 24:25 Career, 32:18 Siwoo) genel bölgede gösteriliyor, anlatım yer söylemiyor. Canavar ikonu yok: çukurlarda yazılı etiket (BARON, EJDER, KADİM EJDERHA).
- Haritanın siyah orman duvarları "lighten" ile orta tona çekildi (göz kontrolü #12/#13, "ne karanlık ne bembeyaz").
- Müzik chatgpt_1 (LISTE.md'ye yazıldı). Efekt: arena coşkusu kütüphaneden (ace anı), yeni kredi yok.
- Okunuş: kanal.json `ses.okunus` + piper_ses.py PRON'a DK, ShowMaker, Smash, Lucid, Career, Siwoo, Oner, K'Sante eklendi (ElevenLabs'te henüz denenmedi).
- Göz kontrolü (ayrı KONTROL ajanı): 20 bulgu → hepsi düzeltildi, kanıt kareleri `cikti/kare_*.png`. Rapor GEÇTİ.
- 480p test: `cikti/onizleme.mp4` (57,3 sn). kontrol.py: 34 madde, 0 hata, 2 uyarı (kesme işaretli adlar, sfx sesleri).
- Sırada: kullanıcı izler → tarz beğenilirse karar: bu formatla final mi, başka maç mı.

## 2026-11-02 ~20:40 — Kullanıcı izledi ("güzel olmuş, fena değil, güzel bir anlatım") — SORULARI (yeni konuşmada cevaplanacak, şimdi cevap istemedi)
- İkonların konumu neye göre? Karakterler o an gerçekten orada mıydı, yoksa öldükleri yer mi? Hareket gerçek veriden mi, tahmin mi? (gol.gg'de konum verisi var mı, hangi kısım tahmin — dürüstçe ayır.)
- Öldürme/ejder/Baron/altın bilgileri tam olarak nereden alındı? (kaynaklar.md'yi göster.)
- Kalabalık savaş sahnesine nereden baksın (saniyesi)?
- Haritanın soluk olmasının sebebi (kurala göre orta tona çekildi) — anlatım için mi?
- İstek/fikir: "+2.200 altın" gibi farkın yanında takımların toplam altınları da biliniyorsa gösterilsin.

## 2026-11-02 — Sorular cevaplandı (koddan + kaynaklar.md)
- Konum: gol.gg'de konum verisi YOK. Zaman, leş (kim kimi), ejder/Baron, kule, dakikalık altın farkı = gerçek veri. İkonların yerleri elle konmuş durak noktaları (src/Short.tsx CFG): Baron/ejder çukuru, koridor, kule, üs sabit yerler + haberdeki anlatım ("alta yüklendi", "orta koridorda yakaladı") → yaklaşık doğru. Tamamen tahmin: 3:19 nehir kavgasının yeri, 24:25 Career, 32:18 Siwoo, sahne arası yürüyüşler.
- Kadim Ejderha savaşı videoda ~40,1–44,5 sn (leşler 41,6–44,0); oyundaki 18 sn ~4 sn'ye sıkışık.
- Harita: Riot'un map11.png'sinde orman duvarları simsiyah → "lighten" ile orta tona çekildi; ayrıca giriş/bağlam/soru sahnelerinde (0, 1, 10) yazı okunsun diye ekstra karartma var.
- Toplam altın: sadece maç sonu biliniyor (DK 84,3k – T1 79,3k); dakikalık toplam için gol.gg grafiğine bakılmalı.

## 2026-11-02 ~21:30 — Kullanıcı: "harita normal renklerine dön, altın yüklenirse güzel olur, bu tarzı beğendim"
- Harita Riot'un kendi renkleriyle (lighten + slate kaldırıldı); sadece yazı kartlı sahnelerde (0, 1, 10) karartma kaldı.
- Toplam altın: gol.gg page-timeline `golddatas` (oyuncu başı dakikalık altın) toplandı → TOTAL dizisi (Short.tsx). DK − T1 farkı eski GOLD dizisiyle birebir, son 84.273 – 79.327. Skor şeridinde her takımın altında "xx,x BİN ALTIN"; şerit 1338–1450.
- 480p: cikti/onizleme.mp4 (--aralik 0:00-0:49), kontrol.py 34 madde 0 hata 2 uyarı; goz_kontrol duzeltme #21.
- Açık not: tarih. gol.gg 2026-10-24, invenglobal "25 Ekim (KST)". TR saatiyle 24 Ekim akşamı mı 25 gece mi doğrulanmadı (Liquipedia 403). Final yapılırsa doğrula ya da tarihi metinden çıkar.
- Kullanıcı tarzı beğendi, "ona göre ekleyelim" dedi → kurgu_lol.md'ye "harita simülasyonu" kalıbı olarak eklenecekse kapsam soruldu (K-280).

## 2026-11-02 ~22:00 — Tarih doğrulandı, kalıp karta yazıldı
- Maç 24 Ekim 23:15 UTC (Sofascore) = TR 25 Ekim 02:15; invenglobal "25 Ekim KST" ile uyumlu. metin.txt satır 1 + Short.tsx KHead "25 EKİM" düzeltildi; mevcut onizleme.mp4 sesi hâlâ "yirmi dört" (deneme, yayına gitmez; yeniden seslendirmede düzelir).
- Kullanıcı: Motha'ya taşınacak bir şey yok; Worlds'ün son maçlarında bu tarz yapılacak → kurgu_lol.md "harita simülasyonu" bölümü.
