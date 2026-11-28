import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

// Instagram carousel (1080x1350): Worlds 2026 Swiss stage surprises after day 4 (23–26 Oct). Results: notlar/kaynaklar.md.
// Team logos from Wikimedia Commons where they exist (TL, AL, TES: name chips). Sidecutterr look: light, LoL gold + navy,
// blurred Riot art behind white cards. Our hooded mascot appears small on the inner slides; never Motha's bulb.

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = { navy: "#0B1F3A", muted: "#4A5A72", gold: "#C8A04A", goldSoft: "#F3E6C4", card: "#FFFFFF", line: "#D6E0EE" };
const N = 6;

const Bg: React.FC<{ art: string; pos?: string }> = ({ art, pos = "50% 30%" }) => (
  <AbsoluteFill style={{ background: "#E3EDF9" }}>
    <Img src={staticFile(`img/${art}_splash.jpg`)} style={{ position: "absolute", inset: -40, width: 1160, height: 1430, objectFit: "cover", objectPosition: pos, filter: "blur(8px) brightness(1.08) saturate(1.1)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(247,250,255,0.80) 0%, rgba(235,242,252,0.72) 100%)" }} />
  </AbsoluteFill>
);

const Pill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: "inline-block", padding: "10px 22px", borderRadius: 40, background: C.navy, color: C.goldSoft, fontFamily: SANS, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>{children}</div>
);

const Footer: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ position: "absolute", left: 64, right: 64, bottom: 44, display: "flex", justifyContent: "space-between", fontFamily: SANS, fontWeight: 800, fontSize: 26, color: C.navy, opacity: 0.75 }}>
    <span>@sidecutterrz</span>
    <span>{n} / {N}</span>
  </div>
);

// y = top edge; without y the mascot stands on the bottom of its box
const Mascot: React.FC<{ pose: string; x: number; y?: number; size: number; flip?: boolean }> = ({ pose, x, y, size, flip }) => (
  <Img src={staticFile(`maskot/${pose}.png`)} style={{ position: "absolute", left: x, ...(y === undefined ? { bottom: -20 } : { top: y }), width: size, height: size, scale: flip ? "-1 1" : undefined, filter: "drop-shadow(0 18px 24px rgba(11,31,58,0.30))" }} />
);

const Page: React.FC<{ art: string; pos?: string; n: number; tag: string; title: React.ReactNode; children: React.ReactNode }> = ({ art, pos, n, tag, title, children }) => (
  <AbsoluteFill style={{ fontFamily: SANS }}>
    <Bg art={art} pos={pos} />
    <div style={{ position: "absolute", left: 64, right: 64, top: 70, bottom: 120, display: "flex", flexDirection: "column" }}>
      <div>
        <Pill>{tag}</Pill>
        <div style={{ marginTop: 22, fontWeight: 900, fontSize: 74, lineHeight: 1.06, color: C.navy, letterSpacing: -1 }}>{title}</div>
      </div>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", paddingTop: 20 }}>{children}</div>
    </div>
    <Footer n={n} />
  </AbsoluteFill>
);

// one rule card: coloured edge, name, what it does
const Card: React.FC<{ name: string; color: string; text: React.ReactNode; w?: number }> = ({ name, color, text, w = 952 }) => (
  <div style={{ width: w, boxSizing: "border-box", padding: "26px 32px 28px 36px", borderRadius: 26, background: C.card, borderLeft: `12px solid ${color}`, boxShadow: "0 14px 34px rgba(11,31,58,0.14)", marginBottom: 22 }}>
    <div style={{ fontWeight: 900, fontSize: 44, color, letterSpacing: 0.5 }}>{name}</div>
    <div style={{ marginTop: 8, fontWeight: 600, fontSize: 36, lineHeight: 1.28, color: C.navy }}>{text}</div>
  </div>
);


const LOGO: Record<string, string | undefined> = { T1: "t1.svg", DK: "dk.svg", "Gen.G": "geng.svg", KC: "kc.svg", KOI: "mkoi.webp", BLG: "blg.png", iG: "ig.png" };
const FULL: Record<string, string> = { T1: "T1", DK: "Dplus KIA", "Gen.G": "Gen.G", KC: "Karmine Corp", KOI: "Movistar KOI", BLG: "Bilibili Gaming", iG: "Invictus Gaming", TL: "Team Liquid", AL: "Anyone's Legend", TES: "Top Esports", HLE: "Hanwha Life" };

