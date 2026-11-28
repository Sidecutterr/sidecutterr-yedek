# İkinci El Parça ve Ban Uyarısı — Sahne Notları (`ikinciel.svg`)

## Ne Yapıldı?
- **`ikinciel.svg`**: `1920x1080` (`viewBox="0 0 1920 1080"`), tam **14 saniyelik**, JavaScript'siz, dış dosya/hazır görsel içermeyen, tamamen SVG SMIL (`<animate>`, `<animateTransform>`) tabanlı ve döngüsüz (`repeatCount="1"`, `fill="freeze"`) iki mekânlı animasyon sahnesi üretildi.
- **Karakter sürekliliği**: Klasördeki `magaza.svg` dosyasında `#character-root` olarak çizilen genç oyuncu (koyu lacivert kapüşonlu `#1F3050`, boynunda kırmızı kulaklık `#DF393C`, kısa siyah saç `#1B1C24`, kot pantolon `#486B91`, beyaz spor ayakkabı `#F7F4EE`, `#231C26` koyu ince konturlar ve sıcak tonlu düz renk çizgi film tarzı) birebir aynı görünüş ve oranlarla kafe (`#character-root`) ve oda (`#character-root-room`) sahnelerine uyarlandı; kolları, bacakları, üst gövdesi, başı ve yüz ifadeleri yeni pozlara göre animasyonlandı.
- **Yazı/logo kuralı**: Dosya içinde tek bir `<text>` öğesi, okunabilir harf, rakam, marka adı ya da logo kullanılmadı. Kafe kara tahtası, donanım parçaları, monitör açılış/oyun ekranları tamamen soyut geometrik şekiller ve ikonlarla çizildi.
- **Zamanlama kesinliği (`setCurrentTime` uyumluluğu)**: Tüm zamanlamalar kesin saniye cinsinden (`begin="0s"`, `begin="3.75s"`, `begin="4s"`, `begin="5.55s"`, `begin="8s"` vb.) ve `repeatCount="1" fill="freeze"` ile tanımlandı; hiçbir yerde `repeatCount="indefinite"` ya da olay-tabanlı `begin` kullanılmadı.

---

## Saniye Saniye Zaman Çizelgesi (0 – 14 sn)

| Zaman | Sahne | Neler Oluyor? |
|---|---|---|
| **0.00 – 0.60 sn** | Kafe (`#scene-cafe`) | Gün batımı ışıklı sıcak kafe ortamı açılır. Sol koltukta oturan genç oyuncu masadaki iki fanlı ekran kartı ve yanındaki anakarta bakar; kahve fincanından yumuşak buhar yükselir. Karşıdaki koltukta koyu kapüşonlu, yüzü tamamen derin gölgede gizli satıcı kollarını kavuşturmuş sakin şekilde oturur. |
| **0.60 – 1.05 sn** | Kafe | Karakter öne eğilir ve iki kolunu masadaki iki fanlı ekran kartına uzatır. **1.05 sn**'de ekran kartı piksel-hizalı biçimde masadan karakterin ellerine geçer (`#cafe-table-gpu` gizlenir, `#cafe-held-gpu` görünür). |
| **1.05 – 2.20 sn** | Kafe | Karakter iki fanlı ekran kartını göğüs/göz hizasına kaldırıp dikkatle inceler; 1.95 sn'de doğal bir göz kırpar. |
| **2.20 – 3.60 sn** | Kafe | Karakter ekran kartını ellerinde **çevirir** (`2.20–2.80 sn` arası ölçek + yüz değişimi ile metal arka plaka / bakır kanatlı backplate tarafına döner, `3.05–3.60 sn` arası tekrar iki fanlı ön yüze çevrilir). **2.10 sn**'den itibaren yüzünde sıcak memnun gülümseme belirir, başını onaylayarak sallar ve 3.55 sn'de kartın köşesinde küçük bir parıltı çıkar; karşıdaki kapüşonlu satıcı hafifçe başını sallar. |
| **3.75 – 4.30 sn** | Geçiş | `#scene-room` katmanı `opacity: 0 → 1` yumuşak spline çapraz geçiş (cross-dissolve) ile karakterin odasına geçer (`4.32 sn` itibarıyla `#scene-cafe` tamamen kapatılır). |
| **4.00 – 5.10 sn** | Oda (`#scene-room`) | Karakter sağdaki açık yanlı PC kasasının başında ayakta durur; kafedeki aynı iki fanlı ekran kartını kasanın içindeki anakartın PCIe x16 yuvasına hizalayıp iter. **5.10 sn**'de kart yuvaya oturur ve PCIe kilidinde küçük bir takılma parıltısı çıkar. |
| **5.10 – 5.65 sn** | Oda | Karakter sağ elini kasa ön-sol çerçevesindeki güç düğmesine (`x=1380, y=382`) uzatıp basar (**5.52 sn**). **5.55 sn**'de kasa içi üst LED şeridi, 3 ön kasa fanının ışıkları ve dönüşü, CPU soğutucu halkası, RAM şeritleri, ekran kartının yan ışığı ile klavye/fare ışıkları yanar. |
| **5.65 – 6.78 sn** | Oda | Karakter heyecanla sola dönüp hızlı, enerjik 4 adımla odanın solundaki oyuncu koltuğuna yürür. Bu sırada **5.85 sn**'de monitör açılır; soyut yükleme halkası ve ilerleme çubuğu dolar (`5.85–6.55 sn`), ardından **6.55 sn**'de oyun başlatma ekranı ve yeşil Play üçgen butonu gelir. |
| **6.78 – 8.00 sn** | Oda | Karakter sağa dönüp oyuncu koltuğuna oturur (`6.78–7.02 sn`), elleri fare ve klavyeye yerleşir, yüzünde heyecanlı geniş gülümseme oluşur. Beyaz fare imleci Play butonuna kayıp **7.18 sn**'de tıklar; **7.25–8.00 sn** arasında ekranda canlı, hareketli oyun sahnesi oynar. |
| **8.00 – 8.62 sn** | Oda (Ban Uyarısı) | **Tam 8.00 sn**'de oyun arka planda koyulaşıp donar; monitör ekranının ortasında **kırmızı çerçeveli, düz beyaz, içi tamamen boş uyarı paneli** (`x=760..1160, y=300..440`) belirir (`8.00–8.26 sn` arası hafif pop ile oturur ve `scale(1,1)`'de sabitlenir). Ekranın dört kenarı kırmızı yanıp sönmeye başlar; kasanın içindeki anakartın üstündeki küçük kırmızı uyarı LED'i (`cx=1620, cy=362`) yanıp sönmeye başlar. Karakter aniden irkilir, gözleri fal taşı gibi büyür, gözbebekleri küçülür, ağzı dehşetle açılır, başının üstünde şok çizgileri patlar ve **iki eli birden başının iki yanını kavrar** (`8.22–8.62 sn`). |
| **8.62 – 14.00 sn** | Oda (Final Donma) | Karakter elleri başında, alnında soğuk ter damlası ve dehşet ifadesiyle **donup kalır**. Monitör kenarlarındaki kırmızı alarm parlaması ve kasa içi anakarttaki küçük kırmızı uyarı ışığı **14.00 sn**'ye kadar ritmik olarak yanıp söner ve son karede (`14.00 sn`) her iki uyarı ışığı da parlak kırmızı yanık biçimde donar (`fill="freeze"`). |

