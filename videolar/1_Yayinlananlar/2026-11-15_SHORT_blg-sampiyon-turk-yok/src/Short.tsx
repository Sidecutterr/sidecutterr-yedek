// Sidecutterr · uzun videoya yönlendiren Short 1 (2026-11-15): Worlds 2026'yı BLG aldı, sahnede yine Türk takımı yoktu.
// Görsel dil: uzun videodaki "dedektif panosu" (mantar pano, iğneli kâğıtlar, damga, el yazısı), dikey için yeniden kuruldu.
// Kurallar: her öğe kendi kelimesinde (timeline.json), y 1450 altı boş, kanal adı yok, gerçek logolar, kapak ilk 4 kare.
import React from "react";
import { AbsoluteFill, Img, Sequence, getStaticFiles, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { QAProbe } from "./QAProbe";
import { FPS, LANG, SHORT_FRAMES, lines } from "./data";
import { C, COND, Chip, HAND, Icon, IconName, Kinetic, LEnd, LS, Logo, Role, Sheet, Stamp, TYPE, WA, clamp, easeOut, fadeIn, pulse, sp } from "./kit2";

type B = React.FC<{ s: number }>;
const useR = (s: number) => (abs: number) => abs - s;

// cover: ChatGPT image as the first 4 frames once public/img/kapak.jpg exists; without it the first scene shows
const HAS_COVER = getStaticFiles().some((f) => f.name === "img/kapak.jpg");
const COVER_FRAMES = 4;

const shadowText = "0 6px 20px rgba(40,15,0,0.65)";

// ---------- S0 · Worlds 2026'nın şampiyonu: BLG ----------
const S0: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const champAt = r(WA(0, "şampiyonu"));
  const blgAt = r(WA(0, "BLG"));
  const q = f < blgAt ? 1 : 0;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 270, display: "flex", justifyContent: "center" }}>
        <Kinetic size={190} color={C.paper} center words={[{ t: "WORLDS", at: -12 }, { t: "2026", at: r(WA(0, "2026")), hi: true, c: C.gold }]} style={{ textShadow: shadowText }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 480, display: "flex", justifyContent: "center" }}>
        <Kinetic size={120} color={C.paper} center words={[{ t: "ŞAMPİYONU", at: champAt }]} style={{ textShadow: shadowText }} />
      </div>
      <Sheet x={170} y={660} w={740} h={720} rot={-1.5} at={-14}>
        {/* trophy on "şampiyonu" */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 50, display: "flex", justifyContent: "center", opacity: fadeIn(f, champAt, 6), scale: `${sp(f, champAt, 10, 180)}` }}>
          <Icon n="trophy" size={190} color={C.goldDeep} />
        </div>
        {/* question mark until the name is said, then the BLG logo slams in */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 270, textAlign: "center", fontFamily: HAND, fontSize: 300, lineHeight: 1, color: C.muted, opacity: q, scale: `${1 + 0.05 * Math.sin(f / 5)}` }}>?</div>
        {f >= blgAt && (
          <div style={{ position: "absolute", left: 195, top: 250, scale: `${interpolate(sp(f, blgAt, 9, 240), [0, 1], [1.8, 1])}` }}>
            <Logo id="blg" size={350} />
          </div>
        )}
      </Sheet>
    </AbsoluteFill>
  );
};

