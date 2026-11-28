# sidecutterr-lol · Araştırma, kaynak, konu

Ne zaman: Konu ararken, yama notu/espor/TFT araştırırken, klip seçerken.

## Kaynak kuralları (LoL)
- **Türk ve yabancı kaynak birlikte kullanılır.** Her bilgi güvenilir kaynağa dayanır; tek kaynaklı iddia "kesin" diye söylenmez.
- **Kim zayıfladı / güçlendi / düzenlendi kararını Claude vermez.** Riot yama notunun en üstündeki **özet görseli** esas ("ZAYIFLADI / GÜÇLENDİ / DÜZENLENDİ / SİSTEMLER / YENİ"). Görsel notun HTML'inde `cmsassets.rgpub.io/.../news_live/...-1920x1080.png`; `Kanal/araclar/yama_notu/gorsel/` içine kaydet, videoya başlamadan oku. Örnek: `26-21_tr_ozet.png`.
- **Yama listesi kaynağı (bekçi zorunlu):** liste sadece bu özet görselinden; görsel `notlar/riot_ozet.png` olarak kaydedilmeden metin yazılamaz.
- Görselde "düzenlendi" olup Şampiyonlar bölümünde olmayan şampiyonun değişikliği notun başka yerindedir (ör. "Giderilen Hatalar"); o bölümleri de tara.
- Özet görselindeki koridor ikonları Riot'un hedeflediği koridoru gösterir; probuilds verisiyle birlikte değerlendir.
- **Birincil kaynak Riot:** `https://www.leagueoflegends.com/en-us/news/game-updates/league-of-legends-patch-26-XX-notes/`. Sayılar her zaman buradan.
- **Oyun görselleri Riot'tan:** şampiyon/ajan/silah/eşya görselleri resmî sitelerden (leagueoflegends.com, playvalorant.com, Data Dragon), başkasının sitesinden değil.
- **Türkçe adlar:** resmî `tr-tr` yama notu, sonra Data Dragon `tr_TR` (`champion`, `championFull`, `item`, `runesReforged`) ile karşılaştır. Türk sitesi/YouTuber/forum esas alınmaz. İkisinde de yoksa kullanıcıya sor. Wiki ikinci kaynak.
- **Türkçe adı asla kendin çevirme.**
- **Ara yama (mid-patch) güncellemeleri** notların en üstünde; videoya girmeden kontrol et.
- Önizleme siteleri, PBE sızıntıları ve dedikodu "kesin" diye anlatılmaz.
- Yalnızca Sihirdar Vadisi değişiklikleri anlatılır; ARAM, Arena, Mayhem, Classic ayrıca belirtilmedikçe dahil değil.
- **Ekranda ve anlatımda kaynak/site adı YOK.** İstatistik tavsiye diliyle: "bu kompla ilk 4'e girme oranı yüksek", "şu an en çok birinci olan komp bu". Siteler, filtreler, tarihler sadece `notlar/kaynaklar.md`'de. "Siteler ayrılıyor" gibi bölüm yok. kontrol.py G15 site adlarını yakalar.
- **480p'den önce resmî kaynak (K-318):** 480p testteki her bilgi kesinleşmiş olur. Fiyat/kural/rakam önce resmî kaynaktan (mağaza, şirket sayfası, resmî açıklama); açılmıyorsa Terra/ChatGPT ile ya da kullanıcıya sorarak; haber sitesiyle yetinilmez. Kesinleşmeyen ya da kaynakları ayrışan bilgi "bazı kaynaklar şöyle diyor" diye verilir. Tarihli fiyat ekranda tarihiyle. "Finalden önce bakarım" yok.
- **Doğrulama kapısı (K-316):** araştırırken `calisma/dogrulama.json` birlikte doldurulur: sayı/alıntı/ad geçen her metin satırı → kaynak linki (cümle aynen); ekrandaki her oyuncu fotoğrafı ve logo → kim, neyin yanında, fotoğrafın etkinliği/forması, eşleşme evet/hayir/soru (soru = kullanıcıya sor). Dinlenmemiş okunuş seslendirmeye girmez: `okunus.py VIDEO --test` → kullanıcı onayı → `--onayla`. kontrol.py D1 finalde hata verir, ses.py durur.

## İçerik arama düzeni — "kanal için yeni bir şey bul" dendiğinde
- **Oyunlar:** League of Legends, TFT, Valorant, CS2. Son ~2 günde güncelleme, yakında ne geliyor (önizleme, PBE, resmî yama takvimi), resmî haber.
- **Espor (şu an Worlds 2026):** beklenmedik galibiyetler, maçı kaybettiren kritik hatalar, X ve Reddit'te konuşulanlar; yorumlar insanların ne dediğiyle anlatılır.
- **Reddit:** Anthropic araçları ve Chrome eklentisi açamıyor; Codex ile ChatGPT'ye yaptır: `node .../codex.js --search exec --skip-git-repo-check --ephemeral --sandbox read-only -m gpt-6.1-sol -c model_reasoning_effort=medium "<görev>" < /dev/null`. Görev: subreddit, konu, her başlık için link + kısa alıntı + kullanıcı adı, "açamadıysan söyle". Alıntı "Reddit'te bir kullanıcı" + link ile girer. Yapamıyorsa Reddit atlanır.
- **Çıkan içerik türleri:** (1) kısa olay videosu + "siz ne düşünüyorsunuz?", (2) hızlı tek komp TFT Reels'i, (3) haber varsa maskotlu karusel (Sidecutterr maskotu anlatır, aşırı yapay zekâ görünümü yok), (4) ara ara hikâye (stok biterse yenisi).
- **21 sn ek Shorts:** konu ya da video uygunsa ekstra ~21 sn'lik Shorts metni de yaz: tek bilgi, kısa ipucu ya da ilgili videoya yönlendirme. Diğer Shorts kuralları aynen.
- **Görüntü kuralı:** espor yayın görüntüsü Riot'un, Content ID riski var → klipten önce kaynağına ve hak durumuna bak; emin değilsen kendi çizimimiz/maskot sahnesiyle anlat ve kullanıcıya sor.
- **Sıklık (K-305):** günde EN FAZLA 2 Short, üretilen o gün yüklenir; viral konu, öncelik kendi uzun video kesitleri; zorunlu değil, odak uzun video. Saat K-325 (yukleme.md).

## Uzun video
- İzlenme saati için uzun video gerekli. Konu havuzu: yama analizinin uzun hâli, Worlds, Valorant, Riot MMO, Riot haberleri, ilginç bilgiler. Metin kullanıcının anlatım tarzında; araştırmayı Claude yapar. Sıklık kullanıcıya sorulur. Her uzun videonun yönlendiren Shorts'u da yapılır.
