# Sidecutterr yayın paketi v1 · ne nerede, nasıl kurulur

OBS tuvali 1920x1080. Kick ve Twitch'e aynı dosyalar gider (hepsi 4 MB altı).

| Klasör | İçerik | Nereye |
|---|---|---|
| `ekranlar/` | Başlıyor, Mola, Bitti, Sohbet (1920x1080) | OBS'de her biri ayrı sahne; Görüntü kaynağı |
| `ekranlar/offline.png` | Yayın kapalı | Twitch: Ayarlar → Kanal → Çevrimdışı görseli · Kick: Ayarlar → Profil → Offline banner |
| `hareketli/<model>/Stinger.webm` | Ağ fırlatan geçiş, şeffaf | OBS → Sahne Geçişleri → Stinger; geçiş noktası **733 ms** (3 modelde de kare 22) |
| `hareketli/<model>/TakipUyari.webm` | Yeni takipçi uyarısı, şeffaf | StreamElements/Streamlabs uyarı kutusu (video olarak); isim yazısı uyarı aracının kendi metin alanından |
| `hareketli/<model>/BasliyorLoop.mp4` | Hareketli "Yayın başlıyor" | Başlıyor sahnesinde Medya Kaynağı, "Döngü" açık |
| `kamera/` | 16:9, 4:3, 1:1 kamera çerçeveleri (şeffaf) | Oyun sahnesinde kameranın üstüne |
| `etiket/` | SON TAKİPÇİ / SON ABONE bandı (şeffaf) | Oyun sahnesi; isim OBS metin kaynağıyla sağdaki koyu alana |
| `paneller/` | 9 panel, 640x200 (320 genişlikte keskin görünür) | Twitch: Kanal → Hakkında → Panel ekle · Kick: About → Edit Panels; yazıları `panel_metinleri.md` |
| `profil/profil.png` | 800x800 | Twitch ve Kick profil resmi (daire kırpılır, yüz ortada) |
| `profil/banner_twitch.png` | 1200x480 | Twitch profil banner'ı |
| `profil/banner_kick.png` | 1920x1080 | Kick kanal banner'ı (orta bant önemli) |
| `emote/` | 5 deneme emote: 500 (Kick) + 112/56/28 (Twitch) | Kick: emote 500x500 · Twitch: 112/56/28 |
| `rozet/` | Abone rozeti 72/36/18 | Twitch abone rozeti · Kick (resmî ölçü yok, 72 yüklenir) |

Notlar
- Mola ve Başlıyor ekranlarında sağdaki "SOHBET" kutusu OBS'deki sohbet kaynağının yeri (420x640, x=1420 y=300). Astra döngüsü 560x620 (x=1300 y=370) bırakıyor.
- Emote'lar şimdilik maskot pozlarından kırpma; asıl emote seti ayrı ifadelerle (GG, ağlama, nerf/buff…) çizdirilmeli.
- Yayın saatleri ve "Hakkımda" yazısı kullanıcıdan gelecek.
