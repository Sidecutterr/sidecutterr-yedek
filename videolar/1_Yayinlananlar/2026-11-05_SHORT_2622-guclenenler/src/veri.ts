// 26.22 GÜÇLENENLER — only data. The look lives in Short.tsx (shared by the three 26.22 Shorts).
// One scene per metin.txt line. `at` = a word of that line; the element appears when it is spoken.
// Numbers: Kanal/araclar/yama_notu/ham/26-22_tr-tr.txt; names: Data Dragon 16.22.1 tr_TR; lanes: notlar/koridor.md.
import type { Theme, SceneData, MascotCfg } from "./Short";

export const THEME: Theme = {
  key: "guclu",
  color: "#1F9E55",
  deep: "#147A40",
  soft: "#DDF5E7",
  tint: ["rgba(240,252,244,0.80)", "rgba(150,220,180,0.42)"],
  list: "GÜÇLENENLER",
  stamp: "GÜÇLENDİ",
  arrow: "up",
  hasCover: true,
};

const LIST = [
  ["AurelionSol", "AURELION SOL"], ["Corki", "CORKI"], ["Kayle", "KAYLE"], ["Maokai", "MAOKAI"], ["Naafiri", "NAAFIRI"],
  ["Rumble", "RUMBLE"], ["Shen", "SHEN"], ["Smolder", "SMOLDER"], ["Viktor", "VIKTOR"], ["Zaahen", "ZAAHEN"],
];

