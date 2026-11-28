import sys
from lolfx import *

W, H, FPS = 1080, 1920, 30
DUR = 76.27
GREEN = (70, 220, 120)
RED = (255, 80, 80)
GREY = (175, 165, 195)
PX, PW = 40, 1000
HUD_TOP = 1700          # keep cards above the game HUD

EL = []
def add(img, x, y, t0, t1, pulse=False, slide=30):
    EL.append(dict(img=img, x=int(x), y=int(y), t0=t0, t1=t1, pulse=pulse, slide=slide))

def arrow(d, x, y, col=GOLD):
    d.rectangle((x, y - 4, x + 34, y + 4), fill=col)
    d.polygon([(x + 30, y - 16), (x + 52, y), (x + 30, y + 16)], fill=col)

# ---------- building blocks ----------
def banner(champ, name, idx, extra=None):
    w, h = PW, 290
    p, pad = panel(w, h, RED)
    sp = Image.open(f"a/{champ}_splash.jpg").convert("RGBA")
    sw = w - 20; sh = int(sp.size[1] * sw / sp.size[0])
    sp = sp.resize((sw, sh), Image.LANCZOS)
    top = int(sh * 0.12)
    sp = sp.crop((0, top, sw, top + h - 20))
    shade = Image.new("RGBA", sp.size, (0, 0, 0, 0))
    for x in range(sp.size[0]):  # dark on the left for text
        a = int(max(0, 200 - x * 0.42))
        ImageDraw.Draw(shade).line((x, 0, x, sp.size[1]), fill=(15, 6, 35, a))
    sp.alpha_composite(shade)
    sp.alpha_composite(vgrad(sp.size[0], 90, (15, 6, 35, 0), (15, 6, 35, 170)), (0, sp.size[1] - 90))
    p.paste(sp, (pad + 10, pad + 10), rounded_mask(*sp.size, 18))
    d = ImageDraw.Draw(p)
    d.rounded_rectangle((pad, pad, pad + w - 1, pad + h - 1), 26, outline=GOLD, width=5)
    d.rounded_rectangle((pad + 10, pad + 10, pad + w - 11, pad + h - 11), 18, outline=GOLD_D, width=2)
    grad_text(p, (pad + 40, pad + 150), name.upper(), BLACK(86 if len(name) < 10 else 72), stroke=6)
    pill(p, pad + 130, pad + 60, "▼ NERF", BLACK(36), fill=(190, 40, 50))
    pill(p, pad + w - 80, pad + 50, f"{idx}/5", BLACK(30), fill=(60, 30, 100))
    return p, pad

def shadowed(im, strength=2.2):
    out = Image.new("RGBA", (im.size[0] + 60, im.size[1] + 60), (0, 0, 0, 0))
    tmp = Image.new("RGBA", out.size, (0, 0, 0, 0)); tmp.alpha_composite(im, (30, 30))
    out.alpha_composite(glow(tmp, (5, 0, 15), 16, strength)); out.alpha_composite(tmp)
    return out

