import React from "react";
import { C } from "./lol";
import { Champ, ListShort } from "./liste";

// Short · 26.21 Taliyah buff. Numbers: Kanal/yama_26.21.md. Names: Data Dragon tr_TR. Roles: probuilds (mid 28, jungle 15).
// metin.txt: 0 intro, 1-3 Taliyah, 4 question, 5 follow.
const CHAMPS: Champ[] = [
  { id: "Taliyah", name: "Taliyah", title: "Taşların Dokuyucusu", roles: ["middle", "jungle"], stamp: "AZ SAYIDAKİ BÜYÜCÜ ORMANCIDAN", lines: 3, rows: [
    { icon: "TaliyahE.png", k: "E", name: "Toprak Bozumu", stat: "Hasar · son seviye", from: "240", to: "250", dir: "up", frac: 0.3 },
    { icon: "TaliyahE.png", k: "E", name: "Toprak Bozumu", stat: "Yetenek gücü oranı", from: "%60", to: "%70", dir: "up", frac: 0.6 },
    { icon: "TaliyahE.png", k: "E", name: "Toprak Bozumu", stat: "Patlama hasarı · son seviye", from: "85", to: "90", dir: "up", frac: 0.35, part: 1 },
    { icon: "TaliyahE.png", k: "E", name: "Toprak Bozumu", stat: "Canavarlara hasar", note: "Artık canavarlara %225 hasar", dir: "up", frac: 0.3, part: 2 },
  ] },
];

export const Kisa: React.FC = () => <ListShort theme={{ patch: "26.21", label: "▲ BUFF", color: C.green, ask: ["Orman Taliyah", "dener misiniz?"], ask2: "Ne düşünüyorsunuz?", cover: "img/kapak.jpg", hook: ["TALIYAH", "ORMANA GELİYOR"] }} champs={CHAMPS} />;
