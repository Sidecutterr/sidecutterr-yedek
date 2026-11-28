import React from "react";
import { C } from "./lol";
import { Champ, ListShort } from "./liste";

// Short · 26.21 Nunu & Willump buff. Numbers: Kanal/yama_26.21.md. Names: Data Dragon tr_TR. Role: probuilds (jungle 46/47).
// metin.txt: 0 intro, 1-2 Nunu, 3 question, 4 follow.
const CHAMPS: Champ[] = [
  { id: "Nunu", name: "Nunu ve Willump", title: "Ayrılmaz İkili", roles: ["jungle"], lines: 2, rows: [
    { icon: "NunuR.png", k: "R", name: "Mutlak Sıfır", stat: "Azami hasar · 1. seviye", from: "625", to: "750", dir: "up", frac: 0.25 },
    { icon: "NunuR.png", k: "R", name: "Mutlak Sıfır", stat: "Azami hasar · 2. seviye", from: "925", to: "1100", dir: "up", frac: 0.45 },
    { icon: "NunuR.png", k: "R", name: "Mutlak Sıfır", stat: "Azami hasar · 3. seviye", from: "1275", to: "1450", dir: "up", frac: 0.65 },
    { icon: "3152.png", k: "—", name: "Hextech Füzekemer", stat: "Neden?", note: "Yılın başındaki nerfin telafisi", dir: "fix", frac: 0.35, part: 1 },
  ] },
];

export const Kisa: React.FC = () => <ListShort theme={{ patch: "26.21", label: "▲ BUFF", color: C.green, ask: ["Nunu ile ormana", "girer misiniz?"], ask2: "Ne düşünüyorsunuz?", cover: "img/kapak.jpg", hook: ["NUNU'NUN ULTİSİ", "BOMBA GİBİ"] }} champs={CHAMPS} />;
