// Giriş, 1. şüpheli (kontenjan), 2. şüpheli (para).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, COND, Chip, Count, Flag, HAND, Hand, Icon, IconName, Kinetic, LS, Logo, Mascot, Role, SANS, Sheet, Stamp, TYPE, Typewriter, WA, clamp, easeOut, fadeIn, pulse, sp } from "./kit2";

type B = React.FC<{ s: number }>;
const useR = (s: number) => (abs: number) => abs - s;

const Title: React.FC<{ text: string; at: number; x?: number; y?: number; size?: number; color?: string }> = ({ text, at, x = 0, y = 70, size = 66, color = C.paper }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 14, 150);
  return (
    <div style={{ position: "absolute", left: x, right: x === 0 ? 0 : undefined, top: y, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, letterSpacing: 1,
      textShadow: "0 4px 14px rgba(40,15,0,0.55)", opacity: Math.min(1, s * 2), translate: `0px ${(1 - s) * -40}px` }}>{text}</div>
  );
};

// ---------- B01 · Worlds 2026: Avrupa'nın üç temsilcisi + boş Türk koltuğu ----------
export const B01: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const slots: { id: string; at: number }[] = [
    { id: "g2", at: r(WA(1, "G2")) },
    { id: "mkoi", at: r(WA(1, "KOI")) },
    { id: "kc", at: r(WA(1, "Karmine")) },
  ];
  const trAt = r(WA(0, "Türk"));
  const seatAt = r(WA(0, "bitti")); // 2026-11-15: girişten sonra pano boş kalmasın, boş koltuk erken; yazı sözle
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 110, display: "flex", justifyContent: "center" }}>
        <Kinetic size={150} color={C.paper} center words={[{ t: "WORLDS", at: 2 }, { t: "2026", at: 8, hi: true, c: C.gold }]} style={{ textShadow: "0 8px 24px rgba(40,15,0,0.6)" }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 46, color: C.paper, opacity: fadeIn(f, r(LS(1))) }}>AVRUPA'NIN TEMSİLCİLERİ</div>
      {slots.map((sl, i) => (
        <Sheet key={sl.id} x={190 + i * 400} y={400} w={340} h={380} rot={[-2, 1.5, -1][i]} at={sl.at}>
          <div style={{ position: "absolute", left: 40, top: 50 }}><Logo id={sl.id} size={260} /></div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 22, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 38, color: C.ink }}>{["G2 ESPORTS", "MOVISTAR KOI", "KARMINE CORP"][i]}</div>
        </Sheet>
      ))}
      {/* empty Turkish seat */}
      <div style={{ position: "absolute", left: 1390, top: 400, width: 340, height: 380, borderRadius: 10, border: `6px dashed ${C.paper}`, opacity: fadeIn(f, seatAt, 10), rotate: "1deg",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, background: "rgba(30,15,5,0.25)" }}>
        <Flag id="turkey" w={180} style={{ opacity: 0.45, filter: "grayscale(0.4)" }} />
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 130, color: C.paper, lineHeight: 0.9, scale: `${pulse(f, trAt + 10, 0.15)}` }}>?</div>
      </div>
      <Hand text="Türk takımı yok" at={trAt + 12} size={50} color={C.paper} style={{ left: 1405, top: 810 }} />
    </AbsoluteFill>
  );
};

// ---------- B02 · Dosya açılıyor, dört şüpheli ----------
export const SUSPECTS: { name: string; icon: IconName; word: string }[] = [
  { name: "KONTENJAN", icon: "ticket", word: "kontenjan" },
  { name: "PARA", icon: "coin", word: "para" },
  { name: "İZLEYİCİ", icon: "eye", word: "izleyici" },
  { name: "GÖÇ", icon: "plane", word: "göç" },
];

export const B02: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const open = sp(f, 4, 16, 90);
  const glassAt = r(LS(5));
  const gx = interpolate(f, [glassAt, glassAt + 70], [380, 1420], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill>
      {/* manila folder */}
      <div style={{ position: "absolute", left: 260, top: 120, width: 1400, height: 860, translate: `0px ${(1 - open) * 900}px`, rotate: `${-1 + (1 - open) * 8}deg` }}>
        <div style={{ position: "absolute", left: 60, top: -46, width: 380, height: 70, background: C.manilaDeep, borderRadius: "14px 14px 0 0", display: "flex", alignItems: "center", paddingLeft: 26, fontFamily: TYPE, fontWeight: 700, fontSize: 30, color: C.ink }}>DOSYA NO: TR-2026</div>
        <div style={{ position: "absolute", inset: 0, background: C.manila, borderRadius: 12, boxShadow: "0 24px 50px rgba(40,20,5,0.5)" }} />
        <div style={{ position: "absolute", left: 70, top: 60, right: 70 }}>
          <Typewriter text={"TÜRKİYE NEDEN WORLDS'TE YOKTU?"} at={r(LS(2)) + 2} cps={34} style={{ fontSize: 64, lineHeight: 1.1 }} />
        </div>
        <Stamp text="SORUŞTURMA AÇILDI" at={r(LS(3)) + 6} size={58} rot={-6} style={{ left: 760, top: 170 }} />
        {SUSPECTS.map((sx, i) => (
          <div key={`ph${i}`} style={{ position: "absolute", left: 70 + i * 318, top: 300, width: 286, height: 420, borderRadius: 6, border: `5px dashed ${C.manilaDeep}`, rotate: `${[-3, 2, -1.5, 3][i]}deg`,
            opacity: fadeIn(f, r(LS(2)) + 14 + i * 4) * (f >= r(WA(4, sx.word)) + 6 ? 0 : 1), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 150, color: C.manilaDeep }}>?</div>
        ))}
        {SUSPECTS.map((sx, i) => {
          const at = r(WA(4, sx.word));
          return (
            <Sheet key={sx.name} x={70 + i * 318} y={300} w={286} h={420} rot={[-3, 2, -1.5, 3][i]} at={at} color="#fff" from="up">
              <div style={{ position: "absolute", left: 20, top: 30, right: 20, height: 250, background: "#2a2f3a", display: "flex", alignItems: "center", justifyContent: "center",
                backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0 2px, transparent 2px 36px)" }}>
                <Icon n={sx.icon} size={170} color={C.paper} />
              </div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 296, textAlign: "center", fontFamily: TYPE, fontWeight: 700, fontSize: 26, color: C.muted }}>ŞÜPHELİ #{i + 1}</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 336, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: C.ink }}>{sx.name}</div>
            </Sheet>
          );
        })}
      </div>
      {f >= glassAt && (
        <div data-qa-ignore style={{ position: "absolute", left: gx, top: 520 + Math.sin(f / 9) * 30, opacity: fadeIn(f, glassAt, 6) * interpolate(f, [glassAt + 70, glassAt + 84], [1, 0], clamp) }}>
          <Icon n="glass" size={260} color={C.ink} />
        </div>
      )}
      <Mascot pose="gosterme" size={250} at={r(LS(3))} style={{ left: 1650, top: 760 }} />
    </AbsoluteFill>
  );
};

