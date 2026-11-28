import React from "react";
import { C } from "./lol";
import { Champ, ListShort } from "./liste";

// Short · 26.21 Lee Sin nerf. Numbers: Kanal/yama_26.21.md (Riot patch notes, tr-tr). Names: Data Dragon tr_TR. Role: probuilds.
// metin.txt: 0 intro, 1-3 Lee Sin (one part per line), 4 question, 5 follow.
const CHAMPS: Champ[] = [
  { id: "LeeSin", name: "Lee Sin", title: "Kör Keşiş", roles: ["jungle"], stamp: "ÇOK POPÜLER, FAZLA GÜÇLÜ", lines: 3, rows: [
    { icon: "LeeSinWOne.png", k: "W", name: "Koruma Güdüsü", stat: "Bekleme süresi", from: "7 sn", to: "8 sn", dir: "down", frac: 0.55 },
    { icon: "LeeSinR.png", k: "R", name: "Ejderhanın Gazabı", stat: "Tekme hasarı · son seviye", from: "625", to: "550", dir: "down", frac: 0.3, part: 1 },
    { icon: "LeeSinR.png", k: "R", name: "Ejderhanın Gazabı", stat: "Çarpışma hasarı · son seviye", from: "625", to: "550", dir: "down", frac: 0.55, part: 1 },
    { icon: "LeeSinEOne.png", k: "E", name: "Fırtına", stat: "Hata düzeltmesi", note: "Sonradan gizlenen görünmezleri açmıyor", dir: "fix", frac: 0.35, part: 2 },
  ] },
];

export const Kisa: React.FC = () => <ListShort theme={{ patch: "26.21", label: "▼ NERF", color: C.red, ask: ["Lee Sin oynamaya", "devam edecek misiniz?"], ask2: "Ne düşünüyorsunuz?", cover: "img/kapak.jpg", hook: ["LEE SIN'İ", "BİTİRDİLER Mİ?"] }} champs={CHAMPS} />;
