# Üç modeli yan yana gösteren karşılaştırma videosu (kılıçlı ya da kılıçsız set)
import subprocess, sys, os
S = sys.argv[1]  # kilicli | kilicsiz
H = "cikti/hareketli/"; T = "cikti/_tmp/kiyas_" + S; os.makedirs(T, exist_ok=True)
M = ["Claude", "Astra", "Neon"]
FONT = "C\:/Windows/Fonts/arialbd.ttf"
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
def etiket(ad, bas): return f"drawtext=fontfile='{FONT}':text='{ad}':x=12:y=10:fontsize=26:fontcolor=white:box=1:boxcolor=0xE3101A@0.9:boxborderw=6,drawtext=fontfile='{FONT}':text='{bas}':x=w-tw-12:y=10:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=6"
parca = []
def uc(dosyalar, sure, bas, saydam, yuk=360):
    out = f"{T}/{len(parca):02d}.mp4"; gir = []; fc = []
    for i, (m, f) in enumerate(zip(M, dosyalar)):
        if saydam: gir += ["-f", "lavfi", "-t", str(sure), "-i", "color=c=0x3c465a:s=640x360:r=30", "-c:v", "libvpx-vp9", "-i", f]
        else: gir += ["-t", str(sure), "-i", f]
    for i, m in enumerate(M):
        if saydam:
            fc.append(f"[{2*i+1}:v]scale=640:-2,format=rgba[f{i}];[{2*i}:v][f{i}]overlay=(W-w)/2:(H-h)/2:shortest=0:eof_action=pass,{etiket(m, bas)},trim=duration={sure}[v{i}]")
        else:
            fc.append(f"[{i}:v]scale=640:360,fps=30,{etiket(m, bas)}[v{i}]")
    fc.append("[v0][v1][v2]hstack=inputs=3[o]")
    ff(*gir, "-filter_complex", ";".join(fc), "-map", "[o]", "-t", str(sure), "-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p", out)
    parca.append(out)
for ad, b in [("BasliyorLoop", "YAYIN BASLIYOR"), ("MolaLoop", "MOLA"), ("BittiLoop", "BITTI")]:
    uc([f"{H}{m}-{S}-{ad}.mp4" for m in M], 4, b, False)
uc([f"{H}{m}-SohbetLoop.mp4" for m in M], 3, "SOHBET", False)
uc([f"{H}{m}-{S}-Stinger.webm" for m in M], 2, "GECIS", True)
uc([f"{H}{m}-{S}-Stinger.webm" for m in M], 2, "GECIS", True)
src = "Ornek" if S == "kilicli" else "Uyari"
for u, s, b in [("TakipUyari", 5, "TAKIP"), ("AboneUyari", 8, "ABONE 8 SN")]:
    uc([f"{H}{m}-{S}-{src}-{u}.webm" for m in M], s, b, True)
liste = f"{T}/liste.txt"; open(liste, "w").write("".join(f"file '{os.path.abspath(p)}'\n" for p in parca))
ff("-f", "concat", "-safe", "0", "-i", liste, "-c", "copy", f"cikti/kiyas_3model_{S}.mp4")
print("ok", f"cikti/kiyas_3model_{S}.mp4")
