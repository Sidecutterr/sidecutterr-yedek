// Oyun oynamak neden bu kadar pahalandı? v4 — sahneler (2026-11-20). Satır numaraları timeline sırası (metin.txt, başlık/=== hariç, 0'dan).
// K-318: atıflı fotoğraf yok → Astra SVG çizimleri (public/cizim); karakterli Neon SVG animasyonları (public/anim) SvgSahne ile kare kare.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COND, SANS, clamp, easeOut, fadeIn, pulse, sp, Stamp } from "./kit2";
import { Anc, Bars, D, Glass, Head, HW, Label, LogoPop, Masc, Photo, Pill, Quote, useLocal } from "./ui";
import { SvgSahne } from "./SvgSahne";

type SC = React.FC<{ s: number }>;
const H = (L: (a: Anc) => number, ws: [string, Anc, string?][]): HW[] => ws.map(([t, a, hi]) => ({ t, a: L(a), hi }));

// Fiyat kartı: üstte etiket, ortada büyük değer, altta açıklama
const Price: React.FC<{ a: number; x: number; y: number; w: number; h?: number; label: string; value: string; sub?: string; color?: string; size?: number }> = ({ a, x, y, w, h = 260, label, value, sub, color = D.gold, size = 96 }) => {
  const f = useCurrentFrame();
  const vc = color === D.red ? "#FF6B6B" : color;
  return (
    <Glass x={x} y={y} w={w} h={h} at={a} accent={color}>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 20px" }}>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: D.muted, lineHeight: 1 }}>{label}</div>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color: vc, lineHeight: 1.05, marginTop: 10, scale: `${pulse(f, a + 8, 0.08)}` }}>{value}</div>
        {sub && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 32, color: D.text, marginTop: 10, lineHeight: 1.2, opacity: fadeIn(f, a + 10) }}>{sub}</div>}
      </div>
    </Glass>
  );
};

// Karşılaştırma satırı: ad | sol değer | sağ değer
const Row: React.FC<{ a: number; x: number; y: number; w: number; name: string; l: string; r: string; lc?: string; rc?: string; la?: number; ra?: number }> = ({ a, x, y, w, name, l, r, lc = D.green, rc = D.text, la, ra }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 13, 160);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 110, borderRadius: 18, background: D.glass, border: `3px solid ${D.edge}`, display: "flex", alignItems: "center", opacity: Math.min(1, s * 2), translate: `${(1 - s) * 80}px 0px`, boxShadow: "0 14px 34px rgba(0,0,0,0.45)" }}>
      <div style={{ flex: 1, paddingLeft: 26, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: D.text, whiteSpace: "nowrap" }}>{name}</div>
      <div style={{ width: w * 0.24, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: lc, opacity: fadeIn(f, la ?? a, 8) }}>{l}</div>
      <div style={{ width: w * 0.24, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: rc, opacity: fadeIn(f, ra ?? a, 8) }}>{r}</div>
    </div>
  );
};

const ColHead: React.FC<{ a: number; x: number; y: number; w: number; l: string; r: string }> = ({ a, x, y, w, l, r }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, display: "flex", opacity: fadeIn(f, a), fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: D.gold }}>
      <div style={{ flex: 1 }} />
      <div style={{ width: w * 0.24, display: "flex", justifyContent: "center" }}><span style={{ padding: "4px 22px", borderRadius: 10, background: "rgba(10,16,32,0.92)", border: `2px solid ${D.edge}` }}>{l}</span></div>
      <div style={{ width: w * 0.24, display: "flex", justifyContent: "center" }}><span style={{ padding: "4px 22px", borderRadius: 10, background: "rgba(10,16,32,0.92)", border: `2px solid ${D.edge}` }}>{r}</span></div>
    </div>
  );
};

// Adım rozeti: numara + başlık
const Step: React.FC<{ a: number; n: string; t: string }> = ({ a, n, t }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 12, 170);
  return (
    <div style={{ position: "absolute", left: 90, top: 100, display: "flex", alignItems: "center", gap: 24, opacity: Math.min(1, s * 2), translate: `${(1 - s) * -80}px 0px` }}>
      <div style={{ width: 120, height: 120, borderRadius: 60, background: D.gold, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: D.bg, scale: `${pulse(f, a + 4, 0.15)}` }}>{n}</div>
      <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 84, color: D.text, textShadow: "0 8px 26px rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>{t}</div>
    </div>
  );
};

const Arrow: React.FC<{ a: number; x: number; y: number; len: number; color?: string }> = ({ a, x, y, len, color = D.gold }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 12], [0, 1], clamp);
  if (p <= 0) return null;
  return (
    <svg width={len + 40} height={60} style={{ position: "absolute", left: x, top: y - 30, overflow: "visible" }}>
      <path d={`M0 30 H${len * p}`} stroke={color} strokeWidth={10} strokeLinecap="round" />
      {p > 0.9 && <path d={`M${len - 26} 8 L${len + 6} 30 L${len - 26} 52`} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
};

const HBar: React.FC<{ a: number; x: number; y: number; w: number; v: number; max: number; label: string; txt: string; c?: string; alt?: string; altA?: number }> = ({ a, x, y, w, v, max, label, txt, c = D.blue, alt, altA }) => {
  const f = useCurrentFrame();
  const g = interpolate(f, [a, a + 24], [0, 1], { ...clamp, easing: easeOut });
  const bw = (v / max) * (w - 420) * g;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 96, opacity: fadeIn(f, a - 4, 8) }}>
      <div style={{ position: "absolute", left: 0, top: 18, width: 400, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 46, color: D.text, whiteSpace: "nowrap", textShadow: "0 4px 14px rgba(0,0,0,0.8)" }}>{label}</div>
      {alt && <div style={{ position: "absolute", left: 0, top: 70, width: 400, fontFamily: SANS, fontWeight: 800, fontSize: 28, color: D.gold, whiteSpace: "nowrap", textShadow: "0 3px 10px rgba(0,0,0,0.9)", opacity: fadeIn(f, altA ?? a, 8) }}>{alt}</div>}
      <div style={{ position: "absolute", left: 420, top: 14, width: bw, height: 68, borderRadius: 12, background: c, boxShadow: `0 0 26px ${c}66` }} />
      <div style={{ position: "absolute", left: 440 + bw, top: 10, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: "#fff", opacity: g, textShadow: "0 4px 14px rgba(0,0,0,0.9)", whiteSpace: "nowrap" }}>{txt}</div>
    </div>
  );
};

const X: React.FC<{ a: number; x: number; y: number; size?: number }> = ({ a, x, y, size = 90 }) => {
  const f = useCurrentFrame();
  const c = interpolate(f, [a, a + 10], [0, 1], clamp);
  if (c <= 0) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: x, top: y }}>
      <path d="M14 14L86 86" stroke={D.red} strokeWidth={14} strokeLinecap="round" strokeDasharray={102} strokeDashoffset={102 * (1 - Math.min(1, c * 2))} />
      <path d="M86 14L14 86" stroke={D.red} strokeWidth={14} strokeLinecap="round" strokeDasharray={102} strokeDashoffset={102 * (1 - Math.max(0, c * 2 - 1))} />
    </svg>
  );
};

