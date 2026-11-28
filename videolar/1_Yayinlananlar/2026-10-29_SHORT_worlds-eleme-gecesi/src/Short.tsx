import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { QAProbe } from "./QAProbe";
import { lines, lineStart, SHORT_FRAMES } from "./data";

// Worlds 2026 Short (1080x1920): KC – CFO elimination series + BLG – TES. Same look as the 28 Oct Worlds carousel:
// light, LoL gold + navy, blurred Riot splash behind white cards, our hooded mascot. No match footage (Riot's, Content ID).
// Team logos from Wikimedia Commons where they exist; CFO and TES get name chips (no made-up logos).
// One scene per narration line (metin.txt order). Important content stays between y 200 and 1450 (YouTube UI below).

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const C = { navy: "#0B1F3A", muted: "#4A5A72", gold: "#C8A04A", goldSoft: "#F3E6C4", card: "#FFFFFF", red: "#C2412D", green: "#1F8A4C", blue: "#2E7BD6" };

const LOGO: Record<string, string | undefined> = { DK: "dk.svg", "Gen.G": "geng.svg", KC: "kc.svg", BLG: "blg.png" };
const FULL: Record<string, string> = { KC: "Karmine Corp", CFO: "CTBC Flying Oyster", BLG: "Bilibili Gaming", TES: "Top Esports", AL: "Anyone's Legend", DK: "Dplus KIA", "Gen.G": "Gen.G" };

const Still = React.createContext(false);
const useIn = (delay = 0) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const still = React.useContext(Still);
  return still ? 1 : spring({ frame: f - delay, fps, config: { damping: 16, stiffness: 120 } });
};

const Bg: React.FC<{ art: string; pos?: string; dark?: boolean }> = ({ art, pos = "50% 30%", dark }) => {
  const f = useCurrentFrame();
  const drift = interpolate(f, [0, 300], [0, -60], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: dark ? C.navy : "#E3EDF9", overflow: "hidden" }}>
      <Img src={staticFile(`img/${art}_splash.jpg`)} style={{ position: "absolute", top: -40, left: -200 + drift, width: 1480, height: 2000, objectFit: "cover", objectPosition: pos, filter: dark ? "brightness(0.85) saturate(1.1)" : "blur(8px) brightness(1.08) saturate(1.1)" }} />
      <AbsoluteFill style={{ background: dark ? "linear-gradient(180deg, rgba(6,14,30,0.82) 0%, rgba(6,14,30,0.25) 45%, rgba(6,14,30,0.75) 100%)" : "linear-gradient(180deg, rgba(247,250,255,0.82) 0%, rgba(235,242,252,0.74) 100%)" }} />
    </AbsoluteFill>
  );
};

const Pill: React.FC<{ children: React.ReactNode; gold?: boolean }> = ({ children, gold }) => (
  <div style={{ display: "inline-block", padding: "12px 26px", borderRadius: 40, background: gold ? C.gold : C.navy, color: gold ? C.navy : C.goldSoft, fontWeight: 900, fontSize: 32, letterSpacing: 2 }}>{children}</div>
);

const Team: React.FC<{ t: string; size?: number }> = ({ t, size = 150 }) =>
  LOGO[t] ? (
    <div style={{ width: size, height: size, borderRadius: size * 0.2, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 26px rgba(11,31,58,0.22)" }}>
      <Img src={staticFile(`logo/${LOGO[t]}`)} style={{ width: size * 0.78, height: size * 0.78, objectFit: "contain" }} />
    </div>
  ) : (
    <div style={{ width: size, height: size, borderRadius: size * 0.2, background: C.navy, color: C.goldSoft, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: size * 0.3, boxShadow: "0 10px 26px rgba(11,31,58,0.22)" }}>{t}</div>
  );

const Mascot: React.FC<{ pose: string; x: number; y: number; size: number; flip?: boolean }> = ({ pose, x, y, size, flip }) => {
  const s = useIn(6);
  return <Img src={staticFile(`maskot/${pose}.png`)} style={{ position: "absolute", left: x, top: y + (1 - s) * 80, width: size, height: size, opacity: s, scale: flip ? "-1 1" : undefined, filter: "drop-shadow(0 18px 24px rgba(11,31,58,0.30))" }} />;
};

const Head: React.FC<{ tag: string; title: React.ReactNode; gold?: boolean; light?: boolean }> = ({ tag, title, gold, light }) => {
  const s = useIn(0);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 210, opacity: s, transform: `translateY(${(1 - s) * 30}px)` }}>
      <Pill gold={gold}>{tag}</Pill>
      <div style={{ marginTop: 26, fontWeight: 900, fontSize: 88, lineHeight: 1.05, letterSpacing: -1, color: light ? "#fff" : C.navy, textShadow: light ? "0 6px 26px rgba(0,0,0,0.6)" : undefined }}>{title}</div>
    </div>
  );
};