// team mark: real logo when Commons has one, otherwise a clean name chip (no made-up logos)
const Team: React.FC<{ t: string; size?: number }> = ({ t, size = 84 }) =>
  LOGO[t] ? (
    <div style={{ width: size, height: size, borderRadius: 18, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 16px rgba(11,31,58,0.15)" }}>
      <Img src={staticFile(`logo/${LOGO[t]}`)} style={{ width: size * 0.8, height: size * 0.8, objectFit: "contain" }} />
    </div>
  ) : (
    <div style={{ width: size, height: size, borderRadius: 18, background: C.navy, color: C.goldSoft, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: size * 0.32 }}>{t}</div>
  );

// one match row: winner (left, green) beats loser (right)
const Mac: React.FC<{ w: string; l: string; note?: string }> = ({ w, l, note }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "18px 26px", borderRadius: 24, background: C.card, boxShadow: "0 14px 34px rgba(11,31,58,0.14)", marginBottom: 18 }}>
    <Team t={w} />
    <div style={{ flex: 1 }}>
      <div style={{ fontWeight: 900, fontSize: 38, color: "#1F8A4C" }}>{FULL[w]} <span style={{ color: C.navy, fontWeight: 700, fontSize: 30 }}>yendi</span></div>
      <div style={{ fontWeight: 700, fontSize: 30, color: C.muted }}>{FULL[l]}{note ? ` · ${note}` : ""}</div>
    </div>
    <Team t={l} size={64} />
  </div>
);

const S1: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SANS, background: "#0B1F3A" }}>
    <Img src={staticFile("img/Xayah_splash.jpg")} style={{ position: "absolute", inset: 0, width: 1080, height: 1350, objectFit: "cover", objectPosition: "38% 50%", filter: "brightness(0.9) saturate(1.1)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,14,30,0.85) 0%, rgba(6,14,30,0.35) 40%, rgba(6,14,30,0) 58%, rgba(6,14,30,0.6) 100%)" }} />
    <div style={{ position: "absolute", left: 64, right: 64, top: 74, textAlign: "center" }}>
      <div style={{ display: "inline-block", padding: "10px 24px", borderRadius: 40, background: C.gold, color: C.navy, fontWeight: 900, fontSize: 28, letterSpacing: 2 }}>WORLDS 2026 · İSVİÇRE AŞAMASI</div>
      <div style={{ marginTop: 24, fontWeight: 900, fontSize: 88, lineHeight: 1.03, color: "#fff", letterSpacing: -1, textShadow: "0 6px 26px rgba(0,0,0,0.6)" }}>
        ÇİN'İN 1 NUMARASI <span style={{ color: "#FFD45A" }}>0-3 İLE ELENDİ</span>
      </div>
      <div style={{ marginTop: 18, fontWeight: 700, fontSize: 36, color: "#F3E6C4", textShadow: "0 4px 18px rgba(0,0,0,0.7)" }}>İlk 4 günde kimsenin beklemediği anlar</div>
    </div>
    <Mascot pose="sc_sasirma" x={640} size={430} />
    <div style={{ position: "absolute", right: 56, bottom: 48, padding: "12px 26px", borderRadius: 40, background: "rgba(255,255,255,0.92)", color: C.navy, fontWeight: 900, fontSize: 28 }}>KAYDIR →</div>
    <div style={{ position: "absolute", left: 56, bottom: 58, color: "#fff", fontWeight: 800, fontSize: 26, opacity: 0.85 }}>@sidecutterrz</div>
  </AbsoluteFill>
);

const S2: React.FC = () => (
  <Page art="Azir" n={2} tag="1. GÜN · 23 EKİM" title={<>Çin liginin <span style={{ color: C.gold }}>4 takımı da</span> kaybetti</>}>
    <Mac w="Gen.G" l="iG" />
    <Mac w="HLE" l="TES" />
    <Mac w="KOI" l="BLG" note="Çin'in 2 numarası" />
    <Mac w="KC" l="AL" note="Çin'in 1 numarası" />
  </Page>
);