// Astra SVG ürün çizimi (şeffaf): yumuşak giriş + hafif süzülme
const Cizim: React.FC<{ src: string; a: number; x: number; y: number; w: number; h: number; flip?: boolean }> = ({ src, a, x, y, w, h, flip }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 13, 150);
  if (f < a) return null;
  return (
    <Img src={staticFile(`cizim/${src}.svg`)} style={{ position: "absolute", left: x, top: y, width: w, height: h, objectFit: "contain", opacity: Math.min(1, s * 2),
      scale: `${interpolate(s, [0, 1], [0.82, 1])}`, translate: `0px ${Math.sin((f - a) / 28) * 6}px`, transform: flip ? "scaleX(-1)" : undefined,
      filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.55))" }} />
  );
};

// Animasyondaki boş panelin üstüne yazı (koordinatlar Neon'un bıraktığı boş panel)
const PanelYazi: React.FC<{ a: number; b?: number; x: number; y: number; w: number; h: number; ust?: string; ana: string; renk?: string; anaSize?: number; ustSize?: number }> = ({ a, b, x, y, w, h, ust, ana, renk = D.red, anaSize = 64, ustSize = 28 }) => {
  const f = useCurrentFrame();
  const o = fadeIn(f, a, 6) * (b !== undefined ? 1 - fadeIn(f, b - 4, 4) : 1);
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", opacity: o,
      fontFamily: COND, fontStyle: "italic", fontWeight: 900, color: renk, lineHeight: 1.02, scale: `${interpolate(f, [a, a + 10], [1.15, 1], clamp)}` }}>
      {ust && <div style={{ fontSize: ustSize, color: "#2a2f3c" }}>{ust}</div>}
      <div style={{ fontSize: anaSize }}>{ana}</div>
    </div>
  );
};

// Alt bant: animasyon sahnelerinde başlık/etiket okunsun diye
const AltBant: React.FC<{ a: number; children: React.ReactNode }> = ({ a, children }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 210, background: "linear-gradient(180deg, rgba(6,11,24,0) 0%, rgba(6,11,24,0.82) 45%, rgba(6,11,24,0.92) 100%)", opacity: fadeIn(f, a, 10) }}>
      {children}
    </div>
  );
};

// =============== 1 GİRİŞ ===============
// Neon oyun.svg (12 sn): 0-5 oynuyor, 5-7 ekran donar + boş uyarı paneli (760-1160 × 300-440), 7-12 boş cüzdan
export const A1: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const w1 = L([1, "1,5"]), w2 = L([2, "2"]), w3 = L([3, "4.000"]), l4 = L([4]), l5 = L([5]);
  return (
    <AbsoluteFill>
      <SvgSahne src="anim/oyun.svg" harita={[[0, 0], [w1 - 30, 5.0], [w1 - 2, 5.72], [w1 + 10, 6.3], [w1 + 20, 6.6], [l4, 6.6], [l5, 12]]} />
      <PanelYazi a={w1} b={w2} x={760} y={300} w={400} h={140} ust="32 GB RAM KİTİ" ana=">1,5 NET ASGARİ ÜCRET" anaSize={44} />
      <PanelYazi a={w2} b={w3} x={760} y={300} w={400} h={140} ust="EKRAN KARTI · 6 AYDA" ana="~2 KATI" />
      <PanelYazi a={w3} x={760} y={300} w={400} h={140} ust="GTA 6 · TÜRKİYE" ana="3.999 TL" />
      <AltBant a={l4}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 90, opacity: fadeIn(f, l4, 10) }}>
          <Head size={66} y={0} words={H(L, [["2026'DA", [4, "2026'da"]], ["OYUN", [4, "oyun"]], ["OYNAMAK", [4, "oynamak"]], ["NEDEN", [4, "neden"], D.red], ["BU", [4, "bu"]], ["KADAR", [4, "kadar"]], ["PAHALI?", [4, "pahalı"]]])} />
        </div>
      </AltBant>
    </AbsoluteFill>
  );
};

export const K4: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={84} y={110} words={H(L, [["KISA", [5, "kısaca"]], ["CEVAP", [5, "kısaca"], D.red]])} />
      <Price a={L([6, "pahalanmadı"])} x={80} y={260} w={560} h={480} label="OYUNLAR · ASGARİ ÜCRETLE" value="PAHALANMADI" size={74} color={D.green} />
      <Price a={L([7, "patlama"])} x={680} y={260} w={560} h={480} label="BİLGİSAYAR PARÇALARI" value="ASIL PATLAMA" size={74} color={D.red} />
      <Pill text="SEBEP: YAPAY ZEKÂ" a={L([7, "yapay"])} x={790} y={620} bg={D.blue} size={40} />
      <Price a={L([8, "çok"])} x={1280} y={260} w={560} h={480} label="HARÇLIKLA OYNAYANA" value="ÇOK AĞIR" size={74} color={D.gold} sub="Lira olarak bakınca" />
      <Pill text="SONDA: BİLGİSAYAR NASIL TOPLANIR?" a={L([9, "bilgisayarı"])} x={480} y={820} bg={D.blue} size={48} />
    </AbsoluteFill>
  );
};

export const K5: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Masc pose="selam" a={L([10])} x={200} y={260} size={620} />
      <Head size={110} y={400} x={820} w={1000} center={false} words={H(L, [["BEN", [10, "ben"]], ["FURKAN", [10, "furkan"], D.red]])} />
      <Label text="Sidecutterr" a={L([10, "sidecutterr"])} x={830} y={540} size={72} color={D.gold} weight={900} />
    </AbsoluteFill>
  );
};

// =============== 2 DÜNYADA FİYAT ===============
export const W1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="BÜYÜK BİR OYUNUN FİYATI · AMERİKA" a={L([12])} x={140} y={150} size={46} color={D.gold} weight={900} />
      <Bars x={140} y={300} w={1300} h={520} max={90} items={[
        { label: "UZUN YILLAR", v: 60, a: L([12, "60"]), txt: "60 $", c: D.blue },
        { label: "2020", v: 70, a: L([13, "70"]), txt: "70 $", c: D.purple },
        { label: "MARIO KART", v: 80, a: L([14, "80"]), txt: "80 $", c: D.red },
        { label: "GTA 6", v: 80, a: L([15, "80"]), txt: "80 $", c: D.red },
      ]} />
    </AbsoluteFill>
  );
};

