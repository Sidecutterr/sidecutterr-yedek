// 26.22 ZAYIFLAYANLAR — only data. The look (espor yayın paketi) lives in Short.tsx, shared by the three 26.22 Shorts.
// One scene per metin.txt line. `at` = a word of that line (start of the word, Turkish letters ok); the element appears when it is spoken.
// Numbers: Kanal/araclar/yama_notu/ham/26-22_tr-tr.txt; names: Data Dragon 16.22.1 tr_TR; lanes: notlar/koridor.md.
import type { Theme, SceneData, MascotCfg } from "./Short";

export const THEME: Theme = {
  key: "zayif",
  color: "#E0322B",
  deep: "#B3161D",
  soft: "#FFE3DF",
  tint: ["rgba(255,244,240,0.80)", "rgba(245,175,160,0.42)"],
  list: "ZAYIFLAYANLAR",
  stamp: "ZAYIFLADI",
  arrow: "down",
  hasCover: true,
};

export const SCENES: SceneData[] = [
  {
    tip: "giris",
    label: "26.22",
    art: "Yasuo", pos: "84% 30%",
    band: "ZAYIFLADI", bandAt: "zayıfladı",
    champs: [
      { id: "Locke", name: "LOCKE", at: "üç" },
      { id: "Thresh", name: "THRESH", at: "şampiyon" },
      { id: "Yasuo", name: "YASUO", at: "zayıfladı" },
    ],
    ban: { ids: ["Locke", "Yasuo"], at: "yasaklanan", text: "EN ÇOK YASAKLANANLAR" },
  },
  {
    tip: "champ", label: "LOCKE · 1/3",
    id: "Locke", name: "LOCKE", nameAt: "Locke", art: "Locke", pos: "63% 18%",
    lanes: ["middle", "jungle"],
    hero: 540, stampAt: "Locke", stampLow: true, // göz kontrolü final: top-right stamp touched his hair
    quote: { who: "RIOT", text: "ERKEN OYUNDA HÂLÂ ÇOK GÜÇLÜ", at: "Riot", hl: "ÇOK GÜÇLÜ" },
    rows: [],
  },
  {
    tip: "champ", label: "LOCKE · 1/3",
    id: "Locke", name: "LOCKE", art: "Locke", pos: "63% 18%",
    lanes: ["middle", "jungle"],
    rows: [
      { icon: "spell_LockeQ.png", key: "Q", ability: "AYİN ÇİVİSİ", stat: "YÜK BAŞINA İLAVE HASAR", note: "SEVİYE 1–5", old: "18–50", nu: "15–43", at: "Ayin" },
      { icon: "spell_LockeQ.png", key: "Q", ability: "AYİN ÇİVİSİ", stat: "AZAMİ YÜK HASARI", note: "SEVİYE 1–5", old: "75,6–210", nu: "63–180,6", at: "hasarı" },
      { icon: "spell_LockeW.png", key: "W", ability: "RUH YANGINI", stat: "SÜRE", old: "6 SN", nu: "5 SN", count: [6, 5], suffix: " SN", at: "Ruh" },
    ],
  },
  {
    tip: "champ", label: "THRESH · 2/3",
    id: "Thresh", name: "THRESH", nameAt: "Thresh", art: "Thresh", pos: "48% 22%",
    lanes: ["utility"],
    hero: 330, stampAt: "Thresh",
    caption: { text: "ÜST DÜZEYDE HÂLÂ ZİRVEDE", at: "Önceki" },
    rows: [
      { icon: "champion_Thresh.png", key: "TABAN", ability: "TABAN NİTELİK", stat: "SALDIRI GÜCÜ", old: "56", nu: "54", count: [56, 54], at: "Taban" },
      { icon: "spell_ThreshRPenta.png", key: "R", ability: "HÜCRE", stat: "HASAR", old: "250 / 400 / 550", nu: "200 / 350 / 500", at: "ultisi" },
    ],
  },
  {
    tip: "champ", label: "YASUO · 3/3",
    id: "Yasuo", name: "YASUO", nameAt: "Yasuo", art: "Yasuo", pos: "84% 32%",
    lanes: ["top", "middle", "bottom"],
    hero: 470, stampAt: "Yasuo",
    caption: { text: "KRİTİK DİZİLİMLERLE KAZANMA ORANI ARTTI", at: "Kritik" },
    rows: [
      { icon: "spell_YasuoQ1Wrapper.png", key: "Q", ability: "ÇELİK FIRTINA", stat: "HASAR ORANI (TOPLAM SG)", old: "%105", nu: "%100", count: [105, 100], prefix: "%", at: "Çelik" },
    ],
  },
  {
    tip: "soru", label: "SİZCE?",
    art: "Locke", pos: "63% 18%",
    champs: [{ id: "Locke", name: "LOCKE", at: "Locke" }, { id: "Yasuo", name: "YASUO", at: "Yasuo" }],
    badge: "EN ÇOK YASAKLANANLAR", badgeAt: "yasaklananlar",
    question: ["NERFTEN SONRA", "HÂLÂ YASAKLANIRLAR MI?"], questionAt: "Sizce",
    btnAt: "Yorumlara",
  },
  {
    tip: "takip", label: "26.22",
    art: "Thresh", pos: "48% 22%",
    recap: [
      { id: "Locke", name: "LOCKE", text: "Q VE W" },
      { id: "Thresh", name: "THRESH", text: "SG VE ULTİ" },
      { id: "Yasuo", name: "YASUO", text: "Q ORANI" },
    ],
  },
];

// mascot per scene (null = hidden: the scene needs the bottom space). Never over text; nothing below y 1450.
export const MASCOT: (MascotCfg | null)[] = [
  null,
  { pose: "sc_duruyor", x: 735, y: 1115, size: 330, react: [["güçlü", "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 745, y: 1135, size: 310, flip: true, react: [["beş", "sc_sasirma"]] },
  { pose: "sc_duruyor", x: 790, y: 1200, size: 250, react: [["zirvede", "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 740, y: 1140, size: 310, flip: true, react: [["arttı", "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 700, y: 1100, size: 350, flip: true, react: [["Sizce", "sc_gulme"]] },
  { pose: "sc_selam", x: 300, y: 1000, size: 450 },
];
