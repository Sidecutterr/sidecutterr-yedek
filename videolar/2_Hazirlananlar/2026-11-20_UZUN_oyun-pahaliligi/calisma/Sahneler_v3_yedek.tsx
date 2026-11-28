// Oyun oynamak neden bu kadar pahalandı? — sahneler (2026-11-20). Satır numaraları timeline sırası (metin.txt, başlık/=== hariç, 0'dan).
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COND, SANS, clamp, easeOut, fadeIn, pulse, sp, Stamp } from "./kit2";
import { Anc, Bars, Big, D, Glass, Head, HW, Label, LogoPop, Masc, Photo, Pill, Quote, useLocal } from "./ui";

type SC = React.FC<{ s: number }>;
const H = (L: (a: Anc) => number, ws: [string, Anc, string?][]): HW[] => ws.map(([t, a, hi]) => ({ t, a: L(a), hi }));
const tl = (n: number) => n.toLocaleString("tr-TR");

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
const Row: React.FC<{ a: number; x: number; y: number; w: number; name: string; l: string; r: string; lc?: string; rc?: string; logo?: string }> = ({ a, x, y, w, name, l, r, lc = D.green, rc = D.text, logo }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 13, 160);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 110, borderRadius: 18, background: D.glass, border: `3px solid ${D.edge}`, display: "flex", alignItems: "center", opacity: Math.min(1, s * 2), translate: `${(1 - s) * 80}px 0px`, boxShadow: "0 14px 34px rgba(0,0,0,0.45)" }}>
      {logo && <Img src={staticFile(`logo/${logo}.png`)} style={{ width: 70, height: 70, objectFit: "contain", marginLeft: 22 }} />}
      <div style={{ flex: 1, paddingLeft: 26, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: D.text, whiteSpace: "nowrap" }}>{name}</div>
      <div style={{ width: w * 0.24, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: lc }}>{l}</div>
      <div style={{ width: w * 0.24, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: rc }}>{r}</div>
    </div>
  );
};

// Tablo başlığı (iki sütun)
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

// Adım rozeti (ne yapmalı bölümü): "1 / 7" + başlık
const Step: React.FC<{ a: number; n: number; t: string }> = ({ a, n, t }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 12, 170);
  return (
    <div style={{ position: "absolute", left: 90, top: 100, display: "flex", alignItems: "center", gap: 24, opacity: Math.min(1, s * 2), translate: `${(1 - s) * -80}px 0px` }}>
      <div style={{ width: 120, height: 120, borderRadius: 60, background: D.gold, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: D.bg, scale: `${pulse(f, a + 4, 0.15)}` }}>{n}</div>
      <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 84, color: D.text, textShadow: "0 8px 26px rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>{t}</div>
    </div>
  );
};

// PS Plus kampanya satırları: her satır söylendiğinde gelir
const Kampanya: React.FC<{ a: number; e: number; x: number; d: number; y: number }> = ({ a, e, x, d, y }) => {
  const f = useCurrentFrame();
  const o = (t: number): React.CSSProperties => ({ opacity: fadeIn(f, t, 8), translate: `${(1 - fadeIn(f, t, 8)) * 30}px 0px` });
  return (
    <div style={{ padding: "28px 34px", fontFamily: COND, fontStyle: "italic", fontWeight: 900, color: D.text }}>
      <div style={{ fontSize: 40, color: D.gold, ...o(a) }}>30 KASIM'A KADAR · 12 AY</div>
      <div style={{ fontSize: 54, marginTop: 18, ...o(e) }}>Essential 2.312 TL</div>
      <div style={{ fontSize: 54, marginTop: 8, ...o(x) }}>Extra 3.607,50 TL</div>
      <div style={{ fontSize: 54, marginTop: 8, ...o(d) }}>Deluxe 3.725,20 TL</div>
      <div style={{ fontFamily: SANS, fontStyle: "normal", fontWeight: 800, fontSize: 36, marginTop: 18, color: D.gold, ...o(y) }}>Sadece ilk yıl geçerli</div>
    </div>
  );
};

// Ok (soldan sağa)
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

// Yatay oran çubuğu (asgari ücret oranı gibi): etiket + dolan çubuk + değer
const HBar: React.FC<{ a: number; x: number; y: number; w: number; v: number; max: number; label: string; txt: string; c?: string }> = ({ a, x, y, w, v, max, label, txt, c = D.blue }) => {
  const f = useCurrentFrame();
  const g = interpolate(f, [a, a + 24], [0, 1], { ...clamp, easing: easeOut });
  const bw = (v / max) * (w - 420) * g;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 96, opacity: fadeIn(f, a - 4, 8) }}>
      <div style={{ position: "absolute", left: 0, top: 18, width: 400, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 46, color: D.text, whiteSpace: "nowrap", textShadow: "0 4px 14px rgba(0,0,0,0.8)" }}>{label}</div>
      <div style={{ position: "absolute", left: 420, top: 14, width: w - 420, height: 68, borderRadius: 12, background: "rgba(255,255,255,0.12)" }} />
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

// =============== 1 GİRİŞ ===============
export const K1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Photo src="foto/ps5.jpg" a={0} x={140} y={150} w={520} h={720} pos="50% 40%" />
      <LogoPop id="ps5" a={4} x={180} y={890} size={440} h={110} />
      <Label text="KASIM 2020 · TÜRKİYE ÇIKIŞI" a={2} x={760} y={200} size={48} color={D.gold} weight={900} />
      <Big from={0} to={8299} a={L([0, "8.299"])} x={760} y={270} size={200} fmt={(n) => tl(n) + " TL"} />
      <Price a={L([1, "yeni"])} x={760} y={560} w={980} h={300} label="O GÜN YENİ BİR PS OYUNU" value="459 – 619 TL" />
    </AbsoluteFill>
  );
};

export const K2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Price a={L([2, "GTA"])} x={120} y={170} w={820} h={340} label="GTA 6 · TÜRKİYE FİYATI" value="3.999 TL" size={140} color={D.red} />
      <Photo src="foto/rtx5060.jpg" a={L([3, "ekran"])} x={1000} y={170} w={800} h={380} pos="50% 50%" />
      <Label text="ORTA SEVİYE EKRAN KARTI · RTX 5060" a={L([3, "ekran"]) + 6} x={1000} y={580} w={800} center size={38} color={D.text} weight={900} />
      <Price a={L([3, "6"])} x={1000} y={650} w={800} h={300} label="BİR RTX 5060 MODELİ · MAYIS → KASIM 2026" value="17.899 → 32.499 TL" size={80} sub="Neredeyse 2 katı" color={D.red} />
    </AbsoluteFill>
  );
};