// ---------- B03 · Türkiye'nin Worlds geçmişi ----------
const YEARS = [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
const HIST: Record<number, string> = { 2014: "darkpassage", 2017: "fenerbahce", 2018: "supermassive", 2019: "royalyouth", 2020: "supermassive", 2021: "galatasaray", 2022: "wildcats" };
export const B03: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const X0 = 140, STEP = 128;
  const wordAt: Record<number, number> = {
    2014: r(WA(7, "Dark")),
    2017: r(WA(9, "Fenerbahçe")), 2018: r(WA(9, "SuperMassive")), 2019: r(WA(9, "Royal")), 2020: r(WA(9, "SuperMassive")) + 4,
    2021: r(WA(9, "Galatasaray")), 2022: r(WA(9, "Wildcats")),
  };
  const bar = interpolate(f, [r(LS(8)), r(LS(8)) + 30], [0, 1], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill>
      <Title text="TÜRKİYE WORLDS'TE" at={2} />
      <Sheet x={80} y={190} w={1760} h={760} rot={-0.6} at={0}>
        <div style={{ position: "absolute", left: X0 - 40, top: 476, width: STEP * 12 + 80, height: 8, background: C.ink, borderRadius: 4 }} />
        <div style={{ position: "absolute", left: X0 + STEP * 3 - 50, top: 466, width: (STEP * 5 + 100) * bar, height: 28, background: C.red, borderRadius: 14, opacity: 0.9 }} />
        {bar > 0.6 && <Hand text="her yıl Worlds'te" at={r(LS(8)) + 22} size={44} style={{ left: X0 + STEP * 4, top: 520 }} />}
        {YEARS.map((y, i) => {
          const x = X0 + i * STEP;
          const team = HIST[y];
          const at = wordAt[y];
          const yearOn = y === 2014 ? r(LS(7)) : y >= 2017 && y <= 2022 ? r(LS(8)) + (y - 2017) * 4 : 1e9;
          const lit = f >= yearOn;
          return (
            <div key={y}>
              <div style={{ position: "absolute", left: x - 60, top: 600, width: 120, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 44, color: lit ? C.ink : "#B9AE98" }}>{y}</div>
              <div style={{ position: "absolute", left: x - 12, top: 468, width: 24, height: 24, borderRadius: 12, background: lit ? C.red : "#CFC4AE", border: "4px solid #fff", scale: `${lit ? pulse(f, yearOn, 0.4) : 1}` }} />
              {team && at !== undefined && f >= at && (
                <div style={{ position: "absolute", left: x - 58, top: 300 - (i % 2) * 150, translate: `0px ${(1 - sp(f, at, 11, 200)) * -80}px`, opacity: Math.min(1, sp(f, at) * 2) }}>
                  <Logo id={team} size={116} />
                  <div style={{ position: "absolute", left: 56, top: 120, width: 4, height: 50 + (i % 2) * 150, background: C.ink, opacity: 0.4 }} />
                </div>
              )}
            </div>
          );
        })}
      </Sheet>
    </AbsoluteFill>
  );
};

