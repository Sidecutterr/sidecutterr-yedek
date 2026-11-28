# maskot/kilicsiz|kilicli/*.png -> public/ (k0_/k1_) + src/maskotlar.json (boyut, bbox) + MASKOTLAR.md
import json, shutil, glob, os
from PIL import Image
v={}
for d in ["maskot/kilicsiz","maskot/kilicli"]:
    for f in sorted(glob.glob(d+"/k*_*.png")):
        ad=os.path.basename(f)
        if ad.startswith("_"): continue
        im=Image.open(f).convert("RGBA"); a=im.getchannel("A")
        bb=a.point(lambda p:255 if p>40 else 0).getbbox()
        v[ad]={"w":im.width,"h":im.height,"bbox":list(bb)}
        shutil.copy(f,"public/"+ad)
json.dump(v,open("src/maskotlar.json","w"),indent=1)
md=["# Maskot görselleri (şeffaf PNG)","bbox = [sol, üst, sağ, alt] piksel; görünür karakterin sınırı.",""]
for k,x in v.items(): md.append(f"- {k}: {x['w']}x{x['h']}, bbox {x['bbox']}")
open("MASKOTLAR.md","w",encoding="utf-8").write("\n".join(md)+"\n")
print(len(v),"görsel"); print("\n".join(md[3:]))
