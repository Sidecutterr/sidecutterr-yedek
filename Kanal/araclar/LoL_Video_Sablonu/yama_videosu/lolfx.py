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

ICON_DIR="a"
def icon(name): return Image.open(f"{ICON_DIR}/{name}").convert("RGBA")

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


# animation

def ease_back(p):
    c1 = 1.70158; c3 = c1 + 1
    return 1 + c3 * (p - 1) ** 3 + c1 * (p - 1) ** 2

def frame_at(t, EL, FRAME):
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

