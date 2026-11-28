# sidecutterr-lol · Yükleme: YouTube, Instagram, TikTok, hikâye

Ne zaman: yukle.py / Instagram / TikTok / Studio işlerinden önce (bekçi zorlar).

> **Chrome işleri Codex'te (K-285):** bu karttaki "Claude in Chrome" adımlarını `codex-chrome` skill'iyle Terra'ya ver, parça yöntemi gerekmez; `dar-ajan` yedek. Onay, saat ve kontrol kuralları aynen geçerli.

## UZUN video sadece YouTube (K-312) — ZORUNLU
- Uzun video (`_UZUN_`) SADECE YouTube'a; IG ve TikTok'a yalnız Short (ayrı `_SHORT_`); orada Short kanalın reklamıdır, uzun videoya yönlendirmez (K-339). Eski kayıtta uzun hali IG/TikTok'ta görünse de örnek alınmaz. codex_chrome.py ve bekçi engeller.

- **Link yok (K-339, bütün kanallar):** Short açıklamasına (aciklama.txt, instagram.txt, TikTok) uzun video linki, link yer tutucusu ya da "tamamı uzun videoda" satırı konmaz. YouTube'da bağ sadece "İlgili video" ile. kontrol.py Y17 denetler.

## Uzun video yayın günü paketi (K-315) — ZORUNLU
- Uzun video planlanınca aynı gün için yönlendiren 9:16 Short (ayrı `_SHORT_` klasörü, K-309 kapanışı) YouTube + Instagram + TikTok'a uzun videonun saatinde ya da tercihen **1 saat sonrasına** planlanır. YouTube'da Short'un "İlgili video"su uzun video (uzun video herkese açılınca Studio'dan).
- Instagram'a uzun videoyu duyuran **hikâye** (yayın günü, kitlenin aktif saatinde; "bugün <saat>'te YouTube'da", bağlantı profilde). Yol: Hikâye bölümü (`instagram.py hikaye`).
- Adımlar sorulmaz; yapılır, bildirilir.

