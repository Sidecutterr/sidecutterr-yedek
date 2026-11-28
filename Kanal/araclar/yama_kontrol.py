"""List every Summoner's Rift champion change line of a patch note, per champion (completeness check).

  python yama_kontrol.py yama_notu/ham/26-21_tr-tr.txt championFull_tr.json  -> yama_kontrol.txt next to the note

championFull_tr.json: https://ddragon.leagueoflegends.com/cdn/<version>/data/tr_TR/championFull.json
Compare the count per champion with the rows in the videos before delivering (user 2026-10-24: nothing left out).
"""
import json
import sys
from pathlib import Path

note, cf = Path(sys.argv[1]), Path(sys.argv[2])
names = {v["name"] for v in json.loads(cf.read_text(encoding="utf-8"))["data"].values()} | {"Nunu ve Willump"}
t = note.read_text(encoding="utf-8").splitlines()
s, e = t.index("Şampiyonlar"), t.index("Eşyalar")
cur, rows = None, {}
for l in t[s + 1:e]:
    if l in names:
        cur = l
        rows[cur] = []
    elif cur and ("⇒" in l or l.startswith(("GİDERİLEN", "KULLANIM", "AÇIĞA", "İPUCU", "CANAVARLARA"))):
        rows[cur].append(l)
out = [f"## {c} ({len(r)})\n" + "\n".join("- " + x for x in r) for c, r in rows.items()]
(note.parent / "yama_kontrol.txt").write_text("\n\n".join(out), encoding="utf-8")
print(len(rows), "champions,", sum(len(r) for r in rows.values()), "change lines ->", note.parent / "yama_kontrol.txt")
