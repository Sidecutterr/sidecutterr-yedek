// 26.22 MEL + DÜZENLENENLER + SİSTEMLER — only data. The look lives in Short.tsx (shared by the three 26.22 Shorts).
// One scene per metin.txt line. `at` = a word of that line; the element appears when it is spoken.
// Numbers: Kanal/araclar/yama_notu/ham/26-22_tr-tr.txt; names: Data Dragon 16.22.1 tr_TR; lanes: notlar/koridor.md.
import type { Theme, SceneData, MascotCfg } from "./Short";

export const THEME: Theme = {
  key: "duzen",
  color: "#7A4FD0",
  deep: "#5A34A8",
  soft: "#EEE6FF",
  tint: ["rgba(246,242,255,0.80)", "rgba(190,170,240,0.42)"],
  list: "DÜZENLENENLER",
  stamp: "DÜZENLENDİ",
  arrow: "cycle",
  hasCover: true,
};

const BUG = "#3E4F69";
const MEL = { id: "Mel", name: "MEL", art: "Mel", pos: "47% 12%", lanes: ["middle", "bottom", "top"] };

export const SCENES: SceneData[] = [
  {
    tip: "giris", label: "26.22", art: "Mel", pos: "47% 12%",
    band: "DÜZENLENDİ", bandAt: "yamasında",
    champs: [{ id: "Mel", name: "MEL", at: "Mel" }, { id: "MelW", name: "W · RET", at: "W", item: true }],
    extra: [{ text: "ARTIK YANSITMIYOR", at: "yansıtmıyor", color: "#E0322B" }],
  },
  {
    tip: "nova", label: "MEL · W", id: "Mel", name: "MEL", art: "Mel", pos: "47% 12%",
    spell: "spell_MelW.png", spellName: "RET", old: "ETKİLERİ YANSITIR",
    ringAt: "genişleyen", destroyAt: "mermileri", retAt: "misilleme",
    chips: [
      { text: "400 BİRİM YARIÇAP · 0,75 SN", at: "halka", color: "#0B1F3A" },
      { text: "MERMİ VE KALKANLARI YOK EDER", at: "mermileri", color: "#E0322B" },
      { text: "HAREKET HIZI %10–30 (2 SN)", at: "hareket", color: "#1F9E55" },
      { text: "MİSİLLEME · 35–55 (+%10 YG)", at: "misilleme", color: "#B9852A" },
    ],
  },
  {
    tip: "champ", label: "MEL", ...MEL, nameAt: "Mel", hero: 520, stampAt: "Mel",
    quote: { who: "RIOT", text: "ERKEN OYUN YERİNE OYUN İLERLEDİKÇE GÜÇLENECEK", at: "Riot", hl: "OYUN İLERLEDİKÇE" },
    rows: [],
  },
  {
    tip: "champ", label: "MEL", ...MEL,
    rows: [
      { icon: "spell_MelQ.png", key: "Q", ability: "PIRILTILI YAYLIM ATEŞİ", stat: "İLK İSABET HASARI", old: "60–160 (+%55 YG)", nu: "60 (+%25 YG)", at: "hasar" },
      { icon: "spell_MelQ.png", key: "Q", ability: "PIRILTILI YAYLIM ATEŞİ", stat: "YENİ", text: true, nu: "İsabette bekleme süresi iadesi: 0,5–1 sn", at: "isabet" },
      { icon: "spell_MelQ.png", key: "Q", ability: "PIRILTILI YAYLIM ATEŞİ", stat: "MANA BEDELİ", old: "70–90", nu: "60–80", at: "mana" },
      { icon: "spell_MelR.png", key: "R", ability: "ALTIN TUTULMA", stat: "BEKLEME SÜRESİ", old: "120 / 100 / 80", nu: "120 / 90 / 60", at: "Altın" },
    ],
  },
  {
    tip: "champ", label: "MEL", ...MEL,
    rows: [
      { icon: "spell_MelE.png", key: "E", ability: "GÜNEŞ KAPANI", stat: "SABİTLEME · MESAFEYE GÖRE", old: "1,5 SN", nu: "0,8–2,2 SN", at: "sabitleme" },
      { icon: "spell_MelE.png", key: "E", ability: "GÜNEŞ KAPANI", stat: "YAVAŞLATMA · SEVİYEYLE", old: "%30", nu: "%20–40", at: "yavaşlatması" },
    ],
  },
  {
    tip: "champ", label: "MEL", ...MEL,
    rows: [
      { icon: "champion_Mel.png", key: "TABAN", ability: "TABAN NİTELİK", stat: "CAN · SEVİYE BAŞI", old: "640 · +99", nu: "590 · +107", at: "Taban" },
      { icon: "champion_Mel.png", key: "TABAN", ability: "TABAN NİTELİK", stat: "SALDIRI GÜCÜ", old: "54", nu: "52", count: [54, 52], at: "düştü" },
      { icon: "champion_Mel.png", key: "TABAN", ability: "TABAN NİTELİK", stat: "MANA · SEVİYE BAŞI", old: "480 · +28", nu: "455 · +38", at: "mana" },
    ],
  },
  {
    tip: "champ", label: "AURORA", id: "Aurora", name: "AURORA", nameAt: "Aurora", art: "Aurora", pos: "55% 15%",
    lanes: ["middle", "top"], hero: 420, stampAt: "Aurora", stamp: "HATA DÜZELTMESİ", stampColor: BUG,
    rows: [
      { icon: "spell_AuroraR.png", key: "R", ability: "DÜNYALAR ARASINDA", stat: "GİDERİLEN HATA", text: true, nu: "Samira'nın W'si (Kılıç Girdabı) bu ultiyi artık engelleyemiyor", at: "Samira", badgeColor: BUG },
    ],
    also: [{ id: "Samira", name: "SAMIRA", at: "Samira" }, { id: "SamiraW", name: "W", at: "W", item: true }],
  },
  {
    tip: "champ", label: "RENEKTON", id: "Renekton", name: "RENEKTON", nameAt: "Renekton", art: "Renekton", pos: "50% 25%",
    lanes: ["top"], hero: 420, stampAt: "Renekton", stamp: "HATA DÜZELTMESİ", stampColor: BUG,
    rows: [
      { icon: "spell_RenektonReignOfTheTyrant.png", key: "R", ability: "SAHİP", stat: "GİDERİLEN HATA", text: true, nu: "Ultiyle kombo + sağ tık artık yetenekleri iptal etmiyor", at: "ultiyle", badgeColor: BUG },
    ],
  },
  {
    tip: "champ", label: "EŞYA", id: "1086", item: true, name: "DORAN'IN YAYI", ghost: "DORAN", nameAt: "Doran'ın", art: "Smolder", pos: "30% 35%",
    lanes: [],
    rows: [
      { icon: "item_1086.png", key: "EŞYA", ability: "DORAN'IN YAYI", stat: "SALDIRI GÜCÜ", old: "8", nu: "7", count: [8, 7], at: "saldırı", badgeColor: "#E0322B" },
    ],
    quote: { who: "RIOT", text: "NİŞANCILAR DORAN'IN KILICI'NI DA SEÇSİN", at: "Riot", hl: "DORAN'IN KILICI'NI" },
    also: [{ id: "1055", name: "DORAN'IN KILICI", at: "Kılıcı", item: true }],
  },
  {
    tip: "champ", label: "EŞYA", id: "2501", item: true, name: "SAVAŞ BEYİNİN KANZIRHI", ghost: "KANZIRH", nameAt: "Savaş", art: "Sett", pos: "52% 25%",
    lanes: [],
    rows: [
      { icon: "item_2501.png", key: "EŞYA", ability: "KANZIRH", stat: "SALDIRI GÜCÜ", old: "30", nu: "40", count: [30, 40], at: "otuzdan", badgeColor: "#1F9E55" },
      { icon: "item_2501.png", key: "PASİF", ability: "KANZIRH", stat: "EKSİK CANA GÖRE TOPLAM SG", old: "%0–12", nu: "%0–10", at: "pasifindeki", badgeColor: "#E0322B" },
    ],
  },
  {
    tip: "soru", label: "SİZCE?", art: "Mel", pos: "47% 12%",
    champs: [{ id: "Mel", name: "MEL", at: "Yansıtma" }, { id: "MelW", name: "W · RET", at: "Yansıtma", item: true }],
    badge: "YANSITMA → YOK ETME + MİSİLLEME", badgeAt: "yerine",
    question: ["SİZCE MEL İÇİN", "İYİ Mİ OLDU?"], questionAt: "Sizce",
    btnAt: "Yorumlara",
  },
  {
    tip: "takip", label: "26.22", art: "Mel", pos: "47% 12%",
    recap: [
      { id: "Mel", name: "MEL", text: "W YENİ + İNCE AYAR" },
      { id: "Aurora", name: "AURORA", text: "HATA" },
      { id: "Renekton", name: "RENEKTON", text: "HATA" },
      { id: "1086", name: "DORAN'IN YAYI", text: "SG 8 ⇒ 7", item: true },
      { id: "2501", name: "KANZIRH", text: "SG 30 ⇒ 40", item: true },
    ],
  },
];

export const MASCOT: (MascotCfg | null)[] = [
  null,
  null,
  { pose: "sc_duruyor", x: 735, y: 1115, size: 330, react: [["ilerledikçe", "sc_sasirma"]] },
  null,
  null,
  null,
  { pose: "sc_gosterme", x: 735, y: 1115, size: 320, flip: true },
  { pose: "sc_duruyor", x: 735, y: 1115, size: 320, react: [["iptal", "sc_gulme"]] },
  null,
  null,
  { pose: "sc_gosterme", x: 700, y: 1100, size: 350, flip: true, react: [["Sizce", "sc_gulme"]] },
  { pose: "sc_selam", x: 640, y: 1110, size: 330 },
];