---

## Boş Panellerin Tam Koordinatları

Yazı/metin eklenmesi için ayrılan tek boş panel monitördeki ban uyarı panelidir:

| Panel | Element ID | X Aralığı | Y Aralığı | Genişlik × Yükseklik | Görünme Süresi | Notlar |
|---|---|---|---|---|---|---|
| **Monitör Ban Uyarı Paneli** | `#warning-panel-rect` (`#ban-warning-panel` içinde) | **`x = 760 .. 1160`** | **`y = 300 .. 440`** | **`400 × 140`** (`rx=8, ry=8`) | `8.00s – 14.00s` (`8.26s` sonrası tam `scale(1,1)` sabit) | Düz beyaz dolgu (`#FFFFFF`), kırmızı çerçeve (`#D92027`, `stroke-width="8"`), içi %100 boş. Monitör iç ekranının (`x=640..1280, y=210..560`) tam üstünde ve merkezindedir; 4 kenarında kırmızı yanıp sönen ekran çerçevesi açıkça görünür. |

### Referans İçin Önemli Yardımcı Koordinatlar
- **Monitör iç ekranı**: `x = 640 .. 1280`, `y = 210 .. 560` (`640 × 350`)
- **Monitör dış çerçevesi**: `x = 622 .. 1298`, `y = 192 .. 588` (`676 × 396`)
- **PC Kasası**: `x = 1365 .. 1745`, `y = 245 .. 685` (`380 × 440`)
- **Anakart (kasa içi)**: `x = 1412 .. 1638`, `y = 284 .. 582`
- **Anakart üstündeki kırmızı uyarı LED'i**: merkez `cx = 1620, cy = 362` (parlak çekirdek `r = 6.2`, dış kırmızı parıltı halesi `r = 34`)

---

## Yapılamayanlar / Sınırlamalar
- **Görsel tarayıcı doğrulaması yapılamadı**: Ortamda komut çalıştırma izni olmadığı için SVG dosyası headless tarayıcı/Chromium veya `setCurrentTime` betiğiyle kare kare render edilip görsel olarak kontrol edilemedi. Buna karşılık tüm XML yapısı, benzersiz `id` adları, SMIL `keyTimes`/`values`/`keySplines` eleman sayıları, eklem kinematiği ve koordinat çakışmaları elle satır satır matematiksel olarak doğrulandı.
- **2D SVG'de ekran kartı çevirme (flip) efekti**: Gerçek 3D perspektif kamerası SVG 1.1/SMIL'de bulunmadığından, kafede ekran kartını çevirme hareketi yatay ölçekleme (`scale(1,1) → scale(0.06,1) → scale(1,1)`) ile tam kenar anında (`2.50 sn` ve `3.35 sn`) ön yüz (`#gpu-front-art`) ve arka plaka (`#gpu-back-art`) arasında anlık geçiş yapılarak 2.5D çizgi film tekniğiyle canlandırıldı.
- **Yön değiştirme anı (`5.65 sn` ve `6.78 sn`)**: Karakter PC başından oyuncu koltuğuna yürürken `scale(1,1) → scale(-1,1) → scale(1,1)` geçişi `calcMode="discrete"` ile anlık dönüş olarak kurgulandı; ara karelerde karakterin yatay olarak yassılaşmasını önlemek için bilinçli olarak bu yöntem seçildi.