export const W2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={92} y={110} words={H(L, [["ŞİRKETLER", [16, "şirketler"]], ["NEDEN", [16, "neden"], D.red], ["ARTIRIYOR?", [16, "artırıyor"]]])} />
      <Label text="CEVABIN BİR KISMI: YAPIM MALİYETİ" a={L([17, "maliyeti"])} x={0} y={240} w={1920} center size={46} color={D.gold} weight={900} />
      <Price a={L([18, "300"])} x={120} y={340} w={820} h={380} label="SPIDER-MAN 2 · YAPIM" value="~300 MİLYON $" size={100} sub="Sızan iç belgelere göre" />
      <Price a={L([19, "1"])} x={980} y={340} w={820} h={380} label="GTA 6 BÜTÇESİ" value="1 – 1,5 MİLYAR $" size={96} sub="Rockstar açıklamadı · analist tahmini" color={D.purple} />
    </AbsoluteFill>
  );
};

export const W3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={84} y={110} words={H(L, [["AMA", [20, "ama"]], ["BİR", [20, "bir"]], ["İTİRAZ", [20, "itiraz"], D.gold], ["VAR", [20, "var"]]])} />
      <Bars x={260} y={300} w={1100} h={520} max={115} items={[
        { label: "2005'TE 60 $", v: 60, a: L([21, "2005'te"]), txt: "60 $", c: D.blue },
        { label: "ENFLASYONLA", v: 104, a: L([21, "104"]), txt: "~104 $", c: D.purple },
        { label: "GTA 6", v: 80, a: L([22, "GTA"]), txt: "80 $", c: D.green },
      ]} />
      <Stamp text={"ENFLASYONA GÖRE\nDAHA UCUZ"} at={L([22, "ucuz"])} color={D.green} size={60} rot={-6} style={{ left: 1390, top: 300, whiteSpace: "pre", textAlign: "center" }} />
      <Pill text="PEKİ BİZE NEDEN PAHALI?" a={L([23, "neden"])} x={620} y={920} bg={D.red} size={50} />
    </AbsoluteFill>
  );
};

// =============== 3 KUR VE MAĞAZALAR ===============
export const T1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={110} y={120} words={H(L, [["KUR", [24, "kur"], D.red]])} />
      <LogoPop id="steam" a={L([25, "Steam"])} x={300} y={300} size={300} />
      <Price a={L([25, "dolara"])} x={680} y={300} w={940} h={300} label="STEAM TÜRKİYE · 20 KASIM 2023" value="TL → DOLAR" size={110} />
      <Label text="1 DOLAR" a={L([26, "dolar"])} x={160} y={700} size={52} color={D.gold} weight={900} />
      <Price a={L([26, "28,76"])} x={160} y={770} w={700} h={230} label="20 KASIM 2023" value="28,76 TL" size={96} />
      <Arrow a={L([26, "50,47"]) - 4} x={900} y={885} len={160} />
      <Price a={L([26, "50,47"])} x={1100} y={770} w={700} h={230} label="19 KASIM 2026" value="50,47 TL" size={96} color={D.red} />
    </AbsoluteFill>
  );
};

export const T2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={96} y={110} words={H(L, [["ÖRNEK:", [27, "örnek"]], ["ELDEN RING", [27, "Elden"], D.gold]])} />
      <Price a={L([27, "1.000"])} x={100} y={330} w={520} h={320} label="DOLARA GEÇİŞTEN ÖNCE" value="999 TL" size={110} sub="Dönemin haberlerine göre" />
      <Arrow a={L([28, "40"]) - 6} x={640} y={490} len={90} />
      <Price a={L([28, "40"])} x={760} y={330} w={460} h={320} label="TÜRKİYE FİYATI" value="40 $" size={120} sub="Hâlâ aynı" />
      <Arrow a={L([29, "bin"]) - 6} x={1240} y={490} len={90} />
      <Price a={L([29, "bin"])} x={1360} y={330} w={460} h={320} label="19 KASIM KURUYLA" value="~2.020 TL" size={100} color={D.red} />
      <Stamp text="2 KATI" at={L([30, "2"])} color={D.red} size={110} rot={-8} style={{ left: 760, top: 730 }} />
    </AbsoluteFill>
  );
};

export const T3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={84} y={110} words={H(L, [["STEAM'DE", [31, "Steam'de"]], ["TÜRKİYE", [31, "Türkiye"]], ["HÂLÂ", [31, "hâlâ"]], ["DAHA", [31, "daha"]], ["UCUZ", [31, "ucuz"], D.green]])} />
      <ColHead a={L([32, "Elden"])} x={200} y={330} w={1520} l="TÜRKİYE" r="AMERİKA" />
      <Row a={L([32, "Elden"])} ra={L([32, "60"])} x={200} y={400} w={1520} name="Elden Ring" l="40 $" r="60 $" />
      <Row a={L([32, "Baldur's"])} la={L([32, "35"])} ra={L([32, "60", 1])} x={200} y={560} w={1520} name="Baldur's Gate 3" l="35 $" r="60 $" />
    </AbsoluteFill>
  );
};

export const T5: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="playstation" a={L([33, "PlayStation"])} x={140} y={110} size={560} h={120} />
      <Label text="BÜYÜK OYUNLARDA TÜRKİYE'YE ÖZEL DÜŞÜK FİYAT NEREDEYSE KALMADI" a={L([33, "neredeyse"])} x={140} y={260} size={40} color={D.gold} weight={900} />
      <Price a={L([34, "79"])} x={160} y={360} w={760} h={340} label="GTA 6 · TÜRKİYE · 3.999 TL" value="≈ 79 $" size={140} sub="19 Kasım kuruyla" />
      <Price a={L([34, "80"])} x={1000} y={360} w={760} h={340} label="GTA 6 · AMERİKA" value="80 $" size={140} />
      <Stamp text="NEREDEYSE AYNI" at={L([34, "80"]) + 20} color={D.red} size={90} rot={-6} style={{ left: 560, top: 770 }} />
    </AbsoluteFill>
  );
};

export const T6: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const max = 30;
  const q = fadeIn(f, L([35]), 8) * (1 - fadeIn(f, L([36]) - 6, 6));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 440, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 120, color: D.text, opacity: q, textShadow: "0 8px 26px rgba(0,0,0,0.6)" }}>PEKİ GERÇEKTEN PAHALI MI?</div>
      <Head size={80} y={110} words={H(L, [["TEK", [36, "tek"]], ["ÖLÇÜ:", [36, "ölçü"]], ["NET", [36, "net"]], ["ASGARİ", [36, "asgari"], D.gold], ["ÜCRET", [36, "ücret"], D.gold]])} />
      <Label text="Lira rakamları enflasyonla anlamını kaybediyor" a={L([36, "lira"])} x={160} y={225} size={38} color={D.text} weight={800} />
      <Label text="OYUN FİYATI, NET ASGARİ ÜCRETİN YÜZDE KAÇI?" a={L([36, "asgari"]) + 8} x={160} y={280} size={38} color={D.gold} weight={900} />
      <HBar a={L([37, "27'si"])} x={160} y={350} w={1600} v={27} max={max} label="DEMON'S SOULS · 2020" txt="%27" c={D.red} />
      <HBar a={L([38, "14'ü"])} x={160} y={475} w={1600} v={14} max={max} label="GTA 6 · 2026" txt="%14" c={D.green} />
      <HBar a={L([39, "9'uydu"])} x={160} y={600} w={1600} v={9} max={max} label="ELDEN RING · 2023" txt="%9" c={D.gold} />
      <HBar a={L([39, "7'si"])} x={160} y={725} w={1600} v={7} max={max} label="ELDEN RING · 2026" txt="%7" c={D.green} />
      <Stamp text="PAHALANMADI, HATTA BİRAZ UCUZLADI" at={L([40, "pahalanmadı"])} color={D.green} size={56} rot={-4} style={{ left: 620, top: 880 }} />
    </AbsoluteFill>
  );
};

