# Yeni maskottan emote (500/112/56/28) ve rozet (72/36/18): kafa + kapüşon bölgesi otomatik bulunur.
import os, sys
from PIL import Image
import numpy as np
EMO = {"gul": "gulme", "sok": "sasirma", "selam": "selam", "gg": "duruyor", "hype": "gosterme"}
def kafa(f, pay=0.55, sola=0.0):
    im = Image.open(f).convert("RGBA"); a = np.array(im).astype(int)
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    kirmizi = (r > 150) & (g < 70) & (b < 70) & (al > 200)
    ys, xs = np.nonzero(kirmizi[: int(im.height * 0.45)])
    # maskenin kendisi: üst bölgedeki en yoğun kırmızı küme ~ medyan çevresi
    cx, cy = np.median(xs), np.median(ys)
    yak = (abs(xs - cx) < 260) & (abs(ys - cy) < 260)
    x0, x1, y0, y1 = xs[yak].min(), xs[yak].max(), ys[yak].min(), ys[yak].max()
    s = max(x1 - x0, y1 - y0) * (1 + pay)
    mx, my = (x0 + x1) / 2 + sola * s, (y0 + y1) / 2 + s * 0.06
    kut = (int(mx - s / 2), int(my - s / 2), int(mx + s / 2), int(my + s / 2))
    return im.crop(kut)
for set_, on in (("kilicli", "k0"), ("kilicsiz", "k0")):  # emote: iki sette de kafa odaklı k0 (katana kırmızısı kesimi bozuyor)
    hedef = f"cikti/emote_{set_}"; os.makedirs(hedef, exist_ok=True)
    for ad, poz in EMO.items():
        f = f"public/{on}_{poz}.png"
        if not os.path.exists(f): print("yok", f); continue
        k = kafa(f, pay=0.9 if poz == "selam" else 0.55, sola=-0.12 if poz == "selam" else 0)
        for n in (500, 112, 56, 28):
            k.resize((n, n), Image.LANCZOS).save(f"{hedef}/sc_{ad}_{n}.png")
    r = kafa(f"public/{on}_duruyor.png", pay=0.35)
    for n in (72, 36, 18):
        r.resize((n, n), Image.LANCZOS).save(f"{hedef}/sc_rozet_{n}.png")
    print("ok", set_)
# kontrol görseli
o = Image.new("RGB", (5 * 260 + 300, 540), (40, 40, 40))
for j, set_ in enumerate(("kilicli", "kilicsiz")):
    for i, ad in enumerate(EMO):
        p = f"cikti/emote_{set_}/sc_{ad}_500.png"
        if os.path.exists(p):
            e = Image.open(p).resize((250, 250)); o.paste(e, (i * 260, j * 270), e)
    p = f"cikti/emote_{set_}/sc_rozet_72.png"
    o.paste(Image.open(p), (1320, 20 + j * 270), Image.open(p))
    o.paste(Image.open(p.replace("72", "36")), (1420, 20 + j * 270), Image.open(p.replace("72", "36")))
o.save("cikti/_bak_emote.jpg")