// ---------- B04 · 2020: SuperMassive, MAD Lions'ı eledi ----------
export const B04: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const vs = sp(f, 6, 26, 140);
  const xAt = r(WA(11, "eledi"));
  const xp = interpolate(f, [xAt, xAt + 10], [0, 1], clamp);
  const shake = f >= xAt && f < xAt + 8 ? Math.sin(f * 3) * 8 : 0;
  return (
    <AbsoluteFill style={{ translate: `${shake}px 0px` }}>
      <Title text="2020 · WORLDS ÖN ELEMESİ" at={9} />
      <div style={{ position: "absolute", left: 120, top: 210, width: 800, height: 640, background: `linear-gradient(140deg, ${C.red}, ${C.redDeep})`, clipPath: "polygon(0 0,100% 0,88% 100%,0 100%)", translate: `${(1 - vs) * -900}px 0px`, boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}>
        <div style={{ position: "absolute", left: 200, top: 160, display: f < 22 || f >= r(LS(11)) + 6 ? "none" : "flex", opacity: fadeIn(f, 22) * (1 - fadeIn(f, r(LS(11)) - 2)), flexDirection: "column", alignItems: "center", gap: 20 }}><Flag id="turkey" w={320} /><div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: "#fff" }}>TÜRKİYE</div></div>
        {f >= r(LS(11)) - 2 && <div style={{ position: "absolute", left: 170, top: 90, opacity: fadeIn(f, r(LS(11)) - 2) }}><Logo id="supermassive" size={380} /></div>}
      </div>
      <div style={{ position: "absolute", left: 1000, top: 210, width: 800, height: 640, background: `linear-gradient(140deg, ${C.gold}, ${C.goldDeep})`, clipPath: "polygon(12% 0,100% 0,100% 100%,0 100%)", translate: `${(1 - vs) * 900}px 0px`, boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}>
        {f >= r(WA(11, "MAD")) - 2 && (
        <div style={{ position: "absolute", left: 250, top: 90, opacity: fadeIn(f, r(WA(11, "MAD")) - 2) }}>
          <Logo id="madlions" size={380} gray={xp * 0.7} />
          <svg width={380} height={380} style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M40 40 L340 340" stroke={C.red} strokeWidth={26} strokeLinecap="round" strokeDasharray={430} strokeDashoffset={430 * (1 - Math.min(1, xp * 2))} />
            <path d="M340 40 L40 340" stroke={C.red} strokeWidth={26} strokeLinecap="round" strokeDasharray={430} strokeDashoffset={430 * (1 - Math.max(0, xp * 2 - 1))} />
          </svg>
        </div>
        )}
      </div>
        <div style={{ position: "absolute", left: 1250, top: 440, width: 380, textAlign: "center", display: f < 22 || f >= r(WA(11, "MAD")) + 6 ? "none" : "block", opacity: fadeIn(f, 22) * (1 - fadeIn(f, r(WA(11, "MAD")) - 2)), fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 110, color: "#fff" }}>AVRUPA</div>
      <div style={{ position: "absolute", left: 960 - 90, top: 440, width: 180, height: 180, borderRadius: 90, background: C.ink, border: "8px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 86, color: "#fff", scale: `${interpolate(vs, [0, 1], [0.3, 1])}`, opacity: Math.min(1, vs * 2) }}>VS</div>
      <div style={{ position: "absolute", left: 200, top: 872, opacity: fadeIn(f, r(LS(11)) - 2) }}><Chip bg={C.ink} size={48}>SUPERMASSIVE</Chip></div>
      <div style={{ position: "absolute", left: 1330, top: 872, opacity: fadeIn(f, r(WA(11, "MAD")) - 2), display: "flex", gap: 14 }}><Chip bg={C.ink} size={48}>MAD LIONS</Chip>{f >= xAt + 4 && <Chip bg={C.red} size={48}>ELENDİ</Chip>}</div>
      <Stamp text="BİR İLK" at={r(WA(12, "ilk"))} size={70} rot={-8} style={{ left: 820, top: 880 }} />
      <div style={{ position: "absolute", left: 120, right: 120, top: 1000, textAlign: "center", opacity: fadeIn(f, r(LS(12)) + 10) }}>
        <Typewriter text="Bir Avrupa takımı ön elemede ilk kez elendi." at={r(LS(12)) + 10} cps={40} caret={false} style={{ fontSize: 38, color: C.paper, textShadow: "0 2px 8px rgba(0,0,0,0.6)" }} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- B05 · 2022'den sonra boşluk ----------
export const B05: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const ys = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  const gapAt = r(WA(13, "hiç"));
  return (
    <AbsoluteFill>
      <Title text="VE SONRA..." at={9} />
      {ys.map((y, i) => {
        const team = HIST[y];
        const x = 110 + i * 172;
        const empty = !team;
        const on = empty ? gapAt + (i - 6) * 6 : 4 + i * 3;
        return (
          <div key={y} style={{ position: "absolute", left: x, top: 330, width: 150, opacity: fadeIn(f, on), translate: `0px ${(1 - sp(f, on)) * 60}px` }}>
            <div style={{ width: 150, height: 200, borderRadius: 10, background: empty ? "rgba(30,15,5,0.35)" : C.paper, border: empty ? `5px dashed ${C.paper}` : "none", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: empty ? "none" : "0 10px 24px rgba(40,20,5,0.45)" }}>
              {team ? <Logo id={team} size={116} /> : <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 90, color: C.paper, opacity: 0.6 + 0.4 * Math.sin(f / 3 + i) }}>—</div>}
            </div>
            <div style={{ textAlign: "center", marginTop: 12, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 44, color: C.paper }}>{y}</div>
          </div>
        );
      })}
      {f >= gapAt && (
        <svg width={740} height={330} style={{ position: "absolute", left: 1125, top: 305 }}>
          <rect x={8} y={8} width={724} height={314} rx={26} fill="none" stroke={C.red} strokeWidth={10} strokeDasharray={2100} strokeDashoffset={2100 * (1 - interpolate(f, [gapAt + 18, gapAt + 40], [0, 1], clamp))} />
        </svg>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 690, textAlign: "center", fontFamily: HAND, fontSize: 210, color: C.paper, opacity: fadeIn(f, r(LS(14))), scale: `${pulse(f, r(LS(14)) + 4, 0.15)}`, textShadow: "0 8px 24px rgba(40,15,0,0.6)" }}>?</div>
      <Hand text="2023'te ne oldu?" at={r(LS(14)) + 6} size={56} color={C.paper} style={{ left: 1150, top: 800 }} />
    </AbsoluteFill>
  );
};

