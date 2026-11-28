# sidecutterr-lol · Kapak, karakter, karusel ve hikâye görselleri

Ne zaman: Kapak ya da Instagram görseli üretmeden önce.

## Telefonda okunurluk (K-311) — ÖNCELİKLİ
- Kapaktaki her yazı telefonda, ızgara boyutunda net okunur; küçük etiketler ("WORLDS 2026" gibi) de okunacak büyüklükte, yoksa hiç konmaz. Az kelime, büyük harf. Kontrol: 3:4 kırp, ~360 px genişliğe küçült, her yazıya bak (kapak_34_kontrol.txt'ye yaz).
- Shorts içindeki yazılar bir tık (birkaç px) büyük.

## Kapak yazısı ve inatlaşmama
- Yazı büyük ve orta-solda; kenara sıkışmaz, küçük kalmaz.
- Görseldeki pano/tabelaya yazı oturtmak iki denemede olmadıysa uğraşma, farklı kapak fikri yap.
- A/B için 3 kapak = 3 ayrı tip (sahne, kompozisyon), aynı kalıbın üç rengi değil.

## Kapak çeşitliliği — ÖNCELİKLİ
- Altın "YAMA NOTLARI" plaketi + kocaman altın sayı + yeşil ÖNCE / kırmızı NERF bölmesi şablon DEĞİL, bir kez gösterilmiş örnek.
- Her kapak yeni fikir: farklı kompozisyon (sahne, nesne metaforu, yakın plan, sinematik afiş, minimal tipografi, grafik tasarım, editoryal dergi kapağı…), renk paleti, tipografi. Son 5 kapağa bak (1_Yayinlananlar + 2_Hazirlananlar kapak.jpg), benzemeyen yön seç.
- Kapak chatgpt.com'da yaptırılır, videonun ilk ~0,13 sn'sine konur, `00_SONUC/kapak_kaynak.txt` yazılır (kontrol G10 + bekçi). Yazılar zoom ile harf harf kontrol.
- Kapak defteri: her kapak `_sistem/bilgi/Kapak defteri.md` Sidecutterr bölümüne (kontrol G10d); yeni kapaktan önce bütün satırları oku, en yakın 3 kapaktan farklı yön seç. Kanal maskotu kapakta kullanılabilir (duruş için birkaç test daha).
- Yama kapağında yama BÜYÜK: "26.22 YAMASI" + GÜÇLENENLER/ZAYIFLAYANLAR/DÜZENLENENLER kapağın en büyük, en vurgulu yazısı; yama no köşede küçük rozet/hap olmaz, şampiyon adları ikinci planda.
- Instagram ızgarası 9:16'nın üst/altını keser (1080x1920'de ~240 px): bütün yazılar y≈260–1660 arasında (kanal.json `kapak`); arka plan taşabilir; en üste rozet yok. Kontrol.py G10e kırpmayı `calisma/kapak_34.jpg` yapar; bakılmadan `00_SONUC/kapak_34_kontrol.txt` yazılmaz, yoksa final durur.
- Sahne ChatGPT, kapak yazısını Claude koyar. Her kapakta farklı font/renk dene (ör. eğik espor havası, tonlu altın; örnek `3_Denemeler/2026-11-06_kapak_ornek`); kullanıcı "bunu kullanalım" derse o kullanılır. Font kapak defterine yazılır.
- Kapak oyunu bağırsın: ilk saniyede hangi oyun anlaşılır. Metafor kalabilir ama oyunun kimliği içinde: LoL → Sihirdar Vadisi/arena, şampiyon siluetleri, Worlds sahnesi, altın-mavi arayüz; TFT → küçük efsaneler, hex tahta; Valorant → ajanlar, spike, Valorant kırmızısı; CS2 → harita/silah silueti. Hepsini LoL'e benzetme. Prompt'a oyun öğesi açıkça yazılır, sonuç "bu hangi oyun?" diye kontrol edilir.
- Kapakta adı yazan takımın logosu da olur: ChatGPT'ye logo çizdirilmez; gerçek logo (`Kanal/varliklar/takim_logolari/`) sonradan Pillow ya da Remotion still ile konur, şekil şekil kontrol.
- Maç/takım kapağı: öne çıkan oyuncularla (Faker vb.) görkemli, merak uyandıran sahne, logolar kalır. Gerçek kişinin yüzü yapay zekâya çizdirilmez. Oyuncu/takım görseli HD, görkemli, iyi kaynak (Riot'un paylaştıkları gibi); kalitesiz Wikimedia fotoğrafı yok. Tek oyuncuya kilitlenme, takımlar ve öne çıkanlar birlikte. Kullanıcı örnekleri yön, birebir tarif değil (K-280). Açıklamada (YouTube, Instagram, TikTok) kaynak/atıf satırı yazılmaz.
- Görsel üretimi: kapak sahnesi ve karusel chatgpt.com'da; Codex'in görsel aracı kullanılmaz. Siteyi Terra kullanır (K-285, K-290, `codex-chrome` "Görsel" bölümü); talimat ve kontrol Claude. Site denenip gerçekten çalışmıyorsa ve görsel o an gerekiyorsa yedek: Codex image_gen.

## Kapak
- Uzun videoda kapak videoya girmez (K-320); ilk ~0,1 sn kapak sadece Shorts/Reels. Yayındakilerde olmayan yapı kullanıcının sözü olmadan girmez: kontrol.py E1 (`emsal.py`).
- Shorts/Reels'te kapak ilk karede: ChatGPT kapağı `public/img/kapak.jpg`, ilk ~0,13 sn (4 kare) tam ekran (`theme.cover`); Claude/Terra Studio'da o kareyi kapak seçer (K-298).
- Tek şampiyon Shorts'u yama notu değil: başlık/kapak/girişte "YAMA NOTLARI" yok. Kapak K'Sante örneği gibi (`Kanal/varliklar/kapak_ornekleri/ksante_bitti_ornek.png`; sadece fikir, kompozisyon her videoda yeni): şampiyon görseli, üstte büyük yazı, ikiye bölünmüş önce/sonra (yeşil ÖNCE/POWER, kırmızı NERF), değişen yetenek/sayılar kısa etiketle. Başlık abartılı, tıklatan ama doğru ("Lee Sin'i Bitirdiler mi?"); #yamanotları yok.
- `00_SONUC/kapak.jpg` varsa: `yukle.py` YouTube küçük resmi yapar (Shorts'ta görünmezse Claude/Terra Studio'dan ekler); `instagram.py` aynı ngrok tüneliyle Reels kapağı (`cover_url`). Yedek yol: API kapağı görünmezse kapak görseli videonun başına 0,10–0,15 sn, Claude/Terra o kareyi seçer.
- Kapak chatgpt.com'da; resmî splash sadece tanınsın diye referans. En çok değişen şampiyon kapakta. Aydınlık, yazılar üst %40'ta, alt %20 boş.

## Sidecutterr karakteri ve Instagram gönderileri
- Karakter: kapüşonlu, kırmızı maskeli (alnında siyah örümcek ağı), beyaz sivri dişli sırıtış, siyah deri ceket, kırmızı detaylar. Referans `Kanal/varliklar/maskot/ref/` (ref_yuz, ref_boy); maskot (silahsız, kılıçsız, şeffaf) `Kanal/varliklar/maskot/teslim/`.
- Karusel: doğrulanmış gündem haberinde (LoL, TFT, Valorant, Riot, CS2) Instagram karuseli, Shorts'larla aynı saatte değil. Görseller chatgpt.com'da; karakter küçük, köşede, konunun karakteriyle ikonik pozda (ör. Ahri ile sırt sırta, Valorant'ta ajanla). Yazılar ChatGPT'ye de yazdırılabilir; her bilgi önce doğrulanır. Kaynak/site adı görselde yok.
- Maskot pozları: `Kanal/varliklar/maskot/teslim/sc_{duruyor,gosterme,gulme,sasirma,selam,sirt}.png` (1254 px, şeffaf). Her görselde marka işareti kontrolü (zoom); varsa "edit: remove logo". Logolu ilk sürümler `maskot/orijinal/`. Pozlar ve karusel tarzı (sırt sırta kapak dahil) bu çizgide devam.
- Editör gözü (ilke): karuselde konunun oyunu görünür; adı geçen ajan/şampiyon/silah/eşyanın resmî görseli eklenir. Takım varsa logo + önemli oyuncuların o anki formalı görselleri (espor siteleri, kaynak notlara), her seferinde farklı. Kapak/giriş görselinde de logolar vb. Her karusel için.
- Karusel şablonu: `3_Denemeler/2026-10-25_KARUSEL_samata-sohret` (Remotion, her sayfa 1080x1350 still: `node <kök>/node_modules/@remotion/cli/remotion-cli.js still src/index.ts S1 cikti/1.png --browser-executable=<_sistem/chrome…>`). Kapak = ChatGPT sahnesi (karakter + şampiyon); iç sayfalar kanal stili (bulanık splash + açık örtü + beyaz kartlar, altın/lacivert, Montserrat), sayfa no + @sidecutterrz altta. Karakterli sayfada kart genişliği 660. Gönderme aracı (Instagram API carousel) henüz yok.
- Gönderi/hikâye başlıkları: parlayan, fırça/grafiti, neon, alevli "yapay zekâ" başlık yok; sade, klas (Montserrat ExtraBold gibi, beyaz, en fazla hafif gölge, ağ süsü yok). Sahne tarzı: neon ışıklı bilgisayar odası, sahne ışığı, çizgi-3D maskot; aşırı gerçekçi sönük "stüdyo fotoğrafı" yok. ChatGPT sahneyi yapar; başlık sade istenir ya da Claude Remotion'da koyar. Yazılar zoom ile kontrol.
- Atıf isteyen görsel yok (K-318): CC BY, BY-SA, FAL gibi görsel videoya girmez. Yerine SVG çizim (Astra (codex, gpt-6.2-astra), Neon ya da Claude); benzeri çizilir, adı yazılır (ör. konsol + "PS5"). Çizimler önce kullanıcıya, onaydan sonra kullanılır. Kamu malı görsel ve logolar serbest.
