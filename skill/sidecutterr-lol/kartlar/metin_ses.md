# sidecutterr-lol · Metin ve ses

Ne zaman: metin.txt yazmadan ve seslendirmeden önce (bekçi zorlar). Üslup.md + Kontrol listesi.md + Görüşlerim.md ile birlikte.

## Ses tonu
- **Ses tonu enerjik/upbeat:** ses.py her cümlenin başına `[upbeat]` ekler (kanal.json `ses.cumle_etiketi`, stability 0.5); metin.txt'ye etiket YAZILMAZ. Başka heyecan etiketi (`[excited]`, `[energetic]`) yok. kontrol.py M11 metinde `[...]` görürse hata.
- **Giriş cümlesi ünlemle bitmez** (kontrol.py M11: ilk cümlede "!" → hata). Kanca soru ya da düz cümle; baştan sona aynı sohbet tonu.
- Kanca abartılmaz, iddia kurmaz ("Mel geri mi geliyor?" gibi soru); Riot'un söylemediğini (buff/nerf) kesin gibi söyleme.

## Metin dili: spiker gibi geçişler
- **Metin iki adımda (K-336):** önce taslağı yaz (`calisma/metin_humanizer_oncesi.txt`), sonra Humanizer turu AYRI ve sıfırdan bir ajana verilir (K-337): ajan yerel skill'i okur (`.claude/skills/humanizer/SKILL.md`, GitHub'dan okunmaz), metni kimin yazdığı ona söylenmez; işaretler → taslak → bilgi kaybı denetimi → son hal `calisma/metin_humanizer_ajan.txt` + not `calisma/humanizer_notu_ajan.md`; Claude ajanın metnini kaynakla denetler, onaylananı `metin.txt` yapar. Kullanıcının her seferinde söylemesi gerekmez. Kanca, yetenek adları, kullanıcı yorumları ve kanal kalıpları korunur.

- Liste videolarında düz sıralama yok; **maç spikeri gibi bölüm geçişleri** yaz. Örnekler:
  - zayıflayanlara geçiş: **"Şimdi kötü haberler. Önce Locke."**
  - ilk isim: **"Ve ilk isim, Aurelion Sol."**
  - giriş: **"Yirmi altı yirmi iki yaması kapıda ve Mel değişiyor. On şampiyon güçleniyor."** (ilk cümle kısa, merak uyandıran, ünlemsiz)
  - kapanış sorusu kısaltılmaz, nedeniyle sorulur: "Mel oyuncularının bir kısmı yansıtmanın gitmesinden memnun değil. Sizce iyi mi oldu? Yorumlara yazın."
- Bu tarz **metinde** yapılır, ses etiketiyle değil (etiket yasağı 3b-2). Örnek: `3_Denemeler/2026-10-28_TEST_2622-stil-spiker/metin.txt`.
- Uzun/açıklayıcı cümlenin zamanı değiştirilmez; spiker havası geçişlerde ve kısa satırlarda.

## Anlatım
- Anlatım kullanıcının kendi konuşma tarzı: örnekli, derin, sade; `_sistem/bilgi/Üslup.md` ve `_sistem/bilgi/Görüşlerim.md` metinden önce okunur.
- **Kapanışta "sırada şu video var" vaadi yok.** Sade TAKİP ET.
- **Kapanış metne göre (K-297):** takip sebebi o videonun anlattığından çıkar, hazır kalıp yok.
- **Yönlendiren Short kapanışı (K-309):** "Tamamı YouTube kanalımda, takip etmeyi unutma!"; ekranda "TAMAMI YOUTUBE KANALIMDA". Metinde "uzun videoda" yerine "YouTube'daki videoda".
- **Yorum sorusu izleyiciye döner** ("Sizin oynadığınız şampiyon listede mi, değişikliği nasıl buldunuz?"). Oyun bilgisi isteyen tartışmalı soru ("Varus üstte mi altta mı?") sorulmaz.
- **Yetenekler açıkça söylenir:** "Q yeteneği", "W yeteneği", "E yeteneği", "pasifi", R için "ultisi"; gerekirse adıyla ("Q yeteneği Piltover Silahı"). Sadece "Q'su" ya da sadece yetenek adı yok.
- **Tempo:** liste Shorts'u hızlı; her şampiyon 1-2 kısa cümle, toplam ~50 sn hedef. Üslup §11, sohbet gibi ("Arkadaşlar, ... hızlıca bakalım", "Bakın, ...").
- **Söylenti söylenti kalır:** doğrulanmamış rakam/iddia kesin yazılmaz ("…izlendiği söyleniyor"); yorum ayrı cümlede ("bence imkânsız değil").
- **Reklam yok, fiyat yuvarlak (K-318):** tavsiye ürüne/aboneliğe/mağazaya yönlendirmez, yöntem anlatır; ürün adı geçebilir, "şunu alın" denmez. Fiyat yuvarlak okunur ve yazılır: 499,99 $ → "500 dolar", 79,99 $ → "80 dolar". Ekranda mağazanın TL fiyatı aynen kalabilir (3.999 TL); okurken yuvarlanır ("neredeyse 4.000 lira", "32,5 bin lira").