const Versus: React.FC<{ a: string; b: string; note: string; color: string; delay?: number }> = ({ a, b, note, color, delay = 4 }) => {
  const s = useIn(delay);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 620, padding: "40px 36px", borderRadius: 32, background: C.card, borderLeft: `14px solid ${color}`, boxShadow: "0 18px 40px rgba(11,31,58,0.18)", opacity: s, transform: `scale(${0.9 + 0.1 * s})` }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ textAlign: "center", width: 330 }}>
          <div style={{ display: "flex", justifyContent: "center" }}><Team t={a} /></div>
          <div style={{ marginTop: 16, fontWeight: 900, fontSize: 38, color: C.navy }}>{FULL[a]}</div>
        </div>
        <div style={{ fontWeight: 900, fontSize: 80, color: C.gold }}>VS</div>
        <div style={{ textAlign: "center", width: 330 }}>
          <div style={{ display: "flex", justifyContent: "center" }}><Team t={b} /></div>
          <div style={{ marginTop: 16, fontWeight: 900, fontSize: 38, color: C.navy }}>{FULL[b]}</div>
        </div>
      </div>
      <div style={{ marginTop: 26, textAlign: "center", fontWeight: 800, fontSize: 40, color }}>{note}</div>
    </div>
  );
};

const Card: React.FC<{ name: string; color: string; text: React.ReactNode; top: number; delay?: number }> = ({ name, color, text, top, delay = 4 }) => {
  const s = useIn(delay);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top, padding: "30px 36px 32px 40px", borderRadius: 28, background: C.card, borderLeft: `14px solid ${color}`, boxShadow: "0 14px 34px rgba(11,31,58,0.16)", opacity: s, transform: `translateX(${(1 - s) * 60}px)` }}>
      <div style={{ fontWeight: 900, fontSize: 48, color }}>{name}</div>
      <div style={{ marginTop: 10, fontWeight: 600, fontSize: 42, lineHeight: 1.28, color: C.navy }}>{text}</div>
    </div>
  );
};

// 0 · hook (dark, gold)
const S0: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SANS }}>
    <Bg art="Jinx" pos="45% 30%" dark />
    <Head tag="WORLDS 2026 · İSVİÇRE AŞAMASI" gold light title={<>BU GECE BİR TAKIM <span style={{ color: "#FFD45A" }}>EVİNE DÖNÜYOR</span></>} />
    <Versus a="KC" b="CFO" note="Kaybeden elenir" color={C.red} delay={10} />
    <Mascot pose="sc_sasirma" x={600} y={1075} size={370} />
  </AbsoluteFill>
);

// 1 · both 1-2
const S1: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SANS }}>
    <Bg art="Azir" />
    <Head tag="29 EKİM · 23:00" title={<>İkisi de <span style={{ color: C.gold }}>1 galibiyet, 2 mağlubiyette</span></>} />
    <Versus a="KC" b="CFO" note="1-2   ·   1-2" color={C.gold} />
    <Mascot pose="sc_duruyor" x={600} y={1075} size={370} />
  </AbsoluteFill>
);

// 2 · Bo3, loser out
const S2: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SANS }}>
    <Bg art="Aatrox" />
    <Head tag="ÜÇ MAÇLIK SERİ" title={<>Kaybeden <span style={{ color: C.red }}>turnuvaya veda ediyor</span></>} />
    <Card name="2 MAÇ ALAN KAZANIR" color={C.green} text="Kazanan 2-2'ye çıkıp yoluna devam ediyor." top={640} />
    <Card name="KAYBEDEN" color={C.red} text="1-3 ile Worlds'e veda ediyor." top={900} delay={12} />
    <Mascot pose="sc_sasirma" x={640} y={1120} size={320} />
  </AbsoluteFill>
);

// 3 · KC beat AL on day 1
const S3: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SANS }}>
    <Bg art="Xayah" />
    <Head tag="KARMINE CORP" title={<>İlk gün <span style={{ color: C.gold }}>Çin'in 1 numarasını</span> yenmişti</>} />
    <div style={{ position: "absolute", left: 70, right: 70, top: 800, display: "flex", alignItems: "center", gap: 28, padding: "30px 36px", borderRadius: 28, background: C.card, boxShadow: "0 14px 34px rgba(11,31,58,0.16)" }}>
      <Team t="KC" size={130} />
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 900, fontSize: 46, color: C.green }}>Karmine Corp <span style={{ color: C.navy, fontWeight: 700, fontSize: 36 }}>yendi</span></div>
        <div style={{ fontWeight: 700, fontSize: 36, color: C.muted }}>Anyone's Legend · 1. gün</div>
      </div>
      <Team t="AL" size={96} />
    </div>
    <Mascot pose="sc_gosterme" x={620} y={1060} size={360} />
  </AbsoluteFill>
);