// ---------- Şüpheli ara kartı (sorgu odası boy çizelgesi) ----------
export const Suspect: React.FC<{ s: number; n: number }> = ({ n }) => {
  const f = useCurrentFrame();
  const sx = SUSPECTS[n - 1];
  const card = sp(f, 6, 13, 150);
  return (
    <AbsoluteFill>
      {/* height chart wall */}
      <div style={{ position: "absolute", left: 460, top: 90, width: 1000, height: 900, background: "#2b303b", borderRadius: 8, boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
        backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.13) 0 3px, transparent 3px 90px)", opacity: fadeIn(f, 0, 6) }}>
        {[200, 190, 180, 170, 160, 150, 140, 130, 120].map((h, i) => (
          <div key={h} style={{ position: "absolute", left: 18, top: i * 90 + 8, fontFamily: TYPE, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.55)" }}>{h}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 710, top: 170, width: 500, height: 440, display: "flex", alignItems: "center", justifyContent: "center", scale: `${interpolate(card, [0, 1], [0.4, 1])}`, opacity: Math.min(1, card * 2) }}>
        <Icon n={sx.icon} size={380} color={C.paper} />
      </div>
      <div style={{ position: "absolute", left: 560, top: 660, width: 800, height: 260, background: C.ink, border: `6px solid ${C.paper}`, borderRadius: 6, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        scale: `${interpolate(sp(f, 12, 13, 160), [0, 1], [0.6, 1])}`, opacity: Math.min(1, sp(f, 12, 13, 160) * 2) }}>
        <div style={{ fontFamily: TYPE, fontWeight: 700, fontSize: 40, color: C.gold }}>ŞÜPHELİ #{n}</div>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 130, color: "#fff", lineHeight: 1 }}>{sx.name}</div>
      </div>
      {/* flash */}
      
    </AbsoluteFill>
  );
};

// ---------- B07 · Kasım 2022: EMEA birleşmesi ----------
export const B07: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const mergeAt = r(WA(17, "tek"));
  const m = interpolate(f, [mergeAt - 6, mergeAt + 16], [0, 1], { ...clamp, easing: easeOut });
  const regions = [
    { t: "AVRUPA", x: 200, y: 260, at: r(WA(17, "Avrupa")), c: C.blue },
    { t: "TÜRKİYE", x: 1230, y: 260, at: r(WA(17, "Türkiye")), c: C.red },
    { t: "RUSYA VE ÇEVRESİ", x: 200, y: 620, at: r(WA(17, "Rusya")), c: "#6B4FA0" },
    { t: "ORTA DOĞU · AFRİKA", x: 1230, y: 620, at: r(WA(17, "Orta")), c: C.goldDeep },
  ];
  const lecAt = r(LS(18));
  const tclAt = r(LS(19));
  const phase2 = interpolate(f, [lecAt - 4, lecAt + 14], [0, 1], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill>
      <Title text="KASIM 2022 · RIOT'UN KARARI" at={2} />
      <div style={{ opacity: interpolate(f, [r(LS(17)) - 6, r(LS(17)) + 4], [1, 0], clamp) }}>
        <Sheet x={660} y={260} w={600} h={560} rot={-2} at={4} color="#fff">
          <div style={{ position: "absolute", left: 0, right: 0, top: 50, display: "flex", justifyContent: "center" }}><Icon n="calendar" size={240} /></div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: C.red }}>KASIM</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 375, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 120, color: C.ink }}>2022</div>
        </Sheet>
        <Stamp text="BÜYÜK KARAR" at={r(WA(16, "karar"))} size={64} rot={-8} style={{ left: 1150, top: 700 }} />
      </div>
      <div style={{ opacity: 1 - phase2 }}>
        {regions.map((g, i) => {
          const tx = interpolate(m, [0, 1], [g.x, 960 - 245]);
          const ty = interpolate(m, [0, 1], [g.y, 440]);
          return (
            <div key={i} style={{ position: "absolute", left: tx, top: ty, width: 490, height: 220, borderRadius: 16, background: g.c, opacity: f >= g.at ? Math.min(1, sp(f, g.at) * 2) * (1 - m * 0.85) : 0,
              scale: `${f >= g.at ? interpolate(sp(f, g.at), [0, 1], [0.6, 1]) : 0}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: "#fff", boxShadow: "0 14px 30px rgba(0,0,0,0.35)" }}>
              {g.t === "TÜRKİYE" && <Flag id="turkey" w={90} style={{ marginRight: 20 }} />}{g.t}
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 960 - 330, top: 400, width: 660, height: 300, borderRadius: 22, background: `linear-gradient(135deg, ${C.ink}, #34405a)`, border: `6px solid ${C.gold}`,
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 170, color: "#fff", letterSpacing: 6,
          opacity: m, scale: `${interpolate(m, [0, 1], [0.5, 1]) * pulse(f, mergeAt + 14, 0.06)}`, boxShadow: "0 24px 60px rgba(0,0,0,0.45)" }}>EMEA</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", gap: 16, opacity: fadeIn(f, mergeAt + 14) }}>
          {regions.map((g) => <Chip key={g.t} bg={g.c} size={34}>{g.t}</Chip>)}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontFamily: HAND, fontSize: 54, color: C.paper, opacity: fadeIn(f, mergeAt + 22) }}>tek bölge</div>
      </div>
      {/* LEC rename + hierarchy */}
      <div style={{ opacity: phase2 }}>
        <Sheet x={510} y={190} w={900} h={250} rot={-1} at={lecAt} pin={C.gold}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 92, color: C.ink }}>LEC</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 140, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.muted }}>
            <span style={{ textDecoration: f > lecAt + 18 ? "line-through" : "none", textDecorationColor: C.red, textDecorationThickness: 5 }}>European Championship</span>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 186, textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 38, color: C.red, opacity: fadeIn(f, lecAt + 24) }}>EMEA Championship</div>
        </Sheet>
        <svg width={40} height={140} style={{ position: "absolute", left: 940, top: 450, opacity: fadeIn(f, tclAt) }}>
          <path d="M20 0 V110 M4 92 L20 120 L36 92" stroke={C.paper} strokeWidth={8} fill="none" strokeLinecap="round" />
        </svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: 600, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 48, color: C.paper, opacity: fadeIn(f, tclAt) }}>BÖLGESEL LİGLER</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 690, display: "flex", justifyContent: "center", gap: 22 }}>
          {["LFL", "SuperLiga", "Prime League", "NLC", "TCL", "..."].map((t, i) => {
            const at = tclAt + 6 + i * 4;
            const tcl = t === "TCL";
            return (
              <div key={t} style={{ opacity: fadeIn(f, at), translate: `0px ${(1 - sp(f, at)) * 50}px`, scale: `${tcl ? pulse(f, r(WA(19, "TCL")) + 8, 0.25) * 1.15 : 1}` }}>
                <Chip bg={tcl ? C.red : "rgba(27,36,51,0.85)"} size={44}>{tcl && <Flag id="turkey" w={46} />}{t}</Chip>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- B08 · Bilet → davetiye (tek şekil dönüşümü) ----------
export const B08: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const mAt = r(WA(21, "davetiye"));
  const m = interpolate(f, [mAt - 8, mAt + 18], [0, 1], { ...clamp, easing: easeOut });
  const blockAt = r(WA(22, "çıkış"));
  const neqAt = r(WA(23, "TCL"));
  const w = interpolate(m, [0, 1], [760, 620]);
  const h = interpolate(m, [0, 1], [300, 400]);
  const col = m < 0.5 ? C.gold : C.paper;
  const enter = sp(f, r(LS(20)) + 4, 13, 140);
  const left = interpolate(f, [blockAt - 10, blockAt + 10], [960 - w / 2, 260], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 120, top: 120, opacity: fadeIn(f, 2) }}><Chip bg={C.red} size={48}>TCL ŞAMPİYONU</Chip></div>
      <Hand text={f >= r(WA(23, "2023")) ? "2023'ten beri →" : m < 0.5 ? "eskiden →" : "şimdi →"} at={8} size={52} color={C.paper} style={{ left: 120, top: 210 }} />
      <div style={{ position: "absolute", left, top: 540 - h / 2, width: w, height: h, rotate: `${-4 + m * 6 + (1 - enter) * 30}deg`, translate: `0px ${(1 - enter) * 700}px`,
        background: col, borderRadius: 18, boxShadow: "0 24px 50px rgba(40,20,5,0.5)", overflow: "hidden" }}>
        {/* ticket face */}
        <div style={{ position: "absolute", inset: 0, opacity: 1 - m * 2, display: "flex", alignItems: "center", paddingLeft: 60, gap: 40, background: `linear-gradient(120deg, ${C.gold}, #F3D488 60%, ${C.goldDeep})` }}>
          <Icon n="ticket" size={170} color={C.ink} />
          <div>
            <div style={{ fontFamily: TYPE, fontWeight: 700, fontSize: 34, color: C.ink }}>DOĞRUDAN</div>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 104, color: C.ink, lineHeight: 0.95 }}>WORLDS</div>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 60, color: C.redDeep }}>BİLETİ</div>
          </div>
        </div>
        {/* envelope face */}
        <div style={{ position: "absolute", inset: 0, opacity: Math.max(0, m * 2 - 1) }}>
          <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}><path d={`M0 0 L${w / 2} ${h * 0.52} L${w} 0`} fill="none" stroke={C.manilaDeep} strokeWidth={8} /></svg>
          <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.56, textAlign: "center" }}>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: C.ink, lineHeight: 1 }}>EMEA MASTERS</div>
            <div style={{ fontFamily: TYPE, fontWeight: 700, fontSize: 38, color: C.muted }}>DAVETİYESİ</div>
          </div>
        </div>
      </div>
      {/* blocked road to Worlds */}
      <div style={{ opacity: fadeIn(f, blockAt - 4) }}>
        <svg width={700} height={80} style={{ position: "absolute", left: 930, top: 500 }}><path d="M0 40 H560" stroke={C.paper} strokeWidth={10} strokeDasharray="26 18" /></svg>
        <div style={{ position: "absolute", left: 1500, top: 420, width: 300, height: 240, borderRadius: 16, background: C.ink, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 80, color: "#fff" }}>WORLDS</div>
        <div style={{ position: "absolute", left: 1270, top: 360, width: 40, height: 360, background: C.red, borderRadius: 8, rotate: "8deg", scale: `1 ${sp(f, blockAt + 4, 10, 220)}`, transformOrigin: "top", boxShadow: "0 8px 20px rgba(0,0,0,0.4)" }} />
        <Stamp text="ÇIKIŞ YOK" at={blockAt + 8} size={64} rot={-8} style={{ left: 1180, top: 740 }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", opacity: fadeIn(f, neqAt), translate: `0px ${(1 - sp(f, neqAt)) * 40}px`,
        fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 76, color: C.paper, textShadow: "0 6px 18px rgba(40,15,0,0.6)" }}>
        TCL ŞAMPİYONU <span style={{ color: C.gold }}>≠</span> WORLDS
      </div>
    </AbsoluteFill>
  );
};