export const T7: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="2020 → 2026" a={L([41, "2020'den"])} x={0} y={140} w={1920} center size={60} color={D.gold} weight={900} />
      <Price a={L([41, "6,6"])} x={200} y={250} w={700} h={330} label="DOLAR" value="6,6 KAT" size={140} />
      <Price a={L([41, "12"])} x={1020} y={250} w={700} h={330} label="NET ASGARİ ÜCRET" value="12 KAT" size={140} color={D.green} />
      <Price a={L([42, "4.000"])} x={360} y={640} w={1200} h={320} label="DEMON'S SOULS 2020 → GTA 6 2026" value="619 TL → 3.999 TL" size={110} color={D.red} sub="Lira olarak gerçekten ağır" />
    </AbsoluteFill>
  );
};

export const T8: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={88} y={110} words={H(L, [["OYUN", [43, "oyun"]], ["İÇİ", [43, "içi"]], ["PARA", [43, "para"], D.red]])} />
      <LogoPop id="riot" a={L([44, "Riot"])} x={760} y={240} size={400} h={130} />
      <Label text="30 EKİM 2025 · TÜRKİYE" a={L([44, "30"])} x={0} y={400} w={1920} center size={46} color={D.gold} weight={900} />
      <LogoPop id="g_lol" a={L([44, "League"])} x={350} y={480} size={300} h={170} />
      <Price a={L([44, "34"])} x={200} y={680} w={600} h={260} label="RP · ORTALAMA" value="+%34" size={120} color={D.red} />
      <LogoPop id="g_valorant" a={L([44, "Valorant'ta"])} x={1270} y={480} size={300} h={170} plate="dark" />
      <Price a={L([44, "26"])} x={1120} y={680} w={600} h={260} label="VP · ORTALAMA" value="+%26" size={120} color={D.red} />
      <Pill text="GEREKÇE: LİRADA DALGALANMA VE ENFLASYON" a={L([45, "gerekçe"])} x={430} y={970} bg={D.blue} size={40} />
    </AbsoluteFill>
  );
};

// =============== 4 DONANIM ===============
export const D1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Cizim src="ram" a={L([46, "donanımda"])} x={140} y={180} w={480} h={360} />
      <Cizim src="ekran_karti" a={L([46, "donanımda"]) + 6} x={560} y={300} w={520} h={390} />
      <Cizim src="islemci" a={L([46, "donanımda"]) + 12} x={200} y={560} w={380} h={285} />
      <Head size={88} y={200} x={1140} w={720} center={false} words={H(L, [["EN", [46, "en"]], ["SERT", [46, "sert"]], ["ZAM:", [46, "zam"]], ["DONANIM", [46, "donanımda"], D.red]])} />
      <Head size={88} y={500} x={1140} w={720} center={false} words={H(L, [["SEBEP:", [47, "sebebi"]], ["YAPAY", [47, "yapay"], D.blue], ["ZEKÂ", [47, "zekâ"], D.blue]])} />
    </AbsoluteFill>
  );
};

// Neon sunucu.svg (12 sn): bant → ayırıcı sağa döner → modüller veri merkezine; boş paneller sağ 1240-1760, sol 120-520 × 70-170
export const D1b: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <SvgSahne src="anim/sunucu.svg" harita={[[0, 0], [L([49]), 3.5], [L([49, "yapay"]), 4.6], [L([50]), 8.2], [L([50, "sunucu"]), 12]]} />
      <PanelYazi a={30} x={1240} y={70} w={520} h={100} ana="YAPAY ZEKÂ SUNUCULARI" anaSize={46} renk={D.bg} />
      <PanelYazi a={30} x={120} y={70} w={400} h={100} ana="OYUNCULAR" anaSize={52} renk={D.bg} />
      <AltBant a={L([48, "kapasitesi"])}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 90, display: "flex", justifyContent: "center", gap: 30, opacity: fadeIn(f, L([48, "kapasitesi"]), 10) }}>
          <span style={{ padding: "8px 26px", borderRadius: 10, background: D.purple, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 44, opacity: 1 - fadeIn(f, L([50, "TrendForce"]) - 6, 6) }}>FABRİKA KAPASİTESİ SINIRLI</span>
          <span style={{ padding: "8px 26px", borderRadius: 10, background: D.red, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 44, opacity: fadeIn(f, L([49, "önceliği"]), 8) }}>ÖNCELİK SUNUCULARDA</span>
          <span style={{ padding: "8px 26px", borderRadius: 10, background: D.blue, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 44, opacity: fadeIn(f, L([50, "TrendForce"]), 8) }}>TRENDFORCE DA AYNISINI YAZIYOR</span>
        </div>
      </AltBant>
    </AbsoluteFill>
  );
};

export const D2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="micron" a={L([51, "Micron"])} x={160} y={150} size={560} h={150} />
      <Label text="EN NET ÖRNEK" a={L([51, "net"])} x={160} y={310} w={560} center size={44} color={D.gold} weight={900} />
      <LogoPop id="crucial" a={L([52, "Crucial'ı"])} x={190} y={400} size={500} h={150} />
      <Pill text="29 YILLIK MARKA KAPANDI" a={L([52, "kapattı"]) + 4} x={200} y={600} bg={D.red} size={48} />
      <Label text="Gerekçe: yapay zekâ veri merkezlerinin talebi" a={L([52, "gerekçe"])} x={160} y={710} w={620} size={38} color={D.text} />
      <LogoPop id="skhynix" a={L([53, "SK"])} x={960} y={130} size={420} h={130} plate="dark" />
      <Price a={L([53, "yarısından"])} x={900} y={280} w={900} h={260} label="SK HYNIX · 2027–2028 KAPASİTESİ" value="YARISINDAN FAZLASI SÖZLEŞMEDE" size={56} color={D.red} sub="Uzun vadeli sözleşmelerle bağlı" />
      <LogoPop id="samsung" a={L([54, "Samsung"])} x={980} y={600} size={420} h={70} />
      <Price a={L([54, "aşacağını"])} x={900} y={700} w={900} h={250} label="SAMSUNG · 2027" value="TALEP ARZI DAHA DA AŞACAK" size={60} color={D.red} />
    </AbsoluteFill>
  );
};

