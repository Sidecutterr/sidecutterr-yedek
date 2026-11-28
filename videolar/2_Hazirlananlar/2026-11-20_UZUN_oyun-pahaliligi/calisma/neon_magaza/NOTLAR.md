# NOTLAR — `magaza.svg`

## Neler Yapıldı

- **Tek Dosya, Dış Bağlantısız ve JavaScript'siz Animasyon (`magaza.svg`)**:
  - `width="1920" height="1080" viewBox="0 0 1920 1080"` boyutlarında, harici görsel/font ve JavaScript kullanmadan yalnızca yerel SVG vektörleri ve saf **SMIL** (`<animate>`, `<animateTransform>`) ile hazırlandı.
  - Saf SMIL tercih edilmesinin nedeni: hem tarayıcılarda (Chrome/Edge/Firefox/Safari) doğrudan oynatılabilmesi hem de YouTube video otomasyonunda `svg.setCurrentTime(t)` ile kare-kare (deterministic) render alınırken tüm animasyonların tam senkron çalışması.
  - Tüm animasyonlar **tam 12 saniye** sürecek, **döngü yapmayacak** (`repeatCount="1"`) ve son karede sabitlenecek (`fill="freeze"`) şekilde ayarlandı.

- **Sonraki Sahnelerde Tekrar Kullanılabilir Karakter Tasarımı (`#character-root`)**:
  - 18-20 yaşlarında genç oyuncu; koyu lacivert kapüşonlu sweatshirt (`#1F3050`, arka kapüşon, kanguru cep, bağcıklar), boynunda belirgin kırmızı kulaklık (`#DF393C` / `#C72E30`, koyu kulak yastıkları), kısa siyah saç, açık ten, kot pantolon (`#486B91` / `#385475`) ve beyaz spor ayakkabı (`#F7F4EE`) ile düz renkli, ince koyu konturlu (`#231C26`), sıcak tonlu modern çizgi film tarzında çizildi.
  - Karakter eklemli ve modüler `<g id="...">` gruplarıyla kuruldu (`back-arm-shoulder/elbow`, `front-arm-shoulder/elbow`, `back-leg-hip/knee`, `front-leg-hip/knee`, `upper-body`, `headphones-neck`, `head-pivot`, `face-features`, `eyebrows-group`, `hair-front`, `shock-lines`). Böylece sonraki sahnelere kolayca kopyalanıp yeniden pozlanabilir.

- **12 Saniyelik Hikâye ve Zamanlama Akışı**:
  - **0–4 sn**: Karakter soldaki gün batımlı mağaza girişinden içeri yürüyerek girer (`x=120 → 795`). Bacaklar (kalça + diz kırılmasıyla) ve kollar (omuz + dirsek zıt salınımıyla) gerçek adım döngüsü yapar; gövde hafif yaylanır, boyundaki kulaklık yürüyüşe eşlik eder ve zemin temas gölgesi karakteri takip eder.
  - **4–7 sn**: Karakter RAM rafının önünde doğal bir duruşla durur, sağ kolunu uzatıp `4.92 sn` anında rafın 3. katındaki turkuaz-altın detaylı RAM kutusunu (`#ram-box-hero-art`) tam aynı koordinatta (`1006.73, 556.62`) eline devralır (rafta arkasında boşluk kalır), göğüs hizasına yaklaştırıp inceler ve sıcak biçimde gülümser.
  - **7–9 sn**: Karakter başını ve bakışlarını raftaki fiyat etiketine çevirir (baş dönüşü sırasında `7.18 sn` civarında doğal bir göz kırpma + yüz/kulak/saç katmanlarında 2.5D paralaks kayması ve gözbebeği yönelimi kullanılır). Gülümseme yerini duraksayan ifadeye bırakır.
  - **9–12 sn**: Şaşkınlık tepkisi başlar: gözler belirgin şekilde büyür, gözbebekleri küçülür, kaşlar yukarı kalkar, ağız genişçe açılır, üst gövde ve baş hafifçe geri irkilir, RAM kutusunu tutan el belirgin biçimde aşağı iner ve başının üstünde 5 adet çizgi film şaşkınlık çizgisi patlayarak ortaya çıkar; 12. saniyede son karede donar.

