---
name: sidecutterr-lol
description: Sidecutterr (YouTube @sidecutterr) Riot oyunları kanalı kuralları — çekirdek (kapsam, kanal ayrımı, yasaklar, hangi kart ne zaman) + aşama kartları (kartlar/ — araştırma/kaynak, metin+ses, LoL kurgusu, TFT kurgusu, kapak/görsel, render/kontrol, yükleme YT/IG/TikTok). Sidecutterr / LoL / TFT için konu araştırırken, metin yazarken, kurgularken, yüklerken MUTLAKA önce bunu, sonra o aşamanın kartını oku. Kullanıcının LoL'e özel her geri bildirimi ilgili karta eklenir. Bu kanalın kuralları sadece bu skill'dedir; Motha AI kartları okunmaz.
---

# Sidecutterr · League of Legends — çekirdek

Kanal: `YOUTUBE KANALLARI/Sidecutterr/` (`kanal.json`). Konu: LoL yama notları (nerf/buff), "şampiyonu bitirdiler" tarzı analiz, ilginç LoL anları, Shorts ağırlıklı.
Yeni LoL geri bildirimi → ilgili aşama kartı. Genel üslup geri bildirimi → `_sistem/bilgi/Üslup.md`.

## 1. Ne Motha'dan gelir, ne gelmez
- Bu kanalın kuralları sadece bu skill'de; Motha kartları okunmaz. Motha'ya özgü maskot/konu/kapak burada yok.
- Metin üslubu: yazmadan önce `_sistem/bilgi/Üslup.md` (özellikle §11, kullanıcının anlatım sesi) okunur.
- Akış: önce test, onaydan sonra final; yükleme her zaman planlı, gün ve saati Claude seçer, kullanıcıya bildirir (K-299). Shorts ve uzun video finali kullanıcı onayıyla; karusel onaysız.
- Bu kanalın görsel dili ayrı (kapak_gorsel.md).

## Konuşma düzeni (K-262, K-266)
- Bir iş/kanal = bir konuşma. "Sidecutterr, bugün ne var?" denince oku: bu çekirdek + `_sistem/asistan/BEYIN.md` §2–3 (K-275) + `YOUTUBE KANALLARI/Sidecutterr/BEYIN_kanal.md` + son-durum'daki Sidecutterr satırları + işin `DURUM.md`'si. Komut şart değil.
- Reis düzeni: yap → kontrol → kullanıcıya son kontrol (kontrol modu: render_kontrol.md, K-321). Kanal işinde /reis gerekmez.
- İş bitince / konuşma uzayınca / özetlenince kaldığın yeri `DURUM.md`'ye yaz, "yeni konuşmaya geçelim" de.

## Güne başlarken (K-326)
- Radar, zamanlanmış görev ve günlük tarama yok. Araştırma kullanıcı konu verince o an yapılır.
- Kaynak linki resmîyse yeter; değilse ayrıca doğrula. Maç saatini resmî takvimden kontrol et.

## Kural kapsamı (K-263)
- Sidecutterr konuşmasında verilen kurallar SADECE bu kanal içindir; başka kanala taşınmaz, taşımadan önce kullanıcıya sor. Başka kanalın kuralı da buraya sormadan alınmaz.

