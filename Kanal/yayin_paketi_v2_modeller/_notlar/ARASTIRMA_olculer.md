# Sidecutterr · Twitch + Kick yayın paketi araştırması (2026-11-21)

Hedef (BEYIN_kanal): Instagram kitlesi → Kick/Twitch yayını. Bu dosya ölçüleri, paket satıcılarının içeriğini ve bizim maskotlu paket önerimizi toplar.
Durum: araştırma bitti; v1 paket üretildi (21 Kas) → `3_Denemeler/2026-11-21_YAYIN_PAKETI/DURUM.md`.

## 1. Sonuç (kısa)
- Her şeyin ana tuvali **1920×1080** (OBS tuvali). Paneller **320 px genişlik**. Ekranlar (başlıyor / mola / bitti / yayın kapalı) 1920×1080.
- Satılan "full paket" hep aynı çekirdek: 4–5 ekran + kamera çerçeveleri + etiketler + uyarılar (alert) + geçiş (stinger) + 18–43 panel + banner/offline + OBS'e tek tık kurulum dosyası.
- Emote ve abone rozetleri pakette genelde YOK, ayrı satılıyor. Biz kendimiz yapabiliriz.
- Twitch ile Kick'te tek fark dosya sınırları: Kick 4 MB, Twitch 1–10 MB. **Hepsini 4 MB altında üretirsek iki platformda da aynı dosya çalışır.**

## 2. Ölçü tablosu

| Varlık | Twitch | Kick | Bizim üreteceğimiz |
|---|---|---|---|
| Profil resmi | 256×256 (öneri), 10 MB | en az 128×128, 4 MB, JPG/PNG | **800×800 PNG** (ikisine de) |
| Profil banner | 1200×480, 10 MB; önemli kısım solda | en az 1280×700, 4 MB | Twitch **1200×480**, Kick **1920×1080** (ayrı) |
| Yayın kapalı (offline) | 1920×1080 (yaygın; resmî belge bulunamadı), 10 MB | 1920×1080, 4 MB (resmî) | **1920×1080 JPG/PNG <4 MB** |
| Panel | 320 genişlik; yükseklik en fazla 600 (çelişkili kaynak: 300), <1 MB | panel var (About → Edit Panels), resmî ölçü yok; 320 genişliğe ölçekleniyor | **320×100 başlık paneli** + istenirse 320×(160–600) içerik; <1 MB |
| Emote | Tek PNG 112–4096 px ya da 28/56/112 seti, <1 MB; animasyonlu GIF | **500×500 PNG/GIF**, <1 MB; 60 kanal + 24 abone emote | Ana çizim **500×500** (Kick), ondan 112/56/28 küçültme (Twitch) |
| Abone rozeti | 18/36/72 PNG, şeffaf, <25 KB | resmî ölçü yok, "PNG şeffaf"; aşamalar: başlangıç, 2-3-6-9 ay, 1–8 yıl | Ana çizim **72×72** → 36, 18 |
| Bit rozeti / kanal puanı ikonu | 18/36/72 · 28/56/112 | — | gerekirse sonra |
| Geçiş (stinger) | 1920×1080 WebM (şeffaf), 1–2 sn, ilk/son kare boş, kesme noktası ekran tam kapalıyken (ör. 2 sn'de 1000 ms) | aynı (OBS'de) | **1,5 sn WebM alfa + sessiz kopya** |
| Dikey yayın (TikTok Live / Kick mobil) | — | — | 1080×1920 (ikinci aşama) |

## 3. Satıcılar ne koymuş (örnekler)
- **StreamSpell / Visuals by Impulse "Project"** (~21 $): animasyonlu Başlıyor/Mola/Bitti + 6 ara ekran + Offline, 12 uyarı (sesli), kamera 4:3 / 9:16 / 16:9, etiketler, 41 panel, stinger, PSD + AE kaynak; 1920×1080 MOV/MP4/WebM. Kick ve TikTok uyumlu diyorlar. LoL temalı "Challenger" paketi de var.
- **Elgato Marketplace "Monochrome" (GETREKT)** (~40 $): 3 ekran + modüler ara ekran, 15 uyarı, **7 kamera çerçevesi (16:9, 4:3, kare, dikey)**, 1 stinger, 18 panel, offline + sosyal banner.
- **Nerd or Die "Stealth/Uplink"**: Başlıyor/Mola/Bitti/Ara/Boş ekran, 4:3 + 16:9 kamera, paneller, stinger (kesme noktası 500 ms); uyarılar ayrı ~10 $.
- **OWN3D**: kamera, etiketli overlay, "sohbet ekranı", geçiş, WAV sesli uyarılar, profil tasarımı; Kick abone rozetini ayrı satıyor (36×36).
- **WDFlat**: ücretsiz, sadece PNG/PSD statik 41 dosya.
- **Streamlabs temaları**: abonelikle; yatay + dikey "Dual Output" temaları.

**Ortak iyi taktikler (alacağımız):**
1. Tek renk paleti her yerde (bizde siyah + kırmızı + beyaz diş vurgusu, ağ deseni).
2. Yazılar resme gömülmez; OBS metin kaynağı olarak düzenlenebilir kalır (oyun adı, saat, son takipçi).
3. Her en-boy oranına ayrı kamera çerçevesi.
4. Stinger'ın sessiz kopyası.
5. OBS sahne koleksiyonu tek tık içe aktarma.

