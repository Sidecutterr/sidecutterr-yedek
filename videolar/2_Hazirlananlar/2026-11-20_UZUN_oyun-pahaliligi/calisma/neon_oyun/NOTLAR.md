# NOTLAR — `oyun.svg` ("Odasında bilgisayarla oyun oynayan genç ve cüzdanı")

## 1. Ne Yapıldı?
- **Tek dosya, saf SVG + SMIL animasyon (`oyun.svg`)**: `1920x1080` (`viewBox="0 0 1920 1080"`), tam **12 saniye** süreli, JavaScript ve dış dosya içermeyen, döngüsüz (`repeatCount="1" fill="freeze"`) ve `setCurrentTime` ile kare kare sürülmeye uygun animasyonlu çizgi film sahnesi oluşturuldu.
- **Karakter sürekliliği (`magaza.svg` uyumu)**: Klasördeki `magaza.svg` içinde `#character-root` olarak çizilmiş genç oyuncu karakteri; lacivert kapüşonlusu (`#1F3050`), boynundaki kırmızı kulaklığı (`#DF393C`), kısa siyah saçı (`#1B1C24`), açık teni (`#F6D2B8`), mavi kot pantolonu (`#486B91`) ve beyaz spor ayakkabıları (`#F7F4EE`) ile birebir aynı düz renkli, ince koyu konturlu (`#231C26`) sıcak çizgi film tarzında korunarak oyuncu koltuğuna oturtuldu ve tüm eklemleri/yüz ifadeleri yeni sahneye göre canlandırıldı.
- **Akşam oyuncu odası mekânı**:
  - Sıcak tarçın-kahve tonlu akşam duvarları, süpürgelik, meşe parke zemin ve geometrik desenli sıcak oda halısı.
  - Sol duvarda akşam alacakaranlık gökyüzü, hilal ay, yıldızlar ve sıcak ışıklı şehir silueti görünen perdeli pencere.
  - Sağ duvarda yazısız, soyut geometrik desenli ahşap çerçeveli poster; monitör üstünde küçük ahşap dekor rafı (sukulent, yazısız kitaplar, soyut oyun kolu silueti).
  - Çelik T-ayaklı geniş ahşap masa (karakterin kot pantolonlu bacakları ve beyaz ayakkabıları masa altında açıkça görünecek şekilde konumlandırıldı).
  - Masa üzerinde ortalanmış monitör, masa matı, mekanik klavye, hareketli oyuncu faresi, kupa, sıcak altın ışık konisi yayan mafsallı masa lambası ve yan paneli temperli camlı, içi hafif ışıklı (dönen CPU fanı, ışıklı RAM çubukları, GPU şeridi) oyuncu kasası.
- **Sıfır yazı / sıfır logo**: Dosyada hiçbir `<text>` veya `<tspan>` öğesi, okunabilir harf, rakam ya da marka logosu kullanılmadı.

---

## 2. Saniye Saniye Zaman Çizelgesi (0.0s – 12.0s)

