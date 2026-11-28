# NOTLAR — `toplama.svg` ("Bilgisayarı ay ay, parça parça toplamak")

## Ne Yapıldı?
- **`toplama.svg`** dosyası `1920x1080` (`viewBox="0 0 1920 1080"`), tam **16 saniye** süren, JavaScript içermeyen, tamamen SVG SMIL (`<animate>`, `<animateTransform>`) ile çalışan, döngüsüz (`repeatCount="1"`, `fill="freeze"`) ve `setCurrentTime` ile kare kare sürülmeye uygun tek dosya olarak hazırlandı.
- **Mekân (Gündüz Odası):** Sıcak bal-krem duvarlar, solda mavi gökyüzlü, bulutlu ve odaya sıcak gün ışığı huzmesi döken büyük gündüz penceresi, ahşap parke zemin, halı, sol köşede oyuncu koltuğu ve saksı bitkisi, üstte soyut duvar rafı ve yazısız donanım posteri ile sıcak tonlu, dolu bir oda kuruldu.
- **Karakter:** `magaza.svg` içindeki `#character-root` genç oyuncu (koyu lacivert kapüşonlu, boynunda kırmızı kulaklık, kısa siyah saç, açık ten, kot pantolon, beyaz spor ayakkabı, `#231C26` ince koyu konturlu sıcak çizgi film tarzı) birebir aynı görünüşle kullanıldı. Kollar, bacaklar, gövde eğimi, baş, gözbebekleri, kaşlar, ağız ifadeleri ve sağ el (13.15 sn'de sıkılı zafer yumruğuna geçer) yeni sahneye göre yeniden pozlandı.
- **Bilgisayar Kasası & Parçalar:** Sahnenin tam ortasında masanın üstünde (`x=775..1165, y=296..696`) menteşeli cam yan panelli bir PC kasası yer alır. Başta içi tamamen boştur (anakart tepsisi, pirinç yükseltme vidaları, boş PCIe yuvaları net görünür). Her ay yeni bir yazısız donanım kutusu masanın sol kenarına gelir; parça kutunun içinden büyük ve çok net biçimde çıkıp havada kısa süre belirginleştikten sonra kasa içindeki yerine oturur, eski boş kutular ise hikâye detayı olarak masa altında birikir.
- **Yazı/Logo Kuralı:** Dosyada hiçbir `<text>` veya `<tspan>` öğesi, okunabilir harf, rakam, marka adı ya da logo yoktur.

---

## Saniye Saniye Zaman Çizelgesi (`0s` – `16s`)

- **`0.0s – 2.0s` (Boş Kasa & Planlama):**
  - Ortadaki temperli cam kapaklı bilgisayar kasasının yan kapağı sağa doğru açık, içi tamamen boştur.
  - Karakter kasanın solunda (`x=485`) durur, **iki elini beline koyarak** hafif kararlı bir tebessümle boş kasaya bakar.
  - Duvardaki büyük takvimde düz beyaz, içi boş ilk yaprak sabit durur.
- **`2.0s – 4.0s` (1. Ay — ANAKART):**
  - `2.00s – 2.62s`: Takvim yaprağı yukarı doğru kopup uçar, altından yeni düz beyaz boş yaprak çıkar.
  - `2.04s`: Masanın soluna yazısız mavi-kehribar anakart kutusu gelir; karakter masaya doğru bir adım yaklaşır (`x=555`).
  - `2.22s – 3.74s`: Karakter kutudan büyük ve detaylı **ANAKARTI** (CPU soketi, 4 RAM yuvası, PCIe yuvaları, VRM/chipset soğutucuları, devre izleri) çıkarıp kasanın içine yerleştirir (`3.70s` yerleşim parıltısı).
  - `3.88s`: Boş anakart kutusu masa altına dizilir.
- **`4.0s – 6.0s` (2. Ay — RAM MODÜLLERİ):**
  - `4.00s – 4.62s`: Takvim yaprağı yukarı kopar, yeni boş beyaz yaprak gelir.
  - `4.04s`: Yazısız lacivert-turkuaz RAM kutusu masaya gelir.
  - `4.22s – 5.74s`: Karakter kutudan **İKİ BÜYÜK RAM MODÜLÜNÜ** (altın pin şeritli, zırhlı soğutuculu, üst RGB barlı) çıkarır, havada netçe gösterip anakarttaki dikey RAM yuvalarına takar (`5.70s` parıltı).
  - `5.88s`: Boş RAM kutusu masa altına eklenir.
- **`6.0s – 8.0s` (3. Ay — İŞLEMCİ / CPU):**
  - `6.00s – 6.62s`: Takvim yaprağı yukarı kopar, yeni boş beyaz yaprak gelir.
  - `6.04s`: Yazısız mercan-antrasit işlemci kutusu masaya gelir.
  - `6.22s – 7.74s`: Karakter kutudan **İŞLEMCİYİ** (yeşil PCB, altın hizalama üçgeni, gümüş metal IHS kapak) büyük ve belirgin ölçekte çıkarıp anakarttaki kare CPU soketine yerleştirir (`7.70s` parıltı).
  - `7.88s`: Boş CPU kutusu masa altına eklenir.
- **`8.0s – 10.0s` (4. Ay — SOĞUTUCU):**
  - `8.00s – 8.62s`: Takvim yaprağı yukarı kopar, yeni boş beyaz yaprak gelir.
  - `8.04s`: Yazısız erik-amber soğutucu kutusu masaya gelir.
  - `8.22s – 9.74s`: Karakter kutudan **KULE TİPİ SOĞUTUCUYU** (4 bakır ısı borusu ucu, alüminyum kanatçık bloğu ve büyük dairesel ön fan) çıkarıp işlemcinin üzerine monte eder (`9.70s` parıltı; yanındaki RAM'ler görünür kalır).
  - `9.88s`: Boş soğutucu kutusu masa altına eklenir.
- **`10.0s – 12.0s` (5. Ay — İKİ FANLI EKRAN KARTI):**
  - `10.00s – 10.62s`: Takvim yaprağı yukarı kopar, yeni boş beyaz yaprak gelir.
  - `10.04s`: Yazısız yeşil-koyu geniş GPU kutusu masaya gelir.
  - `10.22s – 11.80s`: Karakter kutudan **İKİ FANLI BÜYÜK EKRAN KARTINI** (iki büyük 7 kanatlı fan, zırhlı gövde, metal I/O braketi, altın PCIe pinleri) çıkarıp kasanın alt bölümüne ön yüzü ve iki fanı tamamen görünür olacak şekilde yerleştirir (`11.76s` parıltı).
  - `11.88s`: Boş GPU kutusu masa altına eklenir (toplam 5 kutu yan yana).
- **`12.0s – 13.0s` (Kasa Kapanır):**
  - `12.00s – 12.92s`: Karakterin sağ eli kapağa doğru yönelir; sağ menteşede açık duran **temperli cam yan panel** pürüzsüz biçimde dönerek kasanın önünü kapatır (`12.86s` kilit tık parıltısı). Karakter bir adım geri çekilir (`x=495`).
- **`13.0s – 16.0s` (Açılış & Kutlama):**
  - `13.00s – 16.00s`: Kasanın güç LED'i yanar; içindeki üst/alt RGB şeritler, 3 ön kasa fanı, RAM RGB barları, soğutucu fan halkası ve iki GPU fanı rengârenk ışıklarla yanar, **soğutucu fanı ile her iki ekran kartı fanı hızlanarak döner** (`16.0s`'de son karede durur).
  - `13.08s – 16.00s`: Sağdaki monitörün güç LED'i yeşile döner ve ekranı parlak, renkli, tamamen yazısız oyun/masaüstü görseliyle açılır; klavye ve fare RGB ışıkları da yanar.
  - `13.15s – 16.00s`: Karakter sevinçle hafifçe zıplar, yüzünde geniş mutlu bir gülümseme belirir ve **sıkılı sağ yumruğunu havaya kaldırıp** zafer pozuyla son karede donar.

---

## Boş Panel Koordinatları (Yazı Ekleme Alanı)

Sahnedeki tek boş yazı paneli **duvar takviminin yaprak gövdesidir**:
- **Öğe kimliği:** `#calendar-blank-sheet`
- **Tam koordinatlar:** `x = 1380 .. 1700`, `y = 150 .. 420`
- **Boyut:** `width = 320`, `height = 270`
- **Zemin:** Düz `#FFFFFF` beyaz, içi tamamen boş (kırmızı üst başlık ve spiral halkalar `y = 104 .. 150` aralığında, yani beyaz alanın tamamen dışındadır; kopma anlarındaki `0.32s` süreli çok hafif gölge dışında her karede temiz beyazdır).
- **Yaprak kopma zamanları:** `2.0s`, `4.0s`, `6.0s`, `8.0s`, `10.0s` (her biri `0.62s` içinde yukarı kopup sahne üstüne çıkar; altından aynı `1380..1700, 150..420` koordinatındaki yeni düz beyaz boş yaprak görünür).

---

## Yapılamayanlar / Sınırlamalar

- **Komut / Tarayıcı Render Doğrulaması:** Ortam kısıtı gereği komut çalıştırılmadığı için SVG'yi bir headless tarayıcıda açıp piksel düzeyinde ekran görüntüsü alarak görsel doğrulama yapılamadı; ancak tüm koordinatlar, eklem kinematiği, katman sırası ve SMIL `keyTimes`/`values`/`keySplines` sayımları elle tek tek hesaplanarak doğrulandı.
- **2D SVG'de Gerçek 3D Perspektif:** Menteşeli cam kapak kapanışı (`scaleX` ile) ve takvim yaprağı kopuşu (`translate + rotate + scaleY` ile) saf 2D SVG SMIL dönüşümleriyle simüle edildi; gerçek 3D kağıt bükülmesi (CSS 3D / WebGL / mesh deformasyonu) yerine çizgi film tarzına uygun temiz 2D hareket tercih edildi.
- **El–Parça Birebir Parmak Kavraması:** Parçalar büyük ve net okunabilsin diye havada büyütülerek (`scale`) sergilendiği anlarda karakterin kolları parçayı yönlendirme hareketi yapar, ancak her parça şekline özel ayrı parmak sarma animasyonu yerine genel montaj kol koreografisi kullanıldı.