// ---------- S1 · Final: BLG 3-1 Gen.G, MVP Knight ----------
const S1: B = ({s}) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const gAt = r(WA(1, "Gen"));
  const scoreAt = r(WA(1, "üç"));
  const mvpAt = r(WA(1, "MVP"));
  const knightAt = r(WA(1, "Knight"));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center" }}>
        <Kinetic size={120} color={C.paper} center words={[{ t: "FİNAL", at: r(WA(1, "Finalde")) }]} style={{ textShadow: shadowText }} />
      </div>
      <Sheet x={70} y={380} w={430} h={530} rot={-2} at={-12}>
        <div style={{ position: "absolute", left: 85, top: 40 }}><Logo id="blg" size={260} /></div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 26, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 50, color: C.ink }}>BLG</div>
        <Stamp text="ŞAMPİYON" at={6} color={C.green} size={50} rot={-6} style={{ left: 80, top: 318 }} />
      </Sheet>
      <Sheet x={580} y={380} w={430} h={530} rot={1.8} at={gAt} from="right">
        <div style={{ position: "absolute", left: 85, top: 40 }}><Logo id="geng" size={260} /></div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 26, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 50, color: C.ink }}>GEN.G</div>
      </Sheet>
      {/* score between and below the two sheets */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 905, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 180, lineHeight: 1, color: C.gold,
        textShadow: "0 10px 30px rgba(40,15,0,0.75)", opacity: fadeIn(f, scoreAt, 5), scale: `${pulse(f, scoreAt, 0.2)}` }}>3 – 1</div>
      {/* MVP card */}
      <Sheet x={110} y={1100} w={860} h={320} rot={-1} at={mvpAt} pin={C.gold} color="#FFF7E0">
        <div style={{ position: "absolute", left: 40, top: 50, display: "flex", alignItems: "center", gap: 18 }}>
          <Logo id="blg" size={120} />
          <Role r="middle" size={90} />
        </div>
        <div style={{ position: "absolute", left: 300, top: 40, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: C.red }}>FİNAL MVP'Sİ</div>
        <div style={{ position: "absolute", left: 300, top: 115, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 170, lineHeight: 1, color: C.ink, opacity: fadeIn(f, knightAt, 5), scale: `${pulse(f, knightAt, 0.12)}`, transformOrigin: "left" }}>KNIGHT</div>
      </Sheet>
    </AbsoluteFill>
  );
};

// ---------- S2 · "Ama bu finalde de bir şey eksikti." — a piece of the final photo tears off ----------
const S2: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const missAt = r(WA(2, "eksikti"));
  const tear = interpolate(f, [missAt, missAt + 16], [0, 1], { ...clamp, easing: easeOut });
  const gx = interpolate(f, [missAt - 6, missAt + 8], [1100, 740], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center" }}>
        <Kinetic size={110} color={C.paper} center words={[{ t: "AMA", at: r(WA(2, "Ama")) }, { t: "BU", at: r(WA(2, "bu")) }, { t: "FİNALDE...", at: r(WA(2, "finalde")) }]} style={{ textShadow: shadowText }} />
      </div>
      <Sheet x={110} y={420} w={860} h={820} rot={1.2} at={0} pin={C.ink} tape>
        <div style={{ position: "absolute", left: 40, top: 40, right: 40, height: 560, background: "#1f2633", borderRadius: 4, overflow: "hidden" }}>
          {/* stage lights */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 0%, rgba(255,226,160,0.45) 0%, rgba(0,0,0,0) 60%)" }} />
          <div style={{ position: "absolute", left: 50, top: 150, display: "flex", gap: 60, alignItems: "center" }}>
            <div style={{ width: 290, height: 290, borderRadius: 14, background: "rgba(255,255,255,0.92)", display: "flex", alignItems: "center", justifyContent: "center" }}><Logo id="blg" size={220} /></div>
            <div style={{ width: 290, height: 290, borderRadius: 14, background: "rgba(255,255,255,0.92)", display: "flex", alignItems: "center", justifyContent: "center" }}><Logo id="geng" size={220} /></div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 470, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: C.gold }}>WORLDS 2026 FİNALİ</div>
        </div>
        <div style={{ position: "absolute", left: 40, top: 630, fontFamily: TYPE, fontWeight: 700, fontSize: 40, color: C.ink }}>FİNAL · BLG 3–1 GEN.G</div>
        {/* torn-off corner: a dashed hole where something should be */}
        <div style={{ position: "absolute", right: 30, bottom: 30, width: 260, height: 200, border: `6px dashed ${C.red}`, borderRadius: 8, opacity: fadeIn(f, missAt, 4), background: "#1B2433",
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HAND, fontSize: 170, color: C.gold }}>?</div>
        {f >= missAt && (
          <div data-qa-ignore style={{ position: "absolute", right: 30, bottom: 30, width: 260, height: 200, background: C.paper, borderRadius: 6, boxShadow: "0 10px 20px rgba(0,0,0,0.35)",
            translate: `${tear * 700}px ${tear * -500}px`, rotate: `${tear * 40}deg`, opacity: 1 - tear }} />
        )}
      </Sheet>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1270, textAlign: "center", fontFamily: HAND, fontSize: 100, color: C.paper, rotate: "-3deg", textShadow: shadowText, opacity: fadeIn(f, missAt, 3), scale: `${pulse(f, missAt, 0.12)}` }}>bir şey eksikti...</div>
      <div data-qa-ignore style={{ position: "absolute", left: gx, top: 1000 + Math.sin(f / 8) * 12, opacity: fadeIn(f, missAt - 6, 4) * interpolate(f, [missAt + 20, missAt + 28], [1, 0], clamp) }}>
        <Icon n="glass" size={230} color={C.ink} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- S3 · Boş Türk koltuğu ----------