export const K3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={124} y={330} words={H(L, [["OYUN", [4, "oyun"]], ["OYNAMAK", [4, "oynamak"]], ["NEDEN", [4, "neden"], D.red], ["BU", [4, "bu"]], ["KADAR", [4, "kadar"]], ["PAHALANDI?", [4, "pahalandı"]]])} />
      <Masc pose="sasirma" a={L([4, "neden"])} x={1460} y={600} size={420} />
    </AbsoluteFill>
  );
};

export const K4: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={84} y={110} words={H(L, [["KISA", [5, "kısaca"]], ["CEVAP", [5, "kısaca"], D.red]])} />
      <Price a={L([6, "asgari"])} x={80} y={260} w={560} h={480} label="OYUN + STANDART KONSOL" value="PAHALANMADI" size={74} color={D.green} sub="Asgari ücrete göre" />
      <Price a={L([7, "bilgisayar"])} x={680} y={260} w={560} h={480} label="BİLGİSAYAR PARÇALARI" value="ASIL PATLAMA" size={74} color={D.red} sub="Sebep: yapay zekâ" />
      <Price a={L([8, "harçlıkla"])} x={1280} y={260} w={560} h={480} label="HARÇLIKLA OYNAYAN" value="ÇOK PAHALI" size={74} color={D.gold} sub="Lira olarak bakınca" />
      <Pill text="SONDA: EN MANTIKLI NASIL OYNANIR?" a={L([9, "sonunda"])} x={560} y={820} bg={D.blue} size={48} />
    </AbsoluteFill>
  );
};

export const K5: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Masc pose="selam" a={L([10])} x={200} y={260} size={620} />
      <Head size={110} y={400} x={820} w={1000} center={false} words={H(L, [["BEN", [10, "ben"]], ["FURKAN", [10, "furkan"], D.red]])} />
      <Label text="SIDECUTTERR" a={L([10, "sidecutterr"])} x={830} y={540} size={72} color={D.gold} weight={900} />
    </AbsoluteFill>
  );
};

// =============== 2 DÜNYADA FİYAT ===============
export const W1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Bars x={140} y={300} w={1300} h={520} max={90} items={[
        { label: "UZUN YILLAR", v: 60, a: L([12, "60"]), txt: "60 $", c: D.blue },
        { label: "2020", v: 70, a: L([13, "70"]), txt: "70 $", c: D.purple },
        { label: "2025", v: 80, a: L([14, "80"]), txt: "80 $", c: D.red },
        { label: "GTA 6", v: 79.99, a: L([16, "79,99"]), txt: "79,99 $", c: D.red },
      ]} />
      <LogoPop id="nintendo" a={L([14, "Nintendo"])} x={1500} y={200} size={300} h={110} />
      <LogoPop id="xbox" a={L([15, "Microsoft"])} x={1500} y={420} size={300} h={150} />
      <Pill text="80 $ DENEMESİ → GERİ ADIM" a={L([15, "tepkisinden"])} x={1410} y={620} bg={D.green} size={34} />
    </AbsoluteFill>
  );
};

export const W2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={92} y={110} words={H(L, [["ŞİRKETLER", [17, "şirketler"]], ["NEDEN", [17, "neden"], D.red], ["ARTIRIYOR?", [17, "artırıyor"]]])} />
      <Price a={L([19, "Spider-Man"])} x={120} y={290} w={820} h={340} label="SPIDER-MAN 2 · YAPIM MALİYETİ" value="~300 MİLYON $" size={96} sub="Sızan iç belgelere göre" />
      <Price a={L([20, "7,2"])} x={980} y={290} w={820} h={340} label="MASRAFI ÇIKARMAK İÇİN" value="7,2 MİLYON KOPYA" size={86} sub="Aynı belgelere göre" />
      <Price a={L([21, "GTA"])} x={420} y={680} w={1080} h={300} label="GTA 6 BÜTÇESİ · AÇIKLANMADI" value="1 – 1,5 MİLYAR $" size={90} sub="Analist tahmini" color={D.purple} />
    </AbsoluteFill>
  );
};

export const W3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={84} y={110} words={H(L, [["AMA", [22, "ama"]], ["BİR", [22, "bir"]], ["İTİRAZ", [22, "itiraz"], D.gold], ["VAR", [22, "var"]]])} />
      <Bars x={260} y={300} w={1100} h={520} max={115} items={[
        { label: "2005'TE 60 $", v: 60, a: L([23, "2005'te"]), txt: "60 $", c: D.blue },
        { label: "2026 DEĞERİ", v: 104, a: L([23, "104"]), txt: "~104 $", c: D.purple },
        { label: "GTA 6", v: 80, a: L([24, "GTA"]), txt: "80 $", c: D.green },
      ]} />
      <Stamp text={"ENFLASYONA GÖRE\nDAHA UCUZ"} at={L([24, "ucuz"])} color={D.green} size={60} rot={-6} style={{ left: 1390, top: 300, whiteSpace: "pre", textAlign: "center" }} />
      <Pill text="PEKİ BİZE NEDEN PAHALI?" a={L([25, "neden"])} x={620} y={920} bg={D.red} size={50} />
    </AbsoluteFill>
  );
};

// =============== 3 KUR VE STEAM ===============
export const T1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={110} y={120} words={H(L, [["KUR", [26, "kur"], D.red]])} />
      <LogoPop id="steam" a={L([27, "Steam"])} x={160} y={300} size={300} />
      <Price a={L([27, "20"])} x={520} y={300} w={940} h={300} label="STEAM · 20 KASIM 2023" value="TL → DOLAR" size={110} />
      <LogoPop id="valve" a={L([28, "Valve"])} x={1500} y={330} size={300} h={110} />
      <Label text="Gerekçe: kurdaki dalgalanma" a={L([28, "dalgalanma"])} x={1480} y={470} w={360} center size={34} color={D.text} weight={800} />
      <Label text="1 DOLAR" a={L([29, "dolar"])} x={160} y={700} size={52} color={D.gold} weight={900} />
      <Price a={L([29, "28,76"])} x={160} y={770} w={700} h={230} label="20 KASIM 2023" value="28,76 TL" size={96} />
      <Arrow a={L([29, "50,47"]) - 4} x={900} y={885} len={160} />
      <Price a={L([29, "50,47"])} x={1100} y={770} w={700} h={230} label="19 KASIM 2026" value="50,47 TL" size={96} color={D.red} />
    </AbsoluteFill>
  );
};