// ---------- B09 · Riot'un savunusu ----------
export const B09: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const chipAt = r(LS(25));
  const qAt = r(LS(26));
  return (
    <AbsoluteFill>
      <Sheet x={230} y={130} w={1460} h={430} rot={-1} at={0}>
        <div style={{ position: "absolute", left: 60, top: 26, fontFamily: HAND, fontSize: 150, color: C.red, opacity: 0.85, lineHeight: 1 }}>“</div>
        <div style={{ position: "absolute", left: 150, top: 80, right: 80 }}>
          <Typewriter text="Bu değişiklik TCL'yi güçlendirecek." at={r(LS(24)) + 4} cps={30} style={{ fontSize: 64, lineHeight: 1.15 }} />
        </div>
        <div style={{ position: "absolute", left: 150, top: 270, fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.muted, opacity: fadeIn(f, 30) }}>Riot'un EMEA espor yönetiminin savunusu · Kasım 2022 (aktarım)</div>
      </Sheet>
      <Sheet x={360} y={610} w={1200} h={210} rot={1.2} at={chipAt} color="#fff" pin={C.blue}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
          <Flag id="turkey" w={120} />
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: C.ink }}>LEC'DE TÜRK OYUNCU = <span style={{ color: C.green }}>YERLİ</span></div>
          <svg width={70} height={70}><path d="M8 38 L28 58 L62 12" fill="none" stroke={C.green} strokeWidth={10} strokeLinecap="round" strokeDasharray={90} strokeDashoffset={90 * (1 - interpolate(f, [chipAt + 14, chipAt + 26], [0, 1], clamp))} /></svg>
        </div>
      </Sheet>
      <Hand text="Öyle oldu mu?" at={qAt} size={96} color={C.paper} rot={-5} style={{ left: 640, top: 860, textShadow: "0 6px 18px rgba(40,15,0,0.7)" }} />
    </AbsoluteFill>
  );
};