const Chair: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <g fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M30 10h40v40H30z" />
      <path d="M24 52h52v10H24z" />
      <path d="M30 62v30M70 62v30M38 62l-4 24M62 62l4 24" />
    </g>
  </svg>
);
const S3: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const trAt = r(WA(3, "Türk"));
  const noAt = r(WA(3, "yoktu"));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center" }}>
        <Kinetic size={120} color={C.paper} center words={[{ t: "SAHNEDE", at: r(WA(3, "Sahnede")) }, { t: "YİNE", at: r(WA(3, "yine")), hi: true, c: C.red }]} style={{ textShadow: shadowText }} />
      </div>
      <Sheet x={100} y={420} w={880} h={960} rot={-1} at={0} pin={C.red} color="#202634">
        <div style={{ position: "absolute", inset: 0, borderRadius: 6, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 140, top: -40, width: 600, height: 1000, background: "linear-gradient(180deg, rgba(255,236,190,0.55), rgba(255,236,190,0.05))", clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)", opacity: 0.7 + 0.15 * Math.sin(f / 6) }} />
          <div style={{ position: "absolute", left: 140, top: 830, width: 600, height: 90, borderRadius: "50%", background: "rgba(255,236,190,0.28)" }} />
        </div>
        <div style={{ position: "absolute", left: 190, top: 260, opacity: 0.95 }}><Chair size={500} color={C.paper} /></div>
        {/* Turkish flag on the empty chair, greyed */}
        <div style={{ position: "absolute", left: 340, top: 300, opacity: fadeIn(f, trAt, 6) * 0.85, scale: `${sp(f, trAt, 11, 200)}`, rotate: "-4deg" }}>
          <Img src={staticFile("bayrak/turkey.svg")} style={{ width: 200, height: 133, objectFit: "cover", borderRadius: 4, filter: `grayscale(${interpolate(f, [noAt, noAt + 14], [0, 0.85], clamp)})`, boxShadow: "0 6px 14px rgba(0,0,0,0.4)" }} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: TYPE, fontWeight: 700, fontSize: 44, color: C.paper, opacity: fadeIn(f, trAt, 6) }}>TÜRK TAKIMI</div>
      </Sheet>
      <Stamp text="YOK" at={noAt} color={C.red} size={190} rot={-12} style={{ left: 320, top: 860, mixBlendMode: "normal", background: "rgba(246,238,221,0.9)" }} />
    </AbsoluteFill>
  );
};