export const T2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={96} y={110} words={H(L, [["ÖRNEK:", [30, "örnek"]], ["ELDEN", [30, "Elden"], D.gold], ["RING", [30, "Ring"], D.gold]])} />
      <Price a={L([30, "999"])} x={100} y={330} w={520} h={320} label="DOLARA GEÇİŞTEN ÖNCE" value="999 TL" size={110} />
      <Arrow a={L([31, "39,99"]) - 6} x={640} y={490} len={90} />
      <Price a={L([31, "39,99"])} x={760} y={330} w={460} h={320} label="TÜRKİYE FİYATI" value="39,99 $" size={110} sub="Hâlâ aynı" />
      <Arrow a={L([32, "2.020"]) - 6} x={1240} y={490} len={90} />
      <Price a={L([32, "2.020"])} x={1360} y={330} w={460} h={320} label="19 KASIM 2026 KURUYLA" value="~2.020 TL" size={100} color={D.red} />
      <Stamp text="2 KATI" at={L([33, "2"])} color={D.red} size={110} rot={-8} style={{ left: 760, top: 730 }} />
    </AbsoluteFill>
  );
};

export const T3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={84} y={110} words={H(L, [["STEAM'DE", [34, "Steam'de"]], ["TÜRKİYE", [34, "Türkiye"]], ["HÂLÂ", [34, "hâlâ"]], ["DAHA", [34, "daha"]], ["UCUZ", [34, "ucuz"], D.green]])} />
      <ColHead a={L([35, "Elden"])} x={200} y={290} w={1520} l="TÜRKİYE" r="AMERİKA" />
      <Row a={L([35, "Elden"])} x={200} y={350} w={1520} name="Elden Ring" l="39,99 $" r="59,99 $" />
      <Row a={L([35, "Baldur's"])} x={200} y={490} w={1520} name="Baldur's Gate 3" l="34,99 $" r="59,99 $" />
      <Row a={L([36, "Red"])} x={200} y={630} w={1520} name="Red Dead Redemption 2" l="59,99 $" r="59,99 $" lc="#FF6B6B" />
      <Pill text="TÜRKİYE FİYATI GİRİLMEMİŞ → AMERİKA FİYATI" a={L([36, "Amerika"])} x={420} y={800} bg={D.red} size={44} />
    </AbsoluteFill>
  );
};

export const T4: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const steps: { t: string; v: string; n: number; a: number; c: string }[] = [
    { t: "2020", v: "459 – 619 TL", n: 619, a: L([38, "459"]), c: D.green },
    { t: "TEMMUZ 2023", v: "1.500 – 2.200 TL", n: 2200, a: L([39, "1.500"]), c: D.gold },
    { t: "HAZİRAN 2025", v: "3.449 TL", n: 3449, a: L([40, "3.449"]), c: D.red },
    { t: "GTA 6", v: "3.999 TL", n: 3999, a: L([40, "GTA"]), c: D.red },
  ];
  // çubuk boyu fiyatla orantılı (aralıkta üst sınır); taban 840
  const bh = (n: number) => Math.round((n / 3999) * 560);
  return (
    <AbsoluteFill>
      <LogoPop id="playstation" a={L([37, "PlayStation"])} x={100} y={110} size={560} h={120} />
      <Label text="YENİ OYUN FİYATI · PS STORE TÜRKİYE" a={L([37, "lira"])} x={700} y={150} size={44} color={D.gold} weight={900} />
      {steps.map((st, i) => (
        <div key={i} style={{ position: "absolute", left: 110 + i * 440, top: 840 - bh(st.n), width: 400, opacity: fadeIn(f, st.a, 8), translate: `0px ${(1 - fadeIn(f, st.a, 10)) * 40}px` }}>
          <div style={{ height: bh(st.n), borderRadius: "16px 16px 0 0", background: st.c, opacity: 0.85 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: -84, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 60, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,0.8)" }}>{st.v}</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: bh(st.n) + 20, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 42, color: D.text, textShadow: "0 4px 14px rgba(0,0,0,0.8)" }}>{st.t}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

export const T5: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={88} y={110} words={H(L, [["GTA", [41, "3.999"]], ["6", [41, "3.999"]], ["İÇİN", [41, "3.999"]], ["DOLAR", [41, "dolar"], D.gold], ["HESABI", [41, "dolar"]]])} />
      <Price a={L([41, "3.999"])} x={160} y={300} w={760} h={340} label="TÜRKİYE · 3.999 TL" value="≈ 79 $" size={140} sub="19 Kasım 2026 kuruyla" />
      <Price a={L([42, "79,99"])} x={1000} y={300} w={760} h={340} label="AMERİKA" value="79,99 $" size={140} />
      <Stamp text="NEREDEYSE AYNI" at={L([43, "neredeyse"])} color={D.red} size={90} rot={-6} style={{ left: 560, top: 720 }} />
    </AbsoluteFill>
  );
};

export const T6: SC = ({ s }) => {
  const L = useLocal(s);
  const max = 30;
  return (
    <AbsoluteFill>
      <Head size={80} y={110} words={H(L, [["TEK", [44, "tek"]], ["ÖLÇÜ:", [44, "ölçüyle"]], ["NET", [45, "net"]], ["ASGARİ", [45, "asgari"], D.gold], ["ÜCRET", [45, "ücreti"], D.gold]])} />
      <Label text="Lira rakamları enflasyonla anlamını kaybediyor" a={L([44, "lira"])} x={160} y={225} size={38} color={D.text} weight={800} />
      <Label text="OYUN FİYATI, NET ASGARİ ÜCRETİN YÜZDE KAÇI?" a={L([45, "asgari"]) + 8} x={160} y={280} size={38} color={D.gold} weight={900} />
      <HBar a={L([46, "27'siydi"])} x={160} y={350} w={1600} v={27} max={max} label="DEMON'S SOULS · 2020" txt="% 27" c={D.red} />
      <HBar a={L([47, "14'ü"])} x={160} y={475} w={1600} v={14} max={max} label="GTA 6 · 2026" txt="% 14" c={D.green} />
      <HBar a={L([48, "9'uydu"])} x={160} y={600} w={1600} v={9} max={max} label="ELDEN RING · 2023" txt="% 9" c={D.gold} />
      <HBar a={L([48, "7'si"])} x={160} y={725} w={1600} v={7} max={max} label="ELDEN RING · 2026" txt="% 7" c={D.green} />
      <Stamp text="PAHALANMADI, HATTA UCUZLADI" at={L([49, "pahalanmadı"])} color={D.green} size={62} rot={-4} style={{ left: 720, top: 880 }} />
    </AbsoluteFill>
  );
};

export const T7: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="2020 → 2026" a={L([50, "2020'den"])} x={0} y={140} w={1920} center size={60} color={D.gold} weight={900} />
      <Price a={L([50, "dolar"])} x={200} y={250} w={700} h={330} label="DOLAR" value="6,6 KAT" size={140} />
      <Price a={L([50, "asgari"])} x={1020} y={250} w={700} h={330} label="NET ASGARİ ÜCRET" value="12 KAT" size={140} color={D.green} />
      <Price a={L([51, "harçlıkla"])} x={360} y={640} w={1200} h={320} label="HARÇLIKLA OYNAYAN İÇİN" value="619 TL → 3.999 TL" size={110} color={D.red} sub="Lira olarak gerçekten ağır" />
    </AbsoluteFill>
  );
};

export const T8: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={88} y={110} words={H(L, [["OYUN", [52, "oyun"]], ["İÇİ", [52, "içi"]], ["PARA", [52, "para"], D.red]])} />
      <LogoPop id="riot" a={L([53, "Riot"])} x={760} y={240} size={400} h={130} />
      <Label text="30 EKİM 2025 · TÜRKİYE" a={L([53, "30"])} x={0} y={400} w={1920} center size={46} color={D.gold} weight={900} />
      <LogoPop id="g_lol" a={L([53, "League"])} x={300} y={480} size={300} h={170} />
      <Price a={L([53, "34"])} x={200} y={680} w={600} h={260} label="RP · ORTALAMA" value="+% 34" size={120} color={D.red} />
      <LogoPop id="g_valorant" a={L([53, "Valorant'ta"])} x={1220} y={480} size={300} h={170} plate="dark" />
      <Price a={L([53, "26"])} x={1120} y={680} w={600} h={260} label="VP · ORTALAMA" value="+% 26" size={120} color={D.red} />
      <Pill text="GEREKÇE: LİRADA DALGALANMA VE ENFLASYON" a={L([54, "gerekçesi"])} x={430} y={970} bg={D.blue} size={40} />
    </AbsoluteFill>
  );
};

