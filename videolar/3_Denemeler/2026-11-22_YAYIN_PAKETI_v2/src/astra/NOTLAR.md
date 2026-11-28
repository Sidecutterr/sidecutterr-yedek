# SIDECUTTERR · Yayın paketi v2

Tüm sahneler 30 fps. Maskotun kırmızı maskesini, çapraz kesilmiş koyu metal paneller ve kesik boyunca yürüyen ince bir ışık tamamlar.

| Bileşen | Tuval | Süre |
| --- | --- | --- |
| `Stinger` | 1920×1080, alfa | 45 kare |
| `Uyari` | 1200×500, alfa | `kare` prop’u, varsayılan 150 |
| `BasliyorLoop`, `MolaLoop`, `BittiLoop`, `SohbetLoop` | 1920×1080, opak | 300 kare |

**OBS stinger geçiş noktası 22. karedir** (0 tabanlı, yaklaşık 733 ms). 20–24. karelerde paneller ekranı tamamen örter. İlk ve son kare şeffaftır. Stinger ve uyarı çıktılarında alfa kanalı korunmalıdır.

Remotion Root içinde `<Sahneler/>` tüm kompozisyonları kaydeder. PNG’ler Remotion’un statik dosya dizininin kökünden okunur. `set="kilicli"` varsayılandır. Kılıçsız sette mola için `k0_sirt.png`, bit uyarısı için `k0_sasirma.png` aynı dizine eklendiğinde kullanılır.

`UYARILAR` altı hazır uyarının kimliğini, etiketini, pozunu ve süresini içerir. Abone ve hediye abonelik 240, diğerleri 150 karedir. Yayın aracı adı yazacaksa `isim=""` kullanılır. İsim alanı x=471–1081, merkezi y=278’dir.

Dört döngüde sohbet kaynağı (1200, 110) konumunda 660×860’tır. `SohbetLoop` kamera alanı (80, 170) konumunda 1080×608’dir. OBS’de medya döngüsünü açın.