// ---------- B10 · Kapı kapandı, lig ayakta kalmadı ----------
export const B10: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const closeAt = r(WA(27, "kapattı"));
  const doorRot = interpolate(f, [0, 6, closeAt - 8, closeAt + 4], [-62, -62, -62, 0], { ...clamp, easing: Easing2 });
  const towerAt = r(LS(28));
  const fallAt = r(LS(29));
  const blocks = ["TAKIMLAR", "SPONSOR", "İZLEYİCİ", "TCL"];
  const shake = f >= closeAt + 2 && f < closeAt + 10 ? Math.sin(f * 4) * 10 : 0;
  return (
    <AbsoluteFill style={{ translate: `${shake}px 0px` }}>
      {/* door */}
      <div style={{ position: "absolute", left: 220, top: 170, width: 560, height: 780, background: "#3a2a1e", borderRadius: 10, boxShadow: "inset 0 0 0 14px #5a412d" }}>
        <div style={{ position: "absolute", inset: 20, background: "linear-gradient(180deg, #FFE8A8, #F6C35B)", opacity: interpolate(doorRot, [-62, 0], [1, 0.1]) }} />
        <div style={{ position: "absolute", inset: 14, transformOrigin: "left center", transform: `perspective(2800px) rotateY(${doorRot}deg)`, background: "linear-gradient(90deg, #7a5536, #6a472c)", borderRadius: 6, boxShadow: "0 0 0 4px #4a321f" }}>
          <div style={{ position: "absolute", right: 40, top: 380, width: 30, height: 30, borderRadius: 15, background: C.gold }} />
          <div style={{ position: "absolute", left: 60, top: 60, right: 60, height: 260, border: "6px solid #4a321f", borderRadius: 6 }} />
          <div style={{ position: "absolute", left: 60, bottom: 60, right: 60, height: 260, border: "6px solid #4a321f", borderRadius: 6 }} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: -90, zIndex: 5, textAlign: "center" }}><Chip bg={C.gold} color={C.ink} size={54}>WORLDS</Chip></div>
      </div>
      <Stamp text="KAPANDI" at={closeAt + 4} size={62} rot={-2} style={{ left: 372, top: 514 }} />
      {/* tower */}
      {blocks.map((b, i) => {
        const at = towerAt + i * 5;
        const fall = Math.max(0, f - fallAt - i * 3);
        const dx = fall * fall * 0.15 * (i % 2 ? 1 : -1);
        const dy = fall * fall * 0.9;
        const rot = fall * (i % 2 ? 2.4 : -2.1);
        return (
          <div key={b} style={{ position: "absolute", left: 1100, top: 820 - i * 180, width: 560, height: 160,
            background: b === "TCL" ? C.red : C.paper, borderRadius: 10, boxShadow: "0 12px 26px rgba(40,20,5,0.45)", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: b === "TCL" ? "#fff" : C.ink,
            opacity: f >= at ? Math.min(1, sp(f, at) * 2) * interpolate(fall, [30, 45], [1, 0], clamp) : 0, translate: `${dx}px ${(1 - sp(f, at, 12, 180)) * -500 + dy}px`, rotate: `${rot}deg` }}>
            {b}
          </div>
        );
      })}
      <Hand text="ayakta kalmadı" at={fallAt + 10} size={70} color={C.paper} style={{ left: 1150, top: 900 }} />
    </AbsoluteFill>
  );
};
const Easing2 = (t: number) => (t < 1 ? 1 - Math.pow(1 - t, 3) : 1);

// ---------- B12 · 60 → 18 → 16 ----------
export const B12: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const a60 = r(WA(34, "60"));
  const a18 = r(LS(35)) + 4;
  const aTcl = r(WA(36, "2"));
  const a16 = r(LS(37)) + 4;
  const aGrid = r(LS(32)) + 10;
  // which of the 60 stay: 18 survivors spread around; 2 of them are TCL; 2 others leave at the end
  const survivors = new Set([2, 5, 9, 12, 16, 19, 23, 27, 30, 33, 37, 40, 44, 47, 51, 54, 57, 59]);
  const tcl = new Set([30, 33]);
  const late = new Set([9, 51]);
  const val = f < a18 ? 60 : f < a16 ? 18 : 16;
  return (
    <AbsoluteFill>
      <Sheet x={70} y={110} w={1780} h={880} rot={-0.5} at={0}>
        <div style={{ position: "absolute", left: 60, top: 40, right: 60 }}>
          <Typewriter text="AYDA ORTALAMA EN AZ 1.500 € ÖDEYEBİLEN TAKIM" at={r(LS(32)) + 6} cps={42} style={{ fontSize: 44 }} />
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.muted, marginTop: 6, opacity: fadeIn(f, r(LS(32)) + 40) }}>Avrupa'nın bölgesel ligleri · 4 Kasım 2026 analizi</div>
        </div>
        {Array.from({ length: 60 }).map((_, i) => {
          const col = i % 10, row = Math.floor(i / 10);
          const at = aGrid + i * 0.6;
          const dies = !survivors.has(i) ? a18 + (i % 13) * 1.2 : late.has(i) ? a16 + 2 : 1e9;
          const d = Math.max(0, f - dies);
          const isT = tcl.has(i) && f >= aTcl;
          return (
            <div key={i} style={{ position: "absolute", left: 70 + col * 104, top: 220 + row * 104, width: 84, height: 84, opacity: f >= at ? interpolate(d, [0, 12], [1, 0.08], clamp) : 0,
              scale: `${f >= at ? interpolate(sp(f, at, 10, 220), [0, 1], [0.2, 1]) * (isT ? pulse(f, aTcl + 4, 0.3) : 1) : 0}`, translate: `0px ${d * d * 0.05}px`, rotate: `${d * 2}deg` }}>
              <svg width={84} height={84} viewBox="0 0 100 100">
                <path d="M50 6 L88 20 V50 C88 72 70 88 50 96 C30 88 12 72 12 50 V20 Z" fill={isT ? C.red : C.ink} stroke="#fff" strokeWidth={5} />
                <text x={50} y={64} textAnchor="middle" fontFamily={COND} fontStyle="italic" fontWeight={900} fontSize={34} fill="#fff">{isT ? "TCL" : "€"}</text>
              </svg>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 1170, top: 230, width: 540, textAlign: "center" }}>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 300, lineHeight: 0.95, color: val === 60 ? C.ink : C.red, scale: `${pulse(f, a18, 0.12) * pulse(f, a16, 0.12)}` }}>
            {f < a60 ? <span style={{ fontFamily: HAND, fontStyle: "normal", fontSize: 110, color: C.muted }}>?</span> : f < a18 ? <Count from={0} to={60} at={a60} len={20} /> : f < a16 ? <Count from={60} to={18} at={a18} len={22} /> : <Count from={18} to={16} at={a16} len={10} />}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, marginTop: 10 }}>
            <div style={{ opacity: fadeIn(f, a60) }}><Chip size={36}>2023 BAHAR · 60</Chip></div>
            <div style={{ opacity: fadeIn(f, a18) }}><Chip size={36} bg={C.redDeep}>2026 KIŞ · 18</Chip></div>
            <div style={{ opacity: fadeIn(f, aTcl) }}><Chip size={36} bg={C.red}><Flag id="turkey" w={40} />TCL'DE · 2</Chip></div>
            <div style={{ opacity: fadeIn(f, a16) }}><Chip size={36} bg={C.ink}>2026 SONU · 16</Chip></div>
          </div>
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};