// =============== 4 DONANIM ===============
export const D1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Photo src="img/4_veri_merkezi.jpg" a={L([55])} x={120} y={140} w={1040} h={640} pos="50% 50%" />
      <Head size={84} y={160} x={1200} w={700} center={false} words={H(L, [["EN", [55, "en"]], ["SERT", [55, "sert"]], ["ZAM:", [55, "zam"]], ["DONANIM", [55, "donanımda"], D.red]])} />
      <Head size={84} y={460} x={1200} w={700} center={false} words={H(L, [["SEBEP:", [56, "sebebi"]], ["YAPAY", [56, "yapay"], D.blue], ["ZEKÂ", [56, "zekâ"], D.blue]])} />
      <Pill text="FABRİKA KAPASİTESİ SINIRLI" a={L([57, "kapasitesi"])} x={160} y={880} bg={D.purple} size={42} />
      <Pill text="YAPAY ZEKÂ BELLEĞİ: ~3 KAT ÜRETİM ALANI" a={L([58, "3"])} x={760} y={880} bg={D.red} size={42} />
      <Pill text="ÜRETİCİLER YAPAY ZEKÂYA KAYIYOR" a={L([59])} x={160} y={965} bg={D.blue} size={42} />
    </AbsoluteFill>
  );
};

export const D2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="micron" a={L([60])} x={200} y={170} size={600} h={160} />
      <Label text="EN NET ÖRNEK" a={L([60]) + 4} x={200} y={340} w={600} center size={44} color={D.gold} weight={900} />
      <LogoPop id="crucial" a={L([61, "Crucial'ı"])} x={250} y={420} size={500} h={150} />
      <Pill text="~30 YILLIK MARKA KAPANDI" a={L([61, "kapattı"]) + 4} x={240} y={620} bg={D.red} size={48} />
      <Label text="Gerekçe: yapay zekâ veri merkezlerinin talebi" a={L([61, "gerekçe"])} x={200} y={720} w={640} size={38} color={D.text} />
      <LogoPop id="skhynix" a={L([62, "SK"])} x={1080} y={170} size={600} h={200} />
      <Price a={L([62, "2029'a"])} x={1060} y={420} w={680} h={300} label="BELLEK ÜRETİMİ" value="2029'A KADAR SATILDI" size={68} color={D.red} sub="SK hynix'in açıklaması" />
    </AbsoluteFill>
  );
};

export const D3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Photo src="foto/ddr5_masaustu.jpg" a={L([63])} x={80} y={280} w={700} h={470} pos="50% 50%" />
      <Label text="MASAÜSTÜ DDR5 BELLEK" a={L([63]) + 6} x={80} y={770} w={700} center size={44} color={D.text} weight={900} />
      <Label text="AMERİKA · 32 GB DDR5 KİT ORTALAMASI" a={L([64, "32"])} x={820} y={190} size={44} color={D.gold} weight={900} />
      <Bars x={820} y={300} w={900} h={520} max={620} items={[
        { label: "AĞUSTOS 2025", v: 108, a: L([64, "108"]), txt: "108 $", c: D.blue },
        { label: "AĞUSTOS 2026", v: 572, a: L([65, "572"]), txt: "572 $", c: D.red },
      ]} />
      <Pill text="BİR YILDA 5 KATTAN FAZLA" a={L([66, "5"])} x={900} y={930} bg={D.gold} color={D.bg} size={56} />
    </AbsoluteFill>
  );
};

export const D4: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={84} y={110} words={H(L, [["TÜRKİYE'DE", [67, "Türkiye'de"]], ["VERGİLERLE", [67, "vergilerle"]], ["DAHA", [67, "daha"]], ["DA", [67, "da"]], ["YÜKSEK", [67, "yüksek"], D.red]])} />
      <Price a={L([68, "42.823"])} x={120} y={290} w={820} h={360} label="POPÜLER 32 GB DDR5 KİT · 13 KASIM" value="42.823 TL" size={120} sub="≈ 848 dolar" color={D.red} />
      <Price a={L([69, "450"])} x={980} y={290} w={820} h={360} label="AMERİKA · EN UCUZ KİTLER · VERGİSİZ" value="450 – 480 $" size={120} />
      <Pill text="TEK KİT = 1,5 ASGARİ ÜCRETTEN FAZLA" a={L([70, "1,5"])} x={480} y={900} bg={D.purple} size={50} />
    </AbsoluteFill>
  );
};