// Neon magaza.svg (12 sn): 0-4 yürür, 4-7 RAM kutusunu alır, 7-9 etikete döner, 9-12 şaşırır; boş etiket 1180-1520 × 380-560
export const D3: SC = ({ s }) => {
  const L = useLocal(s);
  const w = L([56, "43"]);
  return (
    <AbsoluteFill>
      <SvgSahne src="anim/magaza.svg" harita={[[0, 0], [Math.max(60, w - 70), 7.3], [w, 9], [w + 90, 12]]} />
      <PanelYazi a={8} b={L([56, "DDR5"])} x={1180} y={380} w={340} h={180} ana="RAM" anaSize={90} renk={D.bg} />
      <PanelYazi a={L([56, "DDR5"])} b={w} x={1180} y={380} w={340} h={180} ana="32 GB DDR5" anaSize={64} renk={D.bg} />
      <PanelYazi a={w} x={1180} y={380} w={340} h={180} ust="32 GB DDR5 · 13 KASIM" ana="42.823 TL" anaSize={76} ustSize={30} />
      <Pill text="1,5 NET ASGARİ ÜCRETTEN FAZLA" a={L([57, "1,5"])} x={1080} y={590} bg={D.red} size={40} />
      <AltBant a={L([55])}>
        <div style={{ position: "absolute", left: 80, top: 100, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: D.text }}>RAFTAKİ RAM'E YANSIMASI</div>
      </AltBant>
    </AbsoluteFill>
  );
};

export const D4: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="xbox" a={L([58])} x={180} y={170} size={300} h={170} />
      <Cizim src="ram" a={L([58, "bellek"])} x={1180} y={120} w={620} h={465} />
      <Quote text={"Konsollardaki bellek ve depolama fiyatları 2,5\u00a0kattan fazla arttı."} who="Microsoft" a={L([58, "bellek"])} x={180} y={600} w={1560} size={56} />
    </AbsoluteFill>
  );
};

export const D5: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Cizim src="ekran_karti" a={L([59])} x={100} y={120} w={720} h={540} />
      <Label text="EKRAN KARTI BELLEĞİ DE AYNI ÜRETİCİLERDEN" a={L([59, "belleği"])} x={900} y={170} w={900} size={40} color={D.text} weight={900} />
      <Label text="RTX 5060 EKRAN KARTI" a={L([60, "RTX"])} x={900} y={295} w={900} size={60} color={D.gold} weight={900} />
      <Price a={L([60, "18"])} x={120} y={720} w={560} h={250} label="MAYIS 2026 SONU" value="17.899 TL" size={86} />
      <Arrow a={L([60, "32,5"]) - 6} x={700} y={845} len={100} />
      <Price a={L([60, "32,5"])} x={840} y={720} w={560} h={250} label="19 KASIM 2026" value="32.499 TL" size={86} color={D.red} />
      <Pill text="+%82 · 6 AYDA" a={L([61, "82"])} x={1450} y={800} bg={D.red} size={64} />
    </AbsoluteFill>
  );
};

export const D6: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={92} y={110} words={H(L, [["İKİNCİ", [62, "ikinci"]], ["ELDE", [62, "elde"]], ["BİLE", [62, "bile"], D.red]])} />
      <Cizim src="ekran_karti" a={L([63, "RTX"])} x={120} y={250} w={640} h={480} flip />
      <Label text="RTX 3090 · İKİNCİ EL" a={L([63, "RTX"]) + 4} x={120} y={740} w={640} center size={44} color={D.gold} weight={900} />
      <Label text="Kendi baktığım ilanlar" a={L([63, "RTX"]) + 10} x={120} y={810} w={640} center size={34} color={D.text} weight={800} />
      <Price a={L([63, "30", 1])} x={860} y={260} w={420} h={260} label="2025 · İKİNCİ EL" value="~30 BİN TL" size={84} />
      <Arrow a={L([64, "60"]) - 6} x={1300} y={390} len={80} />
      <Price a={L([64, "60"])} x={1420} y={260} w={420} h={260} label="ŞİMDİ" value="~60 BİN TL" size={84} color={D.red} />
      <Pill text="24 GB BELLEK" a={L([65, "24"])} x={880} y={600} bg={D.purple} size={52} />
      <Pill text="BENCE: YEREL YAPAY ZEKÂ TALEBİ" a={L([65, "yerel"])} x={880} y={720} bg={D.blue} size={48} />
    </AbsoluteFill>
  );
};