// ---------- B13 · Takımlar tek tek gitti ----------
export const B13: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const teams = [
    { id: "wildcats", at: r(LS(39)) + 2, when: "ARALIK 2023" },
    { id: "besiktas", at: r(WA(40, "Beşiktaş")), when: "2026 ÖNCESİ" },
    { id: "supermassive", at: r(WA(40, "SuperMassive")), when: "2026 ÖNCESİ" },
    { id: "ulf", at: r(WA(40, "ULF")), when: "2026 ÖNCESİ" },
    { id: "misa", at: r(WA(41, "MISA")), when: "HAZİRAN 2026" },
  ];
  const champAt = r(WA(41, "MISA")) + 8;
  const closeAt = r(LS(42)) + 4;
  return (
    <AbsoluteFill>
      <Title text="TAKIMLAR TEK TEK GİTTİ" at={2} />
      {teams.map((t, i) => (
        <div key={`sl${i}`} style={{ position: "absolute", left: 90 + i * 352, top: 230, width: 320, height: 470, borderRadius: 8, border: `5px dashed ${C.paper}`, background: "rgba(30,15,5,0.3)", opacity: fadeIn(f, 4 + i * 3) * (f >= t.at + 8 ? 0 : 0.8) }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 165, display: "flex", justifyContent: "center", opacity: fadeIn(f, r(LS(40))) * interpolate(f, [r(LS(41)) - 4, r(LS(41)) + 6], [1, 0], clamp) }}><Chip bg={C.red} size={34}>2026 SEZONU ÖNCESİ: ÜÇ KULÜP DAHA</Chip></div>
      {teams.map((t, i) => {
        const goneAt = t.id === "misa" ? closeAt : t.at + 16;
        const g = interpolate(f, [goneAt, goneAt + 12], [0, 1], clamp);
        return (
          <Sheet key={t.id} x={90 + i * 352} y={230} w={320} h={470} rot={[-2, 1.5, -1, 2, -1.5][i]} at={t.at} from="up">
            <div style={{ position: "absolute", left: 40, top: 50, opacity: 1 - g * 0.45 }}><Logo id={t.id} size={240} gray={g} /></div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 310, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 36, color: C.ink }}>{TEAMN[t.id]}</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 366, display: "flex", justifyContent: "center", opacity: g }}>
              <Chip bg={C.red} size={32}>{t.id === "misa" ? "LOL TAKIMI KAPANDI" : "AYRILDI"}</Chip>
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 420, textAlign: "center", fontFamily: TYPE, fontWeight: 700, fontSize: 24, color: C.muted, opacity: g }}>{t.when}</div>
          </Sheet>
        );
      })}
      {/* MISA story: champion → two weeks later closed */}
      <div style={{ position: "absolute", left: 300, top: 760, width: 1320, height: 230, display: "flex", alignItems: "center", justifyContent: "center", gap: 40, opacity: fadeIn(f, champAt) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, translate: `0px ${(1 - sp(f, champAt)) * 60}px` }}>
          <Icon n="trophy" size={120} color={C.gold} />
          <Chip bg={C.gold} color={C.ink} size={44}>TCL ŞAMPİYONU · HAZİRAN 2026</Chip>
        </div>
        <div style={{ opacity: fadeIn(f, closeAt - 10), display: "flex", alignItems: "center", gap: 18 }}>
          <svg width={110} height={50}><path d="M4 25 H90 M70 6 L98 25 L70 44" stroke={C.paper} strokeWidth={8} fill="none" strokeLinecap="round" /></svg>
          <Chip bg={C.paper} color={C.ink} size={44}>~2 HAFTA SONRA</Chip>
        </div>
      </div>
    </AbsoluteFill>
  );
};
const TEAMN: Record<string, string> = { wildcats: "İSTANBUL WILDCATS", besiktas: "BEŞİKTAŞ", supermassive: "SUPERMASSIVE", ulf: "ULF ESPORTS", misa: "MISA ESPORTS" };

