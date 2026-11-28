// Worlds 2026 finali soğuk açılış (2026-11-15, final sonrası eklendi). Metin part 1, introLines.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FPS, introLines } from "./data";
import { C, COND, Chip, Hand, Icon, Kinetic, Logo, Role, Sheet, Stamp, TYPE, clamp, fadeIn, pulse, sp } from "./kit2";

type B = React.FC<{ s: number }>;
const norm = (s: string) => s.toLocaleLowerCase("tr").replace(/[^0-9a-zçğıöşüâî]/g, "");
export const IS = (i: number) => Math.round(introLines[i].start * FPS);
export const IE = (i: number) => Math.round(introLines[i].end * FPS);
export const IW = (i: number, w: string, nth = 0) => {
  const key = norm(w);
  let n = 0;
  for (const word of introLines[i].words) {
    if (norm(word.text).includes(key)) {
      if (n === nth) return Math.round(word.start * FPS);
      n++;
    }
  }
  return IS(i);
};

const Title: React.FC<{ text: string; at: number; y?: number; size?: number }> = ({ text, at, y = 70, size = 66 }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 14, 150);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color: C.paper, letterSpacing: 1,
      textShadow: "0 4px 14px rgba(40,15,0,0.55)", opacity: Math.min(1, s * 2), translate: `0px ${(1 - s) * -40}px` }}>{text}</div>
  );
};

// ---------- I1 · Final: BLG 3-1 Gen.G, kupa BLG'de ----------
export const I1: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = (a: number) => a - s;
  const champAt = r(IW(0, "BLG"));
  const scoreAt = 1e9; // skor I1b sahnesinde (U2: ilk 12 sn'de 3 geçiş)
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, display: "flex", justifyContent: "center" }}>
        <Kinetic size={120} color={C.paper} center words={[{ t: "WORLDS", at: 2 }, { t: "2026", at: 6, hi: true, c: C.gold }, { t: "FİNALİ", at: 10 }]} style={{ textShadow: "0 8px 24px rgba(40,15,0,0.6)" }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 225, textAlign: "center", opacity: fadeIn(f, r(IW(0, "New"))) }}>
        <Chip bg={C.ink} size={34}>14 KASIM · NEW YORK</Chip>
      </div>
      <Sheet x={250} y={340} w={460} h={520} rot={-2} at={8}>
        <div style={{ position: "absolute", left: 80, top: 60 }}><Logo id="blg" size={300} /></div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 34, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 44, color: C.ink }}>BLG</div>
      </Sheet>
      <Sheet x={1210} y={340} w={460} h={520} rot={1.5} at={14}>
        <div style={{ position: "absolute", left: 80, top: 60, filter: `grayscale(${interpolate(f, [scoreAt, scoreAt + 12], [0, 0.7], clamp)})` }}><Logo id="geng" size={300} /></div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 34, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 44, color: C.ink }}>GEN.G</div>
      </Sheet>
      {/* centre: VS -> score */}
      <div style={{ position: "absolute", left: 760, width: 400, top: 470, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, color: C.paper, textShadow: "0 6px 18px rgba(40,15,0,0.6)" }}>
        <div style={{ fontSize: 110, opacity: fadeIn(f, 14, 8) * (1 - fadeIn(f, scoreAt, 6)) }}>VS</div>
      </div>
      <div style={{ position: "absolute", left: 760, width: 400, top: 430, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 190, lineHeight: 1, color: C.gold,
        textShadow: "0 8px 24px rgba(40,15,0,0.7)", opacity: fadeIn(f, scoreAt, 6), scale: `${pulse(f, scoreAt, 0.18)}` }}>3 – 1</div>
      {/* trophy + champion stamp on BLG */}
      <div style={{ position: "absolute", left: 420, top: 232, opacity: fadeIn(f, champAt, 8), scale: `${sp(f, champAt, 10, 180)}` }}>
        <Icon n="trophy" size={120} color={C.gold} style={{ filter: "drop-shadow(0 6px 10px rgba(40,15,0,0.6))" }} />
      </div>
      <Stamp text="ŞAMPİYON" at={champAt + 6} color={C.green} size={64} rot={-9} style={{ left: 330, top: 890 }} />
    </AbsoluteFill>
  );
};