## Yayın: YouTube Shorts + Instagram Reels
- **Önce final video, sonra planlama:** final render önce kullanıcıya gönderilir; izleyip beğenince "planlayayım mı?" diye sor, saat konuşulur, sonra planla. Finalden hemen sonra kendiliğinden yükleme yok.
- Her Short hem YouTube'a hem Instagram Reels'e gider. K-299: gün ve saati Claude seçer, kullanıcıya bildirir.
- YouTube: `yukle.py` (planlamayı YouTube yapar). Instagram: `_sistem/araclar/instagram.py` (`giris`, `kontrol`, `dene`, `gonder`, `planla --at`, `iptal`).
- Instagram girişi + ngrok (Facebook sayfası yok): araç videoyu kısa ngrok tüneliyle açar, Instagram indirince kapatır. Meta uygulaması "Sidecutterr Yayin".
- Instagram API'de saat ayarı yok: `planla` bir kerelik Windows görevi kurar, o saatte bilgisayar açık olmalı. Kayıt: `00_SONUC/instagram_log.txt`, sonuç `00_SONUC/instagram.json`.
- Açıklama: varsa `00_SONUC/instagram.txt`, yoksa başlık + açıklama + etiketler (#). Sınır 2200 karakter, 30 hashtag.
- **Temizlik:** video her platformda planlanınca `python _sistem/araclar/temizlik.py` (liste) → `--sil` (Geri Dönüşüm Kutusu). Sadece ara dosyalar gider (yükleme parçaları, ham render, test/telefon kopyaları, video içi node_modules, eski ses yedekleri); 00_SONUC, metin, notlar, src, public, kaynak, ses ve hafıza/kasa dokunulmaz.
- TikTok: API kullanılmaz. ZORUNLU: Chrome + TikTok Studio "Planla", aynı saatte, orijinal dosya (aşağıda "TikTok yükleme").
- **Saat (K-325):** sabit saat yok. 09:00–00:00 arası, kitlenin aktif saatine göre; her video farklı saatte, önceki videonun saati kopyalanmaz. Claude seçer, sormaz, bildirir; kullanıcı söylerse o. Yükleme `--at "YYYY-MM-DD HH:MM"` ile (`--sonraki` kullanılmaz).
- Sonuçlar: `python instagram.py istatistik "Sidecutterr"` + `analitik.py "Sidecutterr"` → video notlarına.
- **Yayın bilgileri:**
  - YouTube başlığı **kısa ve tıklatan**, örn. "MEL'İN YANSITMASI GİDİYOR | 26.22 #lol #yamanotları"; sınır kanal.json `recete.shorts.baslik_max`, kontrol Y8. Eski kalıp ("26.21 Yaması Düzenlenen Şampiyonlar | League of Legends #yamanotları #leagueoflegends") kullanılmaz.
  - **K-300:** başlık ve kapak tıklatır, başlıkta aranan ad (şampiyon, takım, turnuva, yama no); açıklama her videoda, ilk satır ana kelimeli tek cümle, hashtag sonda; 6–10 videoya özel etiket (kalıp `_sistem/bilgi/Konular/YouTube Türkçe SEO.md`, kontrol Y15); kaynak yazılmaz.
  - Kategori **Kişiler ve Bloglar** (`kategori.txt` = kisiler; kanal varsayılanı 22).
  - Instagram (`00_SONUC/instagram.txt`): ilk satır kısa başlık ("26.21 yamasında düzenlenen şampiyonlar"), sonra `#lol #yamanotları #leagueoflegends #lolgüncelleme`.

## Uzun video açıklaması (K-308)
- UZUN video açıklamasında yorum çağrısından sonra "Bizi takip edin:" bloğu: Instagram https://www.instagram.com/sidecutterrz/ ve TikTok https://www.tiktok.com/@sidecutterr. Shorts açıklamalarında yok.


## Reels ve karusel Chrome'dan
- instagram.com → Oluştur → Gönderi → dosya (10 MB üstü video: `tiktok_parca.py` parça yöntemi, sayfada `#claude_parca` gizli input görünür olmalı: opacity 0.01, aria-label) → oran: video Orijinal, karusel 4:5 → kapak ilk kare → açıklama `00_SONUC/instagram.txt` → yapay zekâ etiketi KAPALI → "deneme (trial) Reels" KAPALI → 'İçeriği planla' aç, saat alanına tıklayıp rakamları tek tek bas → Planla → instagram.com/scheduled_content/ ile doğrula → `00_SONUC/instagram.json`.
- Eski yol (instagram.py hazirla + bulut rutini) kullanılmaz; bilgisayar kapalı olsa da Instagram kendisi yayınlar.

## TikTok yükleme — ZORUNLU KURAL
- **Her Sidecutterr videosu YouTube, Instagram ve TikTok'a aynı tarih ve saatte gider** (saat K-325). TikTok atlanmaz; bekçi TikTok'a gitmemiş videoyu oturum başında listeler (`kanal.json → recete.tiktok`). Yöntem tartışılmaz, adımlar aynen.
- **TikTok'a sadece video gider:** karusel ve hikâye gitmez. Instagram'da aynı videolar aynı saatte Chrome'dan planlanır; bekçi Instagram'a planlanmamışı listeler (`recete.instagram_video`), hikâye stoğunu sayar (`recete.hikaye.stok`).
- **Yol: Chrome + TikTok Studio** (tiktok.com/tiktokstudio/upload, Sidecutterr hesabı açık). Genel onay var; her seferinde video + saat listelenir.
- **Kalite düşürülmez. Parça yöntemi:** `python _sistem/araclar/tiktok_parca.py VIDEO` → `calisma/tiktok_parca/parca_NN.bin` (7 MB) + SHA-256. Sayfada gizli `<input type=file id=claude_parca>` oluştur (onchange parçaları `window.__parts`'a ekler), her parçayı AYRI `file_upload` çağrısıyla ver, sonra `new Blob(parçalar)` → SHA-256 karşılaştır → eşleşirse `DataTransfer` ile TikTok'un `input[type=file]`'ına koy + `change` olayı. Yerel sunucudan `fetch` olmaz (CSP). Bitince parça klasörü silinir, `00_SONUC/tiktok.json` yazılır.
- Açıklama alanı: önce JS ile `[contenteditable=true]`'ya odaklan ve içeriğini seç (ctrl+a tüm sayfayı seçer), sonra Delete + yaz.
- Açıklama: instagram.txt metni + hashtag'ler (#lol #yamanotları #leagueoflegends #lolgüncelleme); hashtag'leri yazarak gir (hazır etiketler kayıyor).
- Kapak: TikTok ilk kareden alır (kapak ilk karede).
- **Planla** (TikTok'un planlayıcısı, bilgisayar açık olmak zorunda değil): YouTube'la aynı saat. Dakika listesi kayar; yakınlaştırıp doğrula. Düğme: `find`.

## Hikâye
- `python _sistem/araclar/instagram.py hikaye "Sidecutterr" GORSEL.jpg` (1080x1920 JPG; önce `--dene` = paylaşmaz). API'de bağlantı çıkartması ve planlama yok: görsele "Bağlantılar profilde" yazılır, verilen saatte Claude komutu çalıştırır. instagram.com'daki "Create Story"/"Add story" vidIQ aracı (filigran) kullanılmaz. Şablon: `3_Denemeler/2026-10-26_HIKAYE_takip`.
- Kullanıcı ara ara hikâye istiyor ("takip edin, yakında Kick'te yayınlar" gibi); API ile mümkün mü kontrol edilecek.

## YouTube Shorts kapağı Studio'da
- **K-250:** yüklemeden sonra Chrome ile Studio > video > Küçük resim > Seçenekler > Videodan seç > ilk kare > Bitti > Kaydet; yenileyip doğrula; `00_SONUC/youtube_kapak_secildi.txt`. API kapağı Shorts'ta tutmuyor.
- Kaydetmeden sayfadan çıkma ('ayrıl' penceresi eklentiyi kilitliyor, K-251).

## Shorts kapağı Terra akışı (K-298)
- Terra önce kapak görseline bakar, "Videodan seç" karelerini onunla karşılaştırır, eşleşeni seçer; eşleşen yoksa sormadan kapak dosyasını yükler. Yazı görünse de adım atlanmaz. Sonuç kayıttan doğrulanır. Ayrıntı `codex-chrome/terra_kurallar.md`.

## Yorum turu (K-310)
- Yorumlara cevap yazılmaz (YouTube, Instagram, TikTok). Güzel, küfürsüz yoruma kalp/beğeni bırakılır; küfürlü/alaycı/tartışmalı olana dokunulmaz, raporda not edilir.
- Yorum turu K-329: önce sadece oku; cevap da beğeni de sohbette tek tek konuşulur, konuşma bitmeden hiçbir şey atılmaz, sonda karar listesi topluca uygulanır. Yorum kısaltılmaz, özetlenmez: yazıldığı gibi aynen verilir (yazım hataları dahil); gerekirse altına 'şundan bahsediyor' diye kısa açıklama.
- Tur sonunda yorumlar `_sistem/asistan/yorum_testi/<tarih>.md` ve sohbette verilir, cevaplanabilecekler için öneri cevap yazılır; sadece kullanıcının sohbette onayladığı atılır.
