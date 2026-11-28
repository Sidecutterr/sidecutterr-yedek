import math, sys, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops

W, H, FPS = 1080, 1920, 25
DUR = 75.92
F = "C:/Windows/Fonts/"
def font(name, size): return ImageFont.truetype(F + name, size)
BLACK = lambda s: font("seguibl.ttf", s)
BOLD = lambda s: font("segoeuib.ttf", s)

GOLD = (240, 210, 130)
GOLD_D = (160, 120, 50)
ORANGE = (255, 150, 50)
WHITE = (255, 255, 255)

def icon(name): return Image.open(f"icons/{name}").convert("RGBA")

# ---------- drawing helpers ----------
def vgrad(w, h, top, bot):
    g = Image.new("RGBA", (1, h))
    for y in range(h):
        t = y / max(1, h - 1)
        g.putpixel((0, y), tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(4)))
    return g.resize((w, h))

def rounded_mask(w, h, r):
    m = Image.new("L", (w, h), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), r, fill=255)
    return m

def glow(img, color, radius, strength=1.0):
    """colored blurred halo from img alpha"""
    a = img.split()[3].filter(ImageFilter.GaussianBlur(radius))
    if strength != 1.0: a = a.point(lambda v: min(255, int(v * strength)))
    g = Image.new("RGBA", img.size, color + (0,)); g.putalpha(a)
    return g