// ---------- I1b · Skor yakın plan: BLG 3-1 Gen.G ----------
export const I1b: B = ({ s }) => {
  const f = useCurrentFrame();
  const scoreAt = IW(1, "üç") - s;
  return (
    <AbsoluteFill>
      <Title text="FİNAL SKORU" at={2} />
      <div style={{ position: "absolute", left: 170, top: 330, scale: `${sp(f, 0, 14, 140)}` }}><Logo id="blg" size={380} /></div>
      <div style={{ position: "absolute", left: 1370, top: 330, scale: `${sp(f, 3, 14, 140)}`, filter: `grayscale(${interpolate(f, [scoreAt, scoreAt + 12], [0, 0.7], clamp)})` }}><Logo id="geng" size={380} /></div>
      <div style={{ position: "absolute", left: 560, width: 800, top: 330, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 300, lineHeight: 1, color: C.gold,
        textShadow: "0 10px 30px rgba(40,15,0,0.7)", opacity: fadeIn(f, scoreAt, 6), scale: `${pulse(f, scoreAt, 0.18)}` }}>3 – 1</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", opacity: fadeIn(f, 4) }}>
        <Chip bg={C.ink} size={44}>BLG · GEN.G</Chip>
      </div>
    </AbsoluteFill>
  );
};

// ---------- I2 · Dört oyun: 1 Gen.G, sonra üst üste 3 BLG; 2. oyun 53 dk ----------
const GAMES: { id: "blg" | "geng"; at: (s: number) => number }[] = [
  { id: "geng", at: (s) => IW(2, "İlk") - s },
  { id: "blg", at: (s) => IW(2, "üst") - s },
  { id: "blg", at: (s) => IW(2, "üst") - s + 7 },
  { id: "blg", at: (s) => IW(2, "üç") - s },
];
export const I2: B = ({ s }) => {
  const f = useCurrentFrame();
  const longAt = IW(3, "53") - s;
  return (
    <AbsoluteFill>
      <Title text="FİNAL · OYUN OYUN" at={2} />
      {GAMES.map((g, i) => {
        const at = g.at(s);
        const hi = i === 1 && f >= longAt;
        return (
          <Sheet key={i} x={150 + i * 420} y={250} w={360} h={470} rot={[-2, 1.5, -1, 2][i]} at={at} color={hi ? "#FFF7E0" : C.paper}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center", fontFamily: TYPE, fontWeight: 700, fontSize: 34, color: C.muted }}>{i + 1}. OYUN</div>
            <div style={{ position: "absolute", left: 80, top: 105 }}><Logo id={g.id} size={200} /></div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center" }}>
              <Chip bg={g.id === "blg" ? C.red : C.ink} size={36}>{g.id === "blg" ? "BLG KAZANDI" : "GEN.G KAZANDI"}</Chip>
            </div>
            {i === 1 && (
              <div style={{ position: "absolute", left: 0, right: 0, top: 400, textAlign: "center", opacity: fadeIn(f, longAt, 8) }}>
                <Chip bg={C.gold} color={C.ink} size={34}>53 DAKİKA</Chip>
              </div>
            )}
          </Sheet>
        );
      })}
      <Hand text="turnuvanın en uzun maçı" at={IW(3, "turnuvanın") - s} size={56} color={C.paper} style={{ left: 400, top: 840 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "right", paddingRight: 150, opacity: fadeIn(f, GAMES[3].at(s) + 6) }}>
        <Chip bg={C.ink} size={40}>BLG 3 – 1 GEN.G</Chip>
      </div>
    </AbsoluteFill>
  );
};

