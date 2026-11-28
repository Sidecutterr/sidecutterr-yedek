# Instagram'a otomatik yükleme (2026-10-24)

**ÇALIŞIYOR (2026-10-24):** giriş @sidecutterrz (MEDIA_CREATOR, Instagram Tester daveti kabul edildi; izinler: profil + içerik yayınlama). `dene` testi geçti: 84 MB / 76 sn Fiddlesticks videosu ngrok üzerinden indirildi, işlendi, yayınlanmadı. Henüz gerçek yayın ya da `planla` yapılmadı.

**Karar (kullanıcı):** Facebook sayfası açılmayacak → **Instagram girişi + ngrok** yolu. Meta uygulaması: yeni "Sidecutterr Yayin" (Publisher'ın uygulamasına dokunulmadı).
- Facebook girişli yol denendi: uygulama çalıştı ama hesapta Instagram'a bağlı Facebook sayfası yok, Meta sayfa açma ekranına attı.
- `_sistem/araclar/instagram.py`: her yüklemede sadece o videoyu rastgele bir adreste sunar, ngrok tünelini açar, Instagram videoyu indirince ikisini kapatır. Yerel test (2026-10-24): HEAD 200, Range 206, yanlış adres 404, tünel kapandı.
- Giriş: kullanıcı Meta panelinde (API setup with Instagram login → Generate access tokens → Add account) token üretir, `_GIZLI_anahtarlar/instagram_token_sidecutterr.txt`'ye yapıştırır; `giris` kaydeder. Token 60 gün, araç her kullanımda (24 saatten eskiyse) yeniler.
- İzinler: instagram_business_basic + instagram_business_content_publish.
- Planlama: Windows Görev Zamanlayıcı (`planla --at`). Ngrok'ta planlama yok.
- Ngrok kurulu: winget, 3.39.11, ayar dosyası geçerli.

---
Eski not (Facebook girişli plan, iptal):
# Instagram'a otomatik yükleme planı (2026-10-24)

**Durum:** Instagram bir Facebook sayfasına bağlı (kullanıcı). `_sistem/araclar/instagram.py` yazıldı, internetsiz denendi. Sıradaki: kullanıcı client dosyasını taşır + Meta uygulama ayarı, sonra `giris` ve `dene`.

Motha Social Publisher kullanılmıyor ve ona dokunulmuyor (kullanıcı onu ileride silecek). Ayrı bir araç yapılacak.

## Yol
- Instagram profesyonel hesap (tamam) + bir Facebook sayfasına bağlı → **Facebook Login for Business**.
- Video bilgisayardan doğrudan yüklenir (`rupload.facebook.com`, resumable upload). **Ngrok gerekmez.**
- API'de planlama yok: Windows Görev Zamanlayıcı scripti o saatte çalıştırır (bilgisayar açık olmalı). YouTube'da planlamayı YouTube yapar.
- Reels sınırı: 24 saatte 100 gönderi; kodla atılan Reels en fazla ~90 sn (ikincil kaynak, kontrol edilecek).
- Fotoğraf gönderisi için resmî yol herkese açık `image_url` istiyor. Sonraya kaldı.

## Adımlar
1. Kullanıcı: Instagram hesabı bir Facebook sayfasına bağlı mı? (Bağlı değilse bağlamak ya da ngrok'lu yol.)
2. Kullanıcı: Meta geliştirici uygulaması: eldeki uygulama mı, yeni mi? Uygulama geliştirme modunda kalır, kullanıcı yönetici olduğu için kendi hesabında inceleme gerekmemesi beklenir (kurulumda kontrol edilecek).
3. Kullanıcı: İndirilenler'deki Instagram client dosyasını `_GIZLI_anahtarlar\instagram_client.json` olarak kendisi taşır. Claude dosyayı açmaz, sadece araç okur.
4. Claude: `_sistem/araclar/instagram.py`
   - `giris "Sidecutterr"`: tek seferlik tarayıcı girişi, token `_GIZLI_anahtarlar/token_instagram_sidecutterr.json` (60 günlük token, kendini yeniler).
   - `dene VIDEO`: videoyu yükler ama **yayınlamaz** (container 24 saatte kendiliğinden silinir). Güvenli test.
   - `yukle VIDEO --at "YYYY-AA-GG SS:DD"`: Görev Zamanlayıcı'ya o saatte yayın görevi kurar. Açıklama `00_SONUC/aciklama.txt` + etiketler.
   - Çift yükleme koruması: yayınlanan Reels bilgisi `00_SONUC/instagram.json`'a yazılır.
5. kanal.json'a `instagram` bölümü eklenir (hesap adı, token dosyası).
6. İlk gerçek yayın kullanıcının onayladığı bir video ve saatle yapılır.
