# sidecutterr-lol · Test, render ve kalite kontrolü

Ne zaman: render.py / kontrol.py öncesi, kullanıcıya video göndermeden (bekçi zorlar).

> **Askıda (K-321, _sistem/kontrol_modu.json):** göz kontrolü ajan turları test + final (`goz_kontrol.py hazirla/kaydet`, K-273, K-274; K-292 final ajan turu; K-307 kısa geçiş toleransı), sık kare denetimi (`sik_kontrol.py`), emsal (E1). Kalan: `kontrol.py` makine ölçümü, doğrulama kapısı, okunuş testi, `gecis_kontrol.py`. Hataları kullanıcı bulur, Claude düzeltir; teslimde "makine kontrolü geçti" de, "hata yok" deme. Askı kalkınca tam metin: _sistem/arsiv/2026-11-22_kart_temizligi_oncesi/skills/sidecutterr-lol/kartlar/render_kontrol.md

## Kare kontrolü (K-330, zorunlu, ajansız; test + final)
- Her tam render'dan önce (480p test ve final): `python _sistem/araclar/kare_kontrol.py VIDEO hazirla` → basılan bütün `kontrol_sahne_N.jpg` sayfalarını Read ile aç, her kareye bak (taşma, binme, hizasız tik/ikon, boş an, okunmayan yazı, yanlış görsel, kuralda olmayan tuhaflık) → kusuru düzelt → tekrar hazirla → bak → `kaydet --bulgu 0 --not "ne gördüm, ne düzelttim"`. Bulgu varsa `--bulgu N` ile kaydet, düzeltmeden render yok.
- `--aralik` düzeltmesi: değişen her sahneyi `render.py --kare N` ile çiz, Read ile aç, `kaydet --bulgu 0 --kanit cikti/kare_N.png ... --not`.
- Bekçi: temiz ve kaynaktan yeni kayıt yoksa render.py durur; sayfalar hazirla'dan sonra açılmadıysa kayıt durur. Teslimde: "Kare kontrolü: N sayfa, M bulgu düzeltildi".

## Bekçi
- **K-331 tek tuval kapısı:** yeni videoda `_sistem/bilgi/Tek tuval anlatımı.md` okunmadan ya da src tuval kitini (`from "./tuval"`) kullanmadan render başlamaz (test + final + kare/aralık). İstisna sadece kullanıcının sözüyle: `calisma/tuval_istisnasi.txt`.
- `.claude/settings.json` → `_sistem/araclar/bekci.py` mekanik kuralları zorlar: kart okunmadan metin.txt yazılamaz; ElevenLabs final sesi ve final render `calisma/kullanici_onayi.txt` ister.
- `kullanici_onayi.txt`'yi SADECE kullanıcı sohbette "onay" deyince yaz (tarih + neyi onayladı; 60 fps ise "60" geçsin).
- Bekçi durdurursa kuralı atlatma, sebebini düzelt.

## Test → final
- Her video önce **test**: Piper sesi (`piper_ses.py --hiz 1.2`, asla yayınlanmaz) + `hizala.py` + `sessizlik.py`, **480p** render (`render.py --dikey --onizleme`). Kullanıcı izler, düzeltir.
- "Benim sesimle yap" test aşamasını atlatmaz: yeni video HER ZAMAN önce 480p test; 1080p final, kapak ve yükleme ancak kullanıcı testi onaylayınca.
- Onaydan sonra **final**: ElevenLabs (kullanıcının sesi, `kanal.json` ses), 1080p.
- Kullanıcı oyun kaydı vermediyse görüntüyü Claude üretir (Riot görselleri + kartlar).

## Render ve kalite
- **Ön kontrol:** `render.py` render'dan önce kendisi `kontrol.py VIDEO --on` çalıştırır; hata varsa render başlamaz. `--zorla` sadece kullanıcı isterse.
- **Zorunlu kalite kontrolü:** render sonrası `python _sistem/araclar/kontrol.py VIDEO` (final `--final`); geçmeden gönderilmez. Maddeler `_sistem/bilgi/Hata kataloğu.md`'den. Teslimde: "Kontrol: N madde geçti, yeni eklenen: …".
- Her videonun `src`'sinde `<QAProbe />` ana bileşenin son çocuğu (`lol_liste_short.tsx` içinde hazır; özel projede `_sistem/sablon/qa/QAProbe.tsx`).
- Kullanıcı yeni hata bulursa: Hata kataloğu'na satır → kontrol (kontrol.py / QAProbe / bekçi) → kullanıcıya "yeni eklenen madde".
- Her video için `_sistem/bilgi/Videolar/` notu zorunlu (klasör adı geçsin).
- **Geçiş ölçümü (K-292):** final sesten (ElevenLabs) hemen sonra `gecis_kontrol.py VIDEO` (sessizlik.py kendisi çalıştırır; render yok): silme/geçiş önceki satırın son kelimesinden önce başlıyorsa ya da süre reçeteyi aşıyorsa hata (G37; espor paketinde `f < B - 8` silme payı hesaba katılır).
- **Kuralda yoksa da gör (BEYIN §3):** kuralda yazmayan kusur da kusurdur; büyük kareye sahnenin amacıyla bak.
- **Render ve ses hızı:** test 480p + Piper; final Shorts **1080p 30 fps**; uzun video 1080p 30 fps, her uzun videoda "60 fps olsun mu?" diye sor. Ses hızı yalnız ElevenLabs ayarıyla: Shorts `--hiz 1.2`, uzun `--hiz 1.05`; dışarıdan hızlandırma (atempo) yok. Kullanıcının kaydı kullanılıyorsa kalitesi/fps'i bozulmaz.

## Studio ile hızlı kontrol
- **Düzeltmede sadece değişen sahne (K-276):** düzelt → değişen sahnelerden `render.py --kare N` + Read → `goz_kontrol.py VIDEO duzeltme --not "kullanıcı: ..." --kanit cikti/kare_N.png` → `render.py VIDEO --dikey --onizleme --aralik A-B` (Short'ta `--dikey`). Sadece o kareler render olur, `onizleme.mp4`'e eklenir, ses aynı; değişen yerler `cikti/duzeltme_A-B.mp4`. Ses/zamanlama/süre değiştiyse script durur → tam render; büyük değişiklik = `goz_kontrol.py hazirla`.
- Düzeltmede her seferinde 480p render alma. Remotion Studio'yu tarayıcı panelinde aç: `_sistem/aktif_video.txt`'ye video klasörünü yaz (ya da `python _sistem/araclar/studio.py KLASÖR`), sonra `preview_start name="studio"` (.claude/launch.json, port 3000).
- Kareye atla: JS `window.remotion_setFrame(KARE, "Video")` (Shorts'ta "Short"), sonra ekran görüntüsü. Kod değişince Studio kendiliğinden yenilenir.
- 480p test render + `kontrol.py` yine şart, sadece BİR kez: kullanıcıya göndermeden hemen önce (bekçi ister).

## Teslim notu (K-297)
- Her video gönderiminin altında (test, düzeltme parçası, final): ✅ düzelen / tamam, ⚠️ kalan, ❌ yapılmayan. Kısa ve videoya ait.

## Doğrulama kapısı (K-316)
- `calisma/dogrulama.json` dolu olmadan final yok (kurallar: arastirma.md → Doğrulama kapısı); kontrol.py D1 finalde hata verir. Dinlenmemiş okunuş: `okunus.py VIDEO --test` → kullanıcı onayı → `--onayla`, yoksa ses.py durur.