// ---------- I3 · Final MVP: Knight; 2024 finalini T1'e kaybetmişti ----------
export const I3: B = ({ s }) => {
  const f = useCurrentFrame();
  const nameAt = IW(4, "Knight") - s;
  const lostAt = IW(5, "2024") - s;
  const wonAt = IW(5, "bu") - s;
  return (
    <AbsoluteFill>
      <Title text="FİNALİN MVP'Sİ" at={2} />
      <Sheet x={230} y={220} w={620} h={640} rot={-1.5} at={3}>
        <div style={{ position: "absolute", left: 40, top: 50, display: "flex", alignItems: "center", gap: 24 }}>
          <Logo id="blg" size={130} />
          <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: fadeIn(f, IW(4, "orta") - s) }}>
            <Role r="middle" size={80} />
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 40, color: C.muted }}>ORTA KORİDOR</div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 170, lineHeight: 1, color: C.ink,
          opacity: fadeIn(f, nameAt, 6), scale: `${pulse(f, nameAt, 0.12)}` }}>KNIGHT</div>
        <Stamp text="FİNAL MVP" at={nameAt + 8} color={C.red} size={66} rot={-7} style={{ left: 150, top: 470 }} />
      </Sheet>
      {/* 2024 vs 2026 */}
      <Sheet x={1010} y={250} w={700} h={250} rot={1.5} at={lostAt} pin={C.ink}>
        <div style={{ position: "absolute", left: 40, top: 40, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: C.ink }}>2024 FİNALİ</div>
        <div style={{ position: "absolute", left: 40, top: 130, display: "flex", alignItems: "center", gap: 18 }}>
          <Logo id="t1" size={80} />
          <div style={{ fontFamily: TYPE, fontWeight: 700, fontSize: 40, color: C.ink }}>T1'e 3 – 2 kaybetti</div>
        </div>
        <div style={{ position: "absolute", right: 40, top: 28, fontSize: 84, lineHeight: 1, fontWeight: 900, color: C.red, fontFamily: COND, opacity: fadeIn(f, lostAt + 10, 6) }}>✗</div>
      </Sheet>
      <Sheet x={1010} y={560} w={700} h={250} rot={-1} at={wonAt} pin={C.green}>
        <div style={{ position: "absolute", left: 40, top: 40, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: C.ink }}>2026 FİNALİ</div>
        <div style={{ position: "absolute", left: 40, top: 135, display: "flex", alignItems: "center", gap: 18 }}>
          <Icon n="trophy" size={80} color={C.goldDeep} />
          <div style={{ fontFamily: TYPE, fontWeight: 700, fontSize: 40, color: C.ink }}>kupa onun</div>
        </div>
        <div style={{ position: "absolute", right: 40, top: 28, fontSize: 84, lineHeight: 1, fontWeight: 900, color: C.green, fontFamily: COND, opacity: fadeIn(f, wonAt + 10, 6) }}>✓</div>
      </Sheet>
    </AbsoluteFill>
  );
};

// ---------- I4 · Kore'nin 4 yıllık serisi bitti; "ama bir şey yine değişmedi" ----------
const STREAK = [
  { y: "2022", t: "DRX" }, { y: "2023", t: "T1" }, { y: "2024", t: "T1" }, { y: "2025", t: "T1" },
];
export const I4: B = ({ s }) => {
  const f = useCurrentFrame();
  const korAt = IS(6) - s;
  const endAt = IW(6, "bitti") - s;
  const butAt = IS(7) - s;
  const dim = interpolate(f, [butAt, butAt + 14], [1, 0.35], clamp);
  return (
    <AbsoluteFill>
      <Title text="DÜNYA ŞAMPİYONLARI" at={2} />
      <div style={{ position: "absolute", inset: 0, opacity: dim }}>
        {STREAK.map((c, i) => (
          <Sheet key={c.y} x={110 + i * 345} y={300} w={300} h={330} rot={[-2, 1, -1.5, 2][i]} at={korAt + i * 4} pin={C.ink}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 50, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 84, color: C.ink }}>{c.y}</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: C.ink }}>{c.t}</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 245, textAlign: "center" }}><Chip bg={C.blue} size={30}>KORE · LCK</Chip></div>
          </Sheet>
        ))}
        <Sheet x={1500} y={290} w={320} h={350} rot={-1} at={endAt} pin={C.gold} color="#FFF7E0">
          <div style={{ position: "absolute", left: 0, right: 0, top: 36, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 84, color: C.ink }}>2026</div>
          <div style={{ position: "absolute", left: 95, top: 135 }}><Logo id="blg" size={130} /></div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 280, textAlign: "center" }}><Chip bg={C.red} size={30}>ÇİN · LPL</Chip></div>
        </Sheet>
        {/* the Korean run gets crossed out */}
        <div style={{ position: "absolute", left: 100, top: 446, height: 12, borderRadius: 7, background: C.red, width: interpolate(f, [endAt, endAt + 12], [0, 1360], clamp), rotate: "-2deg", boxShadow: "0 4px 10px rgba(0,0,0,0.3)" }} />
        <Stamp text="4 YILLIK SERİ BİTTİ" at={endAt + 10} color={C.red} size={60} rot={-5} style={{ left: 420, top: 690 }} />
      </div>
      <Hand text="ama bir şey yine değişmedi..." at={butAt + 4} size={74} color={C.paper} style={{ left: 520, top: 860 }} />
    </AbsoluteFill>
  );
};