def row_img(icon_name, label, old, new, good=True, round_=False):
    probe = ImageDraw.Draw(Image.new("RGBA", (1, 1)))
    lf, vf = BOLD(32), BLACK(50)
    ow, nw = probe.textlength(old, font=vf), probe.textlength(new, font=vf)
    lw = probe.textlength(label, font=lf)
    tw = max(lw, (ow + 18 + 66 if old else 0) + nw)
    w = int(130 + tw + 20)
    im = Image.new("RGBA", (w, 124), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    f_, fp = framed(icon_name, 100, round_, accent=GREEN if good else RED)
    im.alpha_composite(f_, (8 - fp, 12 - fp))
    text(d, (130, 4), label, lf, fill=(240, 232, 255), stroke=4)
    x = 130
    if old:
        text(d, (x, 50), old, vf, fill=GREY, stroke=4)
        d.line((x - 2, 82, x + ow + 2, 82), fill=(255, 90, 90), width=5)
        x += ow + 18
        arrow(d, x, 82)
        x += 66
    text(d, (x, 50), new, vf, fill=GREEN if good else RED, stroke=5)
    return shadowed(im)

def header_img(txt, fill):
    tw = ImageDraw.Draw(Image.new("RGBA", (1, 1))).textlength(txt, font=BLACK(32))
    im = Image.new("RGBA", (int(tw + 80), 70), (0, 0, 0, 0))
    pill(im, im.size[0] // 2, 35, txt, BLACK(32), fill=fill)
    return shadowed(im, 1.5)

MID = 1000   # vertical centre of the change block

def section(t0, t1, items):
    """items: ('h', text, color) or ('r', icon, label, old, new, good, round_, t); centred block, no panel"""
    imgs = []
    for k, it in enumerate(items):
        if it[0] == "h":
            nxt = next(x for x in items[k:] if x[0] == "r")[7]
            imgs.append((header_img(it[1], it[2]), max(t0 + 0.2, nxt - 0.5), 0))
        else:
            imgs.append((row_img(*it[1:7]), it[7], 30))
    gap = -40   # shadow padding overlaps
    h = sum(im.size[1] for im, _, _ in imgs) + gap * (len(imgs) - 1)
    bw = max(im.size[0] for im, _, _ in imgs if im.size[1] > 120) if any(im.size[1] > 120 for im, _, _ in imgs) else 0
    x0 = (W - bw) // 2
    y = MID - h // 2
    for im, t, sl in imgs:
        x = x0 if im.size[1] > 120 else (W - im.size[0]) // 2
        add(im, x, y, t, t1, slide=sl)
        y += im.size[1] + gap

def champ(c, name, idx, t0, t1, items, badge=None):
    b, pad = banner(c, name, idx)
    add(b, PX - pad, 60 - pad, t0, t1)
    if badge:
        bi = Image.new("RGBA", (460, 90), (0, 0, 0, 0)); pill(bi, 230, 45, badge[0], BLACK(34), fill=badge[1])
        add(bi, PX + PW - 470, 60 + 200, badge[2], t1, pulse=True)
    section(t0 + 0.15, t1, items)

H1919 = ("h", "26.19 · GEÇEN YAMA", (90, 50, 150))
H1920 = ("h", "26.20 · BU YAMA", (30, 150, 70))

# ---------- intro ----------
p, pad = panel(PW, 300, RED); add(p, PX - pad, 60 - pad, 0.1, 8.9)
ti = Image.new("RGBA", (PW, 300), (0, 0, 0, 0))
grad_text(ti, (PW // 2, 30), "26.20 YAMASI", BLACK(64), anchor="ma")
grad_text(ti, (PW // 2, 110), "ZAYIFLAYANLAR", BLACK(100), top=(255, 215, 210), bot=(230, 60, 60), anchor="ma", stroke=7)
add(ti, PX, 60, 0.3, 8.9)
order = [("Ashe", "Ashe"), ("Yunara", "Yunara"), ("KSante", "K'Sante"), ("Ambessa", "Ambessa"), ("Cassiopeia", "Cassiopeia")]
hd = Image.new("RGBA", (PW, 70), (0, 0, 0, 0)); pill(hd, PW // 2, 34, "5 ŞAMPİYON", BLACK(36), fill=(190, 40, 50))
add(shadowed(hd, 1.5), PX - 30, MID - 150 - 30, 2.4, 8.9, slide=0)
x0 = (W - 5 * 180) // 2
for i, (c, n) in enumerate(order):
    t = shadowed(tile(f"{c}.png", 130, n, width=180, lsize=26, accent=RED), 1.6)
    add(t, x0 + i * 180 - 30, MID - 70 - 30, 2.8 + i * 0.15, 8.9)
note = Image.new("RGBA", (PW, 70), (0, 0, 0, 0)); pill(note, PW // 2, 34, "Hiçbiri 26.19'da değişiklik almamıştı", BOLD(32), fill=(90, 50, 150))
add(shadowed(note, 1.5), PX - 30, MID + 150 - 30, 5.0, 8.9, slide=0)

# ---------- champions ----------
champ("Ashe", "Ashe", 1, 9.0, 21.1, [
    ("r", "stat_AdaptiveForce.png", "Seviye başına saldırı gücü", "3,5", "3", False, False, 10.5),
    ("r", "stat_AdaptiveForce.png", "18. seviyedeki fark", "", "8,5 daha az saldırı gücü", False, False, 15.1),
])
champ("Yunara", "Yunara", 2, 21.2, 32.1, [
    ("r", "Yunara_Q.png", "Q skili · Ruh Filizleri · Pasif isabet hasarı", "5–25", "3–23", False, False, 22.5),
    ("r", "Yunara_Q.png", "Q skili · Ruh Filizleri · Aktif isabet hasarı", "5–25", "3–23", False, False, 23.0),
    ("r", "Yunara_W.png", "W skili · Yargı Kemeri · Diğer yavaşlatmalarla", "Birikir", "Birikmez", False, False, 27.9),
])
champ("KSante", "K'Sante", 3, 32.2, 48.1, [
    ("r", "KSante_W.png", "W skili · Yolaçan · Mana bedeli", "40–60", "45–65", False, False, 32.9),
    ("r", "KSante_W.png", "W skili · Taban hasar azaltma", "%30", "%25", False, False, 38.7),
    ("r", "KSante_W.png", "W skili · Hodri Meydan sırasında hasar azaltma", "%75", "%70", False, False, 43.8),
])
champ("Ambessa", "Ambessa", 4, 48.2, 59.9, [
    ("r", "Ambessa_P.png", "Pasif · Ejderan Adımı · Hasar", "5–30", "5–25", False, False, 51.4),
    ("r", "Ambessa_P.png", "Pasif · İlave saldırı gücü oranı", "%25", "%20", False, False, 56.0),
])
champ("Cassiopeia", "Cassiopeia", 5, 60.0, 68.8, [
    ("r", "stat_HealthPlus.png", "Taban can", "630", "610", False, False, 60.7),
    ("r", "stat_Mana.png", "Taban mana", "480", "450", False, False, 63.2),
])

# ---------- outro ----------
p, pad = panel(PW, 280, (90, 170, 255)); add(p, PX - pad, 60 - pad, 68.9, DUR)
c = Image.new("RGBA", (PW, 280), (0, 0, 0, 0)); cd = ImageDraw.Draw(c)
cd.rounded_rectangle((50, 60, 230, 180), 30, fill=(90, 170, 255), outline=GOLD, width=5)
cd.polygon([(90, 175), (80, 225), (140, 178)], fill=(90, 170, 255), outline=GOLD)
cd.rectangle((88, 168, 138, 180), fill=(90, 170, 255))
for k in range(3): cd.ellipse((92 + k * 40, 108, 112 + k * 40, 128), fill=WHITE)
grad_text(c, (275, 45), "Sizce bu nerfler", BLACK(62), stroke=6)
grad_text(c, (275, 118), "yerinde mi?", BLACK(62), stroke=6)
text(cd, (279, 205), "Fikrinizi yorumlarda belirtin", BOLD(40), fill=WHITE)
add(c, PX, 60, 69.1, DUR)
nv = Image.new("RGBA", (780, 170), (0, 0, 0, 0)); nd = ImageDraw.Draw(nv)
nd.rounded_rectangle((20, 20, 760, 150), 65, fill=(30, 150, 70), outline=GOLD, width=6)
nd.polygon([(80, 110), (130, 110), (105, 60)], fill=WHITE)
nd.text((440, 86), "BUFF VİDEOSU KANALDA", font=BLACK(44), fill=WHITE, anchor="mm", stroke_width=4, stroke_fill=(0, 70, 20))
ng = glow(nv, (60, 220, 110), 16, 1.5); ng.alpha_composite(nv)
add(ng, (W - 780) // 2, MID - 85, 72.6, DUR, pulse=True)

FRAME = Image.new("RGBA", (W, H), (0, 0, 0, 0))

if __name__ == "__main__":
    if sys.argv[1] == "still":
        for ts in sys.argv[3:]:
            t = float(ts)
            bg = Image.open(f"{sys.argv[2]}/bg_{ts}.png").convert("RGBA")
            bg.alpha_composite(frame_at(t, EL, FRAME)); bg.convert("RGB").resize((540, 960)).save(f"{sys.argv[2]}/prev_{ts}.png")
    else:
        out = sys.stdout.buffer
        n = int(DUR * FPS) + 1
        for i in range(n):
            out.write(frame_at(i / FPS, EL, FRAME).tobytes())
            if i % 300 == 0: print(f"{i}/{n}", file=sys.stderr, flush=True)
