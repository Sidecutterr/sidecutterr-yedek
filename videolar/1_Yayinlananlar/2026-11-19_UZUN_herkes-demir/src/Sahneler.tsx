// LoL 2027: herkes Demir IV — sahneler (2026-11-19). Satır numaraları metin.txt sırası (0'dan).
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COND, SANS, Chip, Flag, Icon, Stamp, clamp, fadeIn, pulse, sp } from "./kit2";
import { Anc, Big, D, Glass, Head, HW, Label, LogoPop, Masc, Pill, Quote, useLocal } from "./ui";

type SC = React.FC<{ s: number }>;
type RK = "iron" | "bronze" | "silver" | "gold" | "platinum" | "emerald" | "diamond" | "master" | "grandmaster" | "challenger";
const TR: Record<RK, string> = { iron: "DEMİR", bronze: "BRONZ", silver: "GÜMÜŞ", gold: "ALTIN", platinum: "PLATİN", emerald: "ZÜMRÜT", diamond: "ELMAS", master: "USTA", grandmaster: "BÜYÜK USTA", challenger: "ŞAMPİYON" };

// kelime listesi → başlık; [metin, çapa, vurgu rengi?]
const H = (L: (a: Anc) => number, ws: [string, Anc, string?][]): HW[] => ws.map(([t, a, hi]) => ({ t, a: L(a), hi }));

// Lig amblemi: yaylanarak girer; `to` verilirse o karede Demir'e döner (çapraz solma + küçük sarsıntı).
const Emblem: React.FC<{ id: RK; a: number; x: number; y: number; w: number; to?: number; label?: string; labelColor?: string; dim?: number }> = ({ id, a, x, y, w, to, label, labelColor = D.text, dim = 0 }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 12, 170);
  const m = to !== undefined ? interpolate(f, [to, to + 12], [0, 1], clamp) : 0;
  const drop = to !== undefined ? interpolate(sp(f, to, 9, 200), [0, 1], [0, 1]) : 0;
  const lab = m > 0.5 ? "DEMİR IV" : label;
  return (
    <div data-qa-model={`${TR[id]} amblemi`} style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.8, opacity: Math.min(1, s * 2) * (1 - dim), scale: `${interpolate(s, [0, 1], [0.4, 1]) * pulse(f, (to ?? -99) + 6, 0.12)}`, translate: `0px ${drop * 0}px` }}>
      <Img src={staticFile(`rank/${id}.png`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", opacity: 1 - m, filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.6))" }} />
      {to !== undefined && <Img src={staticFile("rank/iron.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", opacity: m, filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.6))" }} />}
      {lab && (
        <div style={{ position: "absolute", left: -40, right: -40, top: w * 0.8 + 6, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: Math.max(30, w * 0.17), color: m > 0.5 ? "#C9C9C9" : labelColor, textShadow: "0 4px 14px rgba(0,0,0,0.9)" }}>{lab}</div>
      )}
    </div>
  );
};

// Ortada kısa başlık kartı (koyu cam)
const Card: React.FC<{ a: number; x: number; y: number; w: number; h: number; title: string; sub?: string; color?: string; size?: number; subSize?: number }> = ({ a, x, y, w, h, title, sub, color = D.gold, size = 64, subSize = 34 }) => {
  const tc = color === D.red ? "#FF6B6B" : color === D.blue ? "#9CC2FF" : color;
  return (
  <Glass x={x} y={y} w={w} h={h} at={a} accent={color}>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 24px", textAlign: "center" }}>
      <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color: tc, lineHeight: 1.02 }}>{title}</div>
      {sub && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: subSize, color: D.text, marginTop: 12, lineHeight: 1.2 }}>{sub}</div>}
    </div>
  </Glass>
  );
};