export const D5: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="nvidia" a={L([71])} x={140} y={150} size={520} h={130} />
      <Label text="EKRAN KARTI BELLEĞİ DE AYNI FABRİKALARDAN" a={L([71, "fabrikalarında"])} x={120} y={310} w={620} center size={34} color={D.text} weight={900} />
      <Label text="RTX 5070 · TÜRKİYE" a={L([72, "RTX"])} x={820} y={140} size={52} color={D.gold} weight={900} />
      <Price a={L([72, "25.649"])} x={820} y={220} w={460} h={280} label="OCAK 2025 · TAVSİYE" value="25.649 TL" size={80} sub="1,16 asgari ücret" />
      <Arrow a={L([73, "61.889"]) - 6} x={1290} y={360} len={60} />
      <Price a={L([73, "61.889"])} x={1380} y={220} w={460} h={280} label="20 KASIM · EN DÜŞÜK" value="61.889 TL" size={80} sub="2,2 asgari ücret" color={D.red} />
      <LogoPop id="msi" a={L([74, "MSI'ın"])} x={140} y={600} size={300} h={110} />
      <Label text="RTX 5060 MODELİ" a={L([74, "RTX"])} x={470} y={625} size={52} color={D.gold} weight={900} />
      <Price a={L([74, "17.899"])} x={120} y={740} w={560} h={250} label="MAYIS 2026 SONU" value="17.899 TL" size={86} />
      <Arrow a={L([74, "32.499"]) - 6} x={700} y={865} len={100} />
      <Price a={L([74, "32.499"])} x={840} y={740} w={560} h={250} label="19 KASIM 2026" value="32.499 TL" size={86} color={D.red} />
      <Pill text="+% 82" a={L([74, "82"])} x={1460} y={820} bg={D.red} size={90} />
    </AbsoluteFill>
  );
};

