# Karsilastirma: ayni yazisiz ChatGPT sahnesine Claude'un yazisi (Pillow). Yazilar y 270-1660 icinde.
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
K = r"D:\Youtube Otomasyon\YOUTUBE KANALLARI\Sidecutterr\2_Hazirlananlar"
FK = K + r"\2026-11-02_SHORT_t1-kadim-ejderha\calisma\kapak2\font"
M9 = FK + r"\Montserrat-900.ttf"; M8 = FK + r"\Montserrat-800.ttf"; IMP = r"C:\Windows\Fonts\impact.ttf"
OUT = os.path.dirname(os.path.abspath(__file__))
W, H = 1080, 1920

def fit(t, path, maxw, start):
    sz = start
    while True:
        f = ImageFont.truetype(path, sz); bb = f.getbbox(t)
        if bb[2] - bb[0] <= maxw or sz < 20: return f
        sz -= 2

def yap(sahne, cikti, renk, satirlar, koyu):
    sc = Image.open(sahne).convert("RGB")
    s = max(W / sc.width, H / sc.height)
    sc = sc.resize((round(sc.width * s), round(sc.height * s)), Image.LANCZOS)
    x = (sc.width - W) // 2; y = (sc.height - H) // 2
    im = sc.crop((x, y, x + W, y + H)).convert("RGBA")
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(g)
    for yy in range(860):
        d.line((0, yy, W, yy), fill=koyu + (int(205 * (1 - yy / 860)),))
    im = Image.alpha_composite(im, g)
    yy = 280
    for t, path, maxw, start, fill, ara in satirlar:
        f = fit(t, path, maxw, start)
        sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(sh).text((W // 2 + 4, yy + 8), t, font=f, fill=(0, 0, 0, 235), anchor="mt")
        im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(9)))
        dr = ImageDraw.Draw(im)
        dr.text((W // 2, yy), t, font=f, fill=fill, anchor="mt")
        bb = dr.textbbox((W // 2, yy), t, font=f, anchor="mt")
        print(t, "y", bb[1], "-", bb[3], "x", bb[0], "-", bb[2])
        yy = bb[3] + ara
    im.convert("RGB").save(os.path.join(OUT, cikti), quality=94)

BEYAZ = (255, 255, 255, 255)
yap(K + r"\2026-11-05_SHORT_2622-zayiflayanlar\calisma\kapak\sahne1.png", "benim_zayifladi_impact.jpg", None, [
    ("26.22 YAMASI", IMP, 930, 190, BEYAZ, 22),
    ("ZAYIFLADI", IMP, 950, 270, (236, 40, 52, 255), 24),
    ("LOCKE · THRESH · YASUO", M8, 820, 56, BEYAZ, 0),
], (14, 2, 4))
yap(K + r"\2026-11-05_SHORT_2622-mel-duzenlenenler\calisma\kapak\sahne1.png", "benim_duzenlenenler_montserrat.jpg", None, [
    ("26.22 YAMASI", M9, 930, 150, BEYAZ, 24),
    ("DÜZENLENENLER", M9, 950, 130, (240, 196, 92, 255), 26),
    ("MEL · AURORA · RENEKTON", M8, 820, 54, (196, 150, 255, 255), 0),
], (14, 6, 30))