// ---------- B14 · Maaş defteri ----------
export const B14: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const third = r(WA(44, "üçte"));
  const ulfAt = r(LS(45));
  const denyAt = r(WA(45, "reddetti"));
  return (
    <AbsoluteFill>
      <Sheet x={180} y={110} w={1560} h={860} rot={-0.8} at={0} color="#FBF7EE">
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 90, borderRight: `3px solid ${C.red}55` }} />
        <div style={{ position: "absolute", left: 130, top: 40 }}><Typewriter text="MAAŞ DEFTERİ" at={4} cps={30} style={{ fontSize: 60 }} /></div>
        {Array.from({ length: 12 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 90, right: 0, top: 150 + i * 60, height: 2, background: "rgba(47,111,208,0.18)" }} />)}
        {/* BoostGate row */}
        <div style={{ position: "absolute", left: 130, top: 190, display: "flex", alignItems: "center", gap: 30, opacity: fadeIn(f, r(LS(43)) + 8) }}>
          <Logo id="boostgate" size={150} />
          <div>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: C.ink }}>ESKİ BOOSTGATE KADROSU</div>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              {[0, 1, 2].map((k) => {
                const red = k > 0 && f >= third + (k - 1) * 6;
                const known = f >= third - 4;
                return (
                  <div key={k} style={{ width: 300, height: 76, borderRadius: 8, background: !known ? "#9aa0aa" : red ? C.red : C.green, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 36, color: "#fff", scale: `${red ? pulse(f, third + (k - 1) * 6, 0.12) : 1}` }}>
                    {!known ? `MAAŞ ${k + 1}/3` : red ? "ÖDENMEDİ" : "ÖDENDİ"}
                  </div>
                );
              })}
            </div>
            <div style={{ fontFamily: TYPE, fontWeight: 700, fontSize: 26, color: C.muted, marginTop: 10, opacity: fadeIn(f, third + 14) }}>Oyuncuların açıklaması · Ağustos 2026</div>
          </div>
        </div>
        {/* ULF row */}
        <div style={{ position: "absolute", left: 130, top: 560, display: "flex", alignItems: "center", gap: 30, opacity: fadeIn(f, ulfAt), translate: `0px ${(1 - sp(f, ulfAt)) * 40}px` }}>
          <Logo id="ulf" size={150} />
          <div>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: C.ink }}>ULF ESPORTS</div>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 38, color: C.ink, marginTop: 8 }}>Birkaç aylık maaş borcu iddiası</div>
          </div>
        </div>
        <Stamp text="KURUCU: REDDETTİ" at={denyAt} size={56} rot={-7} style={{ left: 1000, top: 600 }} />
      </Sheet>
    </AbsoluteFill>
  );
};

// ---------- B15 · Fleshy röportajı ----------
export const B15: B = ({ s }) => {
  const r = useR(s);
  return (
    <AbsoluteFill>
      <Sheet x={110} y={140} w={520} h={760} rot={-2.5} at={0} color="#fff">
        <div style={{ position: "absolute", left: 30, top: 40, right: 30, height: 380, background: "linear-gradient(160deg, #FFE45C, #F2C230)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Logo id="vitality" size={260} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 450, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 86, color: C.ink }}>FLESHY</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
          <Flag id="turkey" w={72} />
          <Role r="utility" size={70} />
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 32, color: C.ink }}>Vitality · destek</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 660, textAlign: "center", fontFamily: TYPE, fontWeight: 700, fontSize: 26, color: C.muted }}>Nisan 2026 röportajı · çeviri</div>
      </Sheet>
      <Sheet x={700} y={200} w={1110} h={640} rot={1} at={r(LS(47)) - 4} color={C.paper}>
        <div style={{ position: "absolute", left: 40, top: 10, fontFamily: HAND, fontSize: 160, color: C.red, opacity: 0.8 }}>“</div>
        <div style={{ position: "absolute", left: 110, top: 90, right: 60 }}>
          <Typewriter text="TCL'deki takımların çoğu oyuncularına iyi ödeme yapmıyordu." at={r(LS(47)) + 6} cps={30} style={{ fontSize: 56, lineHeight: 1.18 }} />
        </div>
        <div style={{ position: "absolute", left: 110, top: 360, right: 60 }}>
          <Typewriter text="İyi davranıyorlardı ama yönetimle konuşmak zordu." at={r(LS(48))} cps={30} style={{ fontSize: 46, lineHeight: 1.2, color: C.muted }} />
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};

// ---------- B16 · Bütün Avrupa küçülüyor ----------
export const B16: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const barsAt = r(LS(51));
  const bars = [
    { t: "FRANSA · LFL", v: 7 },
    { t: "DACH · PRIME LEAGUE", v: 5 },
    { t: "İSPANYA · SUPERLİGA", v: 4 },
    { t: "TÜRKİYE · TCL", v: 2, tr: true },
  ];
  const noAt = r(WA(51, "2028"));
  const hiAt = r(LS(52));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 90, display: "flex", justifyContent: "center" }}>
        <Kinetic size={88} color={C.paper} center words={[{ t: "SADECE", at: r(LS(49)) }, { t: "BİZİM", at: r(LS(49)) + 5 }, { t: "SORUNUMUZ", at: r(LS(49)) + 10 }, { t: "MU?", at: r(LS(49)) + 16, hi: true }]} />
      </div>
      <Stamp text="DEĞİL" at={r(LS(50))} size={84} rot={-7} style={{ left: 1330, top: 175 }} />
      <Sheet x={200} y={300} w={1520} h={590} rot={-0.6} at={8}>
        <div style={{ position: "absolute", left: 60, top: 36, fontFamily: TYPE, fontWeight: 700, fontSize: 34, color: C.ink }}>2026 KIŞ · 1.500 €+ ÖDEYEN TAKIM SAYISI</div>
        {bars.map((b, i) => {
          const g = interpolate(f, [barsAt + i * 5, barsAt + i * 5 + 22], [0, 1], { ...clamp, easing: easeOut });
          return (
            <div key={b.t} style={{ position: "absolute", left: 60, top: 120 + i * 112, display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 430, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 42, color: b.tr ? C.red : C.ink, display: "flex", alignItems: "center", gap: 12 }}>{b.tr && <Flag id="turkey" w={54} />}{b.t}</div>
              <div style={{ width: 120 * b.v * g, height: 74, borderRadius: 8, background: b.tr ? C.red : C.ink, scale: `${b.tr ? pulse(f, hiAt + 4, 0.15) : 1}`, transformOrigin: "left" }} />
              <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: b.tr ? C.red : C.ink, opacity: g }}>{b.v}</div>
            </div>
          );
        })}
      </Sheet>
      <div style={{ position: "absolute", left: 0, right: 0, top: 920, display: "flex", justifyContent: "center", opacity: fadeIn(f, noAt) }}><Chip size={40} bg={C.ink}>RIOT: 2028'DEN ÖNCE BÜYÜK DEĞİŞİKLİK BEKLENMİYOR</Chip></div>
      <Hand text="en çok eriyenlerden biri" at={hiAt + 6} size={50} style={{ left: 1100, top: 760 }} />
    </AbsoluteFill>
  );
};
