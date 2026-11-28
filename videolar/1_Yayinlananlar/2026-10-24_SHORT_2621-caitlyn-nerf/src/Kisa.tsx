import React from "react";
import { C } from "./lol";
import { Champ, ListShort } from "./liste";

// Short · 26.21 Caitlyn nerf. Numbers: Kanal/yama_26.21.md. Names: Data Dragon tr_TR. Role: probuilds.
// metin.txt: 0 intro, 1-3 Caitlyn, 4 question, 5 follow.
const CHAMPS: Champ[] = [
  { id: "Caitlyn", name: "Caitlyn", title: "Piltover Şerifi", roles: ["bottom"], stamp: "AYLARDIR ÇOK SEÇİLİYORDU", lines: 3, rows: [
    { icon: "Caitlyn_Headshot.png", k: "P", name: "Tam Kafadan", stat: "Azami hasar (SG)", from: "%100", to: "%80", dir: "down", frac: 0.3, part: 1 },
    { icon: "Caitlyn_Headshot.png", k: "P", name: "Tam Kafadan", stat: "Kritik ihtimali / hasarı başına SG", from: "%1", to: "%0,8", dir: "down", frac: 0.6, part: 1 },
    { icon: "CaitlynQ.png", k: "Q", name: "Piltover Silahı", stat: "Taban hasar · son seviye", from: "210", to: "230", dir: "up", frac: 0.3, part: 2 },
  ] },
];

export const Kisa: React.FC = () => <ListShort theme={{ patch: "26.21", label: "▼ NERF", color: C.red, ask: ["Caitlyn bitti mi,", "yoksa değişti mi?"], ask2: "Ne düşünüyorsunuz?", cover: "img/kapak.jpg", hook: ["CAITLYN'E", "SONUNDA NERF"] }} champs={CHAMPS} />;
