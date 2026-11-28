# Sidecutterr Yayın Paketi v2 — Teknik ve Tasarım Notları

## Tasarım Dili (v2)
Önceki sürümdeki örümcek ağı dili tamamen kaldırıldı. Yeni tasarım dili; maskotun parlak kırmızı katanasından ve keskin deri trençkot siluetinden beslenen **katana kesiği**, **çapraz kesilmiş koyu obsidyen paneller**, **ince kırmızı-beyaz ışık hatları** ve **yükselen kor (ember) parçacıkları** üzerine kuruldu.

- **Renk Paleti:** Neredeyse siyah zemin (`#0B0B0E`), maskot kırmızısı (`#E3101A`), saf beyaz (`#FFFFFF`) ve nötr koyu gri tonları. Başka renk kullanılmadı.
- **Tipografi:** `@remotion/google-fonts/Montserrat` (`latin` + `latin-ext`, 500–900 ağırlıklar). Türkçe karakterler (`İ, Ş, Ğ, Ü, Ö, Ç`) eksiksiz desteklenir. Başlıklar düz beyaz/kırmızı ve keskindir; parlama/neon efekti kullanılmadı.
- **Maskot Kullanımı:** Tüm bileşenler `set: "kilicli" | "kilicsiz"` prop'u alır (varsayılan `"kilicli"`). `"kilicli"` → `k1_*.png`, `"kilicsiz"` → `k0_*.png`. `MASKOTLAR.md` içindeki görünür sınır (bbox) değerleri kullanılarak hizalama yapılır; hiçbir maskot görseli kendi 1254×1254 piksel boyutundan büyük gösterilmez.

---

## Bileşenler (`Sahneler.tsx`, 30 fps)

### 1. `Stinger` (1920×1080, 45 kare / 1,5 sn, şeffaf arka plan)
- **OBS Stinger Kesme Karesi (Transition Point):** **22. kare** (`~733 ms`).
- **Kare Garantileri:**
  - **Kare 0** ve **Kare 44** tamamen boş/şeffaf.
  - **Kare 20–24** arası (beş kare boyunca) ekran sıfır şeffaf boşlukla %100 kapalıdır.
- **Fikir:** Maskot (`gosterme` pozu) soldan hızla girip çapraz (`-24°`) bir katana/el kesiği atar. Kesik çizgisinden önce kırmızı öncü paneller, ardından koyu obsidyen paneller iki yöne açılarak ekranı kapatır; ortada `SIDECUTTERR` başlığı görünür. 25. kareden itibaren ikinci bir kesik parıltısıyla paneller ve ortadaki başlık kesik çizgisi boyunca ikiye bölünerek açılır, maskot hızla çıkar.

### 2. `Uyari` ve `UYARILAR` (1200×500, şeffaf arka plan)
- **Süre:** `kare` prop'u ile dinamik (varsayılan `150` = 5 sn; `240` = 8 sn vb. destekler). Çıkış animasyonu `kare` değerine göre sondan geriye hesaplanır; **son kare (`kare - 1`) tamamen boştur**.
- **Sabit Yerleşim (uyarı aracı uyumlu):**
  - Kart alanı: `x 395–1135`, `y 152–352`
  - Etiket (`etiket`): `y ~200` (`x 471–1081`)
  - İsim (`isim`): `x 471–1081`, dikey merkez `y 278`, temel yazı yüksekliği `~58 px` (`Montserrat 800`, düz beyaz). Uzun isimler otomatik küçülerek alana sığar. `isim=""` verildiğinde isim alanı tamamen boş bırakılır; varsayılan değer `"kullanici_adi"`.
  - Maskot (`x 35–450`, `y 22–478`): Hiçbir pozda `x 471` isim alanına binmez.
- **Fikir:** Sol dikiş hattından dikey-çapraz bir kesik parlar; kesikten maskot çıkarken sağa doğru çapraz kesimli uyarı kartı açılır, alt kenardaki ince kırmızı süre çizgisi uyarı boyunca akar ve çıkışta kart kesik hattına kapanır.
- **`UYARILAR` listesi:** `TakipUyari`, `AboneUyari`, `HediyeAboneUyari`, `BitUyari`, `BagisUyari`, `RaidUyari`.

### 3. Tam Ekran Döngüler (1920×1080, 300 kare / 10 sn, opak arka plan)
Tüm animasyonlar (maskotun sakin nefes alması, çerçeve etrafındaki kırmızı ışık hattı, arka plan kesik parıltıları, sinematik ortam ışığı ve kor parçacıkları) 300 karelik kapalı periyotla hesaplandığı için **kare 299 → kare 0 geçişi kusursuzdur**.

- **`BasliyorLoop`** — `"YAYIN BAŞLIYOR"`, `"Birazdan buradayız, yerini al."`, maskot `duruyor`.
- **`MolaLoop`** — `"KISA BİR MOLA"`, `"Hemen dönüyorum, bir yere gitme."`, maskot `sirt` (`k0_sirt.png` hazır olduğunda kılıçsız sette otomatik çalışır).
- **`BittiLoop`** — `"YAYIN BİTTİ"`, `"İzlediğin için sağ ol, bir sonrakinde görüşürüz."`, maskot `selam`.
- **`SohbetLoop`** — `"SOHBET · SIDECUTTERR"` başlığı, maskot yok.
- **Zorunlu OBS Yerleşimleri:**
  - Dört döngüde sağda sohbet çerçevesi: `x=1200, y=110, 660×860` (içi koyu ve boş, üstünde `SOHBET` etiketi).
  - `SohbetLoop` kamera çerçevesi: `x=80, y=170, 1080×608` (içi koyu ve boş).
  - Üç maskotlu döngüde maskot `x 705–1185` aralığında boydan ve ayakları görünür biçimde yer alır; başlık, alt yazı, sosyal hesaplar (`y ~930`) ve OBS kutuları birbirine binmez.
