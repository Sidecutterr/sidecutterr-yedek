# sidecutterr-lol · LoL kurgusu ve görsel dil

Ne zaman: LoL Shorts kurgusunda; render'dan önce (bekçi zorlar).

> **K-331 TEK TUVAL (kullanıcı 2026-11-26, kesin; uzun + Shorts, baştan sona):** kural `_sistem/bilgi/Tek tuval anlatımı.md` (bu iki kanal için ortak, okunur), kit `_sistem/sablon/tek_tuval/tuval.tsx`. Zemin (bulanık splash + perde) kesilmez, akar; şampiyon/eşya kartları, NERF/BUFF panelleri, klipler tuvalde kart olarak gelir, büyüyüp küçülerek dönüşür; sayılar sayarak artar, tık sesiyle.

## Araçlar
`YOUTUBE KANALLARI/Sidecutterr/Kanal/araclar/`
- `LoL_Video_Sablonu/` (`OKU_BENI.txt`): kayıt `.mp4` + ses `.MP3` → `transkript.py` (faster-whisper) → `render.py` / `yama_videosu/render_nerf.py` / `render_buff.py` (Pillow) → ffmpeg; `bg.txt` aydınlatma + bulanık dolgu.
  - `yama_videosu/lolfx.py`: ortak parçalar (mor cam panel, altın çerçeve, parlama, eski ⇒ yeni, NERF/BUFF, "x/5", yorum kartı).
  - Data Dragon: `ddragon.leagueoflegends.com/cdn/<sürüm>/img/champion|spell|passive|item/...`, splash `.../cdn/img/champion/splash/<Şampiyon>_0.jpg`, sürümler `.../api/versions.json`; `dl.txt` = indirme listesi.
- `yama_notu/`: `ext.py` yama notu HTML'inden düz metin; `ham/` 26.10–26.21 notları; örnek `arastirma_26.19_vs_26.20.md`.

