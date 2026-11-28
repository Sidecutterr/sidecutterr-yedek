import sys
from lolfx import *

W, H, FPS = 1080, 1920, 30
DUR = 114.82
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
    p, pad = panel(w, h, GREEN)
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
    pill(p, pad + 130, pad + 60, "▲ BUFF", BLACK(36), fill=(30, 150, 70))
    pill(p, pad + w - 80, pad + 50, f"{idx}/11", BLACK(30), fill=(60, 30, 100))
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
    tw = max(lw, ow + 18 + 66 + nw)
    w = int(130 + tw + 20)
    im = Image.new("RGBA", (w, 124), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    f_, fp = framed(icon_name, 100, round_, accent=GREEN if good else RED)
    im.alpha_composite(f_, (8 - fp, 12 - fp))
    text(d, (130, 4), label, lf, fill=(240, 232, 255), stroke=4)
    x = 130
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
p, pad = panel(PW, 300, GREEN); add(p, PX - pad, 60 - pad, 0.1, 9.1)
ti = Image.new("RGBA", (PW, 300), (0, 0, 0, 0))
grad_text(ti, (PW // 2, 30), "26.20 YAMASI", BLACK(64), anchor="ma")
grad_text(ti, (PW // 2, 110), "GÜÇLENENLER", BLACK(110), top=(210, 255, 210), bot=(60, 200, 110), anchor="ma", stroke=7)
add(ti, PX, 60, 0.3, 9.1)
order = [("Lillia", "Lillia"), ("Lucian", "Lucian"), ("Vayne", "Vayne"), ("Smolder", "Smolder"), ("Swain", "Swain"),
         ("Mordekaiser", "Mordekaiser"), ("Diana", "Diana"), ("Kennen", "Kennen"), ("Neeko", "Neeko"),
         ("TahmKench", "Tahm Kench"), ("Kindred", "Kindred")]
hd = Image.new("RGBA", (PW, 70), (0, 0, 0, 0)); pill(hd, PW // 2, 34, "11 ŞAMPİYON", BLACK(36), fill=(30, 150, 70))
add(shadowed(hd, 1.5), PX - 30, MID - 230 - 30, 2.8, 9.1, slide=0)
for i, (c, n) in enumerate(order):
    r, col = divmod(i, 6)
    cols = 6 if r == 0 else 5
    x0 = PX + (PW - cols * 150) // 2
    t = shadowed(tile(f"{c}.png", 110, n, width=150, lsize=24, accent=GREEN), 1.6)
    add(t, x0 + col * 150 - 30, MID - 160 + r * 175 - 30, 2.9 + i * 0.12, 9.1)
note = Image.new("RGBA", (PW, 70), (0, 0, 0, 0)); pill(note, PW // 2, 34, "Geçen yamayla karşılaştırmalı", BOLD(32), fill=(90, 50, 150))
add(note, PX, 60 + 330, 4.6, 9.1)

# ---------- champions ----------
champ("Lillia", "Lillia", 1, 9.2, 25.0, [
    H1919,
    ("r", "stat_Armor.png", "Taban zırh", "22", "24", True, False, 12.9),
    ("r", "Lillia_R.png", "R skili · Mışıl Mışıl · Uyutma süresi", "2 sn", "2,5 sn", True, False, 14.4),
    H1920,
    ("r", "Lillia_R.png", "R skili · Mışıl Mışıl · Süre (seviye 1/2/3)", "2,5 sn", "2,5 / 2,75 / 3 sn", True, False, 18.2),
], badge=("ÜST ÜSTE 2. BUFF", (200, 120, 20), 10.4))

champ("Lucian", "Lucian", 2, 25.1, 38.3, [
    ("h", "26.19 · GEÇEN YAMA · KARIŞIK", (90, 50, 150)),
    ("r", "Lucian_Q.png", "Q skili · Işık Atışı · Taban hasar", "80–220", "90–250", True, False, 28.2),
    ("r", "Lucian_P.png", "Pasif · Tetikte · Güçlendirilmiş isabet hasarı", "15 (+%20 SG)", "5 (+%15 SG)", False, False, 29.5),
    H1920,
    ("r", "stat_AdaptiveForce.png", "Seviye başına saldırı gücü", "2,5", "2,9", True, False, 35.3),
])
champ("Vayne", "Vayne", 3, 38.4, 46.4, [
    ("r", "Vayne_Q.png", "Q skili · Takla · Mana bedeli", "46/42/38/34/30", "30", True, False, 38.6),
    ("r", "stat_HealthPlus.png", "5 saniyede bir can yenilenmesi", "4 + 0,5/sv", "5,5 + 0,4/sv", True, False, 43.7),
])
champ("Smolder", "Smolder", 4, 46.5, 61.2, [
    ("r", "Smolder_P.png", "Pasif · Süper Kavurucu ek büyü hasarı", "%25–55", "%25–60", True, False, 47.0),
    ("r", "Smolder_P.png", "Pasif · Uç Uç Uç Ejderim ek büyü hasarı", "%8–12,8", "%8–14", True, False, 51.0),
    ("r", "Smolder_R.png", "R skili · ANNNEEEE! · Kendine iyileştirme", "100/135/170", "100/175/250", True, False, 53.6),
    ("r", "Smolder_R.png", "R skili · İyileştirmenin ilave SG oranı", "%50", "%75", True, False, 58.3),
])
champ("Swain", "Swain", 5, 61.3, 72.1, [
    ("r", "Swain_W.png", "W skili · İmparatorluğun Gözü · Hasar", "70–210", "70–250", True, False, 61.8),
    ("r", "Swain_W.png", "W skili · Bekleme süresi", "22–18 sn", "20–16 sn", True, False, 64.8),
    ("r", "stat_MagicRes.png", "Taban büyü direnci", "31", "34", True, False, 67.1),
    ("r", "stat_Armor.png", "Taban zırh", "25", "23", False, False, 69.8),
])
champ("Mordekaiser", "Mordekaiser", 6, 72.2, 84.3, [
    ("r", "Mordekaiser_Q.png", "Q skili · Mahvet · 10-20. sv. arası seviye başına hasar", "+5", "+7", True, False, 72.9),
    ("r", "Mordekaiser_R.png", "R skili · Ölüler Âlemi · Bekleme süresi", "140/120/100 sn", "120/110/100 sn", True, False, 77.5),
])
fast = Image.new("RGBA", (420, 90), (0, 0, 0, 0)); pill(fast, 210, 45, "HIZLI TUR", BLACK(34), fill=(200, 120, 20))
champ("Diana", "Diana", 7, 84.4, 88.7, [
    ("r", "Diana_W.png", "W skili · Solgun Kamer · Kalkanın ilave can oranı", "%11", "%14", True, False, 84.7),
])
champ("Kennen", "Kennen", 8, 88.8, 92.3, [
    ("r", "Kennen_E.png", "E skili · Şimşek Gibi · İlave saldırı hızı", "%40–80", "%50–90", True, False, 89.2),
])
champ("Neeko", "Neeko", 9, 92.4, 96.4, [
    ("r", "Neeko_E.png", "E skili · Dolaşık Dikenler · Taban hasar", "70–210", "80–220", True, False, 92.8),
    ("r", "Neeko_E.png", "E skili · Güçlendirilmiş sabitleme süresi", "1,8–3 sn", "2–3 sn", True, False, 94.8),
])
champ("TahmKench", "Tahm Kench", 10, 96.5, 100.1, [
    ("r", "TahmKench_Q.png", "Q skili · Dil Yarası · Taban iyileştirme", "10–25 can", "10–50 can", True, False, 97.0),
])
champ("Kindred", "Kindred", 11, 100.2, 109.3, [
    ("r", "Kindred_W.png", "W skili · Kurdun Hiddeti · Canavarlara hasar", "%150", "%165", True, False, 100.6),
    ("r", "Kindred_E.png", "E skili · Karabasan · Yavaşlatma süresi", "1 sn", "1,5 sn", True, False, 103.0),
    ("r", "Kindred_E.png", "E skili · Küçük canavarlara kullanım", "Var", "Yok", False, False, 105.5),
])
add(fast, PX + PW - 440, 60 + 196, 84.6, 109.3, slide=0)


# ---------- outro ----------
p, pad = panel(PW, 280, (90, 170, 255)); add(p, PX - pad, 60 - pad, 109.4, DUR)
c = Image.new("RGBA", (PW, 280), (0, 0, 0, 0)); cd = ImageDraw.Draw(c)
cd.rounded_rectangle((50, 60, 230, 180), 30, fill=(90, 170, 255), outline=GOLD, width=5)
cd.polygon([(90, 175), (80, 225), (140, 178)], fill=(90, 170, 255), outline=GOLD)
cd.rectangle((88, 168, 138, 180), fill=(90, 170, 255))
for k in range(3): cd.ellipse((92 + k * 40, 108, 112 + k * 40, 128), fill=WHITE)
grad_text(c, (275, 45), "Sizce hangisi", BLACK(64), stroke=6)
grad_text(c, (275, 118), "öne çıkar?", BLACK(64), stroke=6)
text(cd, (279, 205), "Fikrinizi yorumlarda belirtin", BOLD(40), fill=WHITE)
add(c, PX, 60, 109.6, DUR)
nv = Image.new("RGBA", (780, 170), (0, 0, 0, 0)); nd = ImageDraw.Draw(nv)
nd.rounded_rectangle((20, 20, 760, 150), 65, fill=(200, 40, 50), outline=GOLD, width=6)
nd.polygon([(80, 60), (130, 60), (105, 110)], fill=WHITE)
nd.text((440, 86), "NERF VİDEOSU GELİYOR", font=BLACK(44), fill=WHITE, anchor="mm", stroke_width=4, stroke_fill=(110, 0, 20))
ng = glow(nv, (255, 60, 80), 16, 1.5); ng.alpha_composite(nv)
add(ng, (W - 780) // 2, MID - 85, 113.0, DUR, pulse=True)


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