def panel(w, h, accent=ORANGE):
    """purple glass panel with double gold frame, corner gems and outer glow"""
    pad = 24
    out = Image.new("RGBA", (w + pad * 2, h + pad * 2), (0, 0, 0, 0))
    body = vgrad(w, h, (70, 34, 120, 235), (22, 14, 52, 240))
    # soft top sheen
    sheen = vgrad(w, h // 2, (255, 255, 255, 40), (255, 255, 255, 0))
    body.alpha_composite(sheen, (0, 0))
    m = rounded_mask(w, h, 26)
    body.putalpha(ImageChops.multiply(body.split()[3], m))
    shape = Image.new("RGBA", out.size, (0, 0, 0, 0)); shape.paste(body, (pad, pad), body)
    out.alpha_composite(glow(shape, accent, 14, 0.9))
    out.alpha_composite(shape)
    d = ImageDraw.Draw(out)
    d.rounded_rectangle((pad, pad, pad + w - 1, pad + h - 1), 26, outline=GOLD, width=5)
    d.rounded_rectangle((pad + 10, pad + 10, pad + w - 11, pad + h - 11), 18, outline=GOLD_D + (200,), width=2)
    for cx, cy in [(pad, pad + h // 2), (pad + w, pad + h // 2), (pad + w // 2, pad), (pad + w // 2, pad + h)]:
        s = 13
        d.polygon([(cx, cy - s), (cx + s, cy), (cx, cy + s), (cx - s, cy)], fill=GOLD, outline=GOLD_D)
        d.polygon([(cx, cy - 6), (cx + 6, cy), (cx, cy + 6), (cx - 6, cy)], fill=accent)
    return out, pad

def text(d, xy, s, f, fill=WHITE, anchor="la", stroke=4):
    d.text(xy, s, font=f, fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(15, 6, 30))

def grad_text(img, xy, s, f, top=(255, 240, 190), bot=(235, 160, 50), anchor="la", stroke=6):
    d = ImageDraw.Draw(img)
    d.text(xy, s, font=f, fill=(15, 6, 30), anchor=anchor, stroke_width=stroke, stroke_fill=(15, 6, 30))
    m = Image.new("L", img.size, 0)
    ImageDraw.Draw(m).text(xy, s, font=f, fill=255, anchor=anchor)
    bb = m.getbbox()
    g = vgrad(img.size[0], bb[3] - bb[1], top + (255,), bot + (255,))
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0)); layer.paste(g, (0, bb[1]))
    layer.putalpha(m); img.alpha_composite(layer)

def pill(img, cx, cy, s, f, fill=ORANGE, fg=WHITE):
    d = ImageDraw.Draw(img)
    bb = d.textbbox((0, 0), s, font=f)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    x0, y0 = cx - tw // 2 - 22, cy - th // 2 - 14
    x1, y1 = cx + tw // 2 + 22, cy + th // 2 + 16
    d.rounded_rectangle((x0, y0, x1, y1), (y1 - y0) // 2, fill=fill, outline=GOLD, width=3)
    d.text((cx, cy + 1), s, font=f, fill=fg, anchor="mm", stroke_width=2, stroke_fill=(90, 30, 0))

def framed(name, size, round_=False, accent=ORANGE, dim=False):
    """icon inside gold frame with glow"""
    b = 6
    pad = 22
    out = Image.new("RGBA", (size + pad * 2, size + pad * 2), (0, 0, 0, 0))
    ic = icon(name).resize((size - 2 * b, size - 2 * b), Image.LANCZOS)
    if dim: ic = Image.blend(ic, Image.new("RGBA", ic.size, (20, 10, 40, 255)), 0.55)
    base = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(base)
    if round_:
        d.ellipse((0, 0, size - 1, size - 1), fill=(25, 12, 45, 255))
        m = Image.new("L", ic.size, 0); ImageDraw.Draw(m).ellipse((0, 0, ic.size[0] - 1, ic.size[1] - 1), fill=255)
        base.paste(ic, (b, b), ImageChops.multiply(ic.split()[3], m))
        d.ellipse((0, 0, size - 1, size - 1), outline=GOLD, width=b)
        d.ellipse((b, b, size - b - 1, size - b - 1), outline=GOLD_D, width=2)
    else:
        d.rounded_rectangle((0, 0, size - 1, size - 1), 12, fill=(25, 12, 45, 255))
        base.paste(ic, (b, b), rounded_mask(*ic.size, 8))
        d.rounded_rectangle((0, 0, size - 1, size - 1), 12, outline=GOLD, width=b)
        d.rounded_rectangle((b, b, size - b - 1, size - b - 1), 8, outline=GOLD_D, width=2)
    tmp = Image.new("RGBA", out.size, (0, 0, 0, 0)); tmp.paste(base, (pad, pad))
    if not dim: out.alpha_composite(glow(tmp, accent, 12, 1.6))
    out.alpha_composite(tmp)
    return out, pad

def tile(name, size, label, sub=None, round_=False, width=None, lsize=30, accent=ORANGE):
    """framed icon + name (+ optional orange condition line) as one image"""
    fr, pad = framed(name, size, round_, accent)
    lf, sf = BOLD(lsize), BOLD(lsize - 6)
    lines = label.split("\n")
    w = width or max(fr.size[0], 260)
    h = fr.size[0] - pad + 8 + len(lines) * (lsize + 8) + (lsize + 4 if sub else 0) + 10
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    out.alpha_composite(fr, ((w - fr.size[0]) // 2, 0))
    d = ImageDraw.Draw(out)
    y = fr.size[1] - pad + 4
    for ln in lines:
        text(d, (w // 2, y), ln, lf, anchor="ma", stroke=4); y += lsize + 8
    if sub: text(d, (w // 2, y), sub, sf, fill=(255, 185, 90), anchor="ma", stroke=4)
    return out

def boots_split(size):
    """slot icon: Merkür / Çelik split diagonally"""
    a = icon("3111.png").resize((64, 64)); b = icon("3047.png").resize((64, 64))
    m = Image.new("L", (64, 64), 0); ImageDraw.Draw(m).polygon([(64, 0), (64, 64), (0, 64)], fill=255)
    a.paste(b, (0, 0), m)
    ImageDraw.Draw(a).line([(64, 0), (0, 64)], fill=GOLD, width=3)
    a.save("icons/_boots.png")
    return "_boots.png"

def question_icon():
    im = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
    im.paste(vgrad(64, 64, (90, 40, 140, 255), (40, 15, 70, 255)), (0, 0))
    ImageDraw.Draw(im).text((32, 33), "?", font=BLACK(44), fill=ORANGE, anchor="mm")
    im = im.resize((256, 256), Image.LANCZOS); im.save("icons/_q.png"); return "_q.png"

def heart(d, cx, cy, r, fill):
    d.ellipse((cx - r, cy - r * 0.8, cx, cy + r * 0.2), fill=fill)
    d.ellipse((cx, cy - r * 0.8, cx + r, cy + r * 0.2), fill=fill)
    d.polygon([(cx - r * 0.97, cy - 0.1 * r), (cx + r * 0.97, cy - 0.1 * r), (cx, cy + r)], fill=fill)

# ---------- scene building ----------
EL = []  # dict(img, x, y, t0, t1, pulse)
def add(img, x, y, t0, t1, pulse=False, slide=30):
    EL.append(dict(img=img, x=int(x), y=int(y), t0=t0, t1=t1, pulse=pulse, slide=slide))

def place_panel(w, h, x, y, t0, t1, accent=ORANGE):
    p, pad = panel(w, h, accent)
    add(p, x - pad, y - pad, t0, t1)
    return p

TOP_Y, BOT_Y = 70, 1548   # usable top / bottom zones
PX, PW = 40, 1000

# persistent gold frame around gameplay
fr = Image.new("RGBA", (W, H), (0, 0, 0, 0))
fd = ImageDraw.Draw(fr)
for y in (400, 1519):
    fd.rectangle((0, y - 3, W, y + 3), fill=GOLD + (255,))
gl = glow(fr, ORANGE, 10, 2.0); gl.alpha_composite(fr); fr = gl
fd = ImageDraw.Draw(fr)
for y in (400, 1519):
    for x in (W // 2,):
        s = 16; fd.polygon([(x, y - s), (x + s, y), (x, y + s), (x - s, y)], fill=GOLD, outline=GOLD_D)
        fd.polygon([(x, y - 7), (x + 7, y), (x, y + 7), (x - 7, y)], fill=ORANGE)
FRAME = fr

# 1) INTRO 0 - 6
p = Image.new("RGBA", (PW + 48, 300), (0, 0, 0, 0))
pp, pad = panel(PW, 250); p.alpha_composite(pp)
f_, fp = framed("fid.png", 190, accent=(180, 90, 255))
p.alpha_composite(f_, (pad + 30 - fp, pad + 30 - fp))
grad_text(p, (pad + 260, pad + 40), "FIDDLESTICKS", BLACK(92))
pill(p, pad + 450, pad + 185, "TOP LANE BUILD", BLACK(40))
add(p, PX - pad, TOP_Y, 0.15, 6.4)
b = Image.new("RGBA", (PW, 140), (0, 0, 0, 0))
pill(b, PW // 2, 70, "Rakibini lane'de kurut!", BLACK(56))
add(b, PX, BOT_Y + 50, 0.9, 6.4)

# 2) RUNES 6.6 - 14
T1 = 13.9
pp, pad = panel(PW, 300, (180, 90, 255)); add(pp, PX - pad, TOP_Y - 8 - pad, 6.6, T1)
hd = Image.new("RGBA", (PW, 70), (0, 0, 0, 0))
hd.alpha_composite(framed("7202_Sorcery.png", 52, True)[0], (245, -6))
grad_text(hd, (325, 8), "ANA AĞAÇ · BÜYÜCÜLÜK", BLACK(42), stroke=5)
add(hd, PX, TOP_Y + 6, 6.8, T1, slide=0)
runes = [("ArcaneComet.png", "Sihirli\nYıldız", 8.3), ("ManaflowBand.png", "Mana Akışı\nYüzüğü", 9.1),
         ("Transcendence.png", "Yücelik", 10.0), ("Scorch.png", "Kızart", 10.6)]
for i, (n, l, t) in enumerate(runes):
    add(tile(n, 110, l, round_=True, width=240, lsize=28), PX + 20 + i * 240, TOP_Y + 58, t, T1)

pp, pad = panel(PW, 300, (60, 200, 120)); add(pp, PX - pad, BOT_Y - 8 - pad, 11.0, T1, slide=0)
d0 = Image.new("RGBA", (PW, 60), (0, 0, 0, 0)); dd = ImageDraw.Draw(d0)
d0.alpha_composite(framed("7204_Resolve.png", 46, True)[0], (40, -6))
text(dd, (110, 6), "AZİM", BLACK(38), fill=GOLD)
text(dd, (690, 6), "PARÇALAR", BLACK(38), fill=GOLD, anchor="ma")
dd.line((470, 8, 470, 56), fill=GOLD_D, width=3)
add(d0, PX, BOT_Y + 6, 11.0, T1, slide=0)
add(tile("BonePlating.png", 105, "Kemik\nZırh", round_=True, width=210, lsize=28, accent=(60, 200, 120)), PX + 20, BOT_Y + 64, 11.6, T1)
add(tile("Revitalize.png", 105, "Canlandır", round_=True, width=210, lsize=28, accent=(60, 200, 120)), PX + 235, BOT_Y + 64, 12.1, T1)
sh = tile("StatModsAdaptiveForceIcon.png", 105, "+9 Değişken\nKuvvet", round_=True, width=250, lsize=28)
ImageDraw.Draw(sh).text((178, 30), "x2", font=BLACK(40), fill=ORANGE, stroke_width=5, stroke_fill=(15, 6, 30))
add(sh, PX + 480, BOT_Y + 64, 12.4, T1)
add(tile("scale.png", 105, "Zamanla\nArtan Can", round_=True, width=250, lsize=28), PX + 735, BOT_Y + 64, 12.7, T1)

# 3) ITEMS 13 - 42.4
T2 = 42.4
pp, pad = panel(PW, 310); add(pp, PX - pad, TOP_Y - 8 - pad, 13.0, T2)
hd = Image.new("RGBA", (PW, 70), (0, 0, 0, 0))
grad_text(hd, (PW // 2, 8), "İTEM DİZİLİMİ", BLACK(46), anchor="ma", stroke=5)
add(hd, PX, TOP_Y + 4, 13.0, T2, slide=0)
SL, GAP = 128, 30
sx0 = PX + (PW - (6 * SL + 5 * GAP)) // 2
empty = Image.new("RGBA", (SL + 20, SL + 70), (0, 0, 0, 0)); ed = ImageDraw.Draw(empty)
ed.rounded_rectangle((10, 10, SL + 9, SL + 9), 14, fill=(15, 8, 30, 200), outline=GOLD_D, width=4)
for i in range(6):
    e = empty.copy(); ImageDraw.Draw(e).text((SL // 2 + 10, SL // 2 + 10), str(i + 1), font=BLACK(56), fill=(110, 80, 150), anchor="mm")
    add(e, sx0 + i * (SL + GAP) - 10, TOP_Y + 74, 13.2 + i * 0.08, T2, slide=0)
boots = boots_split(SL); q = question_icon()
slots = [("3110.png", "Donmuş Yürek", 14.6), (boots, "Ayakkabı", 18.6), ("3157.png", "Zhonya", 26.7),
         ("3102.png", "Banshee", 29.8), (q, "Duruma\ngöre", 33.9), (q, "Duruma\ngöre", 34.1)]
for i, (n, l, t) in enumerate(slots):
    im = tile(n, SL - 8, l, width=SL + 60, lsize=22)
    add(im, sx0 + i * (SL + GAP) - 30 + 0, TOP_Y + 74 - 18, t, T2)

def spot(t0, t1, tag, h=300, accent=ORANGE):
    pp, pad = panel(PW, h, accent); add(pp, PX - pad, BOT_Y - 8 - pad, t0, t1)
    tg = Image.new("RGBA", (PW, 80), (0, 0, 0, 0)); pill(tg, PW // 2, 36, tag, BLACK(34))
    add(tg, PX, BOT_Y - 30, t0 + 0.05, t1, slide=0)

def big_item(t0, t1, tag, ic, name, note, sub=None):
    spot(t0, t1, tag)
    im = Image.new("RGBA", (PW, 260), (0, 0, 0, 0))
    f_, fp = framed(ic, 160); im.alpha_composite(f_, (60 - fp, 70 - fp))
    grad_text(im, (260, 78), name, BLACK(60), stroke=5)
    text(ImageDraw.Draw(im), (262, 160), note, BOLD(40), fill=(255, 190, 100))
    if sub: text(ImageDraw.Draw(im), (262, 214), sub, BOLD(30), fill=(220, 210, 240))
    add(im, PX, BOT_Y, t0 + 0.1, t1)

big_item(14.6, 16.2, "1. İTEM", "3110.png", "Donmuş Yürek", "İlk alınacak item")
spot(16.2, 18.5, "KARŞINDA AP VARSA")
add(tile("3102.png", 125, "Banshee'nin Duvağı", width=420, lsize=32), PX + 40, BOT_Y + 60, 16.4, 18.5)
add(tile("3065.png", 125, "Ruh Gömleği", width=420, lsize=32), PX + 540, BOT_Y + 60, 17.6, 18.5)
vs = Image.new("RGBA", (140, 80), (0, 0, 0, 0)); text(ImageDraw.Draw(vs), (70, 40), "veya", BLACK(44), fill=ORANGE, anchor="mm")
add(vs, PX + 430, BOT_Y + 110, 17.4, 18.5, slide=0)
spot(18.6, 25.9, "2. İTEM · AYAKKABI")
sub = Image.new("RGBA", (PW, 50), (0, 0, 0, 0)); text(ImageDraw.Draw(sub), (PW // 2, -4), "Rakibe ve jungle'a göre seç", BOLD(32), fill=(230, 220, 250), anchor="ma")
add(sub, PX, BOT_Y + 40, 18.8, 25.9, slide=0)
add(tile("3111.png", 100, "Merkür'ün Adımları", "Büyü hasarı ağırsa", width=470, lsize=32), PX + 15, BOT_Y + 74, 21.2, 25.9)
add(tile("3047.png", 100, "Çelik Kaplamalı Çizme", "Fiziksel hasar ağırsa", width=470, lsize=32), PX + 515, BOT_Y + 74, 24.0, 25.9)
big_item(26.0, 29.2, "3. İTEM", "3157.png", "Zhonya'nın Kumsaati", "Olmazsa olmaz!")
big_item(29.3, 33.8, "4. İTEM", "3102.png", "Banshee'nin Duvağı", "AP + Büyü Direnci", "Donmuş Yürek'le başladıysan")
spot(33.9, T2, "5. & 6. İTEM · DURUMA GÖRE")
for gx, title, items, t, acc in [(PX + 10, "HASAR İSTERSEN", [("3089.png", "Rabadon'un\nŞapkası"), ("3135.png", "Hiçlik\nDeğneği")], 35.9, ORANGE),
                                  (PX + 530, "SAĞLAMLIK İSTERSEN", [("6665.png", "Şahbaz\nJak'Sho"), ("4401.png", "Doğanın\nKudreti")], 38.6, (60, 200, 120))]:
    g = Image.new("RGBA", (460, 280), (0, 0, 0, 0))
    text(ImageDraw.Draw(g), (230, 0), title, BLACK(30), fill=acc, anchor="ma")
    for k, (n, l) in enumerate(items):
        g.alpha_composite(tile(n, 92, l, width=220, lsize=26, accent=acc), (10 + k * 220, 44))
    add(g, gx, BOT_Y + 40, t, T2)
vs2 = Image.new("RGBA", (120, 80), (0, 0, 0, 0)); text(ImageDraw.Draw(vs2), (60, 40), "veya", BLACK(36), fill=GOLD, anchor="mm")
add(vs2, PX + 440, BOT_Y + 130, 38.4, T2, slide=0)

# 4) GAMEPLAY 42.5 - 71.5
T3 = 71.5
pp, pad = panel(PW, 300, (255, 80, 60)); add(pp, PX - pad, TOP_Y - 8 - pad, 42.6, T3)
wf, wp = framed("w.png", 200, accent=(255, 70, 50))
wimg = Image.new("RGBA", wf.size, (0, 0, 0, 0)); wimg.alpha_composite(wf)
add(wimg, PX + 50 - wp, TOP_Y + 42 - wp, 42.8, T3, pulse=True)
tx = Image.new("RGBA", (PW - 300, 280), (0, 0, 0, 0)); td = ImageDraw.Draw(tx)
pill(tx, 170, 40, "İŞİN SIRRI", BLACK(34), fill=(220, 60, 40))
grad_text(tx, (0, 76), "W MAX!", BLACK(120), top=(255, 255, 220), bot=(255, 120, 40), stroke=7)
text(td, (6, 228), "Kan Hasadı'nı ilk maxla", BOLD(36), fill=(240, 225, 255))
add(tx, PX + 300, TOP_Y + 6, 43.6, T3)

def tip(t0, t1, icons, line1, line2=None, accent=ORANGE):
    pp, pad = panel(PW, 230, accent); add(pp, PX - pad, BOT_Y + 10 - pad, t0, t1)
    im = Image.new("RGBA", (PW, 230), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    x = 40
    for k, n in enumerate(icons):
        f_, fp = framed(n, 104, accent=accent); im.alpha_composite(f_, (x - fp, 58 - fp)); x += 104
        if k < len(icons) - 1:
            d.text((x + 18, 108), "›", font=BLACK(64), fill=GOLD, anchor="mm", stroke_width=4, stroke_fill=(15, 6, 30)); x += 36
    tx_ = x + 30
    if line2:
        text(d, (tx_, 44), line1, BLACK(48), fill=WHITE)
        text(d, (tx_, 112), line2, BOLD(42), fill=(255, 190, 100))
    else:
        text(d, (tx_, 78), line1, BLACK(48), fill=WHITE)
    add(im, PX, BOT_Y + 10, t0 + 0.1, t1)

tip(48.0, 51.9, ["w.png"], "Rakip minyon ne kadar", "çoksa o kadar iyi!")
tip(51.9, 54.8, ["q.png", "w.png"], "Q ile korkut,", "W'yu aç!")
tip(54.8, 57.6, ["w.png"], "Can çek,", "rakibi sömür!")
tip(57.6, 64.4, ["w.png"], "Jungle baskın mı geldi?", "Korkma, aynısını yap!", accent=(255, 80, 60))
tip(64.5, 68.3, ["r.png", "q.png", "w.png"], "R ile dal, Q ile", "korkut, W ile bitir!", accent=(255, 80, 60))

# 5) CTA 71.6 - end
pp, pad = panel(PW, 280, (90, 170, 255)); add(pp, PX - pad, TOP_Y - pad, 71.6, DUR)
c = Image.new("RGBA", (PW, 280), (0, 0, 0, 0)); cd = ImageDraw.Draw(c)
# chat bubble
cd.rounded_rectangle((50, 60, 230, 180), 30, fill=(90, 170, 255), outline=GOLD, width=5)
cd.polygon([(90, 175), (80, 225), (140, 178)], fill=(90, 170, 255), outline=GOLD)
cd.rectangle((88, 168, 138, 180), fill=(90, 170, 255))
for k in range(3): cd.ellipse((92 + k * 40, 108, 112 + k * 40, 128), fill=WHITE)
grad_text(c, (280, 40), "BU BUILD'İ DENE!", BLACK(72), stroke=6)
text(cd, (284, 150), "Nasıl gittiğini", BOLD(44), fill=WHITE)
text(cd, (284, 205), "yorumlara yaz!", BOLD(44), fill=(255, 190, 100))
add(c, PX, TOP_Y, 71.8, DUR)
lk = Image.new("RGBA", (560, 170), (0, 0, 0, 0)); ld = ImageDraw.Draw(lk)
ld.rounded_rectangle((20, 20, 540, 150), 65, fill=(230, 40, 60), outline=GOLD, width=6)
heart(ld, 110, 80, 42, WHITE)
ld.text((330, 86), "LIKE AT!", font=BLACK(64), fill=WHITE, anchor="mm", stroke_width=4, stroke_fill=(110, 0, 20))
lg = glow(lk, (255, 60, 80), 16, 1.5); lg.alpha_composite(lk)
add(lg, (W - 560) // 2, BOT_Y + 40, 74.4, DUR, pulse=True)

# ---------- animation ----------
def ease_back(p):
    c1 = 1.70158; c3 = c1 + 1
    return 1 + c3 * (p - 1) ** 3 + c1 * (p - 1) ** 2

def frame_at(t):
    cv = FRAME.copy()
    for e in EL:
        if not (e["t0"] <= t < e["t1"]): continue
        pin = min(1.0, (t - e["t0"]) / 0.35)
        pout = min(1.0, (e["t1"] - t) / 0.25)
        a = min(1.0, pin * 1.6) * pout
        img = e["img"]; x, y = e["x"], e["y"]
        s = 0.82 + 0.18 * ease_back(pin) if pin < 1 else 1.0
        if e["pulse"] and pin >= 1:
            s = 1.0 + 0.035 * math.sin((t - e["t0"]) * 6.0)
        if s != 1.0:
            w0, h0 = img.size
            nw, nh = max(1, int(w0 * s)), max(1, int(h0 * s))
            img = img.resize((nw, nh), Image.BILINEAR)
            x += (w0 - nw) // 2; y += (h0 - nh) // 2
        y += int(e["slide"] * (1 - pin) ** 2)
        if a < 1.0:
            img = img.copy(); img.putalpha(img.split()[3].point(lambda v: int(v * a)))
        cv.alpha_composite(img, (x, y)) if x >= 0 and y >= 0 else cv.paste(img, (x, y), img)
    return cv

if __name__ == "__main__":
    if sys.argv[1] == "still":
        bgdir = sys.argv[2]
        for ts in sys.argv[3:]:
            t = float(ts)
            bg = Image.open(f"{bgdir}/bg_{ts}.png").convert("RGBA")
            bg.alpha_composite(frame_at(t)); bg.convert("RGB").resize((540, 960)).save(f"{bgdir}/prev_{ts}.png")
    else:
        out = sys.stdout.buffer
        n = int(DUR * FPS) + 1
        for i in range(n):
            out.write(frame_at(i / FPS).tobytes())
            if i % 250 == 0: print(f"{i}/{n}", file=sys.stderr, flush=True)
