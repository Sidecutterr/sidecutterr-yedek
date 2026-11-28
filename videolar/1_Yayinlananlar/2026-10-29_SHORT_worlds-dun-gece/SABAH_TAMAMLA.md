# 29 Ekim sabahı tamamlanacak · Sidecutterr 18:30 Short (Worlds 4. tur, 28 Ekim gecesi sonuçları)

Neden şimdi bitmedi: T1–KOI (23:00 TR) ve LYON–iG (02:00 TR) maçları 28 Ekim gecesi oynanıyor; sonuç bilinmeden metin yazılamaz. İskelet hazır (21:30 Short'unun kopyası: logolar, maskot, splash, Short.tsx, data.ts).

## Sabah adımları (Reis / günlük görev, 09:30)
1. Sonuçları doğrula: lolesports.com sonuç sayfası (JS açılmazsa Chrome ile), ikincil 2 kaynak (estnn, dotesports/insider-gaming); `notlar/kaynaklar.md`'ye linkle yaz. Türk kaynağı yok.
2. Aşağıdaki taslaktan doğru varyantı seç, `metin.txt` olarak yaz (Üslup + skill §3b-2/3b-3: ilk cümle ünlemsiz, spiker geçişleri, göreli tarih yok: "dün" değil "28 Ekim gecesi").
3. `src/Short.tsx` sahnelerini metne göre değiştir (8 sahne → satır sayısı kadar): S0 kanca + T1–KOI versus, S1 seri sonucu (kazanan yeşil, skor), S2 LYON–iG sonucu, S3 çeyrek final koltukları (dolanlar logolu), S4 soru, S5 takip. T1 logosu `t1.svg`, KOI `mkoi.webp`, iG `ig.png` var; LYON Commons'ta yok → ad çipi.
4. `piper_ses.py --hiz 1.2` → `hizala.py` → `sessizlik.py` → `render.py --kare` ile her sahneden bir kare bak → `render.py --dikey --onizleme` → `kontrol.py` → kareler. Kullanıcıya 480p test gönder (ElevenLabs ve final ONAYLI).
5. Başlık (≤65): kazanana göre, ör. "T1 ÇEYREK FİNALDE | Worlds 2026 #lol #worlds" ya da "T1 SON ŞANSA KALDI | Worlds 2026 #lol #worlds".

## Metin taslağı (varyantlı)
===1
Worlds'te 28 Ekim gecesi çeyrek final için iki seri oynandı.
===2
Önce T1 ile Movistar KOI. İkisi de iki galibiyetteydi; kazanan çeyrek finale çıkacaktı.
[T1 kazandıysa] T1 seriyi {skor} aldı ve çeyrek finalde.
[KOI kazandıysa] Movistar KOI seriyi {skor} aldı. T1 ise iki iki oldu ve son şansa kaldı.
Aynı gece LYON ile iG karşılaştı. {Kazanan} seriyi {skor} kazandı ve o da çeyrek finalde.
Böylece çeyrek finalde dört takım var: Gen.G, DK, {A} ve {B}.
===3
Sizce bu yıl Worlds'ü kim alır? Yorumlara yazın.
Takip etmeyi unutmayın.