const S3: React.FC = () => (
  <Page art="Xayah" n={3} tag="ANYONE'S LEGEND" title={<>Çin'in 1 numarası <span style={{ color: C.gold }}>3 maçta elendi</span></>}>
    <Card name="1. GÜN" color="#C2408E" text="Karmine Corp'a kaybetti." />
    <Card name="2. GÜN" color="#B8862B" text="Top Esports'a kaybetti." />
    <Card name="4. GÜN · 26 EKİM" color="#1F8A4C" text={<>Team Liquid serisi <b>2-0</b> kazanıp eledi. Yeon'un Xayah'ı farkı yarattı.</>} w={700} />
    <Mascot pose="sc_gosterme" x={700} size={330} />
  </Page>
);

const S4: React.FC = () => (
  <Page art="Aatrox" n={4} tag="2. GÜN · 24 EKİM" title={<>DK, T1'i <span style={{ color: C.gold }}>yine geriden gelip</span> yendi</>}>
    <Mac w="DK" l="T1" note="Kadim Ejderha ile dönüş" />
    <Card name="ELDER DÖNÜŞÜ" color="#3E4C63" text="Geride olan DK, Kadim Ejderha'yla maçı çevirdi. Bu, turnuvadaki ikinci geri dönüşüydü." />
    <Card name="SONUÇ" color="#2E7BD6" text="DK ve Gen.G 3-0 ile çeyrek finale ilk çıkan iki takım oldu." />
  </Page>
);

const Row3: React.FC<{ rec: string; color: string; teams: string[]; note?: string }> = ({ rec, color, teams, note }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 22px", borderRadius: 22, background: C.card, boxShadow: "0 10px 26px rgba(11,31,58,0.12)", marginBottom: 16, borderLeft: `12px solid ${color}` }}>
    <div style={{ width: 120, fontWeight: 900, fontSize: 46, color }}>{rec}</div>
    <div style={{ flex: 1, display: "flex", flexWrap: "wrap", gap: 10 }}>
      {teams.map((t) => <Team key={t} t={t} size={70} />)}
    </div>
    {note && <div style={{ fontWeight: 800, fontSize: 24, color, width: 150, textAlign: "right" }}>{note}</div>}
  </div>
);

const S5: React.FC = () => (
  <Page art="Ahri" n={5} tag="4. GÜNÜN SONUNDA" title={<>Tablo <span style={{ color: C.gold }}>nasıl?</span></>}>
    <Row3 rec="3-0" color="#1F8A4C" teams={["Gen.G", "DK"]} note="çeyrek finalde" />
    <Row3 rec="2-1" color="#2E7BD6" teams={["KOI", "iG", "TES", "T1", "BLG"]} note="+ LYON" />
    <Row3 rec="1-2" color="#B8862B" teams={["HLE", "KC", "TL"]} note="+ G2, CFO, LOS" />
    <Row3 rec="0-3" color="#C2412D" teams={["AL"]} note="+ TSW · elendi" />
    <div style={{ fontWeight: 700, fontSize: 30, color: C.muted, marginTop: 6 }}>Maçlar 28 Ekim'de devam ediyor. Final 14 Kasım'da.</div>
  </Page>
);

const S6: React.FC = () => (
  <Page art="Jinx" n={6} tag="SIRA SİZDE" title={<>Sizce Worlds'ü <span style={{ color: C.gold }}>kim alır?</span></>}>
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", width: 640 }}>
      {["Gen.G", "DK", "T1", "BLG", "KOI", "iG"].map((t) => <Team key={t} t={t} size={120} />)}
    </div>
    <div style={{ marginTop: 34, display: "inline-block", padding: "18px 34px", borderRadius: 30, background: C.navy, color: C.goldSoft, fontWeight: 900, fontSize: 40, width: "fit-content" }}>💬 Yorumlara yaz</div>
    <Mascot pose="sc_gosterme" x={640} size={400} />
  </Page>
);

export const SLIDES = [S1, S2, S3, S4, S5, S6];