## Görsel dil
- Test/karşılaştırma (K-319): görüntü aydınlık; gündüz+gece ikisi, hatalar gün ışığında; her istenen için kim yapmış/eklememiş söyle; ayrıntı görülecek kadar durur, gösterilen = anlatılan; prompt neyse o, ekranda; süre/maliyet/token ekranda ya da köşede.
- Uzun videoda kapak videoya girmez (K-320); ilk ~0,1 sn kapak sadece Shorts/Reels. Yayındakilerde olmayan yapı (yeni varlık türü, kapanışta soru…) kullanıcının sözü olmadan girmez: kontrol.py E1 (`emsal.py`).
- Adı geçen pro oyuncu: HD, net, profesyonel fotoğraf (Liquipedia/turnuva; sahibi kaynak.json'a); en az bir alternatifle kullanıcıya göster, seçilen girer; düşük kaliteli/rastgele görsel yok.
- Anlatımda geçen her oyun öğesi (şampiyon, eşya, yetenek, rün, TFT birimi/eşyası) o cümlede ikonu + adıyla ekranda (Data Dragon); soru/kapanış sahnesinde de (`liste.tsx` → `theme.items`). G24.
- Ne karanlık ne bembeyaz: arka plan sahnenin splash'ı, tam ekran, hafif bulanık, yana kayar, üstte orta tonda açık perde; başlık/kapanışta splash'lar sırayla. Karanlık splash `brightness(1.35)`.
- Yamadaki ilgili şampiyonların hepsi girer; eleme gerekecekse önce kullanıcıya sor.
- Renk anlamı: düzenlenen = mor, güçlenen = yeşil, zayıflayan = kırmızı; başlık etiketi videonun listesinin renginde.
- 6 hareket tekniği uzun + Shorts'ta gereken yerde (25 Kas, emsal değil) + animasyon skill'leri tablosu (29 Kas, Sidecutterr sütunu): `YOUTUBE KANALLARI/Motha AI/Kanal/varliklar/promax_tiplemeler/SECKI.md`.
- Girişte ilk kareden "YAMA NOTLARI · 26.21" kartı (~1-2 sn), sonra şampiyonlar.
- Koridor ikonları `Kanal/varliklar/koridor_ikonlari` (top, jungle, middle, bottom, utility): kart köşesinde, "orman" gibi yerlerde; emoji yok.
- Her şampiyonun koridoru: probuilds.net, `Kanal/araclar/koridor_probuilds.py <id>`; ana + payı %25'ten fazla ikinci koridor. Tahminle ya da yama notu cümlesiyle yazma.
- Kadraj: splash'ta yüz/baş görünür, dönerken de kesilmez; `pos` y %0-12, render öncesi karede bak.
- Kanal adı ekranda yok; üst şeritte yama no + liste adı.
- Eksiksizlik: teslimden önce `Kanal/araclar/yama_kontrol.py` ile notun bütün satırlarını videodakilerle tek tek karşılaştır (açıklama/ipucu dahil); bütün şampiyonlar ve değişiklikler girer. Kısaltılanlar `yama_XX.md`'de "kısaltılanlar" + kullanıcıya söyle.
- Shorts'ta y ≈ 1450 altı boş. Örnek `3_Denemeler/2026-10-24_TEST_2621-duzenlenenler` (`src/lol.tsx`: Bg, Header, ChampCard, Row, Stamp, Chip).
- Liste Shorts'u: `src/liste.tsx` (`ListShort`) + `src/Kisa.tsx`'te sadece veri (şampiyon, satırlar, tema rengi). Örnek `3_Denemeler/2026-10-24_TEST_2621-guclenenler`, `…-zayiflayanlar`; kopya `Kanal/araclar/lol_liste_short.tsx` + `lol_shorts_kit.tsx`. metin.txt: satır 0 giriş, şampiyon başına 1 satır, soru, takip.
- Şampiyon 3D isteniyor: şimdilik splash kartı CSS 3D döner; gerçek 3D model araştırılacak.
- Dikey videoda kartlar HUD'un üstünde (`HUD_TOP = 1700`).
- Riot ikon/splash "Legal Jibber Jabber" politikasıyla; Riot müziği, sinematiği, başkasının videosu yok.
- Tek şekil (kesmeden dönüşerek akış anlatır) ve mimari tipografi (kelimeler yapı parçası) (K-301, uzun + Shorts): konuya oturursa kullan, zorlama; mimari tipografi videoda en fazla bir kez, her seferinde yeniden tasarla. Kod: `YOUTUBE KANALLARI/Motha AI/3_Denemeler/2026-11-09_DEMO_vitrin/src/vitrin/B1Sekil.tsx`, `B3Yapi.tsx`.

## Görsel kalıp: "espor yayın paketi" — STANDART
- Eski düz kart (beyaz kart + sabit maskot) kullanılmaz; yedeği `…/calisma/v1_yedek/src`.
- Kalıp: `2_Hazirlananlar/2026-10-29_SHORT_30eki-worlds-hle-g2-eleme/src/Short.tsx` (kopyala, sadece veri/sahne değişir):
  - Kinetik başlık: kelimeler `timeline.json` zamanında, vurgulu kelime renkli eğik bantla (Barlow Condensed italik + Montserrat).
  - Üst yayın şeridi (turnuva · tarih · sahne çipi) + ilerleme çubuğu; kanal adı yok.
  - Renkli paneller; VS'de ekran ikiye bölünür, karolar çarpışır (flaş, halka, ışık süpürmesi, sarsıntı).
  - Sayılar sayarak artar, saatler slot gibi döner, ✓/✗ çizilir, KAZANDI/KAYBETTİ damgası, bracket çizgileri.
  - Şerit silme geçişleri, Ken Burns splash + takım tonu, çizgi deseni, ışık sızıntısı, grain, altta dev çerçeve yazı.
  - Maskot sahneye göre poz/kelimeye tepki (sasirma/gulme/sirt/gosterme/selam), yazıya binmez.
  - Kısık efektler (geçiş, pop, vurgu, ding) anlatımın ~9–12 dB altında; arkada kendi müziğimiz.
- Yama notu / TFT'de de aynı dil + renk anlamı, alt 1450 boş, öğe ikonu kuralları.
- Adı geçen HER takımın gerçek logosu: önce `Kanal/varliklar/takim_logolari/` (KAYNAK.md); yoksa Wikimedia Commons → Liquipedia commons (güncel, takım/bölge teyitli, aynı kısaltmalıyla karıştırma); indirileni klasöre + KAYNAK.md'ye. Uydurma logo yok; bulunamazsa ad karosu + kullanıcıya söyle.
- Elenen takım = logoya kırmızı çarpı, logo tanınır. "ELENDİ" logonun dışında; logoya binen yazı yok. Logo geçen her sahneye bak; binme bulunursa bütün sahnelerde ara. G36.

## Maç anlatımı: "harita simülasyonu"
- Maç sonucu Short'u bu kalıpla yapılabilir; kod `3_Denemeler/2026-11-02_TEST_t1-harita-simulasyon/src/Short.tsx` (espor paketinin üstüne).
- Sihirdar Vadisi haritası (Data Dragon `map11.png`) + şampiyon ikonları; her şey OYUN SAATİNE bağlı: leş, ejder/Baron, kule, altın farkı, takım altını gol.gg maç sayfasından (page-timeline + `golddatas` oyuncu başı dakikalık altın, takım = 5 oyuncu).
- Harita Riot renkleriyle; karartma sadece yazı kartlı sahnede.
- Konum: gol.gg leş konumu (Data Dragon haritasıyla aynı yön) → kavga gerçek yerde; kule/leş dışı olaylar sabit yerlere (çukur, koridor, kule, üs) yaklaşık. Yeri kaynakta yoksa anlatım yer söylemez; sorulursa veri/yaklaşık ayrımını söyle.
- Maç tarihi TR saatiyle (ABD maçı ertesi güne geçebilir); saat kaynağı kaynaklar.md'ye.

## Arka müzik — Shorts/Reels/TikTok'ta ZORUNLU
- Her kısa videoda kendi ChatGPT/Gemini müziğimiz: `Kanal/varliklar/muzik/` (chatgpt_N, gemini_N; LISTE.md); uzunda sadece kullanıcı isterse.
- Parça tempoya göre: espor/hype → gemini_1 (GENESIS) gibi.
- Kısık, konuşurken daha kısık: kanal.json `recete.muzik` (konuşurken 0.06, arada 0.11, yumuşak giriş-çıkış). Konuşma hep net.
- `public/muzik.mp3` + `<Audio volume={musicVol}>`; kontrol S8. Parçayı LISTE.md'ye yaz, art arda aynı parça yok.

## Efekt anlatımı asla bastırmaz — ZORUNLU
- Ölçü kanal.json `recete.sfx` (uzun ortam efekti konuşurken 0.04, arada 0.06; kısa efekt konuşma üstünde ×0.5); değerler şablondan gelir, elle sabit (ör. 0.3) yazma.
- Harita simülasyonu / maç anlatımında kalem/çarpı ("marker") sesi yok.
- kontrol.py S9 finalde ölçer (arka plan anlatıma göre >-6 dB uyarı, >0 dB hata).

## Ses efektleri: Pixabay
- Sayı sayarken (sayaç) ses HER ZAMAN sayaç tıkı `sayac.mp3`; kalem sesi (`tik`) asla. Kitteki `SayacSesi` sesi sabit kullanır (`n` almaz); kontrol.py G43 yakalar, render başlamaz (K-340).
- Ses efektleri Pixabay'dan çekilir (varsayılan). Elde olanlar `Kanal/varliklar/sfx/` (LISTE.md); büyük anlarda (VS, büyük maç, eleme/şok, kazanan) önce oraya bak.
- Efekt anın kelimesiyle başlar (timeline.json), kısık (ör. 0.32, 0.15 sn giriş, ~2,5 sn sonra 1,6 sn sönme); `<Audio>`, `public/sfx/`. Kısa videoda en fazla 1–2; sürekli kalabalık sesi yok.
- ElevenLabs efekti sadece kullanıcı o video için "ElevenLabs'ten üret" derse: API ile (bağlayıcı yok), kredi için önce sor, LISTE.md'ye yaz. İstem İngilizce + "no music, no announcer voice".