export const D7: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const g = interpolate(f, [L([76, "42'si"]), L([76, "42'si"]) + 24], [0, 1], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill>
      <Photo src="img/1_masa.jpg" a={L([75])} x={120} y={130} w={700} h={460} pos="50% 50%" />
      <Price a={L([75, "100.900"])} x={900} y={130} w={900} h={460} label="ORTA SEVİYE OYUN PC'Sİ · 20 KASIM" value="~100.900 TL" size={130} sub="Monitör ve klavye hariç" />
      <Pill text="= 3,6 ASGARİ ÜCRET" a={L([76, "3,6"])} x={980} y={620} bg={D.purple} size={52} />
      <div style={{ position: "absolute", left: 120, top: 790, width: 1680, height: 120, borderRadius: 16, background: "rgba(255,255,255,0.14)", overflow: "hidden", opacity: fadeIn(f, L([76, "sepetin"]) - 6, 8) }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${42 * g}%`, background: D.red }} />
        <div style={{ position: "absolute", left: 30, top: 22, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: "#fff", opacity: g }}>RAM · % 42</div>
        <div style={{ position: "absolute", right: 30, top: 22, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: D.text, opacity: g }}>DİĞER PARÇALAR</div>
      </div>
    </AbsoluteFill>
  );
};

export const D8: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={84} y={110} words={H(L, [["KONSOLLAR", [77, "konsollarda"]], ["YAŞLANDIKÇA", [78, "yaşlandıkça"]], ["UCUZLARDI", [78, "ucuzlardı"], D.green]])} />
      <Photo src="foto/ps2.jpg" a={L([79, "PlayStation"])} x={120} y={260} w={640} h={440} pos="50% 50%" />
      <Label text="PLAYSTATION 2 · AMERİKA" a={L([79, "PlayStation"]) + 6} x={120} y={720} w={640} center size={40} color={D.text} weight={900} />
      <Price a={L([79, "299"])} x={840} y={260} w={300} h={230} label="ÇIKIŞ · 2000" value="299 $" size={90} />
      <Price a={L([79, "199'a"])} x={1170} y={260} w={300} h={230} label="2002" value="199 $" size={90} color={D.green} />
      <Price a={L([79, "99", 2])} x={1500} y={260} w={300} h={230} label="2009" value="99 $" size={90} color={D.green} />
      <LogoPop id="ps5" a={L([80])} x={1000} y={560} size={400} h={90} />
      <Pill text="PS5 İSE TERS YÖNDE" a={L([80]) + 4} x={1000} y={680} bg={D.red} size={56} />
    </AbsoluteFill>
  );
};

export const D9: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="AMERİKA · ÇIKIŞ FİYATI → 2026" a={L([81])} x={0} y={120} w={1920} center size={52} color={D.gold} weight={900} />
      <LogoPop id="ps5" a={L([81, "PS5"])} x={160} y={230} size={600} h={120} />
      <Price a={L([81, "399"])} x={120} y={380} w={760} h={250} label="DİJİTAL PS5" value="399 → 599,99 $" size={90} color={D.red} />
      <LogoPop id="xbox" a={L([82, "Xbox"])} x={1180} y={200} size={300} h={170} />
      <Price a={L([82, "499"])} x={1040} y={380} w={760} h={250} label="XBOX SERIES X" value="499 → 799,99 $" size={90} color={D.red} />
      <Quote text="Konsoldaki bellek ve depolama fiyatları 2,5 kattan fazla arttı." who="Microsoft" a={L([83, "bellek"])} x={260} y={680} w={1400} size={50} />
    </AbsoluteFill>
  );
};

export const D10: SC = ({ s }) => {
  const L = useLocal(s);
  const max = 4;
  return (
    <AbsoluteFill>
      <Head size={84} y={110} words={H(L, [["TÜRKİYE'DE", [84, "Türkiye'de"]], ["KONSOL", [84, "konsol"]], ["PAHALANDI", [84, "pahalandı"], D.gold], ["MI?", [84, "mı"]]])} />
      <Label text="FİYAT KAÇ NET ASGARİ ÜCRET EDİYOR?" a={L([85])} x={160} y={240} size={42} color={D.text} weight={900} />
      <HBar a={L([86, "8.299"])} x={160} y={320} w={1200} v={3.57} max={max} label="PS5 · 2020" txt="3,57" c={D.red} />
      <Photo src="img/5_gumruk.jpg" a={L([87, "gümrük"])} x={1420} y={300} w={400} h={270} pos="50% 50%" />
      <Pill text="2020: EK GÜMRÜK VERGİSİ" a={L([87, "gümrük"]) + 4} x={1420} y={590} bg={D.purple} size={34} />
      <HBar a={L([88, "51.299"])} x={160} y={450} w={1200} v={1.83} max={max} label="PS5 SLIM · 2026" txt="1,83" c={D.green} />
      <Pill text="DAHA ULAŞILABİLİR" a={L([89, "ulaşılabilir"])} x={580} y={566} bg={D.green} color={D.bg} size={48} />
      <HBar a={L([90, "49.999"])} x={160} y={690} w={1200} v={2.94} max={max} label="PS5 PRO · 2024" txt="2,94" c={D.gold} />
      <HBar a={L([91, "94.899"])} x={160} y={830} w={1200} v={3.38} max={max} label="PS5 PRO · 2026" txt="3,38" c={D.red} />
    </AbsoluteFill>
  );
};

// =============== 5 ABONELİKLER ===============
export const A1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="gamepass" a={L([92])} x={160} y={130} size={520} h={200} plate="dark" />
      <Label text="GAME PASS ULTIMATE · TÜRKİYE · AYLIK" a={L([93, "Game"])} x={760} y={200} size={46} color={D.gold} weight={900} />
      <Bars x={140} y={420} w={1080} h={420} max={850} items={[
        { label: "ÖNCE", v: 309, a: L([93, "309"]), txt: "309 TL", c: D.green },
        { label: "EKİM 2025", v: 799, a: L([93, "799"]), txt: "799 TL", c: D.red },
        { label: "NİSAN 2026", v: 529, a: L([94, "529"]), txt: "529 TL", c: D.gold },
      ]} />
      <Pill text="XBOX: FAZLA PAHALI OLDU" a={L([95, "pahalı"])} x={1290} y={400} bg={D.blue} size={38} />
      <Price a={L([96, "Call"])} x={1270} y={500} w={580} h={280} label="YENİ CALL OF DUTY" value="İLK GÜN YOK" size={84} color={D.red} sub="~1 yıl sonra geliyor" />
    </AbsoluteFill>
  );
};

export const A2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="psplus" a={L([97])} x={160} y={120} size={700} h={150} />
      <Label text="MAYIS 2026 ZAMMI · 12 AYLIK" a={L([97, "Mayıs"])} x={960} y={170} size={48} color={D.gold} weight={900} />
      <ColHead a={L([98, "Essential"])} x={200} y={320} w={1520} l="ÖNCE" r="SONRA" />
      <Row a={L([98, "Essential"])} x={200} y={380} w={1520} name="Essential" l="2.160 TL" r="2.890 TL" lc={D.text} rc="#FF6B6B" />
      <Row a={L([98, "Extra"])} x={200} y={520} w={1520} name="Extra" l="3.645 TL" r="4.810 TL" lc={D.text} rc="#FF6B6B" />
      <Row a={L([98, "Deluxe"])} x={200} y={660} w={1520} name="Deluxe" l="4.266 TL" r="5.560 TL" lc={D.text} rc="#FF6B6B" />
      <Pill text="TÜRKİYE'DE MEVCUT ABONELER DE ETKİLENDİ" a={L([99, "mevcut"])} x={420} y={840} bg={D.red} size={46} />
    </AbsoluteFill>
  );
};

// =============== 6 NE YAPMALI ===============
export const N0: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Photo src="img/6_birikim.jpg" a={L([100])} x={120} y={140} w={1000} h={680} pos="50% 50%" />
      <Head size={100} y={250} x={1180} w={640} center={false} words={H(L, [["EN", [100, "en"]], ["MANTIKLI", [100, "mantıklı"], D.green], ["NASIL", [100, "nasıl"]], ["OYNARIZ?", [100, "oynarız"]]])} />
      <Pill text="7 ADIM" a={L([101, "tek"])} x={1190} y={720} bg={D.gold} color={D.bg} size={60} />
    </AbsoluteFill>
  );
};

export const N1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Step a={L([102])} n={1} t="İNDİRİMİ BEKLEYİN" />
      <LogoPop id="steam" a={L([103, "Steam'in"])} x={100} y={300} size={200} />
      <Price a={L([104, "26"])} x={340} y={280} w={420} h={260} label="BLACK FRIDAY" value="26 – 30 KASIM" size={58} sub="Yayıncıların indirimleri" />
      <Price a={L([103, "17"])} x={800} y={280} w={520} h={260} label="STEAM KIŞ İNDİRİMİ" value="17 ARALIK – 4 OCAK" size={58} color={D.green} />
      <Price a={L([105, "Bahar"])} x={1360} y={280} w={460} h={260} label="2027" value="BAHAR 18 MART" size={54} sub="Yaz: 24 Haziran" />
      <Pill text="FİYAT GEÇMİŞİNE BAKIN" a={L([106, "geçmişteki"])} x={340} y={640} bg={D.blue} size={52} />
      <Pill text="SATIN ALMA: RESMÎ MAĞAZADAN" a={L([106, "resmî"])} x={960} y={640} bg={D.green} size={52} />
    </AbsoluteFill>
  );
};

export const N2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Step a={L([107])} n={2} t="ABONELİK HESABI" />
      <LogoPop id="gamepass" a={L([108, "Game"])} x={120} y={290} size={420} h={160} plate="dark" />
      <Price a={L([108, "6.348"])} x={600} y={260} w={600} h={300} label="GAME PASS ULTIMATE · 1 YIL" value="6.348 TL" size={110} />
      <Price a={L([109, "1,6"])} x={1240} y={260} w={560} h={300} label="YAKLAŞIK" value="1,6 GTA 6" size={110} color={D.gold} />
      <Pill text="YILDA 2+ TAM FİYATLI OYUN → ABONELİK" a={L([110, "iki"])} x={120} y={640} bg={D.green} size={46} />
      <Pill text="YILDA 1 YA DA DAHA AZ → İNDİRİMDE AL" a={L([111, "bir"])} x={120} y={760} bg={D.blue} size={46} />
      <Pill text="ABONELİK BİTİNCE OYUNLAR DA GİDER" a={L([112, "bitince"])} x={120} y={880} bg={D.red} size={46} />
    </AbsoluteFill>
  );
};

export const N3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Step a={L([113])} n={3} t="PS PLUS: YILLIK ALIN" />
      <Price a={L([114, "7.200"])} x={120} y={270} w={540} h={250} label="EXTRA · HER AY ÖDERSENİZ" value="7.200 TL / YIL" size={70} color={D.red} />
      <Price a={L([114, "4.810"])} x={700} y={270} w={540} h={250} label="EXTRA · YILLIK PAKET" value="4.810 TL" size={86} color={D.green} />
      <Glass x={1280} y={270} w={540} h={420} at={L([115, "Essential"]) - 4} accent={D.gold}>
        <Kampanya a={L([115, "Essential"]) - 4} e={L([115, "Essential"])} x={L([115, "Extra"])} d={L([115, "Deluxe"])} y={L([116, "ilk"])} />
      </Glass>
      <Label text="KONSOL MU BİLGİSAYAR MI?" a={L([117, "konsol"])} x={120} y={600} size={52} color={D.gold} weight={900} />
      <Price a={L([117, "PS5'te"])} x={120} y={690} w={540} h={250} label="PS5 · ÜCRETLİ OYUNDA ÇEVRİMİÇİ" value="PS PLUS ŞART" size={70} color={D.red} />
      <Price a={L([117, "Steam'de"])} x={700} y={690} w={540} h={250} label="STEAM'DE ÇEVRİMİÇİ" value="ABONELİK YOK" size={70} color={D.green} />
    </AbsoluteFill>
  );
};

export const N4: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Step a={L([118])} n={4} t="ÜCRETSİZ OYUNLAR" />
      <LogoPop id="g_cs2" a={L([119, "Counter-Strike"])} x={120} y={290} size={420} h={160} />
      <Price a={L([119, "1,2"])} x={600} y={260} w={700} h={260} label="18 KASIM · GÜNLÜK ZİRVE" value="1,2 MİLYON" size={100} color={D.green} sub="Steam'de oyuncu" />
      <Pill text="PUBG: BATTLEGROUNDS" a={L([120, "PUBG"])} x={120} y={600} bg="#1b2233" color="#F2A900" size={40} />
      <LogoPop id="dota2" a={L([120, "Dota"])} x={640} y={570} size={130} />
      <LogoPop id="apex" a={L([120, "Apex"])} x={820} y={575} size={280} h={120} />
      <LogoPop id="marvelrivals" a={L([120, "Marvel"])} x={1130} y={560} size={330} h={150} />
      <LogoPop id="epic" a={L([121, "Epic"])} x={1560} y={240} size={220} h={240} />
      <Pill text="HER HAFTA ÜCRETSİZ OYUN" a={L([121, "hafta"])} x={1430} y={500} bg={D.blue} size={32} />
      <Pill text="MAĞAZA VE KASA: BÜTÇEYİ SİZ BELİRLEYİN" a={L([122, "bütçenizi"])} x={300} y={820} bg={D.red} size={54} />
    </AbsoluteFill>
  );
};

export const N5: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Step a={L([123])} n={5} t="BULUT OYUN" />
      <LogoPop id="nvidia" a={L([124, "GeForce"])} x={120} y={270} size={480} h={120} />
      <Label text="GEFORCE NOW" a={L([124, "GeForce"]) + 4} x={120} y={400} w={480} center size={56} color="#76B900" weight={900} />
      <Label text="Türkiye'de Turkcell, GAME+ adıyla" a={L([124, "Turkcell"])} x={120} y={480} w={520} size={36} color={D.text} weight={800} />
      <Price a={L([125, "599"])} x={720} y={260} w={520} h={260} label="EN UYGUN PAKET · AYLIK" value="599 TL" size={110} />
      <Price a={L([125, "6.588"])} x={1280} y={260} w={520} h={260} label="YILLIK" value="6.588 TL" size={110} color={D.green} />
      <Pill text="AYDA 100 SAAT SINIRI" a={L([126, "100"])} x={120} y={600} bg={D.gold} color={D.bg} size={42} />
      <Pill text="OYUNLARI AYRICA SATIN ALIYORSUNUZ" a={L([126, "satın"])} x={660} y={600} bg={D.red} size={42} />
      <Pill text="1080P: EN AZ 25 MEGABİT · DÜŞÜK GECİKME" a={L([127, "25"])} x={120} y={700} bg={D.blue} size={42} />
      <Glass x={120} y={810} w={820} h={170} at={L([128, "Xbox'ın"])} accent={D.red}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 28, padding: "0 30px" }}>
          <Img src={staticFile("logo/xbox.png")} style={{ width: 200, height: 110, objectFit: "contain" }} />
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 50, color: D.text, lineHeight: 1.05 }}>BULUT OYUN:<br /><span style={{ color: "#FF6B6B" }}>TÜRKİYE'DE YOK</span></div>
        </div>
      </Glass>
      <Glass x={980} y={810} w={820} h={170} at={L([128, "PlayStation'ın"])} accent={D.red}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 28, padding: "0 30px" }}>
          <Img src={staticFile("logo/playstation.png")} style={{ width: 300, height: 90, objectFit: "contain" }} />
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 50, color: D.text, lineHeight: 1.05 }}>BULUT AKIŞI:<br /><span style={{ color: "#FF6B6B" }}>YOK</span></div>
        </div>
      </Glass>
    </AbsoluteFill>
  );
};

export const N6: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Step a={L([129])} n={6} t="İHTİYAÇ YOKSA ALMAYIN" />
      <LogoPop id="steam" a={L([130, "Steam'in"])} x={1140} y={105} size={110} />
      <Label text="STEAM ANKETİ · EKİM 2026" a={L([130, "Steam'in"]) + 4} x={1270} y={135} size={40} color={D.text} weight={900} />
      <Photo src="foto/gpu3060.jpg" a={L([130, "RTX"])} x={120} y={290} w={620} h={300} pos="50% 50%" />
      <Price a={L([130, "RTX"])} x={780} y={290} w={520} h={300} label="EN YAYGIN KARTLARDAN" value="RTX 3060" size={100} sub="Hâlâ listenin başında" />
      <Price a={L([130, "yarısı"])} x={1340} y={290} w={460} h={300} label="OYUNCULARIN YARISI" value="1080P" size={110} color={D.green} />
      <LogoPop id="g_lol" a={L([131, "League"])} x={160} y={650} size={260} h={140} />
      <LogoPop id="g_valorant" a={L([131, "Valorant"])} x={470} y={650} size={260} h={140} plate="dark" />
      <LogoPop id="g_cs2" a={L([131, "Counter-Strike"])} x={780} y={650} size={260} h={140} />
      <Pill text="YENİ NESİL KART ŞART DEĞİL" a={L([131, "şart"])} x={1100} y={680} bg={D.green} size={48} />
      <Pill text="AYARLARI BİRAZ DÜŞÜRÜN, DEVAM EDİN" a={L([132, "ayarları"])} x={160} y={870} bg={D.blue} size={48} />
    </AbsoluteFill>
  );
};

export const N7: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={84} y={110} words={H(L, [["BEKLEMEK", [133, "beklemenin"]], ["UCUZLATMAYABİLİR", [133, "düşüreceğini"], D.red]])} />
      <LogoPop id="micron" a={L([134, "Micron"])} x={140} y={270} size={520} h={110} />
      <Price a={L([134, "2027"])} x={140} y={400} w={520} h={250} label="MICRON" value="2027–28: DAHA SIKI" size={60} color={D.red} sub="2026'dan da sıkı" />
      <LogoPop id="skhynix" a={L([134, "SK"])} x={760} y={250} size={400} h={140} plate="dark" />
      <Price a={L([134, "2029'a"])} x={700} y={400} w={520} h={250} label="SK HYNIX" value="2029'A KADAR SATILDI" size={56} color={D.red} />
      <LogoPop id="samsung" a={L([134, "Samsung"])} x={1290} y={290} size={500} h={80} />
      <Price a={L([134, "Samsung"]) + 8} x={1260} y={400} w={520} h={250} label="SAMSUNG" value="2027'NİN İÇİNE KADAR" size={56} color={D.red} />
      <Pill text="ŞİRKET TAHMİNİ · ÜÇÜ DE AYNI YÖNDE" a={L([135, "tahmini"])} x={140} y={690} bg={D.purple} size={42} />
      <Pill text="İKİNCİ EL: FATURALI ÜRÜN, GARANTİYİ KİM VERİYOR?" a={L([136, "ikinci"])} x={140} y={800} bg={D.blue} size={42} />
      <Pill text="YENİ ÜRÜN: YASAL GARANTİ EN AZ 2 YIL" a={L([137, "garanti"])} x={140} y={910} bg={D.green} size={42} />
    </AbsoluteFill>
  );
};

export const N8: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Step a={L([138])} n={7} t="YAPMAYIN" />
      <Glass x={100} y={280} w={560} h={560} at={L([139, "VPN"])} accent={D.red}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 40, textAlign: "center" }}>
          <Img src={staticFile("logo/steam.png")} style={{ width: 150, height: 150, objectFit: "contain" }} />
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: "#FF6B6B", marginTop: 20 }}>VPN İLE BÖLGE</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 32, color: D.text, marginTop: 14, padding: "0 30px" }}>Kullanıcı sözleşmesinde açıkça yasak</div>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 44, color: D.gold, marginTop: 18 }}>HESAP KAPATILABİLİR</div>
        </div>
      </Glass>
      <X a={L([139, "kapatılabilir"])} x={545} y={300} size={95} />
      <Glass x={680} y={280} w={560} h={560} at={L([140, "anahtar"])} accent={D.red}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 40, textAlign: "center" }}>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 58, color: "#fff", lineHeight: 1.05, padding: "0 110px" }}>UCUZ ANAHTAR SİTELERİ</div>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: "#FF6B6B", marginTop: 16 }}>RİSKLİ</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 32, color: D.text, marginTop: 14, padding: "0 30px" }}>Çalıntı kartla alınan anahtar iptal edilebilir</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 18 }}>
            <Img src={staticFile("logo/ubisoft.png")} style={{ width: 56, height: 56, objectFit: "contain" }} />
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: D.gold }}>2015: UBISOFT İPTAL ETTİ</div>
          </div>
        </div>
      </Glass>
      <X a={L([141, "iptal"])} x={1125} y={300} size={95} />
      <Glass x={1260} y={280} w={560} h={560} at={L([142, "GTA"])} accent={D.red}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 70, textAlign: "center" }}>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 90, color: "#fff" }}>GTA 6 PC</div>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: "#FF6B6B", marginTop: 20 }}>SÜRÜMÜ YOK</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 32, color: D.text, marginTop: 14, padding: "0 30px" }}>İnternetteki indirme dosyaları sahte</div>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 44, color: D.gold, marginTop: 18 }}>ZARARLI YAZILIM ÇIKTI</div>
        </div>
      </Glass>
      <X a={L([143, "zararlı"])} x={1705} y={300} size={95} />
    </AbsoluteFill>
  );
};

// =============== 7 TOPARLAYALIM ===============
export const Z1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={96} y={110} words={H(L, [["TOPARLAYALIM", [144, "toparlayalım"], D.gold]])} />
      <Price a={L([145, "asgari"])} x={80} y={280} w={560} h={480} label="ASGARİ ÜCRETLE" value="OYUN + STANDART KONSOL PAHALANMADI" size={58} color={D.green} sub="2020'ye göre" />
      <Price a={L([146, "lirayla"])} x={680} y={280} w={560} h={480} label="LİRAYLA" value="ÇOK DAHA PAHALI" size={66} color={D.gold} sub="Maaşı, harçlığı artmayana" />
      <Price a={L([147, "patlama"])} x={1280} y={280} w={560} h={480} label="GERÇEK PATLAMA" value="BELLEK, EKRAN KARTI, PC" size={64} color={D.red} sub="Sebep: yapay zekâ" />
    </AbsoluteFill>
  );
};

export const Z2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={92} y={150} words={H(L, [["ESKİDEN:", [148, "eskiden"]], ["ÇIKAR", [148, "çıkar"]], ["ÇIKMAZ", [148, "çıkmaz"]], ["AL", [148, "almak"]]])} />
      <Head size={110} y={300} words={H(L, [["ŞİMDİ:", [148, "şimdi"]], ["BEKLEMEK", [148, "beklemek"], D.green], ["AKILLICA", [148, "akıllıca"]]])} />
      <Pill text="İNDİRİM TAKVİMİ" a={L([149, "indirim"])} x={180} y={600} bg={D.blue} size={56} />
      <Pill text="YILLIK ABONELİK" a={L([149, "yıllık"])} x={760} y={600} bg={D.purple} size={56} />
      <Pill text="ELDEKİ DONANIM" a={L([149, "donanımı"])} x={1320} y={600} bg={D.green} size={56} />
      <Masc pose="gosterme" a={L([148, "bence"])} x={1500} y={720} size={340} />
    </AbsoluteFill>
  );
};

export const Z3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={80} y={170} x={100} w={1300} center={false} words={H(L, [["EN", [151, "en"]], ["SON", [151, "son"]], ["HANGİ", [151, "hangi"]], ["OYUNU", [151, "oyunu"]], ["TAM", [151, "tam"], D.red], ["FİYATA", [151, "fiyata"], D.red], ["ALDINIZ?", [151, "aldınız"]]])} />
      <Head size={80} y={380} x={100} w={1300} center={false} words={H(L, [["YOKSA", [151, "yoksa"]], ["HEP", [151, "hep"]], ["İNDİRİMİ", [151, "indirimi"], D.green], ["Mİ", [151, "mi"]], ["BEKLİYORSUNUZ?", [151, "bekliyorsunuz"]]])} />
      <Pill text="SÖZ SİZDE" a={L([150, "söz"])} x={110} y={620} bg={D.blue} size={60} />
      <Pill text="ABONE OL · BEĞEN" a={L([152, "abone"])} x={110} y={760} bg={D.red} size={60} />
      <Masc pose="selam" a={L([151])} x={1360} y={300} size={520} />
    </AbsoluteFill>
  );
};