| Zaman | Olaylar ve Animasyonlar |
| --- | --- |
| **0.0s – 5.0s** | Karakter oyuncu koltuğunda öne eğik (+8°) ve keyifli şekilde oyun oynuyor. Sol eli (arka kol) klavyede; 3 parmağı ritmik biçimde tuşlara basıyor ve klavyedeki tuşlar buna senkron parlıyor. Sağ eli (ön kol) oyuncu faresi üzerinde; fare ve el masa matında piksel-senkron biçimde geziyor. Ön ayağı hafifçe ritim tutuyor, gözler doğal şekilde kırpılıyor (`1.85s`, `4.15s`). Monitör ekranında soyut arcade/uzay oyunu (akan dağlar, perspektif ızgara, süzülen gemi, ateşlenen mermiler, dönen elmas/altıgen/halka hedefler ve `2.3s` vuruş parlaması) akıyor. Monitörün ışığı karakterin yüzüne ve kapüşonlu göğsüne renk renk (turkuaz, pembe, altın, zümrüt, mavi) vuruyor. Kasa içi fan dönüyor ve ışıklar hafifçe nefes alıyor. |
| **5.0s – 5.75s** | Monitördeki oyun görüntüsü tam `5.0s`'de donuyor; oyun dünyası takılır gibi sertçe sağa-sola titriyor (`5.0s–5.75s`) ve ekranda yatay glitch yırtılma şeritleri yanıp sönüyor. Monitör alt LED'i sarıya sonra uyarı kırmızısına dönüyor. Karakterin yüzüne vuran ekran ışığı titreşiyor. Karakter bir an duraksayıp `5.20s–5.55s` arasında şaşkınlıkla fareyi sağa-sola sallayıp tuşa basıyor, gülümsemesi şaşkın duraksamaya dönüyor. |
| **5.75s – 7.0s** | Donmuş oyun görüntüsü hafif kararırken, tam `5.75s`'de ekranın ortasında **düz beyaz, içi tamamen boş uyarı paneli** (`x=760..1160, y=300..440`) beliriyor (`6.08s`'de tam `1:1` boyutuna oturup `12.0s`'ye kadar sabit kalıyor). Ekran ışığı karakterin yüzüne parlak soğuk beyaz olarak yansıyor. Karakter hafifçe öne yaklaşıp gözlerini kısıyor, alnında küçük bir kırışıklıkla **kaşlarını belirgin şekilde çatıyor** ve somurtuyor. |
| **7.0s – 7.75s** | Karakter ellerini klavye ve fareden bırakıyor, tekerlekli oyuncu koltuğu hafifçe geriye kayıp sırtlığı yatarken kendisi de arkasına yaslanıyor (`+8°` → `-11°`). |
| **7.75s – 8.75s** | Sağ kolunu indirip sağ kot cebine uzanıyor (`8.15s`), cebinden kahverengi deri cüzdanını çıkarıyor (`8.12s`'de görünür) ve her iki elini göğsünün önünde birleştirerek cüzdanı göz hizasına kaldırıyor (`8.75s`). Başını cüzdana doğru eğiyor. |
| **8.75s – 9.15s** | Cüzdan iki yana genişçe açılıyor; içindeki banknot gözü ve kart yuvaları tamamen boş görünüyor. |
| **9.15s – 10.2s** | Tam `9.15s`'de açık boş cüzdanın ortasından küçük bir çizgi film **güvesi** çıkıp kanatlarını hızla çırparak kesikli bir çizgi izi bırakıp sol-yukarı pencereye doğru zikzak çizerek uçuyor (`12.0s`'de üst-solda sabitleniyor; beyaz uyarı panelinin üzerinden kesinlikle geçmiyor). Karakter `9.35s–10.0s` arasında şaşkın bir ifadeyle gözleriyle güveyi takip edip tekrar boş cüzdana bakıyor. |
| **10.2s – 12.0s** | Karakter `10.2s–10.55s` arası küçük bir nefes alıp ardından `10.55s–11.4s` arasında **omuzlarını belirgin biçimde düşürerek** öne çöküyor, göz kapakları bıkkınlıkla yarı kapanıyor, kaşları üzgün biçimde düşüyor ve ağzından çizgi film tarzı hafif bir **iç çekme nefes bulutu** (`10.6s–11.75s`) çıkıyor. `12.0s` sonunda üzgün biçimde boş cüzdanına bakan son karede donuyor. |

---

## 3. Boş Beyaz Panellerin Tam Koordinatları

Sahnedeki tek yazı yerleştirme paneli:

| Panel ID | Açıklama | `x` Aralığı | `y` Aralığı | Genişlik × Yükseklik | Merkez | Görünme Zamanı |
| --- | --- | --- | --- | --- | --- | --- |
| `#warning-panel` | Monitör ekranı ortasındaki düz beyaz (`#FFFFFF`), içi tamamen boş uyarı paneli | **`760 .. 1160`** | **`300 .. 440`** | **`400 × 140`** | `(960, 370)` | `5.75s` (belirir) → `6.08s .. 12.0s` (tam `1:1` sabit) |

Referans yerleşim bilgisi:
- **Monitör iç ekran alanı** (`#monitor-screen-clip`): `x=675..1245`, `y=208..532` (`570 × 324`, merkez `(960, 370)`).
- Uyarı paneli ekranın tam ortasındadır (sol/sağ `85px`, üst/alt `92px` boşluk). Üzerinde hiçbir cam yansıması, karartma, gölge veya uçan nesne geçmemektedir; içi tamamen saf `#FFFFFF` rengindedir.

---

## 4. Yapılamayanlar / Kısıtlamalar
- **Canlı tarayıcı/render doğrulaması yapılamadı**: Çalışma ortamında komut çalıştırma izni bulunmadığı için `oyun.svg` dosyası headless tarayıcıda (Chromium/SVG `setCurrentTime`) çalıştırılıp kare kare PNG olarak görsel incelemeye tabi tutulamadı. Tüm eklem açıları, el–fare senkronu, cüzdan açılma konumu ve güve uçuş rotası doğrudan trigonometrik dünya koordinatı hesaplamaları ve SMIL `keyTimes`/`keySplines` denetimi ile doğrulandı.
- **Saf SMIL kısıtları**: JavaScript kullanılmadığı için fare kablosu fare hareketiyle esnek fizik simülasyonu yerine fareye bağlı rijit bir kıvrım olarak hareket ediyor; ayrıca klavyede basılan tuşlar gerçek 3B derinlik perspektifi yerine renk parlamasıyla vurgulanıyor.
- **Cüzdanın açılış perspektifi**: Saf SMIL ile 3B perspektif döndürme bulunmadığından, cüzdanın üst kapağının açılışı menteşe ekseninde `scaleY` açılımı ile gerçekleştirildi.
