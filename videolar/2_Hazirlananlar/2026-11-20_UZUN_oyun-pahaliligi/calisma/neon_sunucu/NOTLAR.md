# NOTLAR — `sunucu.svg` ("Bellekler yapay zekâ sunucularına akıyor")

## 1. Ne Yapıldı?
- **Dosya**: `sunucu.svg` (`1920x1080`, `viewBox="0 0 1920 1080"`, süre tam **12 saniye**).
- **Teknik Kurallar**:
  - Tamamen tek dosya içi vektörel SVG; dış görsel, font veya JavaScript yok.
  - Tüm hareketler yalnızca SVG SMIL (`<animate>` ve `<animateTransform>`) ile tanımlandı.
  - Döngü yok (`repeatCount="1" fill="freeze"`): bütün animasyonların `begin + dur <= 12s` olacak şekilde ayarlandı; `setCurrentTime(t)` ile kare kare sürmeye tam uyumlu ve 12. saniyede son karede donar.
  - Hiçbir yerde `<text>`, harf, rakam, marka adı, logo veya noktalama işareti kullanılmadı.
  - Arka plan tamamen dolu, sıcak gün batımı/amber tonlarında (boş beyaz zemin yok).
- **Sahne Mimarisi ve Tarz**:
  - `magaza.svg` ile aynı düz renkli, `#231C26` ince koyu konturlu, sıcak tonlu çizgi film estetiği korundu.
  - **Sol tarafta**: Küçük, sıcak sarkıt lambalı ve çizgili tenteli bilgisayar parçası mağazası (`x=34..536`). İçinde üst rafta küçük GPU/soğutucu kutuları, orta göz hizasında **tamamen boş RAM rafı** (boş sergi stantları ve gölge izleri), ön tarafında cam vitrinli ahşap tezgâh ve konveyörün bıraktığı nadir bellekler için küçük ahşap toplama kasası bulunur.
  - **Ortada**: Testere çatılı, bacasından buhar yükselen bellek fabrikası (`x=664..1076`) ve çıkış tünelinden öne doğru inip ikiye ayrılan uzun Y-konveyör bandı (hareketli bant tırtıkları, dönen merdane tekerlekleri, çelik ayaklar ve turuncu-amber mekanik ayırıcı kol + kanal bariyeri).
  - **Sağ tarafta**: Dev, parlak, elektrik mavisi/camgöbeği ışıklı yapay zekâ veri merkezi binası (`x=1248..1892`). Panoramik cam cephe arkasında 4 büyük sunucu dolabı sütunu (56 adet sunucu bıçağı), yanıp sönen LED ve aktivite çubukları, bina dışından dolanan kalın güç/fiber kabloları ve içinde akan veri ışıkları ile parlayan RAM giriş ağzı yer alır.
  - **RAM Modülleri (`#ram-module`)**: Uzun ince PCB kartı, DDR çentikli altın pin şeridi, koyu metalik soğutucu ve üst turkuaz ışık çizgisiyle toplam **25 adet RAM modülü** (2'si sola mağaza tepsisine, 23'ü sağa veri merkezine — yaklaşık **10'da 9** oranında) akar.
- **Karakter (`#character-root`)**:
  - `magaza.svg` içindeki genç oyuncu karakteri (lacivert kapüşonlu, boynunda kırmızı kulaklık, kısa siyah saç, açık ten, kot pantolon, beyaz spor ayakkabı) birebir aynı çizim ve renk paletiyle `translate(362, 1022) scale(0.84)` konumunda mağaza tezgâhının önüne yerleştirildi.
  - Ön eline yerçekimiyle dikey sarkan, ızgaralı ve içi açıkça görünen **boş bir alışveriş sepeti** (`#shopping-basket`) eklendi.

---

## 2. Saniye Saniye Akış (0–12 sn)

| Zaman | Sahnedeki Olaylar |
|---|---|
| **0.0 – 1.0 sn** | Konveyör bandı çalışmaya başlar (tırtıklar ve merdaneler hızlanır). İlk RAM modülü (`M1`, `0.25s`) fabrika tünelinden çıkar; ayırıcı kol `0.65s`'de sola yönelir. Karakter tezgâh önünde boş sepetiyle umutlu bir gülümsemeyle bandı izler. Veri merkezi loş-orta mavi ışıkla çalışır. |
| **1.0 – 1.42 sn** | **Her iki düz beyaz boş panel** (mağaza üstü ve veri merkezi üstü) `1.0s`'de belirir ve hafif yaylanarak tam hedef koordinatlarına oturur (`fill="freeze"`). İkinci modül (`M2`, `1.05s`) fabrikadan çıkar; `M1` kavşaktan sola döner. |
| **1.42 – 4.0 sn** | Modüller eşit dağılıyormuş gibi görünür: ayırıcı kol sırayla sol (`M1`), sağ (`M2`), sol (`M3`), sağ (`M4`) yönlerine salınır. `M1` (`3.05s`) mağaza tezgâhındaki ahşap tepsiye düşer; `M2` (`3.65s`) veri merkezine girer. |
| **4.0 – 4.8 sn** | **Dönüm noktası**: Ayırıcı kol `4.0s–4.65s` arasında kesin bir hareketle **sağa döner (+60°)** ve kilitlenir; eşzamanlı olarak sol kanal bariyeri kapanır ve kavşak durum ışığı amberden parlak maviye döner. `M3` (`4.65s`) mağaza tepsisine düşen son nadir bellek olur. Karakter `4.6s`'de akışın kesildiğini fark edip duraksar (gülümseme kaybolur). |
| **4.8 – 8.0 sn** | Konveyör hızlanır; `M5`–`M15` modülleri `0.42s` aralıklarla seri hâlde sağdaki veri merkezine akar. Sol kol tamamen boş kalır. Veri merkezinin dış mavi halesi, zemin ve bant yansımaları, cam iç aydınlatması, sunucu LED'leri ve kablolardaki veri akışı belirgin biçimde güçlenip hızlanır. |
| **8.0 – 9.3 sn** | Karakter mağaza tezgâhının önünde başını **sola** (`7.78s–8.00s`) çevirip doğrudan mağazadaki **boş RAM rafına bakar**. Kaşları düşer, `8.3s`'de yüzünde üzgün ifade belirir. Sağda bellek akışı hız kesmeden devam eder (`M16`–`M18`). |
| **9.3 – 10.4 sn** | Karakter başını hızla **sağa** (`9.22s–9.44s`), yapay zekâ veri merkezine akıp giden bellek seline çevirir. Gözleri büyür, gözbebekleri küçülür, iç kaşları yukarı kalkarken dış uçları aşağı eğilir (**şaşkın ve üzgün**), ağzı hayal kırıklığıyla açılır, başının üstünde küçük şaşkınlık çizgileri ve şakağında damla belirir. |
| **10.0 – 12.0 sn** | **Final pozu**: Karakterin her iki kolu birden **iki yana genişçe açılır** (sol/ön kol elinde sallanan boş alışveriş sepetiyle sola, sağ/arka kol açık elle sağa doğru uzanır; sepet sarkaç salınımıyla doğal olarak durulur). `M21`–`M25` modülleri bant üzerinde veri merkezine akarken `12.0s`'de tüm sahne son karede donar (`fill="freeze"`). |

---

## 3. Boş Panellerin Tam Koordinatları

Her iki panel de **düz beyaz (`#FFFFFF`)**, **içi tamamen boş**, `#231C26` (`4.5px`) çerçeveli ve `rx="14" ry="14"` yuvarlatılmış köşelidir. İkisi de **`begin="1s"`** anında belirir ve `1.42s`'den itibaren `scale(1, 1)` ölçeğinde sabitlenir:

| Panel | Element ID | X Aralığı | Y Aralığı | Genişlik × Yükseklik | Merkez | Görünme Zamanı |
|---|---|---|---|---|---|---|
| **Mağaza Üstü Paneli** | `#panel-shop-blank` | `x = 120 .. 520` | `y = 70 .. 170` | `400 × 100` | `(320, 120)` | `1.0s` (`dur="0.38s"`, `fill="freeze"`) |
| **Veri Merkezi Üstü Paneli** | `#panel-datacenter-blank` | `x = 1240 .. 1760` | `y = 70 .. 170` | `520 × 100` | `(1500, 120)` | `1.0s` (`dur="0.38s"`, `fill="freeze"`) |

---

## 4. Yapılamayanlar / Sınırlamalar
- **Tarayıcı/Render Görsel Doğrulaması**: Ortam kısıtı gereği komut çalıştırılamadığı için SVG'nin tarayıcıda veya `setCurrentTime` ile kare kare gerçek render çıktısı çalıştırılarak görsel olarak kontrol edilemedi; tüm koordinatlar, `clipPath` sınırları ve SMIL `keyTimes`/`keySplines` dizileri analitik olarak hesaplanıp doğrulandı.
- **Baş Dönüşü Tekniği**: Karakterin `7.8–9.3s` arasında sola (boş rafa) ve `9.3s`'de tekrar sağa (akan modüllere) bakması, `magaza.svg`'deki 3/4 baş çizimini bozmadan korumak için yatay ayna ölçekleme (`scale(1, 1) -> scale(0.32, 1) -> scale(-0.32, 1) -> scale(-1, 1)`) ile yapıldı; sıfır genişlikli kare oluşmaması için işaret değişimi `0.005s` içinde `0.32 -> -0.32` atlamasıyla geçildi (tam 3D kafa rotasyonu yerine 2D çizgi film baş dönüşü tekniği kullanıldı).
