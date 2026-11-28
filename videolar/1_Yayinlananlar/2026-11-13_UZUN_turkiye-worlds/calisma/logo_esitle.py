# copy downloaded team logos into public/logo and list the missing ones for the edit
import re, shutil, pathlib
V = pathlib.Path(__file__).resolve().parent.parent
SRC = V.parent.parent / "Kanal" / "varliklar" / "takim_logolari"
kit = (V / "src" / "kit2.tsx").read_text(encoding="utf-8")
logos = dict(re.findall(r'(\w+): "logo/([\w.]+)"', kit.split("export const TEAM")[0]))
missing = []
for k, fn in logos.items():
    src = SRC / fn
    if src.exists():
        shutil.copy(src, V / "public" / "logo" / fn)
    else:
        missing.append(k)
(V / "src" / "logo_eksik.ts").write_text("export const LOGO_EKSIK: string[] = " + repr(missing).replace("'", '"') + ";\n", encoding="utf-8")
print("eksik:", missing)