// ---------- S4 · 2017–2022: her yıl bir Türk takımı Worlds'teydi ----------
const HIST: { y: number; id: string; name: string }[] = [
  { y: 2017, id: "fenerbahce", name: "1907 Fenerbahçe" },
  { y: 2018, id: "supermassive", name: "SuperMassive" },
  { y: 2019, id: "royalyouth", name: "Royal Youth" },
  { y: 2020, id: "supermassive", name: "SuperMassive" },
  { y: 2021, id: "galatasaray", name: "Galatasaray" },
  { y: 2022, id: "wildcats", name: "İstanbul Wildcats" },
];
const ROW0 = 420, ROWH = 166;
const S4: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const a17 = r(WA(4, "2017"));
  const a22 = r(WA(4, "2022"));
  const everyAt = r(WA(4, "her"));
  const teamAt = r(WA(4, "Türk"));
  const yearAt = (i: number) => (i === 0 ? a17 : i === 5 ? a22 : r(WA(4, "kadar")) + (i - 1) * 3);
  const str = interpolate(f, [everyAt, everyAt + 18], [0, 1], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center" }}>
        <Kinetic size={130} color={C.paper} center words={[{ t: "2017", at: a17, hi: true, c: C.red }, { t: "→", at: a22 }, { t: "2022", at: a22, hi: true, c: C.red }]} style={{ textShadow: shadowText }} />
      </div>
      {/* red string down the left edge, tying the six years */}
      <div style={{ position: "absolute", left: 33, top: ROW0 + 60, width: 8, height: (ROWH * 5) * str, background: C.string, borderRadius: 4, boxShadow: "0 3px 6px rgba(0,0,0,0.35)" }} />
      {HIST.map((h, i) => {
        const at = i * 2 - 8;
        const yAt = yearAt(i);
        const tAt = everyAt + i * 3;
        const ok = teamAt + i * 2;
        return (
          <Sheet key={h.y} x={60} y={ROW0 + i * ROWH} w={960} h={140} rot={[-1, 0.8, -0.6, 1, -0.8, 0.6][i]} at={at} from={i % 2 ? "right" : "left"} pin={false}>
            <div style={{ position: "absolute", left: 50, top: 12, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 104, lineHeight: 1, color: C.ink, opacity: fadeIn(f, Math.max(0, at + 6), 4), scale: `${pulse(f, yAt, 0.15)}` }}>{h.y}</div>
            {f >= tAt && (
              <div style={{ position: "absolute", left: 290, top: 10, display: "flex", alignItems: "center", gap: 24, opacity: fadeIn(f, tAt, 5), translate: `${(1 - sp(f, tAt, 12, 200)) * 60}px 0px` }}>
                <Logo id={h.id} size={120} />
                <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 52, color: C.ink, whiteSpace: "nowrap" }}>{h.name.toLocaleUpperCase(LANG)}</div>
              </div>
            )}
            <div style={{ position: "absolute", right: 34, top: 18, fontFamily: COND, fontWeight: 900, fontSize: 96, lineHeight: 1, color: C.green, opacity: fadeIn(f, ok, 4), scale: `${pulse(f, ok, 0.3)}` }}>✓</div>
          </Sheet>
        );
      })}
      <div style={{ position: "absolute", left: 22, top: ROW0 + 60 - 15, width: 30, height: 30, borderRadius: 15, background: C.red, opacity: str > 0 ? 1 : 0 }} />
    </AbsoluteFill>
  );
};

// ---------- S5 · 2023'ten beri ne değişti? ----------
const EMPTY = [2023, 2024, 2025, 2026];
const S5: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const a23 = r(WA(5, "2023"));
  const qAt = r(WA(5, "değişti"));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center" }}>
        <Kinetic size={130} color={C.paper} center words={[{ t: "2023'TEN", at: a23, hi: true, c: C.red }, { t: "BERİ", at: r(WA(5, "beri")) }]} style={{ textShadow: shadowText }} />
      </div>
      {EMPTY.map((y, i) => {
        const at = -4 + i * 2;
        const yIn = a23 + i * 4;
        const x = i % 2 ? 570 : 90;
        const yy = 430 + Math.floor(i / 2) * 380;
        return (
          <div key={y} style={{ position: "absolute", left: x, top: yy, width: 420, height: 340, borderRadius: 12, border: `7px dashed ${C.paper}`, background: "rgba(30,15,5,0.35)", rotate: `${[-2, 1.5, 1, -1.5][i]}deg`,
            opacity: fadeIn(f, at, 3), translate: `0px ${(1 - sp(f, at, 14, 220)) * 50}px`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 110, lineHeight: 1, color: C.paper, opacity: fadeIn(f, yIn, 5) }}>{y}</div>
            <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 110, lineHeight: 1, color: C.paper, opacity: 0.55 + 0.35 * Math.sin(f / 4 + i) }}>—</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1190, textAlign: "center", fontFamily: HAND, fontSize: 150, lineHeight: 1, color: C.gold, opacity: fadeIn(f, qAt, 4),
        scale: `${pulse(f, qAt + 2, 0.15)}`, rotate: "-3deg", textShadow: shadowText }}>NE DEĞİŞTİ?</div>
    </AbsoluteFill>
  );
};