export const SCENES: SceneData[] = [
  {
    tip: "giris", label: "26.22", art: "Smolder", pos: "30% 35%",
    band: "GÜÇLENDİ", bandAt: "güçlendi",
    champs: LIST.map(([id, name]) => ({ id, name, at: "on" })),
  },
  {
    tip: "champ", label: "AURELION SOL · 1/10", id: "AurelionSol", name: "AURELION SOL", nameAt: "Aurelion", art: "AurelionSol", pos: "45% 20%",
    lanes: ["bottom", "middle"], hero: 300, stampAt: "Sol",
    rows: [
      { icon: "spell_AurelionSolE.png", key: "E", ability: "ÇEKİM KUVVETİ", stat: "TOPLAM HASAR (5 SN)", note: "SEVİYE 1–5", old: "50–150", nu: "50–170", at: "Çekim" },
      { icon: "spell_AurelionSolE.png", key: "E", ability: "ÇEKİM KUVVETİ", stat: "YETENEK GÜCÜ ORANI", note: "SEVİYE 1–5", old: "%60", nu: "%60–80", at: "yetenek" },
    ],
  },
  {
    tip: "champ", label: "CORKI · 2/10", id: "Corki", name: "CORKI", nameAt: "Corki", art: "Corki", pos: "60% 25%",
    lanes: ["bottom", "top"], hero: 300, stampAt: "Corki",
    rows: [
      { icon: "spell_MissileBarrage.png", key: "R", ability: "FÜZE SALVOSU", stat: "HASAR", note: "+%85 ⇒ +%90 İLAVE SG", old: "90 / 170 / 250", nu: "100 / 190 / 280", at: "normal" },
      { icon: "spell_MissileBarrage.png", key: "R", ability: "FÜZE SALVOSU", stat: "İRİ KIYIM HASARI", note: "+%170 ⇒ +%180 İLAVE SG", old: "180 / 340 / 500", nu: "200 / 380 / 560", at: "iri" },
    ],
  },
  {
    tip: "champ", label: "KAYLE · 3/10", id: "Kayle", name: "KAYLE", nameAt: "Kayle", art: "Kayle", pos: "92% 10%",
    lanes: ["top", "middle"], hero: 300, stampAt: "Kayle",
    rows: [
      { icon: "spell_KayleQ.png", key: "Q", ability: "IŞIĞIN HÜKMÜ", stat: "BEKLEME SÜRESİ", note: "SEVİYE 1–5", old: "12–8 SN", nu: "10–8 SN", at: "Işığın" },
      { icon: "spell_KayleR.png", key: "R", ability: "YÜCE ADALET", stat: "BEKLEME SÜRESİ", old: "160 / 120 / 80", nu: "140 / 110 / 80", at: "Yüce" },
    ],
  },
  {
    tip: "champ", label: "MAOKAI · 4/10", id: "Maokai", name: "MAOKAI", nameAt: "Maokai", art: "Maokai", pos: "58% 40%",
    lanes: ["utility", "jungle", "top"], hero: 300, heroLight: 1.35, stampAt: "Maokai",
    rows: [
      { icon: "spell_MaokaiQ.png", key: "Q", ability: "DİKEN VURUŞU", stat: "AZAMİ CAN HASARI", note: "SEVİYE 1–5", old: "%2–4", nu: "%2,5–4,5", at: "Diken" },
    ],
  },
  {
    tip: "champ", label: "NAAFIRI · 5/10", id: "Naafiri", name: "NAAFIRI", nameAt: "Naafiri", art: "Naafiri", pos: "45% 40%",
    lanes: ["jungle"], hero: 300, stampAt: "Naafiri",
    rows: [
      { icon: "spell_NaafiriQ.png", key: "Q", ability: "DARKİN HANÇERLERİ", stat: "İYİLEŞTİRME", note: "+%40 ⇒ +%45 İLAVE SG", old: "45–105", nu: "55–115", at: "iyileştiriyor" },
      { icon: "spell_NaafiriR.png", key: "W", ability: "SÜRÜNÜN ÇAĞRISI", stat: "İLAVE SALDIRI GÜCÜ", old: "%20", nu: "%22", count: [20, 22], prefix: "%", at: "Sürünün" },
    ],
  },
  {
    tip: "champ", label: "RUMBLE · 6/10", id: "Rumble", name: "RUMBLE", nameAt: "Rumble", art: "Rumble", pos: "65% 25%",
    lanes: ["top"], hero: 300, stampAt: "Rumble",
    rows: [
      { icon: "spell_RumbleCarpetBomb.png", key: "R", ability: "DENGELEYİCİ", stat: "SANİYE BAŞINA HASAR · YG ORANI", old: "%35", nu: "%40", count: [35, 40], prefix: "%", at: "Dengeleyici" },
      { icon: "spell_RumbleCarpetBomb.png", key: "R", ability: "DENGELEYİCİ", stat: "AZAMİ HASAR · YG ORANI", old: "%175", nu: "%200", count: [175, 200], prefix: "%", at: "gücü" },
    ],
  },
  {
    tip: "champ", label: "SHEN · 7/10", id: "Shen", name: "SHEN", nameAt: "Shen", art: "Shen", pos: "85% 0%",
    lanes: ["top"], hero: 300, heroLight: 1.5, stampAt: "Shen",
    caption: { text: "HEDEF: ORMANDA GERİ DÖNÜŞ", at: "Riot" },
    rows: [
      { icon: "spell_ShenQ.png", key: "Q", ability: "ALACAKARANLIK SALDIRISI", stat: "CANAVARLARA HASAR", old: "%100–200", nu: "%120–200", at: "Alacakaranlık" },
    ],
  },
  {
    tip: "champ", label: "SMOLDER · 8/10", id: "Smolder", name: "SMOLDER", nameAt: "Smolder", art: "Smolder", pos: "30% 35%",
    lanes: ["bottom", "middle"], hero: 300, stampAt: "Smolder",
    rows: [
      { icon: "spell_SmolderW.png", key: "W", ability: "HAPŞUU!", stat: "PATLAMA HASARI", note: "SEVİYE 1–5", old: "10–110", nu: "25–125", at: "W" },
    ],
  },
  {
    tip: "champ", label: "VIKTOR · 9/10", id: "Viktor", name: "VIKTOR", nameAt: "Viktor", art: "Viktor", pos: "50% 22%",
    lanes: ["middle"], hero: 300, stampAt: "Viktor",
    rows: [
      { icon: "champion_Viktor.png", key: "TABAN", ability: "TABAN NİTELİK", stat: "SEVİYE BAŞINA CAN", old: "100", nu: "105", count: [100, 105], at: "canı" },
      { icon: "spell_ViktorR.png", key: "R", ability: "SİHİR FIRTINASI", stat: "ÇAĞIRMA HASARI · YG ORANI", old: "%50", nu: "%60", count: [50, 60], prefix: "%", at: "Sihir" },
    ],
  },
  {
    tip: "champ", label: "ZAAHEN · 10/10", id: "Zaahen", name: "ZAAHEN", nameAt: "Zaahen", art: "Zaahen", pos: "45% 12%",
    lanes: ["top", "jungle"], hero: 300, stampAt: "Zaahen",
    rows: [
      { icon: "spell_ZaahenQ.png", key: "Q", ability: "DARKİN MIZRAĞI", stat: "BEKLEME SÜRESİ", note: "SEVİYE 1–5", old: "10–6 SN", nu: "8–6 SN", at: "Darkin" },
    ],
  },
  {
    tip: "soru", label: "SİZCE?", art: "Smolder", pos: "30% 35%",
    champs: LIST.map(([id, name]) => ({ id, name, at: "Sizin" })),
    badge: "HANGİSİ EN ÇOK GÜÇLENDİ?", badgeAt: "Hangisi",
    question: ["SİZİN ŞAMPİYONUNUZ", "BU LİSTEDE Mİ?"], questionAt: "Sizin",
    btnAt: "Yorumlara",
  },
  {
    tip: "takip", label: "26.22", art: "AurelionSol", pos: "45% 20%",
    recap: LIST.map(([id, name]) => ({ id, name, text: "" })),
  },
];

// mascot only where the scene leaves the bottom free (one-row champions, question, follow)
export const MASCOT: (MascotCfg | null)[] = [
  null,
  null,
  null,
  null,
  { pose: "sc_duruyor", x: 735, y: 1110, size: 330, react: [["canına", "sc_sasirma"]] },
  null,
  null,
  { pose: "sc_gosterme", x: 735, y: 1110, size: 330, flip: true, react: [["ormanda", "sc_gulme"]] },
  { pose: "sc_duruyor", x: 735, y: 1110, size: 330, react: [["on", "sc_sasirma"]] },
  null,
  { pose: "sc_gosterme", x: 735, y: 1110, size: 330, flip: true },
  { pose: "sc_gosterme", x: 700, y: 1135, size: 310, flip: true, react: [["Hangisi", "sc_gulme"]] },
  { pose: "sc_selam", x: 300, y: 1010, size: 440 },
];