- **Fiyat Etiketi (`x=1180..1520, y=380..560`)**:
  - RAM rafının hemen sağında, koyu ceviz ahşap pano üzerinde ve metal tutucu braketle rafa bağlı şekilde tam `x="1180" y="380" width="340" height="180"` koordinatlarında **düz beyaz (`#FFFFFF`), içi tamamen boş** etiket kartı çizildi.
  - Üzerinde hiçbir yazı, rakam, simge veya çizgi yoktur; video kurgusunda fiyat metni doğrudan `(1350, 470)` merkezine yerleştirilebilir.
  - **7. saniyeden sonra** kartın arkasında sıcak altın parlama halesi açılır, kart merkezi `(1350, 470)` etrafında hafifçe büyür (`1.0 → 1.075 → 1.058`) ve kart sınırlarının tamamen dışında kalan 4 köşede küçük parıltı yıldızları belirir.

- **Sıcak, Dolu ve Yazısız Mağaza Ortamı**:
  - Boş beyaz zemin kullanılmadı; sıcak gün batımı vitrini, meşe parke zemin, sıcak kayısı/ahşap çıta duvarlar, tavan sarkıt lambaları (ışık konileri etiket ve karakterin arkasında bırakıldı), saksı bitkisi, vitrin PC kasası ve GPU (çift/üç fanlı), RAM, anakart, soğutucu kutularıyla dolu raflar çizildi.
  - Hiçbir marka adı, logo veya okunabilir yazı (`<text>` yok) kullanılmadı; kutular ve duvar posteri tamamen soyut donanım siluetleri ve geometrik şekillerden oluşur.

## Neyi Yapamadım / Sınırlılıklar

- **Tarayıcıda Canlı Önizleme ve Görsel Kare Kontrolü Yapılamadı**: Ortamda komut çalıştırma izni olmadığı için SVG dosyasını Chrome/Firefox veya headless tarayıcıda açıp `0s, 2s, 4s, 5.5s, 7.5s, 9.5s, 12s` anlarında gerçek ekran görüntüsü alarak görsel test edemedim. Bunun yerine tüm XML etiket eşleşmeleri, ileri kinematik el–kutu devir koordinatları (`1006.73, 556.62`), `keyTimes`/`values`/`keySplines` eleman sayıları ve SMIL `[0, 1]` kontrol noktası kısıtları elle ve matematiksel olarak doğrulandı.
- **Gerçek 3B Baş Dönüşü Yerine 2.5B Paralaks Kullanıldı**: Saf 2B SVG/SMIL sınırları içinde başın `7–9 sn` arasındaki dönüşü, baş eğimi + yüz/kulak/saç katmanlarının ters yönlü yatay paralaks kayması ve gözbebeği yönlendirmesi ile verildi. İlk tarayıcı kontrolünde başın dönüş miktarını daha belirgin veya daha hafif isterseniz `#face-features`, `#eyebrows-group` ve `#ear-group` içindeki `translate` değerleri tek satırda kolayca ayarlanabilir.
- **Fiyat Etiketi Ölçeklemesi Notu**: Etiket kartı 7. saniyeden sonra merkezi `(1350, 470)` etrafında yaklaşık `%6` büyüdüğü için başlangıç sınırları olan `x=1180..1520, y=380..560` alanını hiçbir zaman daraltmaz; aksine sonradan üstüne koyacağınız fiyat rakamı için biraz daha geniş güvenli beyaz alan bırakır. Kurgu programında yazıyı da aynı oranda (`1.00 → 1.06`) hafifçe büyütürseniz etiketle birebir bütünleşir.
