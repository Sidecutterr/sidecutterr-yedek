# Sidecutterr yayın paketi v2 (22 Kas 2026)
Kullanıcı (22 Kas): yeni maskot tasarımı (örümcek ağı detayları yok, boydan karizmatik idle pozlar), yeni overlay seti; Neon + GPT-6.2 Astra da yapsın (high efor). Tasarımdan kopmadan.
Kararlar (kullanıcı cevabı): ağ hem karakterden hem overlay arka planından kalkar; iki maskot seti: kılıçlı (parlayan kırmızı katana, orijinal ref_boy'daki gibi) + kılıçsız; görseller chatgpt.com (Terra); tam set (ekranlar, geçiş, 6 uyarı, oyun üstü, panel, afiş, offline, profil, emote, rozet), KICK/TWITCH, 2K.
Kullanıcı: "sorun varsa sor, yoksa hedefi bitirmeden karşıma gelme".
Bilinen ölçüler (v1'den, kullanıcı ayarladı): sohbet kutusu 660x860 x1200 y110 (Başlıyor/Mola/Bitti/Sohbet), kamera Sohbet'te 1080x608 x80 y170; uyarılar 1200x500, takip/bit/bağış/raid 5 sn, abone/hediye 8 sn, isim alanı boş; stinger kesme 733 ms; paneller 1280x400; Kick afişi 2560x1400 ama sadece orta şerit y560-840 görünüyor; offline 2560x1440; maskot görseli asla büyütülmez.

## 22 Kas 02:30 — TESLİM (v2 bitti)
- Maskot: chatgpt.com (Terra), 12 poz, şeffaf 1254: maskot/kilicsiz/k0_*, maskot/kilicli/k1_* (duruyor, selam, gosterme, gulme, sasirma, sirt). Terra her koşuda ~2 görselden sonra Chrome bağlantısını kaybediyor → 2'şerli koşu; k0_gulme ilk seferde sahte damalı arka plan (yeniden üretildi, talimata "true alpha, NOT checkerboard"). Render çalışırken Chrome işi 3 kez düştü.
- Overlay: aynı brif (D:\NeonTest\istemler\15_sc_yayin_v2.txt) → Claude (src/claude), Astra gpt-6.2 high (12,5 dk), Neon xhigh (13,2 dk). Hepsi tsc temiz, düzeltme gerekmedi.
- Kontrol: 6 stinger kare 0/44 boş, 20–24 %100 kapalı; 21 döngü 2K, ilk-son kare farkı <0,7; uyarılar 5/8 sn; isim alanı v1 ile aynı (x471–1081, y278).
- Statik (Claude, src/Statik.tsx): panel 1280x400, Kick afişi 2560x1400 (şerit y560–840), Twitch 2400x960, offline 2560x1440, profil, kamera, bant; emote/rozet emote_kes.py (iki set de k0 kafa).
- Paket: Kanal/yayin_paketi_v2 (KICK|TWITCH / KILICLI|KILICSIZ / ... /<Model>), 278 dosya 228 MB, 00_OKU_BENI.txt, _Onizleme kıyas videoları. Kullanıcı seçecek: set + model.
- 22 Kas 03:50: kullanıcı yüzlü uyarı testini durdurdu ('salla'); v2'yi modele göre ayır dedi → Kanal/yayin_paketi_v2_modeller/{Claude_Opus_5.5, Astra_GPT-6.2, Neon_Gemini_4}/{KICK,TWITCH}/{KILICLI,KILICSIZ}/ tam set (521 dosya, 301 MB), _Karsilastirma, _Maskot. Yüzlü uyarı testi (v1 3_Uyarilar_Yuzlu) yarım: kart kenarında dönen ışık sürümü render edilmedi; eski uyarılara dokunulmadı.

## 28 Kas — temizlik
- Kullanıcı onayıyla Geri Dönüşüm Kutusu'na: Kanal/yayin_paketi (v1, ağlı maskot), Kanal/yayin_paketi_v2 (modeller klasörünün birebir kopyası, MD5 ile kontrol edildi), 3_Denemeler/2026-11-21_YAYIN_PAKETI (v1 çalışma).
- Tek paket artık Kanal/yayin_paketi_v2_modeller. Notlar _notlar/ içinde: KURULUM_OBS.txt (eski v2 OKU_BENI), ARASTIRMA_olculer.md (v1 ölçü araştırması), v1_DURUM/KURULUM/panel_metinleri.
- GitHub yedeğine bu klasör + bu çalışma klasörünün kaynak kodu gidecek (render çıktıları hariç).