export const D7: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const g = interpolate(f, [L([67, "42'si"]), L([67, "42'si"]) + 24], [0, 1], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill>
      <Cizim src="islemci" a={L([66])} x={100} y={120} w={360} h={270} />
      <Cizim src="ram" a={L([66]) + 6} x={430} y={110} w={400} h={300} />
      <Cizim src="ekran_karti" a={L([66]) + 12} x={220} y={330} w={500} h={375} />
      <Price a={L([66, "101"])} x={900} y={130} w={900} h={460} label="ORTA SEVİYE OYUN PC'Sİ · 20 KASIM" value="~100.900 TL" size={130} sub="Sadece kasanın içindeki parçalar" />
      <Pill text="= 3,6 ASGARİ ÜCRET" a={L([67, "3,6"])} x={980} y={620} bg={D.purple} size={52} />
      <div style={{ position: "absolute", left: 120, top: 790, width: 1680, height: 120, borderRadius: 16, background: "rgba(255,255,255,0.14)", overflow: "hidden", opacity: fadeIn(f, L([67, "tutarın"]) - 6, 8) }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${42 * g}%`, background: D.red }} />
        <div style={{ position: "absolute", left: 30, top: 22, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: "#fff", opacity: g }}>RAM · %42</div>
        <div style={{ position: "absolute", right: 30, top: 22, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: D.text, opacity: g }}>DİĞER PARÇALAR</div>
      </div>
    </AbsoluteFill>
  );
};

// =============== 5 KONSOLLAR ===============
export const D8: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const k = 1 - fadeIn(f, L([69]) - 8, 8);
  return (
    <AbsoluteFill>
      <div style={{ opacity: k }}><Cizim src="konsol" a={L([68])} x={560} y={200} w={800} h={600} /></div>
      <Head size={84} y={110} words={H(L, [["ESKİDEN", [69, "eskiden"]], ["KONSOLLAR", [69, "konsollar"]], ["YAŞLANDIKÇA", [69, "yaşlandıkça"]], ["UCUZLARDI", [69, "ucuzlardı"], D.green]])} />
      <Photo src="foto/ps2.jpg" a={L([70, "PlayStation"])} x={120} y={260} w={640} h={440} pos="50% 50%" />
      <Label text="PLAYSTATION 2 · AMERİKA" a={L([70, "PlayStation"]) + 6} x={120} y={720} w={640} center size={40} color={D.text} weight={900} />
      <Price a={L([70, "299"])} x={840} y={260} w={300} h={230} label="ÇIKIŞ · 2000" value="299 $" size={90} />
      <Price a={L([70, "199"])} x={1170} y={260} w={300} h={230} label="2002" value="199 $" size={90} color={D.green} />
      <Price a={L([70, "99", 2])} x={1500} y={260} w={300} h={230} label="2009" value="99 $" size={90} color={D.green} />
    </AbsoluteFill>
  );
};

export const D9: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="AMERİKA · ÇIKIŞ FİYATI → 2026" a={L([71, "Amerika'da"])} x={0} y={120} w={1920} center size={52} color={D.gold} weight={900} />
      <Cizim src="konsol" a={L([71])} x={120} y={210} w={420} h={315} />
      <LogoPop id="ps5" a={L([71, "PlayStation"])} x={560} y={300} size={340} h={90} />
      <Pill text="TERS YÖNDE" a={L([71, "ters"])} x={600} y={420} bg={D.red} size={52} />
      <Price a={L([71, "600"])} x={120} y={600} w={760} h={250} label="DİJİTAL PS5" value="399 → 600 $" size={96} color={D.red} />
      <LogoPop id="xbox" a={L([72, "Xbox"])} x={1300} y={230} size={300} h={170} />
      <Price a={L([72, "800"])} x={1040} y={600} w={760} h={250} label="XBOX SERIES X" value="500 → 800 $" size={96} color={D.red} />
    </AbsoluteFill>
  );
};

export const D10: SC = ({ s }) => {
  const L = useLocal(s);
  const max = 4;
  return (
    <AbsoluteFill>
      <Head size={84} y={110} words={H(L, [["TÜRKİYE'DE", [73, "Türkiye'de"]], ["İLGİNÇ", [73, "ilginç"], D.gold], ["BİR", [73, "bir"]], ["DURUM", [73, "durum"]]])} />
      <Label text="FİYAT KAÇ NET ASGARİ ÜCRET EDİYOR?" a={L([74])} x={160} y={240} size={42} color={D.text} weight={900} />
      <HBar a={L([74, "3,57"])} altA={L([74, "8.300"])} alt="8.299 TL · haberlere göre" x={160} y={320} w={1200} v={3.57} max={max} label="PS5 · 2020" txt="3,57" c={D.red} />
      <Photo src="img/5_gumruk.jpg" a={L([74, "gümrük"])} x={1420} y={300} w={400} h={270} pos="50% 50%" />
      <Pill text="2020: EK GÜMRÜK VERGİSİ" a={L([74, "gümrük"]) + 4} x={1420} y={590} bg={D.purple} size={34} />
      <HBar a={L([75, "1,83"])} altA={L([75, "51"])} alt="51.299 TL · 20 Kasım" x={160} y={450} w={1200} v={1.83} max={max} label="PS5 SLIM · 2026" txt="1,83" c={D.green} />
      <Pill text="DAHA ULAŞILABİLİR" a={L([76, "ulaşılabilir"])} x={580} y={566} bg={D.green} color={D.bg} size={48} />
      <HBar a={L([77, "2,94"])} altA={L([77, "50"])} alt="49.999 TL · haberlere göre" x={160} y={690} w={1200} v={2.94} max={max} label="PS5 PRO · 2024" txt="2,94" c={D.gold} />
      <HBar a={L([78, "3,38"])} altA={L([78, "95"])} alt="94.899 TL · 20 Kasım" x={160} y={830} w={1200} v={3.38} max={max} label="PS5 PRO · 2026" txt="3,38" c={D.red} />
    </AbsoluteFill>
  );
};

// =============== 6 NASIL TOPLANIR ===============
export const N0: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Cizim src="islemci" a={L([79])} x={120} y={560} w={380} h={285} />
      <Cizim src="ram" a={L([79]) + 5} x={500} y={600} w={420} h={315} />
      <Cizim src="ekran_karti" a={L([79]) + 10} x={960} y={560} w={480} h={360} />
      <Head size={100} y={180} words={H(L, [["BU", [79, "bu"]], ["FİYATLARLA", [79, "fiyatlarla"]], ["NASIL", [79, "nasıl"], D.green], ["TOPLANIR?", [79, "toplarsınız"]]])} />
      <Pill text="ÜRÜN DEĞİL, YÖNTEM" a={L([80, "yöntemden"])} x={720} y={400} bg={D.gold} color={D.bg} size={60} />
    </AbsoluteFill>
  );
};

export const N1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Step a={L([81])} n="1" t="PARÇA PARÇA TOPLAYIN" />
      <Price a={L([82, "12"])} x={120} y={280} w={1000} h={320} label="KREDİ KARTI · BİLGİSAYAR ALIMI" value="12 TAKSİTE KADAR" size={110} color={D.green} sub="Sınırı BDDK belirliyor" />
      <Cizim src="islemci" a={L([83, "parça"])} x={1150} y={250} w={340} h={255} />
      <Cizim src="ram" a={L([83, "parça"]) + 6} x={1450} y={300} w={380} h={285} />
      <Cizim src="ekran_karti" a={L([83, "parça"]) + 12} x={1240} y={560} w={480} h={360} />
    </AbsoluteFill>
  );
};

// Neon toplama.svg (16 sn): 2 anakart, 4 RAM, 6 işlemci, 8 ekran kartı, 10 soğutucu, 12 kasa kapanır, 13-16 ışık + sevinç; boş takvim 1380-1700 × 150-420
export const N1b: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const a = L([85, "anakartı"]), r = L([85, "RAM'i"]), i = L([85, "işlemciyi"]), e = L([86, "ekran"]), so = L([86, "soğutucuyu"]), t9 = L([87, "9-10"]), t18 = L([88, "18"]);
  return (
    <AbsoluteFill>
      <SvgSahne src="anim/toplama.svg" harita={[[0, 0], [a, 2.2], [r, 4.2], [i, 6.2], [e, 8.2], [so, 10.2], [so + 60, 12.5], [t18, 14.5], [t18 + 60, 16]]} />
      <PanelYazi a={10} b={a} x={1380} y={150} w={320} h={270} ust="BAŞLANGIÇ" ana="BOŞ KASA" anaSize={58} renk={D.bg} />
      <PanelYazi a={a} b={r} x={1380} y={150} w={320} h={270} ana="ANAKART" anaSize={58} renk={D.bg} />
      <PanelYazi a={r} b={i} x={1380} y={150} w={320} h={270} ana="RAM" anaSize={80} renk={D.bg} />
      <PanelYazi a={i} b={e} x={1380} y={150} w={320} h={270} ana="İŞLEMCİ" anaSize={64} renk={D.bg} />
      <PanelYazi a={e} b={so} x={1380} y={150} w={320} h={270} ust="TAKSİTLER BİTİNCE" ana="EKRAN KARTI" anaSize={50} renk={D.bg} />
      <PanelYazi a={so} b={t9} x={1380} y={150} w={320} h={270} ana="SOĞUTUCU" anaSize={58} renk={D.bg} />
      <PanelYazi a={t9} b={t18} x={1380} y={150} w={320} h={270} ust="TOPLAMAK" ana="9-10 AY" anaSize={66} renk={D.red} />
      <PanelYazi a={t18} x={1380} y={150} w={320} h={270} ust="TAKSİTLERLE TOPLAM" ana="~18 AY" anaSize={80} renk={D.red} />
      <AltBant a={L([84])}>
        <div style={{ position: "absolute", left: 80, top: 100, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 60, color: D.text, opacity: 1 - fadeIn(f, L([89]) - 6, 6) }}>PARÇA PARÇA, TAKSİTLE</div>
        <div style={{ position: "absolute", left: 80, top: 100, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: "#FF6B6B", opacity: fadeIn(f, L([89]), 8) }}>TAKSİTİ BÜTÇENİZİ ZORLAYACAK KADAR UZATMAYIN</div>
      </AltBant>
    </AbsoluteFill>
  );
};

export const N2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Step a={L([90])} n="2" t="ARTMASI BEKLENEN PARÇA ÖNCE" />
      <LogoPop id="xbox" a={L([91, "Microsoft"])} x={120} y={280} size={220} h={130} />
      <Price a={L([91, "ikiye"])} x={360} y={260} w={860} h={280} label="MICROSOFT · BELLEK VE DEPOLAMA" value="2027 SONBAHARINA KADAR 2 KATI" size={60} color={D.red} sub="Şirketin beklentisi" />
      <Price a={L([92, "yüksek"])} x={360} y={570} w={860} h={250} label="TRENDFORCE · BELLEK · 2027" value="YÜKSEK KALACAK" size={80} color={D.gold} />
      <Pill text="MICRON: ARTIŞ YAVAŞLAYARAK SÜRECEK" a={L([92, "Micron"])} x={360} y={845} bg={D.purple} size={38} />
      <Cizim src="ram" a={L([93, "RAM'i"])} x={1260} y={250} w={580} h={435} />
      <Pill text="BENCE: RAM'İ ERTELEMEYİN" a={L([93, "mantıklı"])} x={1290} y={700} bg={D.red} size={48} />
      <Pill text="EKRAN KARTI: NET TAHMİN YOK" a={L([94, "yok"])} x={1260} y={860} bg={D.blue} size={44} />
    </AbsoluteFill>
  );
};

export const N3: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Step a={L([95])} n="3" t="BÜYÜK BÜTÇE: HAZIR SİSTEM İNDİRİMİ" />
      <Price a={L([96, "27"])} x={120} y={280} w={620} h={410} label="BLACK FRIDAY" value="27 KASIM" size={110} />
      <Label text="Türkiye'de mağazalar kendi tarihleriyle" a={L([96, "mağazalar"])} x={150} y={575} w={560} center size={32} color={D.text} weight={800} />
      <Glass x={800} y={280} w={1000} h={300} at={L([97, "kural"])} accent={D.green}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 40px", fontFamily: COND, fontStyle: "italic", fontWeight: 900 }}>
          <div style={{ fontSize: 46, color: D.gold }}>İNDİRİM KURALI <span style={{ opacity: fadeIn(f, L([97, "2026'dan"]), 8) }}>· 1 AĞUSTOS 2026'DAN BERİ</span></div>
          <div style={{ fontSize: 58, color: D.text, marginTop: 10, lineHeight: 1.05, opacity: fadeIn(f, L([97, "indirimde"]), 8) }}>İNDİRİMDEKİ "ESKİ FİYAT" =</div>
          <div style={{ fontSize: 58, color: D.green, lineHeight: 1.05, opacity: fadeIn(f, L([97, "10"]), 8) }}>SON 10 GÜNÜN EN DÜŞÜĞÜ</div>
        </div>
      </Glass>
      <Pill text="HAZIR SİSTEM ↔ PARÇALARIN TOPLAMI" a={L([98, "karşılaştırın"])} x={520} y={720} bg={D.blue} size={54} />
    </AbsoluteFill>
  );
};

export const N4: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Step a={L([99])} n="4" t="DÜŞÜK BÜTÇE: İKİNCİ EL" />
      <Cizim src="ekran_karti" a={L([100])} x={140} y={260} w={680} h={510} />
      <Pill text="DİKKATLİ OLUN" a={L([100, "dikkatli"])} x={960} y={300} bg={D.red} size={60} />
      <Pill text="FATURALI ÜRÜN" a={L([101, "faturası"])} x={960} y={460} bg={D.green} size={60} />
      <Pill text="GARANTİ KİMDE?" a={L([101, "garantinin"])} x={960} y={620} bg={D.blue} size={60} />
    </AbsoluteFill>
  );
};

// Neon ikinciel.svg (14 sn): 0-4 kafede kartı alır, 4-8 eve takar, 8-14 kırmızı uyarı; boş monitör paneli 760-1160 × 300-440
export const N4b: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const b = L([103, "banlayabiliyor"]);
  return (
    <AbsoluteFill>
      <SvgSahne src="anim/ikinciel.svg" harita={[[0, 0], [L([103]), 6], [b - 8, 7.95], [b + 4, 8.4], [L([106]), 13], [L([106]) + 60, 14]]} />
      <PanelYazi a={b} x={760} y={300} w={400} h={140} ust="VALORANT" ana="DONANIM BANI" anaSize={58} />
      <AltBant a={L([102])}>
        <div style={{ position: "absolute", left: 80, right: 80, top: 96, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 50, color: D.text }}>
          <div style={{ position: "absolute", opacity: fadeIn(f, L([102]), 8) * (1 - fadeIn(f, L([103]) - 6, 6)) }}>VALORANT OYNUYORSANIZ BİR RİSK DAHA VAR</div>
          <div style={{ position: "absolute", opacity: fadeIn(f, L([103, "hile"]), 8) * (1 - fadeIn(f, L([104]) - 6, 6)) }}>AĞIR HİLEDE HESAPLA BİRLİKTE PARÇALAR DA BANLANABİLİYOR</div>
          <div style={{ position: "absolute", opacity: fadeIn(f, L([104]), 8) * (1 - fadeIn(f, L([104, "anlattığına"]) - 6, 6)) }}>EKİM 2026: İKİNCİ EL İŞLEMCİ ALDI<span style={{ opacity: fadeIn(f, L([104, "açamadı"]), 8) }}> · VALORANT AÇILMADI</span></div>
          <div style={{ position: "absolute", opacity: fadeIn(f, L([104, "anlattığına"]), 8) * (1 - fadeIn(f, L([104, "haberlere"]) - 6, 6)) }}>HESAP AÇIK<span style={{ color: "#FF6B6B", opacity: fadeIn(f, L([104, "işlemcinin"]), 8) }}> · BAN İŞLEMCİDE (ÖNCEKİ SAHİBİNDEN)</span></div>
          <div style={{ position: "absolute", opacity: fadeIn(f, L([104, "haberlere"]), 8) * (1 - fadeIn(f, L([105]) - 6, 6)) }}>OYUNCUNUN İDDİASI<span style={{ opacity: fadeIn(f, L([104, "olası"]), 8) }}> · RIOT: PEK OLASI DEĞİL</span></div>
          <div style={{ position: "absolute", opacity: fadeIn(f, L([105, "yöneticisine"]), 8) * (1 - fadeIn(f, L([106]) - 6, 6)) }}>RIOT YÖNETİCİSİ: BU BANLAR<span style={{ opacity: fadeIn(f, L([105, "4"]), 8) }}> EN FAZLA 4 AY</span></div>
          <div style={{ position: "absolute", color: D.green, opacity: fadeIn(f, L([106]), 8) }}>İKİNCİ EL ALIRKEN SATICIYA MUTLAKA SORUN</div>
        </div>
      </AltBant>
    </AbsoluteFill>
  );
};

export const N6: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Step a={L([107])} n="5" t="İHTİYAÇ YOKSA YÜKSELTMEYİN" />
      <LogoPop id="steam" a={L([108, "anketinde"])} x={1290} y={196} size={80} />
      <Label text="STEAM ANKETİ · EKİM 2026" a={L([108, "anketinde"]) + 4} x={1382} y={214} size={32} color={D.text} weight={900} />
      <Cizim src="ekran_karti" a={L([108, "RTX"])} x={100} y={270} w={640} h={360} />
      <Price a={L([108, "3060"])} x={780} y={290} w={520} h={300} label="EN YAYGIN KARTLARDAN" value="RTX 3060" size={100} sub="Hâlâ en yaygınlardan" />
      <Price a={L([108, "1080p"])} x={1340} y={290} w={460} h={300} label="OYUNCULARIN YARISI" value="1080P" size={110} color={D.green} />
      <LogoPop id="g_lol" a={L([109, "League"])} x={160} y={680} size={260} h={140} />
      <LogoPop id="g_valorant" a={L([109, "Valorant"])} x={470} y={680} size={260} h={140} plate="dark" />
      <LogoPop id="g_cs2" a={L([109, "Counter-Strike"])} x={780} y={680} size={260} h={140} />
      <Pill text="YENİ NESİL KART ŞART DEĞİL" a={L([109, "şart"])} x={1100} y={710} bg={D.green} size={48} />
    </AbsoluteFill>
  );
};

export const N8: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Step a={L([110])} n="!" t="YAPMAYIN" />
      <Glass x={260} y={280} w={640} h={560} at={L([111, "VPN"])} accent={D.red}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 50, textAlign: "center" }}>
          <Img src={staticFile("logo/steam.png")} style={{ width: 150, height: 150, objectFit: "contain" }} />
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: "#FF6B6B", marginTop: 20 }}>VPN İLE BÖLGE</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 32, color: D.gold, marginTop: 8, opacity: fadeIn(f, L([111, "başka"]), 8) }}>Başka ülkeden ucuza oyun almak</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: D.text, marginTop: 14, padding: "0 40px", opacity: fadeIn(f, L([111, "kullanıcı"]), 8) }}>Kullanıcı sözleşmesinde açıkça yasak</div>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 48, color: D.gold, marginTop: 18, opacity: fadeIn(f, L([111, "kapatılabilir"]), 8) }}>HESAP KAPATILABİLİR</div>
        </div>
      </Glass>
      <X a={L([111, "kapatılabilir"])} x={790} y={300} size={95} />
      <Glass x={1020} y={280} w={640} h={560} at={L([112, "GTA"])} accent={D.red}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 80, textAlign: "center" }}>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 96, color: "#fff" }}>GTA 6 PC</div>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: "#FF6B6B", marginTop: 20, opacity: fadeIn(f, L([112, "yok"]), 8) }}>SÜRÜMÜ YOK</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: D.text, marginTop: 14, padding: "0 40px", opacity: fadeIn(f, L([112, "internette"]), 8) }}>İnternetteki indirme dosyaları<span style={{ opacity: fadeIn(f, L([112, "sahte"]), 8) }}> sahte</span></div>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 46, color: D.gold, marginTop: 18, opacity: fadeIn(f, L([112, "zararlı"]), 8) }}>ZARARLI YAZILIM ÇIKTI</div>
        </div>
      </Glass>
      <X a={L([112, "zararlı"])} x={1550} y={300} size={95} />
    </AbsoluteFill>
  );
};

// =============== 7 TOPARLAYALIM ===============
export const Z1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={96} y={110} words={H(L, [["TOPARLAYALIM", [113, "toparlayalım"], D.gold]])} />
      <Price a={L([114, "asgari"])} x={80} y={280} w={560} h={480} label="ASGARİ ÜCRETLE OYUNLAR" value="PAHALANMADI" size={68} color={D.green} sub="2020'ye göre" />
      <Price a={L([115, "çok"])} x={680} y={280} w={560} h={480} label="LİRAYLA" value="ÇOK DAHA PAHALI" size={66} color={D.gold} sub="Maaşı, harçlığı artmayana" />
      <Price a={L([116, "patlama"])} x={1280} y={280} w={560} h={480} label="GERÇEK PATLAMA" value={"BELLEK, EKRAN\u00a0KARTI, PC"} size={64} color={D.red} sub="Sebep: yapay zekâ" />
    </AbsoluteFill>
  );
};

export const Z2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={92} y={190} words={H(L, [["ESKİDEN:", [117, "eskiden"]], ["BİR", [117, "bir"]], ["SEFERDE", [117, "seferde"]], ["TOPLAMAK", [117, "toplamak"]]])} />
      <Head size={110} y={360} words={H(L, [["ŞİMDİ:", [117, "şimdi"]], ["PLAN", [117, "plan"], D.green], ["YAPMAK", [117, "yapmak"]]])} />
      <Masc pose="gosterme" a={L([117, "bence"])} x={1500} y={620} size={380} />
    </AbsoluteFill>
  );
};

export const Z3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={80} y={170} x={100} w={1300} center={false} words={H(L, [["BİLGİSAYARINIZI", [119, "bilgisayarınızı"]], ["BİR", [119, "bir"]], ["SEFERDE", [119, "seferde"], D.red], ["Mİ", [119, "mi"]], ["TOPLADINIZ?", [119, "topladınız"]]])} />
      <Head size={80} y={380} x={100} w={1300} center={false} words={H(L, [["YOKSA", [119, "yoksa"]], ["PARÇA", [119, "parça"], D.green], ["PARÇA", [119, "parça", 1], D.green], ["MI?", [119, "mı"]]])} />
      <Pill text="SÖZ SİZDE · YORUMLARA YAZIN" a={L([118, "söz"])} x={110} y={620} bg={D.blue} size={60} />
      <Pill text="ABONE OL · BEĞEN" a={L([121, "abone"])} x={110} y={760} bg={D.red} size={60} />
      <Masc pose="selam" a={L([119])} x={1360} y={300} size={520} />
    </AbsoluteFill>
  );
};
