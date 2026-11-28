# Göz kontrolü — 2026-11-02_TEST_t1-harita-simulasyon (render öncesi)

Sen ayrı KONTROLCÜSÜN: bu videoyu sen yapmadın, sana niyet söylenmiyor. Kullanıcı (kanka) videoyu telefonda izleyip her kusuru görüyor; amaç 480p bitince 'hata yok' diyebilmek. Türkçe yaz.

## 1. Önce sadece bak (niyet yok)
Şu sayfaları sırayla Read ile aç (her sayfada 4 büyük kare; etikette zaman ve kare no; kırmızı çerçeve = makine ölçümünün hata bulduğu kare):
- `D:\Youtube Otomasyon\YOUTUBE KANALLARI\Sidecutterr\3_Denemeler\2026-11-02_TEST_t1-harita-simulasyon\calisma\kontrol_sahne_1.jpg`
- `D:\Youtube Otomasyon\YOUTUBE KANALLARI\Sidecutterr\3_Denemeler\2026-11-02_TEST_t1-harita-simulasyon\calisma\kontrol_sahne_2.jpg`
- `D:\Youtube Otomasyon\YOUTUBE KANALLARI\Sidecutterr\3_Denemeler\2026-11-02_TEST_t1-harita-simulasyon\calisma\kontrol_sahne_3.jpg`
- `D:\Youtube Otomasyon\YOUTUBE KANALLARI\Sidecutterr\3_Denemeler\2026-11-02_TEST_t1-harita-simulasyon\calisma\kontrol_sahne_4.jpg`
- `D:\Youtube Otomasyon\YOUTUBE KANALLARI\Sidecutterr\3_Denemeler\2026-11-02_TEST_t1-harita-simulasyon\calisma\kontrol_sahne_5.jpg`

Her karede: ne görüyorsun? Arkada kalan, kesik, boş, okunmayan, garip duran, üst üste binen, taşan, yarım kalan, yerinde durmayan bir şey var mı? Her kare için tek satır (`gozlem`).
Makinenin göremediği, 31 Eki'de kaçanlar: ait olduğu şeklin/kartın tamamen DIŞINA düşmüş etiket; resim olmayan (çizilmiş) duvar ya da arka planın kenarında boş/siyah şerit; yarım boş pencere ya da sayfa; bölünmüş, yarım kalmış ok/yazı.

## 2. Sonra kuralları tek tek denetle
Oku: `D:\Youtube Otomasyon\_sistem\asistan\BEYIN.md` satır 22–52 (kullanıcı kim, çalışma tarzı; 'kuralda yoksa da gör'), sonra:
- `D:\Youtube Otomasyon\.claude\skills\sidecutterr-lol\SKILL.md`
- `D:\Youtube Otomasyon\.claude\skills\sidecutterr-lol\kartlar\render_kontrol.md`
- `D:\Youtube Otomasyon\.claude\skills\sidecutterr-lol\kartlar\kurgu_lol.md`
- `D:\Youtube Otomasyon\_sistem\bilgi\Hata kataloğu.md` (bilinen hatalar; G/U/K kodları)

Kartlardaki ekranla ilgili HER kuralı tek tek kareler üzerinde denetle: `tamam` / `cignendi` (+ kare) / `kapsam_disi` (ses, yükleme, metin gibi karede görünmeyenler). Kuralı atlamak yok.

## 3. Ekran sahnenin amacını gösteriyor mu?
Şimdi aç: `D:\Youtube Otomasyon\YOUTUBE KANALLARI\Sidecutterr\3_Denemeler\2026-11-02_TEST_t1-harita-simulasyon\calisma\goz_kontrol_sahneler.md` (her karede o an okunan cümle). Her kare için: ekran cümlenin anlattığını gösteriyor mu? (logo yerine emoji, kavram yerine boş kart, alakasız görsel = hayır)

## Çıktı
Kendi cevabında kısa özet ver; ayrıca SADECE şu dosyayı yaz (projede başka hiçbir dosyaya dokunma):
`D:\Youtube Otomasyon\YOUTUBE KANALLARI\Sidecutterr\3_Denemeler\2026-11-02_TEST_t1-harita-simulasyon\calisma\goz_kontrol_ajan.json`
```json
{"bakilan_sayfalar": ["kontrol_sahne_1.jpg", "..."],
 "gozlem": [{"kare": "1:23.5", "ne_var": "...", "garip": "yok | ..."}],
 "kurallar": [{"kural": "kuralın metni (kısa)", "kaynak": "kart adı", "durum": "tamam | cignendi | kapsam_disi", "kare": "1:23.5"}],
 "amac": [{"kare": "1:23.5", "gosteriyor_mu": "evet | hayir", "neden": "..."}],
 "bulgular": [{"kare": "1:23.5", "sorun": "ne yanlış, nerede", "kural": "çiğnenen kural ya da 'kuralda yok'", "oneri": "nasıl düzelir"}]}
```
- Her çiğnenen kural ve amacı göstermeyen her sahne `bulgular`'a da yazılır. Şüpheli ama emin olmadığın şey de bulgudur
  ("gördüm ama takmadım" yok). Hiç bulgu yoksa `bulgular: []` — ama önce bir kez daha bak.
- Beğendiğin bir şey varsa özette bir cümle (sadece hata avcısı değilsin).