// ---------- S6 · Dört şüpheli: kontenjan, para, izleyici, göç ----------
const SUSPECTS: { name: string; icon: IconName; word: string }[] = [
  { name: "KONTENJAN", icon: "ticket", word: "Kontenjan" },
  { name: "PARA", icon: "coin", word: "para" },
  { name: "İZLEYİCİ", icon: "eye", word: "izleyici" },
  { name: "GÖÇ", icon: "plane", word: "göç" },
];
const S6: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const fourAt = r(WA(6, "dört"));
  const susAt = r(WA(6, "şüpheliyi"));
  const askAt = r(WA(6, "sorguladık"));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center" }}>
        <Kinetic size={120} color={C.paper} center words={[{ t: "DÖRT", at: fourAt }, { t: "ŞÜPHELİ", at: susAt, hi: true, c: C.red }]} style={{ textShadow: shadowText }} />
      </div>
      {SUSPECTS.map((_, i) => (
        <div key={`ph${i}`} style={{ position: "absolute", left: i % 2 ? 560 : 80, top: 410 + Math.floor(i / 2) * 520, width: 440, height: 480, borderRadius: 8, border: `6px dashed ${C.paper}`, background: "rgba(30,15,5,0.3)",
          rotate: `${[-2.5, 2, 1.5, -2][i]}deg`, opacity: fadeIn(f, i * 2 - 6, 4), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HAND, fontSize: 200, color: C.paper }}>?</div>
      ))}
      {SUSPECTS.map((sx, i) => {
        const at = r(WA(6, sx.word));
        const x = i % 2 ? 560 : 80;
        const y = 410 + Math.floor(i / 2) * 520;
        return (
          <Sheet key={sx.name} x={x} y={y} w={440} h={480} rot={[-2.5, 2, 1.5, -2][i]} at={at} color="#fff" from="up">
            <div style={{ position: "absolute", left: 24, top: 40, right: 24, height: 300, background: "#2a2f3a", display: "flex", alignItems: "center", justifyContent: "center",
              backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.09) 0 2px, transparent 2px 40px)" }}>
              <div style={{ marginTop: -50 }}><Icon n={sx.icon} size={180} color={C.paper} /></div>
            </div>
            <Stamp text="SORGULANDI" at={askAt + 6 + i * 3} color={C.red} size={46} rot={-5} style={{ left: 85, top: 268, mixBlendMode: "normal", background: "rgba(246,238,221,0.95)" }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 76, color: C.ink }}>{sx.name}</div>
            {f >= susAt && <div style={{ position: "absolute", left: 30, top: 50, opacity: fadeIn(f, susAt + i * 2, 4), fontFamily: TYPE, fontWeight: 700, fontSize: 34, color: C.gold }}>#{i + 1}</div>}
          </Sheet>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- S7 · Tamamı YouTube kanalımda, takip et ----------
const S7: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const longAt = r(WA(7, "YouTube"));
  const followAt = r(WA(7, "takip"));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, right: 60, top: 230, display: "flex", justifyContent: "center" }}>
        <Kinetic size={140} color={C.paper} center words={[{ t: "TAMAMI", at: r(WA(7, "Tamamı")) }, { t: "YOUTUBE", at: longAt, hi: true, c: C.red }, { t: "KANALIMDA", at: r(WA(7, "kanalımda")) }]} style={{ textShadow: shadowText }} />
      </div>
      <Sheet x={70} y={600} w={940} h={600} rot={-1.2} at={-8} tape pin={false}>
        <div style={{ position: "absolute", left: 30, top: 34, width: 880, height: 495, overflow: "hidden", borderRadius: 4, background: "#000" }}>
          <Img src={staticFile("img/uzun_kapak.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", left: 720, top: 250, width: 120, height: 120, borderRadius: 60, background: "rgba(227,10,23,0.92)", display: "flex", alignItems: "center", justifyContent: "center", scale: `${pulse(f, longAt + 10, 0.15) * (1 + 0.04 * Math.sin(f / 5))}` }}>
            <div style={{ width: 0, height: 0, borderTop: "28px solid transparent", borderBottom: "28px solid transparent", borderLeft: "46px solid #fff", marginLeft: 10 }} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 30, top: 540, fontFamily: TYPE, fontWeight: 700, fontSize: 34, color: C.ink }}>YOUTUBE'DA YAYINDA</div>
      </Sheet>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1260, display: "flex", justifyContent: "center", opacity: fadeIn(f, followAt, 5), scale: `${sp(f, followAt, 10, 200)}` }}>
        <Chip bg={C.red} size={80} style={{ gap: 20 }}><Icon n="bell" size={80} color="#fff" />TAKİP ET</Chip>
      </div>
    </AbsoluteFill>
  );
};

// ---------- timing ----------
const SCENES: B[] = [S0, S1, S2, S3, S4, S5, S6, S7];
const LEAD = 6;
// G37: a scene never starts before the previous line's last word ends
const starts = SCENES.map((_, i) => (i === 0 ? 0 : Math.max(LS(i) - LEAD, LEnd(i - 1) + 1)));
const OUT = 3;