## Ses
- ElevenLabs sesi mi, kullanıcının kendi kaydı mı: her video için sor.
- **Kesme işareti okunmaz:** `kanal.json → ses.kesme_kaldir: true` ElevenLabs metninde ad-ek kesmesini kaldırır ("Jinxin", "Lee Sinin"); metin.txt ve altyazı doğru yazımla kalır. Kesme silinince bozulan ad ("Paris'te") → `ses.kesme_koru`.
- **ses.py:** metin ~800 karakterlik parçalarla, önceki parçaya bağlanarak (request stitching) seslendirilir. Seslendirmeden önce `okunus.py`.
- **Ses hızı:** Shorts `ses.py --hiz 1.2`, Piper testi de `--hiz 1.2`. Hız sadece ElevenLabs ayarıyla; dışarıdan hızlandırma (atempo) HİÇBİR ŞEKİLDE yok.
- **Takım kısaltmaları:** büyük harf kısaltma harf harf hecelenip bozuluyor. Ses metninde: HLE → "Hanva Layf" ("Layfı"), G2 → "G two" ("G two takımını"), Gen.G → "Gen ci", iG → "ay ci", TES → "Top Esports" ("Top Esports takımını"), LOS → "los". Kelime gibi okunanı küçük harfle, harf harf okunacaksa İngilizce okunuşuyla yaz. Hepsi `kanal.json → ses.okunus` (ekran ve altyazı kısaltmayla kalır). Yeni kısaltmada önce listeye bak; yoksa düz yazım (K-313); şüphede tam ad.
- Kısaltma ekli geçiyorsa (HLE'yi, T1'i) ekli hali de `ses.okunus`'a yazılır. Dinlenip iyi bulunanlar: "Ti van", "Di plas Kia", "Gen ci", "Layon", "el pi el", "bielci".
- **MMR / LP:** MMR → "ememar", LP → "elpi"; ekli biçimler birleşik (ememarı, ememara, ememarınız, elpiye); kanal.json `ses.okunus`.
- **Okunuş: önce düz yazım (K-313):** tahmini okunuş toplu eklenmez; düz yazımla kötü okunan ad okunuşlu haliyle tek cümlede (ses.tts) denenir, iyiyse `ses.okunus`'a girer. Eternal Fire / Premier / FalleN / PUBG Mobile düz yazımla doğru.
- **Finalde yanlış okunan yer = cümle yaması (K-314):** sadece o cümle yeniden okutulur, tek başına dinletilir, `cumle_yama.py VIDEO SATIR YENI.mp3` ile yerine oturtulur; görüntü render edilmez (`render.py --ses-dil yama` + mevcut videoyla birleştir), sonra kontrol --final + göz turu (K-321 ile askıda). Bütün ses baştan okutulmaz, tek kelime yamanmaz.
- Yama seslendirmesinde önceki/sonraki cümle bağlam olarak verilir (previous_text/next_text), seed sabitlenir. Test sesleri kullanıcıya ekranında kayıt no + cümle yazan mp4 olarak gider (siyah ekran mp3 değil).
- **Ses enerjisi denemesi:** `3_Denemeler/2026-10-29_TEST_ses-enerji` (NOT.md). Favoriler 7 (etiket sadece 2 kilit anda) ve 8 ([upbeat] her cümlede, stab 0.50); seçilen kanal.json'a yazılır; o zamana kadar finalde etiket yok (`ses.etiket_yok`, M11).