## Kapsam ve genel
- **Kapsam:** Riot oyunları: LoL, TFT (güncelleme, en iyi kompozisyonlar), Valorant, Riot MMO, Worlds; ara sıra CS2. Biçimler: Shorts + Reels + uzun video + Instagram karusel (aşırı yapay zekâ görünümü yok).
- **Sayı (K-305):** günde EN FAZLA 2 Short üretilir, üretilen o gün yüklenir (YT + IG + TikTok); Shorts zorunlu değil, odak uzun video.
- **Yayın (K-295):** üretileni ertesi güne atma; bugüne yetişen bugün çıkar. Artan iş yarının ilk işi olarak yazılır.
- Saat (K-325): sabit saat yok; 09:00–00:00 kitlenin aktif saatine göre, her video farklı saatte, Claude seçer, bildirir; kullanıcı söylerse o.
- Konu sorulmaz: viral olabilecekleri bayatlama sırasıyla Claude seçer, üretir. Eski maçlar (LoL, CS2) da havuzda.
- Süre: sınır kanal.json `recete.shorts.sure_max_sn` 180 (platform sınırı). Öncelik kısa: 20–35 sn, hızlı, merak uyandıran, detaylı; efsane maç gibi anlatım uzarsa uzar ama kısaltılır.
- Uygun konuda ekstra ~21 sn'lik kısa Shorts da yaz (arastirma.md).
- Sadece başlık sorulur; konuyu ve yayın saatini Claude seçer, bildirir (K-295, K-325); kapak fikri sorulmaz, Claude yapar; 480p test kalkmaz.
- **Günlük rutin yok (K-328):** günlük kota, takvim, "hazır video yok" bildirimi yok. Kullanıcı "video yapalım" deyince o iş yapılır; bir videonun kendi adımları (yönlendiren Short, IG/TikTok) o video bitince önerilebilir.

## Kartlar: hangi aşamada hangisi
Kartlar `.claude/skills/sidecutterr-lol/kartlar/` içinde. Aşamaya girmeden o kartı **Read ile** oku; bir konuşmada bir kez yeter. Bekçi, kart okunmadan o aşamanın komutunu durdurur.

| Aşama | Kart | Bekçi ne zaman ister |
|---|---|---|
| Konu, yama notu, espor, kaynak/klip | `arastirma.md` | — (yama metninde riot_ozet görseli ayrıca zorunlu) |
| Metin ve ses | `metin_ses.md` + `_sistem/bilgi/Üslup.md` + `Kontrol listesi.md` + `Görüşlerim.md` (ilgili başlık) | metin.txt yazarken; piper_ses.py, okunus.py, ses.py |
| LoL kurgusu (liste/tek şampiyon) | `kurgu_lol.md` | LoL videosunda render.py |
| TFT kurgusu | `kurgu_tft.md` | TFT videosunda render.py |
| Kapak, karakter, karusel, hikâye görseli | `kapak_gorsel.md` | kapak.py, kapak_kare.py, gorsel_uret.py |
| Test, render, kalite kontrolü | `render_kontrol.md` | render.py, kontrol.py |
| Yükleme YouTube / Instagram / TikTok / hikâye | `yukleme.md` | yukle.py, instagram.py, tiktok_parca.py |

Akış: araştırma → metin → Piper 480p test → kullanıcı onayı → ElevenLabs 1.2 + 1080p30 final → kapak ilk karede → YouTube + Instagram + TikTok aynı saatte, planlı.
**Test = final; tek fark Piper sesi ve 480p:** ikon, görsel, düzen testte de tam; "testte idare eder" yok.

## Bekçi ve yasaklar
- Bekçi hook'ları bu kanalda geçerli (`.claude/settings.json` → `_sistem/araclar/bekci.py`; ne zorladığı: render_kontrol.md → Bekçi). Instagram: Chrome ile 'İçeriği planla' (yukleme.md).
- **Motha Social Publisher kullanılmaz, ona dokunulmaz.**
- **Motha'nın turuncu ampul maskotu Sidecutterr'da ASLA kullanılmaz; Sidecutterr karakteri de Motha'da kullanılmaz.** İki kanal karıştırılmaz.

## Geri bildirim nereye
- Kartlarda saat, süre ya da sınır kanal.json'la çelişirse **kanal.json kazanır**.
- LoL'e özel yargı kuralı → ilgili kart. Genel üslup → `_sistem/bilgi/Üslup.md`. Ölçülebilir sınır → `kanal.json` recete + `kontrol.py`. Yeni hata → `Hata kataloğu.md` + kontrol. Tablo: `_sistem/asistan/HARITA.md`. Satır sınıflaması: `kartlar/_siniflama.md`.