// Splash çerçevesi (Data Dragon)
const Splash: React.FC<{ id: string; a: number; x: number; y: number; w: number; h: number; name?: string; pos?: string; accent?: string }> = ({ id, a, x, y, w, h, name, pos = "50% 30%", accent = D.gold }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 14, 130);
  return (
    <div data-qa-model={name ?? id} style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 18, overflow: "hidden", border: `3px solid ${accent}`, boxShadow: "0 20px 50px rgba(0,0,0,0.55)", opacity: Math.min(1, s * 1.8), scale: `${interpolate(s, [0, 1], [0.85, 1])}` }}>
      <Img src={staticFile(`splash/${id}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: `${1.05 + Math.max(0, f - a) * 0.0003}` }} />
      {name && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "26px 10px 8px", background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 100%)", textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: Math.min(40, w / 9), color: "#fff" }}>{name}</div>
      )}
    </div>
  );
};


// Sosyal medya rozeti (kullanıcı 19 Kas: site adı geçmez, "sosyal medyada" denir): marka yok, sohbet balonu + kalp.
const Sosyal: React.FC<{ a: number; x: number; y: number; w?: number }> = ({ a, x, y, w = 300 }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 11, 180);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.32, opacity: Math.min(1, s * 2), scale: `${interpolate(s, [0, 1], [0.5, 1])}`, display: "flex", alignItems: "center", justifyContent: "center", gap: w * 0.04,
      background: "rgba(12,20,40,0.88)", border: `3px solid ${D.blue}`, borderRadius: w * 0.06, boxShadow: "0 12px 30px rgba(0,0,0,0.5)" }}>
      <svg width={w * 0.22} height={w * 0.22} viewBox="0 0 100 100"><path d="M14 20h72v46H44L26 82V66H14z" fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round" /><path d="M50 54c-10-7-16-12-16-18a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 6-6 11-16 18z" fill={D.red} /></svg>
      <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: w * 0.115, color: "#fff", whiteSpace: "nowrap" }}>SOSYAL MEDYA</div>
    </div>
  );
};

// Sosyal medya alıntısı (kart)
const RQ: React.FC<{ text: string; who: string; a: number; x: number; y: number; w: number; size?: number; accent?: string; hiz?: number }> = (p) => <Quote {...p} who={p.who} accent={p.accent ?? D.blue} solid />;

// Basit ok
const Arrow: React.FC<{ a: number; x: number; y: number; len: number; color?: string; rot?: number }> = ({ a, x, y, len, color = D.gold, rot = 0 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 12], [0, 1], clamp);
  if (p <= 0) return null;
  return (
    <svg width={len + 40} height={60} style={{ position: "absolute", left: x, top: y - 30, rotate: `${rot}deg`, transformOrigin: "0 30px", overflow: "visible" }}>
      <path d={`M0 30 H${len * p}`} stroke={color} strokeWidth={10} strokeLinecap="round" />
      {p > 0.9 && <path d={`M${len - 26} 8 L${len + 6} 30 L${len - 26} 52`} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
};

// LP çubuğu: Demir IV'ten hedefe dolar
const Climb: React.FC<{ a: number; ranks: RK[]; x: number; y: number; w: number; step: number }> = ({ a, ranks, x, y, w, step }) => {
  const f = useCurrentFrame();
  const gap = w / (ranks.length - 1);
  const prog = interpolate(f, [a, a + step * (ranks.length - 1)], [0, ranks.length - 1], clamp);
  return (
    <>
      <div style={{ position: "absolute", left: x, top: y + 120, width: w, height: 16, borderRadius: 8, background: "rgba(255,255,255,0.35)", opacity: fadeIn(f, a - 8, 10) }} />
      <div style={{ position: "absolute", left: x, top: y + 120, width: gap * prog, height: 16, borderRadius: 8, background: D.green, boxShadow: "0 0 24px rgba(60,203,127,0.6)" }} />
      {ranks.map((r, i) => (
        <React.Fragment key={r}>
          <Emblem id={r} a={a + i * step - 8} x={x + i * gap - 120} y={y - 150} w={240} label={i === 0 ? "DEMİR IV" : TR[r]} dim={prog + 0.2 < i ? 0.55 : 0} />
          {i > 0 && f >= a + i * step - 10 && <Pill text="+ BÜYÜK LP" a={a + i * step - 10} x={x + (i - 0.5) * gap - 100} y={y + 160} bg={D.green} size={34} />}
        </React.Fragment>
      ))}
    </>
  );
};

// ---------------- 1 GİRİŞ ----------------
export const K1: SC = ({ s }) => {
  const L = useLocal(s);
  const drop = L([2, "alta"]);
  const ranks: RK[] = ["gold", "platinum", "emerald", "diamond", "master", "challenger"];
  const ats = [L([1, "Altın"]), L([1, "Altın"]) + 4, L([1, "Elmas"]) - 4, L([1, "Elmas"]), L([1, "Şampiyon"]) - 4, L([1, "Şampiyon"])];
  return (
    <AbsoluteFill>
      <Head y={110} size={104} words={H(L, [["OCAK'TA", [0]], ["HERKES", [0, "herkes"]], ["DEMİR IV", [0, "Demir"], D.red]])} />
      {ranks.map((r, i) => (
        <Emblem key={r} id={r} a={ats[i]} x={140 + i * 280} y={420} w={240} label={TR[r]} labelColor={D.gold} to={drop + i * 3} />
      ))}
    </AbsoluteFill>
  );
};

export const K2: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Emblem id="iron" a={L([3])} x={760} y={150} w={400} />
      <Head y={520} size={92} words={H(L, [["KORKUNÇ", [3, "korkunç"]], ["MU?", [3, "değil"]]])} />
      <Stamp text="AMA KİMSE DÜŞMÜYOR" at={L([4, "kimse"])} color={D.green} size={78} rot={-6} style={{ left: 560, top: 660, mixBlendMode: "normal", background: "rgba(8,13,28,0.85)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", justifyContent: "center", gap: 40 }}>
        {[["NASIL?", [5, "nasıl"]], ["NEDEN?", [5, "neden"]], ["NEYE DİKKAT?", [5, "dikkat"]]].map(([t, a], i) => (
          <div key={i} style={{ opacity: fadeIn(f, L(a as Anc), 8) }}><Chip bg={D.red} size={48}>{t as string}</Chip></div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const K3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Masc pose="selam" a={L([7])} x={260} y={250} size={560} />
      <Head x={840} w={980} center={false} y={360} size={120} words={H(L, [["BEN", [7, "Ben"]], ["FURKAN", [7, "Furkan"], D.red]])} />
      <Label text="Kanalıma hoş geldiniz" a={L([7, "hoş"])} x={850} y={520} size={64} color="#fff" weight={900} />
    </AbsoluteFill>
  );
};

// ---------------- 2 RIOT NE DEDİ ----------------
export const R1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="riot" a={L([8, "Riot"])} x={660} y={150} size={600} h={90} />
      <Card a={L([9, "16"])} x={330} y={330} w={1260} h={230} title="16 KASIM 2026" sub="2027 · 1. Sezon geliştirici güncellemesi (video)" size={96} />
      <Pill text="DERECELİ HÜCUMU" a={L([10, "Dereceli"])} x={560} y={650} bg={D.red} size={100} rot={-3} />
      <Label text="Dereceli için yeni bir deneme" a={L([10, "deneme"]) - 4} x={0} w={1920} center y={830} size={48} color="#fff" weight={800} />
    </AbsoluteFill>
  );
};

export const R2: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Glass x={120} y={170} w={540} h={620} at={L([11])} accent="#9aa3ad">
        <div style={{ position: "absolute", top: 34, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: D.text }}>GÖRÜNEN DERECE</div>
        <div style={{ position: "absolute", top: 220, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontWeight: 900, fontSize: 200, color: "#9aa3ad", opacity: 1 - fadeIn(f, L([11, "Demir"]) - 4, 6) }}>?</div>
        <Emblem id="iron" a={L([11, "Demir"])} x={100} y={170} w={340} label="DEMİR IV" />
      </Glass>
      <Glass x={690} y={170} w={540} h={620} at={L([12, "MMR"])} accent={D.green}>
        <div style={{ position: "absolute", top: 34, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: D.text }}>MMR</div>
        <div style={{ position: "absolute", top: 200, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <svg width={220} height={220} viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke={D.green} strokeWidth="7" /><path d="M28 52 L44 68 L74 36" fill="none" stroke={D.green} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={80} strokeDashoffset={80 * (1 - interpolate(f, [L([12, "aynı"]), L([12, "aynı"]) + 12], [0, 1], clamp))} /></svg>
        </div>
        <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 72, color: D.green, opacity: fadeIn(f, L([12, "aynı"])) }}>AYNI KALIYOR</div>
      </Glass>
      <Glass x={1260} y={170} w={540} h={620} at={L([13, "LP"]) - 4} accent={D.gold}>
        <div style={{ position: "absolute", top: 34, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: D.text }}>LP KAZANCI</div>
        <div style={{ position: "absolute", top: 210, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 210, color: D.gold, lineHeight: 1, scale: `${pulse(f, L([13, "büyük"]), 0.15)}` }}>+LP</div>
        <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: D.gold, opacity: fadeIn(f, L([13, "büyük"])) }}>ÇOK BÜYÜK</div>
      </Glass>
      <Label text="Herkes Demir IV'ten birlikte tırmanacak" a={L([13, "birlikte"])} x={0} w={1920} center y={850} size={50} color="#fff" weight={800} />
    </AbsoluteFill>
  );
};

export const R3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Quote text="Demir IV'te uzun kalmayacaksınız, tabii gerçekten Demir IV değilseniz." who="Riot geliştiricileri, 16 Kasım" a={L([14, "Demir"])} x={160} y={250} w={1150} size={64} />
      <Masc pose="gulme" a={L([14]) + 4} x={1340} y={330} size={500} />
    </AbsoluteFill>
  );
};

export const R4: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const p = interpolate(f, [L([16, "dönem"]) - 10, L([16, "dönem"]) + 20], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Head y={140} size={84} words={H(L, [["SONSUZA", [15]], ["KADAR", [15, "sonsuza"]], ["DEĞİL", [15, "değil"], D.red]])} />
      <div style={{ position: "absolute", left: 560, top: 520, width: 840 * p, height: 14, borderRadius: 7, background: D.gold }} />
      <Card a={L([16, "Riot"])} x={100} y={400} w={460} h={250} title="OCAK" sub="Dereceli Hücumu" />
      <Card a={L([16, "New"])} x={1400} y={400} w={400} h={250} title="NEW DAWN" sub="Tarihi açıklanmadı" color={D.blue} size={58} subSize={30} />
      <Label text="Bu dönem için bir deneme" a={L([16, "dönem"])} x={560} w={800} center y={590} size={46} color="#fff" weight={800} />
      <Pill text="NEW DAWN AYRI BİR KONU" a={L([17, "ayrı"])} x={620} y={760} bg={D.blue} size={52} />
    </AbsoluteFill>
  );
};

// ---------------- 3 MMR VE LP ----------------
export const M1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Glass x={230} y={250} w={1460} h={480} at={L([18])} />
      <Head y={300} size={200} words={H(L, [["MMR", [18, "MMR"], D.green], ["≠", [18, "ile"]], ["LP", [18, "LP"], D.gold]])} />
      <Label text="Bunu anlamadan haber korkutucu duruyor" a={L([19])} x={0} w={1920} center y={600} size={56} color="#fff" weight={800} />
    </AbsoluteFill>
  );
};

export const M2: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const reset = L([20, "sıfırladılar"]);
  const grades = ["Matematik", "Fizik", "Tarih", "Edebiyat"];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 160, top: 170, width: 700, height: 660, rotate: "-3deg", opacity: fadeIn(f, L([20]), 10), background: "#F6EEDD", borderRadius: 10, boxShadow: "0 24px 60px rgba(0,0,0,0.5)", padding: 40, boxSizing: "border-box" }}>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 80, color: "#1B2433" }}>KARNE</div>
        {grades.map((g, i) => (
          <div key={g} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", lineHeight: 1.2, fontFamily: SANS, fontWeight: 800, fontSize: 44, color: "#1B2433", marginTop: 26, borderBottom: "2px solid #c9b98f" }}>
            <span>{g}</span><span style={{ color: f > reset + 4 ? D.red : "#1B2433" }}>{f > reset + 4 ? "0" : ["5", "4", "5", "4"][i]}</span>
          </div>
        ))}
        <Stamp text="SIFIRLANDI" at={reset} size={84} style={{ left: 120, top: 480 }} />
      </div>
      <Glass x={1000} y={200} w={760} h={600} at={L([20, "bilgisi"]) - 6} accent={D.green}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
          <svg width={240} height={220} viewBox="0 0 110 100"><path d="M34 96V78C20 72 12 60 12 44 12 22 30 6 54 6c22 0 40 16 40 36 0 6-2 10 4 18l-8 4v10c0 6-4 10-10 10H70v12" fill="none" stroke={D.green} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" /><circle cx="52" cy="40" r="15" fill="none" stroke={D.gold} strokeWidth="5" /><path d="M46 60h12M48 67h8" stroke={D.gold} strokeWidth="5" strokeLinecap="round" /></svg>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 68, color: D.green }}>KAFADAKİ BİLGİ YERİNDE</div>
        </div>
      </Glass>
      <Pill text="NOT = LP + ROZET" a={L([21, "LP"])} x={240} y={880} bg={D.red} size={54} />
      <Pill text="BİLGİ = MMR" a={L([21, "kafanızdaki"])} x={1150} y={880} bg={D.green} size={54} />
    </AbsoluteFill>
  );
};

export const M3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Glass x={460} y={170} w={1000} h={520} at={L([22])} accent={D.green}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
          <svg width={170} height={170} viewBox="0 0 100 100"><rect x="22" y="44" width="56" height="44" rx="8" fill="none" stroke={D.gold} strokeWidth="7" /><path d="M34 44V32a16 16 0 0 1 32 0v12" fill="none" stroke={D.gold} strokeWidth="7" /></svg>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 110, color: D.text }}>MMR</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 46, color: D.text }}>Gerçek seviyeniz için gizli bir puan</div>
        </div>
      </Glass>
      <Pill text="EŞLEŞMEYİ BU PUAN BELİRLER" a={L([23, "puan"]) - 4} x={520} y={760} bg={D.green} size={62} />
    </AbsoluteFill>
  );
};

export const M4: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const lob = L([25, "Demir"]);
  const real: RK[] = ["gold", "gold", "gold", "gold", "gold"];
  return (
    <AbsoluteFill>
      <LogoPop id="riot" a={L([24])} x={760} y={420} size={400} h={60} />
      <Emblem id="master" a={L([24, "Usta"])} x={220} y={150} w={230} label="USTA" />
      <div style={{ position: "absolute", left: 470, top: 210, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 90, color: D.gold, opacity: fadeIn(f, L([24, "Usta", 1])) }}>VS</div>
      <Emblem id="master" a={L([24, "Usta", 1])} x={600} y={150} w={230} label="USTA" />
      <Emblem id="gold" a={L([24, "Altınlar"])} x={1090} y={150} w={230} label="ALTIN" />
      <div style={{ position: "absolute", left: 1340, top: 210, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 90, color: D.gold, opacity: fadeIn(f, L([24, "Altınlarla"])) }}>VS</div>
      <Emblem id="gold" a={L([24, "Altınlarla"])} x={1470} y={150} w={230} label="ALTIN" />
      {real.map((r, i) => (
        <Glass key={i} x={170 + i * 320} y={560} w={290} h={330} at={lob + i * 3} accent="#9aa3ad">
          <Img src={staticFile("rank/iron.png")} style={{ position: "absolute", left: 45, top: 24, width: 200, height: 140, objectFit: "contain" }} />
          <div style={{ position: "absolute", top: 172, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: "#d0d0d0" }}>ROZET: DEMİR IV</div>
          <div style={{ position: "absolute", top: 232, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: D.gold, opacity: fadeIn(f, L([26, "seviyenizden"]) + i * 3) }}>GERÇEK: {TR[r]}</div>
        </Glass>
      ))}
    </AbsoluteFill>
  );
};

export const M5: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head y={130} size={84} words={H(L, [["ESKİ", [27, "eski"]], ["YERİNİZE", [27, "yerinize"]], ["NASIL", [27, "nasıl"]], ["DÖNECEKSİNİZ?", [27, "döneceksiniz"], D.red]])} />
      <Label text="Riot hesabı açıklamadı · bugünkü kural:" a={L([28])} x={0} w={1920} center y={270} size={44} color="#fff" weight={800} />
      <Card a={L([28, "kural"]) - 4} x={160} y={380} w={620} h={300} title="MMR > ROZET" sub="Riot destek sayfası" color={D.green} size={96} />
      <Arrow a={L([29, "kazandığınızda"]) - 6} x={810} y={530} len={170} color={D.green} />
      <Card a={L([29, "kazandığınızda"])} x={1030} y={360} w={720} h={160} title="KAZANINCA: DAHA ÇOK LP" color={D.green} size={58} />
      <Card a={L([29, "kaybettiğinizde"])} x={1030} y={540} w={720} h={160} title="KAYBEDİNCE: DAHA AZ LP" color={D.gold} size={58} />
      <Pill text="SİSTEM SİZİ GERÇEK YERİNİZE İTER" a={L([30, "itmeye"]) - 6} x={575} y={760} bg={D.blue} size={56} />
      <Label text="Ocak'ta muhtemelen herkes için aynı anda" a={L([31, "muhtemelen"])} x={0} w={1920} center y={900} size={48} color={D.gold} weight={900} />
    </AbsoluteFill>
  );
};

export const M6: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head y={110} size={80} words={H(L, [["DİYELİM", [32, "Diyelim"]], ["ALTIN", [32, "Altın"], D.gold], ["OYUNCUSUSUNUZ", [32, "oyuncususunuz"]]])} />
      <Climb a={L([33, "başlıyorsunuz"])} ranks={["iron", "bronze", "silver", "gold"]} x={300} y={420} w={1320} step={Math.max(18, Math.round((L([34]) - L([33, "başlıyorsunuz"])) / 3))} />
      <Label text="Riot: orada uzun kalmıyorsunuz" a={L([34])} x={0} w={1920} center y={730} size={52} color="#fff" weight={900} />
      <Stamp text="KAÇ MAÇ? KAÇ LP? · AÇIKLANMADI" at={L([35, "açıklamadı"]) - 4} color={D.red} size={60} rot={-4} style={{ left: 440, top: 840, mixBlendMode: "normal", background: "rgba(8,13,28,0.85)" }} />
    </AbsoluteFill>
  );
};

// ---------------- 4 DEMİR'İN HİKÂYESİ ----------------
export const D1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head y={130} size={84} words={H(L, [["BU", [36, "Bu"]], ["İŞİN", [36, "haberi"]], ["KOMİK", [36, "komik"], D.gold], ["YANI", [36, "ayrıntı"]]])} />
      <Pill text="MART 2026" a={L([37, "Mart"])} x={160} y={330} bg={D.red} size={70} />
      <Label text="Riot: Demir ligi fazla kalabalık" a={L([37, "kalabalık"]) - 6} x={160} y={460} size={52} color="#fff" weight={900} />
      <Emblem id="iron" a={L([37, "Demir"])} x={1180} y={280} w={460} />
      <Big from={0} to={14} a={L([38, "yüzde"])} x={160} y={560} size={260} color={D.gold} fmt={(n) => `%${n}`} />
      <Label text="Dünya genelinde oyuncuların yaklaşık %14'ü Demir'deydi" a={L([38, "Demir"])} x={180} y={840} size={48} color="#fff" weight={800} />
    </AbsoluteFill>
  );
};

export const D2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head y={130} size={76} words={H(L, [["EŞLEŞME", [39]], ["TABLOSU", [39, "eşleşme"]], ["DEĞİŞTİ", [39, "değiştirdi"], D.red]])} />
      <Emblem id="iron" a={L([39, "deneyimli"])} x={260} y={300} w={300} label="DEMİR" />
      <Arrow a={L([39, "Bronz"]) - 4} x={600} y={420} len={260} />
      <Emblem id="bronze" a={L([39, "Bronz"])} x={900} y={300} w={300} label="BRONZ" />
      <Emblem id="diamond" a={L([39, "Elmas"])} x={260} y={640} w={300} label="ÜST ELMAS" />
      <Arrow a={L([39, "Usta"]) - 4} x={600} y={760} len={260} />
      <Emblem id="master" a={L([39, "Usta"])} x={900} y={640} w={300} label="USTA" />
      <Masc pose="gosterme" a={L([39, "deneyimli"])} x={1360} y={380} size={480} flip />
    </AbsoluteFill>
  );
};

export const D3: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const a1 = L([40]) + 12;
  const bars = [{ t: "MART 2026", v: 14, a: a1 - 12, c: "#9aa3ad", txt: "%14" }, { t: "AĞUSTOS 2026", v: 3.4, a: L([40, "Ağustos"]), c: D.green, txt: "%3,4" }];
  return (
    <AbsoluteFill>
      <Head y={120} size={72} words={H(L, [["DEMİR'DEKİ", [40, "Demir'deki"]], ["OYUNCU", [40, "oyuncu"]], ["ORANI", [40, "oranı"], D.gold]])} />
      {bars.map((b, i) => {
        const g = interpolate(f, [b.a, b.a + 24], [0, 1], clamp);
        const h = (b.v / 14) * 450 * g;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 520 + i * 520, top: 830 - h, width: 300, height: h, borderRadius: "14px 14px 0 0", background: b.c }} />
            <div style={{ position: "absolute", left: 470 + i * 520, width: 400, top: 830 - h - 110, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 96, color: D.text, opacity: g }}>{b.txt}</div>
            <div style={{ position: "absolute", left: 470 + i * 520, width: 400, top: 850, textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 40, color: "#fff", opacity: fadeIn(f, b.a) }}>{b.t}</div>
          </React.Fragment>
        );
      })}
      <Label text="Mart: Riot · Ağustos: bağımsız istatistik (tüm bölgeler)" a={L([40, "Ağustos"])} x={0} w={1920} center y={940} size={34} color={D.text} />
      <Pill text="RIOT DEMİR'İ KÜÇÜLTTÜ" a={L([41, "küçültmek"]) - 6} x={1250} y={260} bg={D.blue} size={48} />
    </AbsoluteFill>
  );
};

export const D4: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="Ocak'ta, bugün Demir'de OLMAYAN kesim" a={L([42])} x={0} w={1920} center y={140} size={56} color="#fff" weight={900} />
      <Big from={0} to={97} a={L([42, "olmayan"])} len={Math.max(20, L([42, "yüzde"]) - L([42, "olmayan"]) + 8)} x={0} w={1300} y={240} size={380} color={D.gold} fmt={(n) => `%${n}`} />
      <Emblem id="iron" a={L([42, "Demir", 1])} x={420} y={640} w={300} label="DEMİR IV'TE" />
      <Label text="(yaklaşık · bağımsız veriler)" a={L([42, "yüzde"]) + 12} x={760} y={720} size={40} color={D.muted} />
      <Masc pose="sasirma" a={L([42])} x={1320} y={300} size={540} />
      <Pill text="BİR DAKİKA, NASIL YANİ?" a={L([43, "dakika"])} x={780} y={860} bg={D.red} size={52} />
    </AbsoluteFill>
  );
};

// ---------------- 5 SIFIRLAMA GEÇMİŞİ ----------------
const Year: React.FC<{ y: string; t: string; a: number; x: number; top: number; c?: string }> = ({ y, t, a, x, top, c = D.gold }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 12, 170);
  return (
    <div style={{ position: "absolute", left: x - 270, top, width: 540, textAlign: "center", opacity: Math.min(1, s * 2), translate: `0px ${(1 - s) * 40}px` }}>
      <div style={{ width: 46, height: 46, borderRadius: 23, background: c, margin: "0 auto", boxShadow: `0 0 20px ${c}`, scale: `${pulse(f, a, 0.3)}` }} />
      <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 96, color: c, marginTop: 10 }}>{y}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 38, color: D.text, lineHeight: 1.2, textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>{t}</div>
    </div>
  );
};

export const T1: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const p = interpolate(f, [L([46]) - 6, L([46, "2023'te"]) + 10], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Head y={130} size={78} words={H(L, [["RIOT", [44, "Riot"]], ["DAHA", [44, "daha"]], ["ÖNCE", [44, "önce"]], ["DENEDİ", [44, "denedi"]], ["Mİ?", [44, "mi"], D.red]])} />
      <LogoPop id="g_lol" a={L([45, "LoL'ün"])} x={760} y={250} size={400} h={150} />
      <div style={{ position: "absolute", left: 300, top: 512, width: 1260 * p, height: 10, background: D.gold, borderRadius: 5 }} />
      <Year y="2013" t="Bugünkü lig sistemi" a={L([46, "2013'te"])} x={360} top={490} />
      <Year y="2019" t="Demir ligi eklendi" a={L([46, "2019'da"])} x={960} top={490} />
      <Year y="2023" t="Terfi serileri kalktı" a={L([46, "2023'te"])} x={1560} top={490} />
      <Pill text="YÖN: DERECELİ DAHA AZ ACI VERSİN" a={L([47, "yön"])} x={420} y={880} bg={D.green} size={56} />
    </AbsoluteFill>
  );
};

export const T2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Pill text="2024" a={L([48, "2024"])} x={830} y={120} bg={D.red} size={110} />
      <Label text="Riot ters yönde bir şey denedi" a={L([48, "ters"])} x={0} w={1920} center y={290} size={50} color="#fff" weight={900} />
      {["OCAK", "MAYIS", "EYLÜL"].map((m, i) => (
        <Card key={m} a={L([49, "3"]) + i * 6} x={260 + i * 480} y={380} w={420} h={220} title={m} sub="sıfırlama" color={D.red} size={84} />
      ))}
      <Label text="Gerekçe: dereceli yıl boyu anlamlı kalsın" a={L([50])} x={160} w={1600} center y={650} size={46} color="#fff" weight={800} />
      <Stamp text="OYUNCULAR: YORULDUK" at={L([51, "yorulduk"])} color={D.gold} size={96} rot={-5} style={{ left: 470, top: 770, mixBlendMode: "normal", background: "rgba(8,13,28,0.88)" }} />
    </AbsoluteFill>
  );
};

export const T3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Pill text="RIOT · KASIM 2024" a={L([52])} x={160} y={140} bg={D.blue} size={56} />
      <Card a={L([52, "geri"])} x={160} y={230} w={1600} h={130} title="“GERİ BİLDİRİMİNİZİ ÇOK NET DUYDUK”" size={58} />
      <Quote text="Dereceli sürekli bir grind gibi hissettirmişti, tırmanmak daha az ödüllendirici gelmişti." who="Riot, Kasım 2024" a={L([53, "dereceli"]) + 4} x={160} y={400} w={1600} size={56} />
      <LogoPop id="riot" a={L([52, "Kasım"]) + 4} x={1360} y={150} size={420} h={64} />
      <Pill text="2025: YILDA TEK SIFIRLAMA" a={L([54, "2025'te"])} x={620} y={800} bg={D.green} size={64} />
    </AbsoluteFill>
  );
};

export const T4: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const z = L([57, "sıfırlandı"]);
  return (
    <AbsoluteFill>
      <Pill text="NİSAN 2026" a={L([55, "Nisan"])} x={160} y={130} bg={D.red} size={80} />
      <Flag id="turkey" w={150} style={{ position: "absolute", left: 640, top: 130, opacity: fadeIn(f, L([55, "Türkiye'yi"])) }} />
      <Masc pose="sasirma" a={L([55]) + 10} x={1420} y={60} size={360} />
      <Label text="Riot: sezon başında bir dizi hata yaptık" a={L([56])} x={160} y={280} size={50} color="#fff" weight={900} />
      <Chip bg={D.blue} size={44} style={{ position: "absolute", left: 160, top: 360, opacity: fadeIn(f, L([57, "Türkiye"])) }}>TÜRKİYE DAHİL 6 BÖLGE</Chip>
      {(["master", "grandmaster", "challenger"] as RK[]).map((r, i) => (
        <Emblem key={r} id={r} a={L([57, i === 0 ? "Usta" : i === 1 ? "Büyük" : "Şampiyon"])} x={180 + i * 380} y={480} w={300} label={TR[r]} labelColor={D.gold} />
      ))}
      <Card a={z - 4} x={1330} y={450} w={460} h={330} title="USTA 0 LP" sub="Derece VE MMR sıfırlandı" color={D.red} size={88} />
      <Stamp text="O GÜN GERÇEKTEN SİLİNDİ" at={L([58, "silindi"])} color={D.red} size={70} rot={-4} style={{ left: 520, top: 880, mixBlendMode: "normal", background: "rgba(8,13,28,0.88)" }} />
    </AbsoluteFill>
  );
};

const Row2: React.FC<{ a: number; y: number; title: string; rozet: boolean; mmr: boolean; c: string; past?: boolean }> = ({ a, y, title, rozet, mmr, c, past }) => {
  const f = useCurrentFrame();
  const mark = (ok: boolean) => <span style={{ color: ok ? D.green : "#FF6B6B" }}>{ok ? "✓ KALIYOR" : past ? "✗ SIFIRLANDI" : "✗ SIFIRLANIYOR"}</span>;
  return (
    <Glass x={160} y={y} w={1600} h={230} at={a} accent={c}>
      <div style={{ position: "absolute", left: 40, top: 30, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 80, color: c }}>{title}</div>
      <div style={{ position: "absolute", left: 40, top: 130, display: "flex", gap: 70, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: D.text, opacity: fadeIn(f, a + 8) }}>
        <span>ROZET: {mark(rozet)}</span><span>MMR: {mark(mmr)}</span>
      </div>
    </Glass>
  );
};
export const T5: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Row2 a={L([59]) - 4} y={200} title="NİSAN 2026" rozet={false} mmr={false} c={D.red} past />
      <Row2 a={L([59, "rozet"]) - 4} y={500} title="OCAK 2027 · DERECELİ HÜCUMU" rozet={false} mmr={true} c={D.green} />
      <Pill text="FARK TAM BURADA" a={L([59, "dokunulmuyor"])} x={720} y={790} bg={D.gold} color={D.bg} size={56} />
    </AbsoluteFill>
  );
};

// ---------------- 6 BAŞKA OYUNLAR ----------------
export const O1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head y={120} size={78} words={H(L, [["SADECE", [60, "sadece"]], ["RIOT'A", [60, "Riot'a"]], ["AİT", [60, "ait"]], ["DEĞİL", [60, "değil"], D.red]])} />
      <LogoPop id="apex" a={L([61, "Apex"])} x={170} y={280} size={560} h={420} plate />
      <Pill text="2023" a={L([61, "2023'te"])} x={830} y={300} bg={D.red} size={80} />
      <Card a={L([62, "herkes"])} x={830} y={430} w={920} h={170} title="HER SEZON HERKES ÇAYLAK 4" size={66} />
      <Card a={L([62, "gizli"])} x={830} y={630} w={920} h={140} title="EŞLEŞME: GİZLİ PUAN" color={D.green} size={60} />
      <Pill text="SONUÇ: BİRAZ KAOTİK" a={L([63, "kaotik"]) - 4} x={830} y={830} bg={D.gold} color={D.bg} size={54} />
    </AbsoluteFill>
  );
};

export const O2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="apex" a={L([64]) - 10} x={80} y={110} size={240} h={180} plate />
      <Label text="Bir profesyonel oyuncunun iddiası" a={L([64, "iddiasına"])} x={360} y={160} size={46} color={D.gold} weight={900} />
      <Label text="USTA OLAN OYUNCU · BİR SEZONDA" a={L([64, "Usta"])} x={0} w={1920} center y={300} size={52} color="#fff" weight={900} />
      <Big from={0} to={20000} a={L([64, "Usta"]) + 8} x={140} w={700} y={420} size={170} color="#C9D3E3" fmt={(n) => `~${Math.round(n).toLocaleString("tr-TR")}`} />
      <Arrow a={L([64, "200"]) - 8} x={860} y={510} len={200} />
      <Big from={20000} to={200000} a={L([64, "200"])} x={1080} w={760} y={420} size={170} color={D.gold} len={36} fmt={(n) => `~${Math.round(n).toLocaleString("tr-TR")}`} />
      <Card a={L([65, "Usta"])} x={260} y={690} w={1400} h={150} title="USTA > HER ALTIN · PLATİN · ELMAS KÜMESİ" sub="(aynı iddiaya göre)" size={54} subSize={30} />
      <Label text="Sonra sistemin büyük kısmının değiştirildiği söyleniyor" a={L([66])} x={0} w={1920} center y={880} size={42} color="#fff" weight={800} />
    </AbsoluteFill>
  );
};

export const O3: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const h0 = L([69, "13"]);
  return (
    <AbsoluteFill>
      <LogoPop id="marvelrivals" a={L([67, "Marvel"])} x={170} y={180} size={620} h={260} />
      <Pill text="ŞUBAT 2025" a={L([68, "Şubat"])} x={980} y={180} bg={D.red} size={72} />
      <Card a={L([68, "4"])} x={980} y={320} w={780} h={190} title="−4 BASAMAK" sub="Herkes, sezon ortasında (plan)" color={D.red} size={100} />
      <Label text="Tepki çok büyük oldu" a={L([69, "Tepki"])} x={170} y={560} size={52} color="#fff" weight={900} />
      <div style={{ position: "absolute", left: 170, top: 650, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 190, color: D.gold, opacity: fadeIn(f, h0 - 4), scale: `${pulse(f, h0, 0.12)}` }}>
        ~13 SAAT
      </div>
      <Stamp text="GERİ ÇEKİLDİ" at={L([69, "geri"])} color={D.green} size={110} rot={-8} style={{ left: 1000, top: 700, mixBlendMode: "normal", background: "rgba(8,13,28,0.88)" }} />
    </AbsoluteFill>
  );
};

export const O4: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head y={140} size={84} words={H(L, [["İKİ", [70, "iki"]], ["ÖRNEKTEN", [70, "örnekten"]], ["DERS", [70, "ders"], D.gold]])} />
      <Card a={L([70, "oyuncu"])} x={160} y={340} w={760} h={330} title="1 · ROZETİM SİLİNMESİN" sub="Oyuncu emek verdiği rozeti seviyor" color={D.red} size={66} />
      <Card a={L([70, "hızlı"])} x={1000} y={340} w={760} h={330} title="2 · ÜST LİGLER ŞİŞEBİLİR" sub="Herkes çok hızlı tırmanırsa" color={D.gold} size={66} />
      <Pill text="RIOT BUNU NASIL YÖNETECEK? OCAK'TA GÖRECEĞİZ" a={L([71])} x={300} y={780} bg={D.blue} size={50} />
    </AbsoluteFill>
  );
};

// ---------------- 7 REDDIT ----------------
export const P1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head y={200} size={110} words={H(L, [["OYUNCULAR", [72, "oyuncular"]], ["NE", [72, "ne"]], ["DİYOR?", [72, "diyor"], D.red]])} />
      <Sosyal a={L([73, "Sosyal"])} x={560} y={430} w={800} />
      <Pill text="İLK TEPKİ: MİZAH" a={L([73, "mizah"])} x={700} y={760} bg={D.blue} size={64} />
    </AbsoluteFill>
  );
};

export const P2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <RQ text="Demir IV olmak bir yaşam tarzıdır, hak edilmelidir." who="Sosyal medya · gerçek bir Demir IV oyuncusu" a={L([74, "Demir", 1])} x={160} y={140} w={1180} size={62} />
      <Emblem id="iron" a={L([74, "gerçek"])} x={1420} y={200} w={360} label="GERÇEK DEMİR IV" />
      <Sosyal a={L([74])} x={1590} y={570} w={300} />
      <RQ text="Kültürümüz sizin kostümünüz değil." who="aynı kullanıcı" hiz={0.6} a={L([75, "kültürümüz"])} x={360} y={610} w={1200} size={62} />
    </AbsoluteFill>
  );
};

export const P3: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <RQ text="Riot dereceli proletaryasını duydu, herkese eşitlik." who="Sosyal medya · bir kullanıcı" a={L([76, "Riot"])} x={120} y={130} w={1000} size={54} />
      <RQ text="Ben zaten oradayım." who="Sosyal medya · bir kullanıcı" a={L([77, "zaten"]) - 6} x={1170} y={130} w={640} size={60} />
      <Sosyal a={L([76])} x={1180} y={490} />
      <Emblem id="silver" a={L([78, "Gümüş'ten"]) - 6} x={1520} y={640} w={260} label="GÜMÜŞ" />
      <Card a={L([78, "yayıncıları"])} x={120} y={600} w={1180} h={250} title="ÜNLÜ YAYINCILAR GÜMÜŞ'TEN ÇIKMAYA ÇALIŞIRKEN" sub="En çok izlenmesi beklenen an" color={D.blue} size={58} />
    </AbsoluteFill>
  );
};

export const P4: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Pill text="ELEŞTİRİ" a={L([79, "eleştiri"])} x={160} y={110} bg={D.red} size={72} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 150, color: "#FF6B6B", textShadow: "0 10px 30px rgba(0,0,0,0.7)", opacity: fadeIn(f, L([79, "az"]), 8) * (1 - fadeIn(f, L([80]), 6)) }}>AZ DEĞİL</div>
      <Sosyal a={L([79])} x={1460} y={110} />
      <RQ text="Herkes Demir IV'ten başlıyor, MMR'da sıfır değişiklik. Düpedüz kazık." who="Sosyal medya · bir kullanıcı" hiz={0.6} a={L([80]) + 4} x={160} y={250} w={1600} size={50} accent={D.red} />
      <Card a={L([81, "MMR"]) - 4} x={160} y={600} w={900} h={190} title="“MMR AYNIYSA NEDEN SIFIRLIYORSUNUZ?”" sub="Yorumlar: sahte ilerleme hissi" color={D.red} size={52} />
            <Card a={L([82, "az"])} x={1110} y={600} w={650} h={190} title="AZ OYNAYANA ZOR" sub="Yine maç oynamak gerekiyor" color={D.gold} size={60} />
    </AbsoluteFill>
  );
};

export const P5: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const sp5 = L([87, "ikiye"]);
  const w = interpolate(f, [sp5 - 4, sp5 + 14], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Pill text="SAVUNANLAR" a={L([83, "Savunanlar"])} x={160} y={110} bg={D.green} size={72} />
      <Sosyal a={L([83])} x={1460} y={110} />
      <RQ text="Sahte bile olsa tırmanacak bir şeyin olmasını tercih ederim." who="Sosyal medya · bir kullanıcı" a={L([84, "sahte"]) - 6} x={160} y={240} w={1000} size={48} accent={D.green} />
      <RQ text="Kafaya takmayın, rahat oynayın." who="Sosyal medya · bir kullanıcı" a={L([85, "kafaya"]) - 6} x={1200} y={240} w={600} size={48} accent={D.green} />
      <Masc pose="gulme" a={L([85])} x={1450} y={580} size={300} />
      <Card a={L([86, "New"]) - 4} x={160} y={600} w={1000} h={150} title="“DERECELİYE GİRMEM, NEW DAWN'I BEKLERİM”" color={D.blue} size={50} />
      <div style={{ position: "absolute", left: 160, top: 820, width: 1140, height: 90, borderRadius: 14, overflow: "hidden", opacity: w, display: "flex" }}>
        <div style={{ width: `${50 * w}%`, background: D.red, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 50, color: "#fff" }}>ELEŞTİRENLER</div>
        <div style={{ flex: 1, background: D.green, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 50, color: "#fff" }}>SAVUNANLAR</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- 8 ZAMANSIZ ŞANLI ----------------
const VIC = ["Janna_4", "Sivir_8", "Morgana_6", "Elise_2", "Graves_14", "Orianna_8", "Lucian_25", "Sejuani_36", "Draven_68", "Sona_56", "Braum_51", "Rengar_49"];
export const S1: SC = ({ s }) => {
  const L = useLocal(s);
  const j = L([90]);
  const f = useCurrentFrame();
  const fadeGrid = interpolate(f, [j - 10, j], [1, 0.25], clamp);
  return (
    <AbsoluteFill>
      <div style={{ opacity: fadeGrid }}>
        {VIC.slice(0, 8).map((id, i) => (
          <Splash key={id} id={id} a={L([88, "Şanlı"]) + i * 3} x={90 + (i % 4) * 440} y={170 + Math.floor(i / 4) * 300} w={420} h={270} />
        ))}
      </div>
      <Head y={790} size={92} words={H(L, [["ZAMANSIZ", [88, "Zamansız"], D.gold], ["ŞANLI", [88, "Şanlı"]], ["KOSTÜMLER", [88, "kostümler"]]])} />
      <Splash id="JarvanIV_4" a={j} x={360} y={170} w={1200} h={600} name="ŞANLI JARVAN IV · 2011 · İLK ŞANLI" pos="60% 25%" />
    </AbsoluteFill>
  );
};

export const S2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Emblem id="gold" a={L([91, "12"])} x={210} y={200} w={420} label="EN AZ ALTIN" labelColor={D.gold} />
      <Card a={L([91, "12"]) + 4} x={160} y={720} w={540} h={240} title="12 YIL" sub="2011–2022" size={110} subSize={40} />
      <Arrow a={L([92, "2025'ten"]) - 6} x={760} y={500} len={260} />
      <Card a={L([92, "2025'ten"])} x={1100} y={280} w={640} h={480} title="15 GALİBİYET" sub="2025'ten beri · sezon başına" color={D.green} size={120} />
    </AbsoluteFill>
  );
};

export const S3: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const t0 = L([94, "Jeton"]);
  return (
    <AbsoluteFill>
      {VIC.slice(6, 12).map((id, i) => (
        <Splash key={id} id={id} a={L([93]) + i * 3} x={80 + (i % 3) * 300} y={170 + Math.floor(i / 3) * 210} w={280} h={190} />
      ))}
      <Label text="Eski Şanlı kostümlerin yeni varyantları" a={L([93, "eski"])} x={80} y={610} size={44} color="#fff" weight={900} />
      <Glass x={1060} y={160} w={720} h={420} at={t0 - 6} accent={D.gold}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 30, display: "flex", justifyContent: "center", rotate: `${Math.sin((f - t0) / 10) * 8}deg` }}>
          <svg width={200} height={200} viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill={D.gold} stroke="#8a6512" strokeWidth="5" /><circle cx="50" cy="50" r="30" fill="none" stroke="#fff6" strokeWidth="4" /><path d="M50 26 L58 44 L78 46 L62 58 L67 78 L50 67 L33 78 L38 58 L22 46 L42 44 Z" fill="#fff8" /></svg>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: D.gold }}>ZAMANSIZ JETON</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 340, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 36, color: D.text }}>Herhangi bir dereceli sırada oyna</div>
      </Glass>
      <Pill text="JETON YETTİĞİ AN AÇ" a={L([95, "yettiği"]) - 4} x={1080} y={640} bg={D.green} size={60} />
      <Label text="Sezon sonunu beklemek yok" a={L([95, "beklemiyorsunuz"]) - 6} x={1080} y={760} size={46} color="#fff" weight={900} />
    </AbsoluteFill>
  );
};

export const S4: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Splash id="Anivia_46" a={L([96]) - 6} x={160} y={150} w={760} h={430} name="KAÇIRDIĞINIZ BİR ŞANLI?" />
      <Card a={L([96, "varyantını"])} x={1000} y={240} w={760} h={250} title="YENİ VARYANTI" sub="alma şansınız olabilir" color={D.gold} size={86} />
      {[["HANGİ KOSTÜMLER?", [97, "hangi"]], ["KAÇ JETON?", [97, "jeton"]], ["DERECE ŞARTI?", [97, "şartı"]]].map(([t, a], i) => (
        <Card key={i} a={L(a as Anc)} x={160 + i * 540} y={680} w={500} h={170} title={t as string} sub="açıklanmadı" color={D.red} size={52} />
      ))}
    </AbsoluteFill>
  );
};

// ---------------- 9 BİLMEDİKLERİMİZ ----------------
const Unk: React.FC<{ a: number; x: number; y: number; t: string; sub: string }> = ({ a, x, y, t, sub }) => (
  <Glass x={x} y={y} w={780} h={150} at={a} accent={D.red} from="up">
    <div style={{ position: "absolute", left: 24, top: 22, width: 104, height: 104, borderRadius: 52, background: D.red, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontWeight: 900, fontSize: 80, color: "#fff" }}>?</div>
    <div style={{ position: "absolute", left: 160, top: 22, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 54, color: D.text }}>{t}</div>
    <div style={{ position: "absolute", left: 160, top: 90, fontFamily: SANS, fontWeight: 800, fontSize: 32, color: D.gold }}>{sub}</div>
  </Glass>
);
export const B1: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head y={110} size={80} words={H(L, [["BİLMEDİĞİMİZ", [98, "bilmediğimiz"], D.red], ["ŞEYLER", [98, "şeyler"]]])} />
      <Unk a={L([99, "başlangıç"])} x={150} y={250} t="BAŞLANGIÇ GÜNÜ" sub="Sadece “Ocak”" />
      <Unk a={L([100, "süreceği"])} x={990} y={250} t="NE KADAR SÜRECEK?" sub="New Dawn'a kadar · tarihi yok" />
      <Unk a={L([101, "Sosyal"])} x={150} y={440} t="“2–3 AY” DİYENLER" sub="Tahmin, resmî değil" />
      <Unk a={L([102, "LP"])} x={990} y={440} t="MAÇ BAŞINA KAÇ LP?" sub="Açıklanmadı" />
      <Unk a={L([103, "Yerleştirme"])} x={150} y={630} t="YERLEŞTİRME MAÇI?" sub="Bilmiyoruz" />
      <Unk a={L([104, "Usta"])} x={990} y={630} t="USTA VE ÜSTÜ?" sub="Nasıl çıkılacağı belli değil" />
    </AbsoluteFill>
  );
};

export const B2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="Bugünkü kurallar" a={L([105])} x={0} w={1920} center y={110} size={54} color="#fff" weight={900} />
      <Emblem id="grandmaster" a={L([105, "Büyük"])} x={220} y={220} w={300} label="BÜYÜK USTA" labelColor={D.gold} />
      <Big from={0} to={400} a={L([105, "400"])} x={160} w={420} y={560} size={130} suffix=" LP" />
      <Emblem id="challenger" a={L([105, "Şampiyon"])} x={760} y={220} w={300} label="ŞAMPİYON" labelColor={D.gold} />
      <Big from={0} to={800} a={L([105, "800"])} x={700} w={420} y={560} size={130} suffix=" LP" />
      <Glass x={1240} y={220} w={540} h={480} at={L([105, "Türkiye'de"]) - 4} accent={D.red}>
        <Flag id="turkey" w={140} style={{ position: "absolute", left: 200, top: 30 }} />
        <div style={{ position: "absolute", top: 160, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 44, color: D.text }}>TR · TEKLİ SIRA KOLTUK</div>
        <div style={{ position: "absolute", top: 230, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 80, color: D.gold }}>500 BÜYÜK USTA</div>
        <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 80, color: D.gold }}>200 ŞAMPİYON</div>
      </Glass>
      <Pill text="OCAK'TA AYNI MI? BİLMİYORUZ" a={L([106])} x={160} y={770} bg={D.red} size={54} />
      <Pill text="ESNEK SIRA DA SIFIRLANACAK MI? SÖYLENMEDİ" a={L([107, "Esnek"])} x={160} y={880} bg={D.blue} size={46} />
      <Label text="Riot paylaştıkça netleşecek" a={L([108])} x={1200} w={620} center y={760} size={38} color="#fff" weight={900} />
    </AbsoluteFill>
  );
};

// ---------------- 10 OCAK'TA NE YAPMALI ----------------
const Tip: React.FC<{ n: number; a: number; title: string; color?: string }> = ({ n, a, title, color = D.gold }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 12, 160);
  return (
    <div style={{ position: "absolute", left: 160, top: 130, display: "flex", alignItems: "center", gap: 30, opacity: Math.min(1, s * 2), translate: `${(1 - s) * -80}px 0px` }}>
      <div style={{ width: 150, height: 150, borderRadius: 75, background: color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontWeight: 900, fontSize: 110, color: D.bg }}>{n}</div>
      <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 96, color: D.text, textShadow: "0 8px 26px rgba(0,0,0,0.6)" }}>{title}</div>
    </div>
  );
};
export const A0: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Head y={260} size={110} words={H(L, [["OCAK'TA", [109, "Ocak'ta"]], ["NEYE", [109, "neye"]], ["DİKKAT?", [109, "dikkat"], D.gold]])} />
      <Label text="4 somut tavsiye" a={L([109, "dikkat"])} x={0} w={1920} center y={460} size={56} color="#fff" weight={900} />
      <Masc pose="gosterme" a={L([109, "sizin"])} x={1420} y={420} size={420} flip />
    </AbsoluteFill>
  );
};
export const A1: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Tip n={1} a={L([110, "Birincisi"])} title="İLK MAÇLAR KOLAY DEĞİL" />
      <Emblem id="iron" a={L([111, "Rozetiniz"])} x={300} y={420} w={340} label="ROZET: DEMİR" />
      <div style={{ position: "absolute", left: 830, top: 520, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 120, color: D.gold, opacity: fadeIn(f, L([111, "rakibiniz"])) }}>VS</div>
      <Emblem id="platinum" a={L([111, "rakibiniz"])} x={1150} y={420} w={340} label="GERÇEK SEVİYE" labelColor={D.gold} />
    </AbsoluteFill>
  );
};
export const A2: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Tip n={2} a={L([112, "İkincisi"])} title="ROZETE BAKIP YARGILAMAYIN" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Emblem key={i} id="iron" a={L([112, "rozetine"]) + i * 3} x={180 + i * 320} y={440} w={260} label="DEMİR IV" />
      ))}
      <Pill text="ROZET HİÇBİR ŞEY ANLATMAYACAK" a={L([113, "hiçbir"]) - 4} x={460} y={820} bg={D.red} size={60} />
    </AbsoluteFill>
  );
};
export const A3: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  const d = L([115, "aşağı"]);
  const y = interpolate(f, [d, d + 24], [0, 160], clamp);
  return (
    <AbsoluteFill>
      <Tip n={3} a={L([114, "Üçüncüsü"])} title="TİLT OLUP SERİ KAYBETMEYİN" color={D.red} />
      <Card a={L([115]) + 2} x={160} y={380} w={720} h={200} title="SIFIRLANAN: SADECE ROZET" color="#C9D3E3" size={60} />
      <Glass x={1000} y={360} w={720} h={480} at={L([115, "kaybettiğiniz"]) - 4} accent={D.red}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: D.text }}>HER YENİLGİ</div>
        <div style={{ position: "absolute", left: 120, top: 150, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 170, color: D.text }}>MMR</div>
        <div style={{ position: "absolute", left: 470, top: 120 + y * 0.6, fontFamily: COND, fontWeight: 900, fontSize: 200, lineHeight: 1, color: D.red }}>↓</div>
      </Glass>
      <Card a={L([116]) + 2} x={160} y={640} w={720} h={200} title="MMR DÜŞER, KAZANÇ KÜÇÜLÜR" color={D.red} size={54} />
    </AbsoluteFill>
  );
};
export const A4: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Tip n={4} a={L([117, "Dördüncüsü"])} title="KOSTÜM İÇİN DERECELİ OYNAYIN" color={D.green} />
      <Splash id="Sona_56" a={L([117, "kostüm"])} x={160} y={380} w={760} h={430} name="ESKİ ŞANLI: SONA (2024)" />
      <Card a={L([117, "herhangi"])} x={1000} y={400} w={760} h={220} title="HER DERECELİ SIRA" sub="jeton kazandırıyor" color={D.green} size={78} />
      <Label text="Ayrıntılar açıklanınca netleşecek" a={L([118])} x={1000} w={760} center y={680} size={40} color={D.text} weight={800} />
    </AbsoluteFill>
  );
};
export const A5: SC = ({ s }) => {
  const L = useLocal(s);
  return (
    <AbsoluteFill>
      <Pill text="BENCE" a={L([119, "Bence"])} x={160} y={120} bg={D.gold} color={D.bg} size={70} />
      <Card a={L([119, "doğru"])} x={160} y={250} w={1600} h={200} title="EN DOĞRU KARAR: MMR'A DOKUNMAMAK" color={D.green} size={80} />
      <Card a={L([120, "Nisan"])} x={160} y={490} w={760} h={200} title="NİSAN 2026 GİBİ OLSAYDI" sub="Ocak'ta maçlar tam kaos" color={D.red} size={56} />
      <Card a={L([121, "eğlenceli"]) - 4} x={1000} y={490} w={760} h={200} title="EĞLENCELİ BİR ETKİNLİK" sub="New Dawn'a kadar" color={D.gold} size={60} />
      <Pill text="AMA: ÜST LİGLER ŞİŞERSE YA DA TIRMANIŞ UZARSA?" a={L([122, "şişerse"]) - 6} x={240} y={780} bg={D.blue} size={50} />
    </AbsoluteFill>
  );
};

// ---------------- 11 SÖZ SİZDE ----------------
export const Z1: SC = ({ s }) => {
  const L = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Head y={110} size={96} words={H(L, [["SÖZ", [123, "söz"]], ["SİZDE", [123, "sizde"], D.red]])} />
      <Card a={L([124]) - 4} x={160} y={270} w={760} h={260} title="DEMİR IV'TEN TIRMANIŞ" sub="Ocak'ta dereceliye girecek misiniz?" color={D.gold} size={64} />
      <Card a={L([124, "New"]) - 4} x={1000} y={270} w={760} h={260} title="NEW DAWN'I BEKLEMEK" sub="Dereceliye ara vermek" color={D.blue} size={64} />
      <Card a={L([125, "eğlenceli"]) - 4} x={160} y={580} w={760} h={190} title="EĞLENCELİ ETKİNLİK?" color={D.green} size={62} />
      <Card a={L([125, "grind"]) - 6} x={1000} y={580} w={760} h={190} title="BOŞUNA GRIND?" color={D.red} size={62} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, display: "flex", justifyContent: "center", gap: 40, opacity: fadeIn(f, L([126, "abone"]) - 4) }}>
        <Chip bg={D.red} size={56}><Icon n="bell" size={56} color="#fff" /> ABONE OL</Chip>
        <Chip bg={D.blue} size={56}><Icon n="like" size={56} color="#fff" /> BEĞEN</Chip>
      </div>
    </AbsoluteFill>
  );
};