## 4. Bizim paket önerisi — "Sidecutterr Yayın Paketi v1"
Maskot: mevcut maskot + "5_yayinci" (oyuncu koltuğu, kumanda) ve "4_buyucu" kostümleri (`3_Denemeler/2026-11-17_MASKOT_v2/cikti/`). Poz seti `Kanal/varliklar/maskot/teslim/`.

**1. aşama (statik, hızlı):**
- Ekranlar 1920×1080: **Yayın Başlıyor** (maskot koltukta), **Mola** (maskot sırt dönük / su içiyor), **Yayın Bitti** (el sallıyor), **Yayın Kapalı / Offline** (yayın saatleri + sosyal hesaplar), **Sohbet** (Just Chatting, kamera + chat kutusu yeri).
- Oyun içi overlay: kamera çerçevesi 16:9 + 4:3 + 1:1; alt bant etiketleri (son takipçi, son abone).
- Paneller 320×100: Hakkımda, Instagram, TikTok, YouTube, Discord, Bağış, Kurallar, Kurulum (PC), Yayın Saatleri.
- Profil resmi 800×800, Twitch banner 1200×480, Kick banner 1920×1080.

**2. aşama (hareketli):**
- Stinger 1,5 sn: maskot ağ fırlatıp ekranı kaplar → açılır (WebM alfa, Remotion ya da AE).
- Uyarılar: takip / abone / bağış / raid; maskot pozlarıyla kısa animasyon + telifsiz ses.
- Hareketli ekran döngüleri (10–15 sn loop, WebM).

**3. aşama (topluluk):**
- Emote seti (6–8): gülme, şaşırma, selam, GG, "nerf", "buff", ağlama… 500×500 ana çizim.
- Abone rozetleri: maske giderek parlayan / ağ deseni büyüyen seri, 72×72 ana çizim.
- Dikey 1080×1920 sürüm (TikTok Live / Kick mobil).

**Üretim yolu:** görseller Codex image_gen (maskot referanslı, her görselde logo kontrolü — ayakkabıda Nike swoosh riski), metinler ve düzen bizde (Python/Remotion ile PNG/WebM). Ücretsiz; satın alma yok. Sesler telifsiz/Content ID'siz.

## 5. Doğrulanamayanlar
- Twitch offline görseli için resmî belge yok (1920×1080 herkesin kullandığı ölçü).
- Twitch panel yükseklik sınırı kaynaklarda çelişkili (300 / 600); 600 altında kalırsak sorun yok, yüklerken önizlemede bakılır.
- Kick abone rozeti piksel ölçüsü resmî değil (OWN3D 36×36 diyor); 72×72 ana çizimden küçültmek güvenli.
- help.twitch.tv sayfaları doğrudan açılmadı; Twitch sayıları o sayfaların arama özetlerinden.

## Kaynaklar
- Twitch: [kanal sayfası kurulumu](https://help.twitch.tv/s/article/channel-page-setup?language=en_US) · [emote](https://help.twitch.tv/s/article/emote-guidelines?language=en_US) · [abone rozeti](https://help.twitch.tv/s/article/subscriber-badge-guide?language=en_US) · [bit rozeti](https://help.twitch.tv/s/article/custom-bits-badges-guide?language=en_US)
- Kick: [profil/banner/offline](https://help.kick.com/en/articles/7120563-how-to-update-your-profile) · [emote](https://help.kick.com/en/articles/7113467-how-to-add-edit-kick-emotes) · [abone rozeti](https://help.kick.com/en/articles/11390623-subscription-badges-what-they-are-how-they-work-and-how-to-add-yours) · [paneller](https://help.kick.com/en/articles/7109352-how-to-add-or-remove-kick-channel-panels)
- Elgato: [paneller](https://docs.elgato.com/obs/panels) · [stinger](https://docs.elgato.com/obs/transitions/stinger-transitions) · [Monochrome paketi](https://marketplace.elgato.com/product/monochrome-d9d23b3e-040b-4754-b1bc-7f36f9d1b112) · [Project paketi](https://marketplace.elgato.com/product/project-61987b48-20b0-4b3c-902b-64ccaf4b0338)
- StreamSpell: [Project](https://store.streamspell.com/products/project-stream-package) · [Team Player](https://store.streamspell.com/products/team-player-stream-package) · [Challenger (LoL)](https://store.streamspell.com/products/challenger-stream-package) · [dikey+yatay paketler](https://www.streamspell.com/post/best-stream-packages-for-twitch-dual-format-streaming)
- Nerd or Die: [Stealth](https://nerdordie.com/product/stealth/) · [kurulum rehberi](https://nerdordie.com/how-to-set-up-live-stream-overlays-and-alerts/)
- OWN3D: [OPS paketi](https://www.own3d.tv/en/product/ops-series-package/) · [Kick rozetleri](https://www.own3d.tv/en/shop/kick-sub-badges/)
- WDFlat: [Skull Pirate](https://wdflat.com/product/skull-pirate/) · Streamlabs: [temalar](https://streamlabs.com/themes)
- Ölçü rehberleri (üçüncü taraf): [Linearity](https://www.linearity.io/blog/twitch-size-guide/) · [Picsart](https://picsart.com/sizes/twitch/) · [Nerd or Die panel](https://nerdordie.com/blog/tutorials/twitch-panel-size-graphics/) · [Snappa offline](https://snappa.com/blog/twitch-offline-banner-size/)