const BeatWrap: React.FC<{ len: number; i: number; last: boolean; children: React.ReactNode }> = ({ len, i, last, children }) => {
  const f = useCurrentFrame();
  const out = last ? 0 : interpolate(f, [len - 1, len + OUT - 1], [0, 1], clamp);
  const dir = i % 2 ? 1 : -1;
  return (
    <AbsoluteFill style={{ opacity: 1 - out, translate: `${out * dir * 300}px ${out * -60}px`, rotate: `${out * dir * 4}deg`, scale: `${1 - out * 0.06}` }}>{children}</AbsoluteFill>
  );
};

// cork board that drifts slowly; nothing is ever still
const Board: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#A87A4E" }}>
      <Img src={staticFile("doku/mantar.jpg")} style={{ position: "absolute", left: -80, top: -80, width: 1240, height: 2080, objectFit: "cover",
        translate: `${Math.sin(f / 200) * 30}px ${Math.cos(f / 260) * 34}px`, scale: `${1.04 + Math.sin(f / 300) * 0.02}` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(255,226,170,0.22) 0%, rgba(0,0,0,0) 50%, rgba(40,18,4,0.55) 100%)" }} />
      <AbsoluteFill style={{ background: `linear-gradient(115deg, rgba(255,240,200,0) ${30 + Math.sin(f / 90) * 25}%, rgba(255,240,200,0.10) ${45 + Math.sin(f / 90) * 25}%, rgba(255,240,200,0) ${60 + Math.sin(f / 90) * 25}%)` }} />
    </AbsoluteFill>
  );
};

// ---------- sound ----------
// music: kanal.json recete.muzik (talking 0.06, gaps 0.11), soft in/out
const MUSIC = { talk: 0.06, gap: 0.11, ramp: 0.35, fade: 1.0 };
const musicVol = (fr: number) => {
  const t = fr / FPS;
  const talking = Math.max(0, ...lines.map((L) => interpolate(t, [L.start - MUSIC.ramp, L.start, L.end, L.end + MUSIC.ramp], [0, 1, 1, 0], clamp)));
  const edge = interpolate(t, [0, MUSIC.fade, SHORT_FRAMES / FPS - MUSIC.fade, SHORT_FRAMES / FPS], [0, 1, 1, 0], clamp);
  return (MUSIC.gap - (MUSIC.gap - MUSIC.talk) * talking) * edge;
};
// short effects: quiet, ×0.5 over speech (kanal.json recete.sfx)
const talkingAt = (fr: number) => lines.some((L) => fr / FPS >= L.start - 0.1 && fr / FPS <= L.end + 0.1);
const SFX: [number, string, number][] = [
  ...starts.slice(1).map((st) => [st, "gecis", 0.18] as [number, string, number]),
  [WA(0, "BLG"), "vurgu", 0.2],
  [WA(1, "üç"), "pop", 0.2],
  [WA(3, "yoktu"), "vurgu", 0.2],
  [WA(4, "Worlds"), "ding", 0.16],
  [WA(6, "sorguladık") + 8, "vurgu", 0.2],
  [WA(7, "takip"), "ding", 0.16],
].map(([at, n, v]) => [at as number, n as string, talkingAt(at as number) ? (v as number) * 0.5 : (v as number)]);

export const Short: React.FC = () => (
  <AbsoluteFill lang={LANG} style={{ backgroundColor: "#A87A4E" }}>
    <Board />
    {SCENES.map((Scene, i) => {
      const from = starts[i];
      const to = i < SCENES.length - 1 ? starts[i + 1] : SHORT_FRAMES;
      const len = to - from;
      const last = i === SCENES.length - 1;
      return (
        <Sequence key={i} name={`S${i} · satır ${i}`} from={from} durationInFrames={last ? len : len + OUT}>
          <BeatWrap len={len} i={i} last={last}><Scene s={from} /></BeatWrap>
        </Sequence>
      );
    })}
    {HAS_COVER && (
      <Sequence from={0} durationInFrames={COVER_FRAMES} name="kapak">
        <Img src={staticFile("img/kapak.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      </Sequence>
    )}
    <Audio src={staticFile("voice.mp3")} />
    <Audio src={staticFile("muzik.mp3")} volume={musicVol} />
    {SFX.map(([at, name, vol], k) => (
      <Sequence key={`sfx${k}`} from={Math.max(0, at)} durationInFrames={45} layout="none">
        <Audio src={staticFile(`sfx/${name}.mp3`)} volume={vol} />
      </Sequence>
    ))}
    <QAProbe />
  </AbsoluteFill>
);
