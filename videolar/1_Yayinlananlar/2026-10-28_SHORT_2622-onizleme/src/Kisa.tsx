import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { C } from "./lol";
import { Champ, ListShort } from "./liste";

// Short · 26.22 preview (Riot Phroxzon, X, 27 Oct 2026 — notlar/riot_ozet.png). No numbers yet: the patch lands 4 Nov.
// Names and titles from Data Dragon 16.21.1 tr_TR (notlar/ddragon.json). One metin.txt line per champion, same order.

const prev = (id: string, dir: "up" | "down" | "fix"): Champ["rows"] => [
  { icon: `${id}.png`, k: "—", name: "Riot önizlemesi", stat: "26.22 · 4 Kasım", note: dir === "up" ? "Güçlenecek" : dir === "down" ? "Zayıflayacak" : "Düzenlenecek", dir, frac: 0.2 },
];

const CHAMPS: Champ[] = [
  { id: "Mel", name: "Mel", title: "Ruhun Yansıması", rows: [
    { icon: "MelW.png", k: "W", name: "Ret", stat: "Yansıtma", note: "Kalkıyor: mermileri artık yok ediyor", dir: "fix", frac: 0.15 },
    { icon: "Mel.png", k: "—", name: "Riot'un hedefi", stat: "Güç seviyesi", note: "Daha güçlü dengelenecek", dir: "up", frac: 0.6 },
  ] },
  { id: "AurelionSol", name: "Aurelion Sol", title: "Yıldızların Hâkimi", rows: prev("AurelionSol", "up") },
  { id: "Corki", name: "Corki", title: "Gözüpek Bombacı", rows: prev("Corki", "up") },
  { id: "Kayle", name: "Kayle", title: "Adaletin Kılıcı", rows: prev("Kayle", "up") },
  { id: "Maokai", name: "Maokai", title: "Çarpık Treant", rows: prev("Maokai", "up") },
  { id: "Naafiri", name: "Naafiri", title: "Yüz Çeneli Tazı", rows: prev("Naafiri", "up") },
  { id: "Rumble", name: "Rumble", title: "Mekanize Bela", rows: prev("Rumble", "up") },
  { id: "Shen", name: "Shen", title: "Alacakaranlığın Gözü", rows: prev("Shen", "up") },
  { id: "Smolder", name: "Smolder", title: "Yavru Alev", rows: prev("Smolder", "up") },
  { id: "Viktor", name: "Viktor", title: "Sihrin Elçisi", rows: prev("Viktor", "up") },
  { id: "Zaahen", name: "Zaahen", title: "Daimi", rows: prev("Zaahen", "up") },
  { id: "Locke", name: "Locke", title: "Kefaretin Külleri", rows: prev("Locke", "down") },
  { id: "Thresh", name: "Thresh", title: "Zincirli Gardiyan", rows: prev("Thresh", "down") },
  { id: "Yasuo", name: "Yasuo", title: "Günahkâr Kılıç", rows: prev("Yasuo", "down") },
  { id: "Aurora", name: "Aurora", title: "Dünyalar Arasındaki Cadı", rows: prev("Aurora", "fix") },
  { id: "Renekton", name: "Renekton", title: "Kumların Kasabı", rows: prev("Renekton", "fix") },
];

// the ChatGPT cover is the first 4 frames (0.13 s), so Shorts/Reels can pick it as the cover frame (skill 3d)
export const Kisa: React.FC = () => (
  <AbsoluteFill>
    <ListShort theme={{ patch: "26.22", label: "◆ 26.22 ÖNİZLEME", color: C.purple, ask: ["Yansıtma gitti,", "iyi mi oldu?", "Ne düşünüyorsunuz?"], items: [
      { icon: "item_1086.png", name: "Doran'ın Yayı", note: "fazla güçlü bulundu, dengeleniyor", dir: "down", frac: 0.05 },
      { icon: "item_1055.png", name: "Doran'ın Kılıcı", note: "Yay ile dengeleniyor", dir: "fix", frac: 0.18 },
      { icon: "item_2501.png", name: "Savaş Beyinin Kanzırhı", note: "güçleniyor", dir: "up", frac: 0.32 },
    ] }} champs={CHAMPS} />
    <Sequence from={0} durationInFrames={4} name="kapak">
      <Img src={staticFile("img/kapak.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    </Sequence>
  </AbsoluteFill>
);