// 4 · BLG – TES, winner to quarterfinals
const S4: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SANS }}>
    <Bg art="Ahri" />
    <Head tag="AYNI GECE" title={<>BLG – TES: <span style={{ color: C.green }}>kazanan çeyrek finalde</span></>} />
    <Versus a="BLG" b="TES" note="2-1   ·   2-1" color={C.green} />
    <Mascot pose="sc_gosterme" x={600} y={1075} size={370} flip />
  </AbsoluteFill>
);

// 5 · 8 quarterfinal seats
const S5: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: SANS }}>
      <Bg art="Jinx" />
      <Head tag="ÇEYREK FİNAL" title={<>8 koltuk, <span style={{ color: C.gold }}>her gece biri daha doluyor</span></>} />
      <div style={{ position: "absolute", left: 70, right: 70, top: 800, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 26 }}>
        {Array.from({ length: 8 }).map((_, i) => {
          const s = spring({ frame: f - 4 - i * 4, fps: 30, config: { damping: 16 } });
          const t = i === 0 ? "Gen.G" : i === 1 ? "DK" : undefined;
          return (
            <div key={i} style={{ height: 200, borderRadius: 28, background: t ? C.card : "rgba(255,255,255,0.45)", border: t ? "none" : `5px dashed ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: s, transform: `scale(${0.8 + 0.2 * s})` }}>
              {t ? <Team t={t} size={150} /> : <div style={{ fontWeight: 900, fontSize: 70, color: C.gold }}>?</div>}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 1290, fontWeight: 700, fontSize: 36, color: C.muted }}>Kura 31 Ekim'de, maçlar beş oyunluk.</div>
    </AbsoluteFill>
  );
};

// 6 · question
const S6: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SANS }}>
    <Bg art="Jinx" pos="45% 30%" />
    <Head tag="SIRA SİZDE" title={<>Bu gece kim <span style={{ color: C.gold }}>evine dönüyor?</span></>} />
    <div style={{ position: "absolute", left: 70, top: 800, display: "flex", gap: 40, alignItems: "center" }}>
      <Team t="KC" size={190} />
      <div style={{ fontWeight: 900, fontSize: 64, color: C.gold }}>mı?</div>
      <Team t="CFO" size={190} />
    </div>
    <div style={{ position: "absolute", left: 70, top: 1060, padding: "20px 38px", borderRadius: 30, background: C.navy, color: C.goldSoft, fontWeight: 900, fontSize: 46 }}>💬 Yorumlara yaz</div>
    <Mascot pose="sc_gosterme" x={640} y={980} size={400} />
  </AbsoluteFill>
);

// 7 · follow
const S7: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SANS }}>
    <Bg art="Xayah" dark />
    <div style={{ position: "absolute", left: 70, right: 70, top: 520, textAlign: "center" }}>
      <div style={{ fontWeight: 900, fontSize: 110, color: "#fff", textShadow: "0 6px 26px rgba(0,0,0,0.6)" }}>TAKİP ET</div>
      <div style={{ marginTop: 20, fontWeight: 800, fontSize: 44, color: C.goldSoft }}>Worlds'ü her gün buradan izle</div>
    </div>
    <Mascot pose="sc_selam" x={290} y={860} size={500} />
  </AbsoluteFill>
);

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7];

export const Short: React.FC = () => (
  <AbsoluteFill style={{ background: C.navy }}>
    {SCENES.map((Scene, i) => {
      const from = lineStart(i);
      const to = i + 1 < SCENES.length ? lineStart(i + 1) : SHORT_FRAMES;
      return (
        <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)}>
          <Still.Provider value={i === 0}>
            <Scene />
          </Still.Provider>
        </Sequence>
      );
    })}
    {/* ChatGPT cover, first 4 frames (0.13 s) full screen — Sidecutterr rule, kontrol G10 */}
    <Sequence from={0} durationInFrames={4}>
      <Img src={staticFile("kapak.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    </Sequence>
    <Audio src={staticFile("voice.mp3")} />
    <QAProbe />
  </AbsoluteFill>
);

export const SCENE_COUNT = SCENES.length;
export const LINE_COUNT = lines.length;
