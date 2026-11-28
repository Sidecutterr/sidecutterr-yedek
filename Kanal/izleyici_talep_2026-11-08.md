# Sidecutterr — izleyici ne istiyor? (2026-11-08)

Kullanıcının isteği (2026-11-08): "İnsanlar ne istiyor, merak uyandıran ne, Türkiye'de insanlar ne soruyor, nasıl videolar istiyorlar; bizim kanalımızda da var mı, başka kanallarda da bakalım."

**Yöntem:** YouTube Data API (sadece okuma, ücretsiz). 21 kanalın son 30 günü taraması (18'i Türkçe), her kanalın kendi medyanına göre en iyi 3 videosunun yorumları (100'er) + seçilmiş 8 videonun yorumları (150'şer). Kendi kanalımızın 77 videosunun bütün yorumları (Shorts dahil). YouTube arama önerileri (suggestqueries, `ds=yt&hl=tr&gl=tr`, 86 tohum). Yorumların toplamı: 2.135'i Türkçe rakip yorumu (İngilizce kanallar ayrı sayıldı), 440'ı bizim. Kullanıcı adı alınmadı. "Oran" = izlenme / kanalın son 30 olgun videosunun medyanı (aynı tür).
**Dikkat:** tema sayıları anahtar kelimeyle sayıldı, yaklaşık; bir yorum birden çok temaya girebilir. Rakip videolarındaki iddialar (ör. "neden Worlds'e gidemiyoruz") bizim tarafımızdan doğrulanmadı; konu sinyali, bilgi kaynağı değil.

## 0. En güçlü 5 bulgu
1. **Türk izleyiciyi en çok "Türk + tartışma" konuşturuyor.** Closer "NEDEN WORLDS'E GİDEMİYORUZ?" 477.700 izlenme (6,4x), 164 yorumun neredeyse hepsi ekonomi/TCL/Riot tartışması. 203 aboneli Ulascs'ın "XANTARES GERÇEKTEN BİTTİ Mİ?" 125.724 (54x). Hitbox'ın "BrokenBlade: Almanya yerine Türkiye'yi seçen Avrupa şampiyonu" 95.234 (13x); yorum: "broken bladenin Türk olduğu çoğu kişinin bildiğini sanmam" (62 beğeni).
2. **LoL kanallarında en büyük vuruşlar oyun değil, "karşılaştırma" ve "pratik ayar" Shorts'u.** Closer "CS Mi LoL Mü Daha Zor?" 933.382 (12,5x, 635 yorum), "Bu Oyun Bu Şekilde Oynanmaz" (27 inç monitör) 709.044 (9,5x); monitör yorumu 584 beğeni. Arama önerileri de aynı: "lol mü valorant mı", "lol mü dota mı", "lol en iyi ayarlar", "valorant en iyi crosshair".
3. **Arama talebinin büyük kısmı "ne zaman gelecek?" ve "yeni başlayan".** "lol urf ne zaman gelecek 2026", "lol classic ne zaman gelecek", "lol mmorpg ne zaman çıkacak", "lol sezon ne zaman bitiyor", "valorant mobile ne zaman türkiye'ye gelecek"; "lol nasıl oynanır yeni başlayanlar için", "lol hangi şampiyonu mainlemeliyim", "lol tier list türkçe", "tft comps türkçe".
4. **Yapay zekâ izi fark ediliyor.** Bizde 2 yorum görsellerin yapay zekâ ile yapılıp yapılmadığını ve "kaç token" tuttuğunu soruyor (soru, eleştiri değil). Hitbox'ta (aynı hikâye formatı) açık eleştiri: "Yalvarırım emek verin herşeyi yapay zekaya yaptırmayın", "bu kadar duygusal anlattırmana gerek yok claude a". Metin insan sesi gibi kalmalı, abartılı duygu sözü yazılmamalı.
5. **Bizim kanalda yorum az ve isteksiz.** 34 Riot videosu (Eylül 2026'dan beri) 39.252 izlenme, 31 yorum (440 yorumun 414'ü eski Knight Online videolarında). Oran (~1 yorum / 1.270 izlenme) rakiplerden kötü değil; sorun izlenmenin düşük olması ve soru sormamamız. Yorumların konusu nerf tartışması ve "Bitti mi?" başlığının abartısına itiraz; açık video isteği yok.

## 1. İnsanlar ne soruyor, ne istiyor (Türkçe rakip yorumları, 2.135 yorum)

| Tema | Yorum (yaklaşık) | Ne istiyorlar | Örnek (kısa, kullanıcı adı yok) |
|---|---|---|---|
| Faker / T1 | 79 | Faker'ın neden "en iyi" olduğu, parayı reddetmesi, 7. kupa | "Yıllık 20 milyon doları reddetmek her babayiğidin harcı değil" (112 beğeni) · "fakerı en iyi yapan şey yeteneği değil bilgisi" (50) |
| Nasıl / neden (açıklama) | 74 | Maçta ya da oyunda gördüğü şeyin nedeni | "zerinin neden kill ve cs diffe rağmen gold ya eşit ya da altta olduğunu anlatabilir mi" · "garen ultisini erkenden atmasının mantıklı bir sebebi var mı" · "Arkadaşlar GNG neden oynamıyor?" |
| Monitör / ayar / donanım | 68 | Hangi ekran, hangi ayar, mesafe | "27 inç monitörle oynuyorum… odağım…" (584) · "Abi 40 inç sorun çıkarır mı" |
| Türk oyuncu / Türk takımı / Türkiye | 53 | Türk oyuncuyu dünyada görmek, neden başarısız olduğumuz | "gelmiş geçmiş en iyi Türk toplaner" (94) · "Closer'dan sonra diğer bir gurur kaynağımız" |
| Karşılaştırma (X mi Y mi) | 48 | Hangi oyun daha zor, hangi oyuncu daha iyi | "Genel olarak lol daha geniş bir oyun ama tier 1 sahne için cs çok daha karmaşık" |
| Nerf / buff / denge | 34 | Yeni çıkan şey ne zaman nerf yer | "Abi çok op yaa gelmeden nerf yiyecek" (126) · "nerf ne zaman gelir onu da söyleseydiniz bari" |
| Video / devam / seri isteği | 29 | Aynı türün devamı | "bu tarz videoların devamı gelsin lütfen" · "Şu tarzda lynxcerez, closer, zeitnot gibi başka oyuncuları da anlattığın videolar olsa" |
| Oyuncu formu / "bitti mi" | 24 | Yıldız oyuncu bitti mi, yaşlandı mı | "Yaşlandı kanka refleksler gidiyor" (83) · "Seni yaşlandı diye eleştirenlere harika bir cevap verdin" (137) |
| Build / eşya / rün / komp | 23 | Meta dışı komp, build mantığı | "ara ara böyle meta dışı kompları… atabilir misin" (TFT) · "bu yamada 2 cost reroll pek oynanabilir comp yok" |
| Bug / yasak / hata | 19 | Garip anlar, hatalar | Closer Elise bug'ı 411 B izlenme |
| Ne zaman gelir (tarih) | 9 | Mod/ajan/turnuva tarihi | "urf ne zaman geliyor" · "Majör ne zaman?" · Hush: "ne zaman gelir tahminen?" |
| Başlık/SEO isteği | 1 (32 beğeni) | Başlıkta turnuva adı ve yıl | "Video adında turnuva adı ve yılı belirtirseniz daha iyi olabilir… yıllar sonra" |

Başka gözlemler:
- **Clickbait cezası:** Ulascs "AURORA 24 SAATTE DAĞILDI!" 98 B izlendi ama en üst yorum "böyle başlık mı atılır resmen clickbait bu" (99 beğeni). Abartı başlık izlenme getiriyor, güveni yiyor.
- **Uzun maç/yayın videosunda** yorumlar içerikten çok yayıncıya (Zeitnot'un tavrı, editör hatası, donuk görüntü) dair; uzun videoda kalite hatası anında yakalanıyor.
- **Valorant:** yeni ajan Hush'ta sorular mekanik: "ultide ateş edebiliyorlar mı", "duvar arkası spike alabiliyor mu", "5 özelliği var nasıl oluyor" → ajan tanıtımında "ne yapar, neye karşı iyi" kısa cevapları isteniyor.
- **TFT (HolyThoth):** izleyici hep 1. olan oyundan sıkılıyor, "meta dışı" ve riskli komp istiyor; yama hakkında "bu yamada roller bozuk" şikâyeti.

## 2. Bizim kanaldaki yorumlar (@sidecutterr)

Toplam 77 video, 440 yorum. **414'ü 2023–2024 Knight Online videolarında** (kanalın eski kitlesi; Riot içeriğine taşınmadı). Riot dönemi (Eylül 2026–bugün): 34 video, 39.252 izlenme, 402 beğeni, 31 yorum (23'ü okunabildi, gerisi yanıt).

| Ne | Video | Yorum (özet/kısa alıntı) |
|---|---|---|
| En çok yorum alan | DLSS5 ile LoL (3.803 izl., 8 yorum) | Bölünmüş: "Bence daha karanlık ve iyi duruyor" / "GÖZLERİM ACIYO". Bir soru: "nasıl yaptın". Tartışma çıkaran görsel merak yorum getiriyor. |
| Beğeni | 26.19 listeleri | "Söylediğin için teşekkürler", "Ellerine emeğine sağlık abone oldum takipteyim" → yama listesi işe yarar bulunuyor. |
| Eleştiri: başlık abartısı | Lee Sin'i Bitirdiler mi? / Caitlyn Bitti mi? | "bu nerf mü şimdi😂" · "1600 vuruyorsa 1400 vurur artık aman ne iyi 😂" → "Bitti mi?" küçük nerfte inandırıcı değil. |
| Eleştiri: başlık yazımı | DLSS5 | "neden sizce'nin s'si büyük çok merak ettim" |
| Denge görüşü (yorum yazdıran şey) | 26.20 / 26.22 | "ksante'nin daha fazla nerf yemesi lazım", "Noc ağır nerf", "Mel, bok oldu", "Ya Thresh ile ne derdiniz var acaba?!", Locke: "her oyun istisnasız banlıyorum" |
| Yapay zekâ merakı | T1 18 saniye, 26.22 güçlenen | "Mapdeki görselleri full Ai ile mi oluşturdun" · "görsellerin tamamını kaç token'a yaptırdın" |
| Faker/T1 duygusu | "Tarihte hiçbir takım" | "Faker dedem bu sezon iyi değil… Bu sene zor, çok zor." |
| Video isteği | — | Yok. |

**Sonuç:** İnsanlar bize "bilgi verdiğin için" teşekkür ediyor ama konuşmuyor. Yorum yazdıran iki şey var: (a) kendi şampiyonu hakkında görüş ("main'in listede mi?" sorusu buna oturur), (b) tartışma çıkaran görsel/iddia. Worlds önizleme ve maç sonrası Shorts'larında sıfır yorum.

## 3. Rakiplerde viral olanlar (son 30 gün, Türkçe kanallar)

| Kanal (abone) | Başlık | İzlenme | Oran | Neden tuttu (tek satır) |
|---|---|---|---|---|
| Hitbox TR (3,2 B) | Elraenn: 16 ay sonra yanlışlıkla açılan yayın | 2.317.025 | 315x | Çok tanınan yayıncı + insani dram (önceki raporda incelendi) |
| Closer (260 B) | CS Mi LoL Mü Daha Zor? | 933.382 | 12,5x | İki kitleyi kavga ettiren karşılaştırma; 635 yorum |
| Ruffi CS2 (26,9 B) | CS2'NİN EN ZEKİ HAREKETLERİNDEN BİRİ YAPILDI: WICADIA! | 761.163 | 7,1x | Türk oyuncu + tek zekice an; "en zekisi mi?" itirazı da yorum getiriyor |
| Closer | Bu Oyun Bu Şekilde Oynanmaz (monitör) | 709.044 | 9,5x | Herkesin evindeki şeye dokunan pratik iddia (27 inç) |
| Hitbox TR | PUBG: Steam'in kırılamayan rekoru | 554.729 | 75x | Dev sayı + nostalji |
| Closer | NEDEN WORLDS'E GİDEMİYORUZ? | 477.700 | 6,4x | "Biz" dili + Türk LoL'ün yarası; tartışma yorumları |
| Closer | YASAKLANAN ELISE BUG'I | 411.464 | 5,5x | "Yasaklanan" kelimesi + gizli bilgi hissi |
| Ruffi CS2 | XANTARESPEEK: dünyanın en iyi 2 oyuncusunu şaşırtmak | 383.922 | 3,6x | Türk oyuncunun adıyla anılan hareket |
| Closer | Bu Adamlar İnsan Değil | 337.251 | 4,5x | Worlds'ten tek inanılmaz an, 33 sn |
| Hitbox TR | Faker'ın hikâyesi: 50 metrekarelik evden 6 dünya şampiyonluğuna | 302.650 | 41x | Faker adı + Worlds dönemi |
| Ruffi CS2 | CS2'YE … YENİ OYUN MODU! | 208.908 | 1,9x | Güncelleme haberi aynı gün |
| Casping (80 B) | Camp Yiyen Yasuo Maçı Nasıl Taşır | 197.430 | 5,9x | Tanıdık acı ("ormancı camp yiyor") + nasıl çevrilir |
| VALORANT Türkiye (203 B) | YÜKSEL VE DÜŞ // Hush Ajan Tanıtımı | 178.215 | 16x | Yeni ajan; yorumlar mekanik soru dolu |
| Aurora CS2 (82 B) | WOXIC İMKANSIZ ACE | 163.171 | 3,8x | Türk oyuncu, 32 sn tek an |
| Hitbox TR | Uzi: Faker'ı dünya şampiyonasında hiç yenemeyen efsane | 132.477 | 18x | Başlıkta Faker adı taşıyor; "Şimdi ne iş yapıyor?" sorusu |
| Ulascs (203) | XANTARES GERÇEKTEN BİTTİ Mİ? 😳 | 125.724 | 54x | Soru başlığı + Türk oyuncu kaygısı, küçük kanalı uçurdu |
| VALORANT Türkiye | POV: Spike'sın! | 114.586 | 10x | Komik bakış açısı; "part 2 gelsin" |
| NS CS2 (59,5 B) | Yayıncıların XANTARES & woxic'in ESL'de … anlarına tepkisi | 99.204 | 3,2x | Türk oyuncu + yayıncı tepkisi derlemesi; "bu serinin devamı gelsin" |
| Hitbox TR | BrokenBlade: Almanya yerine Türkiye'yi seçen Avrupa şampiyonu | 95.234 | 13x | Bilinmeyen Türk bağı + gurur |
| 2COx1NUT (2,3 B) | Alfajer FNATIC'ten Ayrıldı! … VCT 2027 Transfer Dönemi Özeti | 27.140 | 15x | Türk oyuncu transferi, 15 dk özet (uzun video da çalışıyor) |
| Telch (17,7 B) | DİVA TARZI DİVE DODGE | 20.540 | 10x | Komik oynanış anı, 21 sn |

Yabancı karşılaştırma (İngilizce, Türk kitleye de düşüyor): Vandiril "WE FINALLY GOT A BUG AT WORLDS?!" 2,2 M (7,4x); "League Bans are getting SCARY..." 1,5 M, 5.190 yorum. Bug ve ban konuları dünyada da en çok konuşulan.
Zayıflar: LoL Türkiye resmî kanalı (439 B abone) medyan 3,9 B; kostüm/etkinlik tanıtımları 1–4 B. Naru'nun Worlds izleme yayınları 0,3x. Resmî tanıtım ve uzun izleme yayını Shorts kitlesini çekmiyor.

## 4. Arama talebi (YouTube TR öneri kutusu, 8 Kasım)

- **Ne zaman?** lol urf ne zaman gelecek 2026 · lol classic ne zaman gelecek · lol mmorpg ne zaman çıkacak · lol 2 ne zaman çıkacak · lol sezon ne zaman bitiyor · lol ligler ne zaman sıfırlanıyor 2026 · lol locke ne zaman gelecek · valorant mobile ne zaman türkiye'ye gelecek · valorant ranklar ne zaman sıfırlanacak · cs2 güncelleme ne zaman
- **Yeni başlayan / gelişme:** lol nasıl oynanır yeni başlayanlar için · lol nasıl rank atlanır · lol elo hellden nasıl çıkılır · lol hangi şampiyonu mainlemeliyim · lol en kolay karakterler / en kolay lig atlatan herolar · valorant nasıl rank atlanır · cs2 nasıl peek atılır · tft nasıl oynanır set 18
- **Ayarlar:** lol en iyi ayarlar · lol en iyi renk ayarları · valorant en iyi crosshair / grafik / çözünürlük · cs2 yeni crosshair
- **Liste:** lol tier list türkçe · lol en iyi support / adc / jungle · lol en zor şampiyonlar · valorant ajan tier list · en iyi orman karakterleri lol
- **TFT:** tft comps türkçe · tft meta türkçe · tft en iyi komp · tft set 18 öğretici / türkçe / rehber · tft yeni meta en iyi komp
- **Worlds / espor:** worlds 2026 final · worlds 2026 çeyrek final · worlds 2026 pickems · worlds final çerez · t1 vs kc / t1 vs hle / t1 vs blg · lol bugs in pro play · faker neden en iyisi · faker neden kostüm kullanmıyor
- **Türk:** lol türkiye serveri rezaleti · lol türkiye milli takım · türk lol e sporcular · broken blade türkçe · türk valorant oyuncuları · valorant türk ajan · cs2 türkiye turnuva · major cs2 aurora · xantares komik anlar
- **Karşılaştırma:** lol mü dota mı · lol mü valorant mı · lol mü satranç mı · lol mü mobile legends mi
- **Hikâye/evren:** lol karakter hikayeleri · lol hikayeye göre en güçlü · valorant ajan hikayeleri · arcane anlatıyor
- **Yeni içerik:** mel rework 2026 · hush valorant nasıl oynanır · lol yeni şampiyon · lol yama notları

Not: TFT'de güncel set 18 (kasa: `Konular/TFT.md`); öneride "set 19" de çıkıyor, yeni set duyurusu var mı **doğrulanmadı**.

## 5. Öneriler (büyüme denemesine bağlı)

Tür kodları `buyume_deneme_2026-11.md` "Denenecekler" listesinden: [1] espor tek şok an · [2] seri adları · [3] kimlik soruları · [4] Instagram karusel · [5] SEO · [6] uzun video · [7] etkileşim. Bütün bilgiler yazmadan önce resmî/ikinci kaynakla doğrulanacak; rakip videosu kaynak değil.

### 10 Short fikri
1. **"Bu adamlar insan değil": Worlds yarı final/final tek anı** [1] — 8–9 Kas yarı finaller, 14 Kas 22:00 final. Neden tutar: maç önizlemesi bizde 285–534 izlendi, maç sonrası tek an 1.161. Kanıt: Closer 33 sn Worlds anı 337 B (4,5x); arama "worlds 2026 final", "t1 vs blg".
2. **"Türk takımları neden Worlds'e gidemiyor?"** [haftalık merak] — Neden tutar: "biz" yarası, yorum fırtınası. Kanıt: Closer 478 B (6,4x), 164 yorum; arama "lol türkiye milli takım", "lol türkiye serveri rezaleti". Rakam ve kural (bölge yapısı, kontenjan) resmî kaynaktan; görüş yerine veri, sonda soru: "Sence sorun ne?"
3. **"Worlds'teki Türk: BrokenBlade"** [1 + Türk] — Neden tutar: çoğu kişi Türk olduğunu bilmiyor, gurur. Kanıt: Hitbox 95 B (13x), yorum 94 ve 62 beğeni; arama "broken blade türkçe". Bu Worlds'teki bir anıyla bağlanırsa (doğrulanmış) daha güçlü.
4. **"LoL mü Valorant mı daha zor? 5 ölçüyle"** [3 kimlik] — Neden tutar: iki kitle kavga eder, yorum yazar. Kanıt: Closer "CS Mi LoL Mü" 933 B (12,5x), 635 yorum; arama "lol mü valorant mı", "lol mü dota mı". Sonda: "Sen hangisini seçerdin?"
5. **"Prolar LoL'ü kaç inç ekranda oynuyor?"** [espor'dan fayda] — Neden tutar: herkesin evindeki şey, işe yarar. Kanıt: Closer monitör 709 B (9,5x), yorum 584 beğeni; arama "lol en iyi ayarlar", "valorant en iyi crosshair". Pro ayarları güvenilir bir ayar sitesinden doğrulanmalı.
6. **"Bitti mi?" serisi, rakamla** [2] — LoL'de sadece büyük nerfte; CS2'de "XANTARES / Türk oyuncu bitti mi? Rakamlar ne diyor". Neden tutar: soru başlığı + kaygı. Kanıt: Ulascs 126 B (54x) ve 55 B; bizim "Caitlyn Bitti mi?" 1.886. Ders: bizim yorumlar küçük nerfte başlığa güldü ("1600 vuruyorsa 1400 vurur"), Ulascs'ta "clickbait" yorumu 99 beğeni → başlıktaki soru ekrandaki rakamla karşılanmalı.
7. **"Ne zaman geliyor?" kısa haber** [5 SEO] — URF 2026 / League Classic / LoL MMORPG / Valorant Mobile Türkiye / sezon sonu sıfırlama. Neden tutar: doğrudan aranan cümle başlık olur. Kanıt: 10'dan fazla "ne zaman" önerisi; LoL Türkiye yorumunda "urf ne zaman geliyor". Resmî tarih yoksa "Riot ne dedi, ne demedi" diye dürüst yazılır.
8. **"Worlds'te bug / yasaklanan hareket"** [1] — Neden tutar: gizli bilgi + garip an. Kanıt: Closer "YASAKLANAN ELISE BUG'I" 411 B (5,5x); Vandiril Worlds bug'ı 2,2 M; arama "lol bugs in pro play". Sadece doğrulanmış olay.
9. **"Faker neden kostüm kullanmıyor? / 20 milyon doları neden reddetti?"** [merak] — Neden tutar: Faker adı en güçlü arama, final haftası. Kanıt: Faker/T1 en çok konuşulan tema (79 yorum), 112 beğenili "20 milyon doları reddetmek" yorumu; Hitbox Faker 303 B (41x); arama "faker neden en iyisi", "faker neden kostüm kullanmıyor".
10. **"Tek komp" (TFT Set 18) + kaydedilecek karusel** [2 + 4] — Meta dışı ama güçlü tek komp, dizilim kartı. Neden tutar: TFT'de Türkçe arama var, rakipte uzun oyun var ama kısa net cevap yok. Kanıt: arama "tft comps türkçe", "tft meta türkçe"; bizim Korkabuk Short'u 1.056 izl.de %2 beğeni (kanal ortalamasının üstü); HolyThoth yorumu "meta dışı kompları atabilir misin".

Yedek (Valorant/CS2 için): **"Hush'ı 30 saniyede öğren: neye karşı iyi, neye karşı kötü"** — VALORANT TR tanıtımında sorular mekanik ("ultide ateş edebiliyorlar mı"), 178 B (16x); arama "hush valorant nasıl oynanır".

### 5 uzun video fikri (8+ dk)
1. **"Worlds 2026'nın en büyük 10 anı"** (final sonrası, 15 Kas+) [6] — Neden tutar: herkes final sonrası özet arıyor, Shorts'ta tutan "tek an" türünün uzun hali. Kanıt: arama "worlds 2026 highlights", "worlds 2026 final"; Closer Worlds analizleri 60–130 B; bizde en iyi espor Short'u "18 saniyede bitti". Maç görüntüsü yerine kendi harita animasyonumuz (telif). Başlıkta turnuva adı + yıl (yorum isteği, 32 beğeni).
2. **"Türk LoL neden dünyaya açılamıyor? Dark Passage'dan bugüne"** [6] — Neden tutar: Short 2'nin derin hali; tartışma yorumları uzun izlemeyi taşır. Kanıt: Closer Short 478 B + yorumlarda ekonomi/TCL tartışması; uyarı: Hitbox'ta saf nostalji (Dark Passage, wtcN) 2–5 B kaldı → "neden" sorusu ve bugünle bağ şart.
3. **"Dünyada oynayan Türkler: BrokenBlade, Closer, Alfajer, Wo0t, XANTARES…"** (Riot + CS2) [6] — Neden tutar: yorumda açık istek ("lynxcerez, closer, zeitnot gibi başka oyuncuları da anlattığın videolar olsa"), gurur teması. Kanıt: Hitbox BrokenBlade 13x, Alfajer 4,5x; 2COx1NUT Alfajer transfer özeti 27 B (15x); arama "türk lol e sporcular", "türk valorant oyuncuları".
4. **"LoL'e 2026'da başlamak: ilk hafta, ilk 5 şampiyon, doğru ayarlar"** [6, kanal yönü: işe yarar] — Neden tutar: hep aranan (evergreen) konu, rakip kanallarda yok (hepsi oyun videosu). Kanıt: arama "lol nasıl oynanır yeni başlayanlar için", "lol hangi şampiyonu mainlemeliyim", "lol en kolay karakterler", "lol en iyi ayarlar".
5. **"TFT Set 18 Türkçe rehber: tek oturuşta öğren"** [6] — Neden tutar: Türkçe TFT araması var, Türkçe kısa rehber az; set bitene kadar aranır. Kanıt: arama "tft set 18 öğretici / türkçe / rehber", "tft nasıl oynanır set 18"; HolyThoth 34 dk oyunlar 35–47 B izleniyor (TFT kitlesi uzun izliyor). Alternatif: buyume_deneme'deki "26.22/26.23'te kim kazandı kim kaybetti" (yama listesi bizde en iyi tür; arama "lol tier list türkçe").

Her uzun videoya bir Short yönlendirir (buyume_deneme 6. madde).

### Etkileşim ve SEO için (bulgudan)
- Sabit yorum her videoda tek kimlik sorusu: "Main'in listede mi?", "Sence T1 mi BLG mi?" (bizde yorum oranı ~1/1.270 izlenme, Closer karşılaştırma Short'unda ~1/1.470; yani oran değil soru eksik: tartışma çıkaran soru sorulan videolarda yorum yüzlerce).
- Başlıkta aranan ad + turnuva + yıl ("Worlds 2026"); soru başlığının cevabı ekranda rakamla.
- Görsellerde yapay zekâ sorusu gelirse kısa ve dürüst cevap (kullanıcı onaylar); metinde aşırı duygusal "hikâye anlatıcı" dilinden kaçın (Hitbox'a gelen eleştiri).

## Kaynaklar
- Ham veri (proje dışı, geçici): `C:\Users\MOTHAA~1\AppData\Local\Temp\claude\27853b3feed066e1\57f060fc-70f5-4c29-950e-ede0d6ebc6e2\scratchpad\veri\` (rakip_*.json, kendi.json, tek.json, oneri.json)
- YouTube Data API v3, 8 Kasım 2026 (_sistem/araclar/yorum_cek.py ve rakip_tara.py fonksiyonları, sadece okuma).
- Taranan kanallar (Türkçe): @Closerr, @Casping_, @telchiee, @NaruLoL, @Zeitnot, @Holythoth, @leagueoflegendsturkiye, @valoranttr, @2COx1NUT, @hitbox_tr, @RuffiCS2, @Ulascs, @AuroraCS2, @NSCS2, @rootthegamer, @FUTEsports, @Mithrain (Riot dışı, sadece kıyas); @Thaldrin son 30 günde video yok. İngilizce (ayrı sayıldı): @Vandiril, @Zwag, @Pekinwoof. Kendi: @sidecutterr.
- Öne çıkan videolar: Closer https://youtu.be/REtI8VqaYtA · https://youtu.be/Xj9-zIQwTGk · https://youtu.be/oLOXoUqk6pE · https://youtu.be/vD4NGp4wUa0 · https://youtu.be/ANpxYoNm5RQ · Ruffi https://youtu.be/2EQ62VLR47g · https://youtu.be/mbv90aoHMvY · https://youtu.be/MOdhTP9Am6I · Hitbox https://youtu.be/PwJjsRlZhgE · https://youtu.be/0KrwHxDUwu0 · https://youtu.be/oq6plNLtDvE · https://youtu.be/-0eVq7if4nE · https://youtu.be/ijp2Da6GVIs · Ulascs https://youtu.be/LjORYeR-T9Q · https://youtu.be/HQ3HjT8HBoo · Casping https://youtu.be/t-lFrE82wgQ · VALORANT TR https://youtu.be/LKe-xMCkyxc · https://youtu.be/5GeKk43EdYA · Aurora https://youtu.be/DlCMh5pWx5g · NS CS2 https://youtu.be/yOZ4BxfwGmo · 2COx1NUT https://youtu.be/iOBHPCAKEcI · Telch https://youtu.be/JZCp362K3F8 · Vandiril https://youtu.be/LMDRHXTh8ac · https://youtu.be/g602vUbdsIk
- Arama önerileri: https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&hl=tr&gl=tr&q=<tohum> (8 Kas 2026)
- Worlds takvimi ve TFT seti: kasa `_sistem/bilgi/Konular/Worlds 2026.md`, `TFT.md`.
- Önceki raporlar: `rakip_hitbox_tr_2026-11-03.md`, `rakip_cs2_valorant_2026-11-03.md`, `buyume_deneme_2026-11.md`.
