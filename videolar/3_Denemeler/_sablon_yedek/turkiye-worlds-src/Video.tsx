import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { QAProbe } from "./QAProbe";
import { FPS, LANG, TOTAL_FRAMES, allLines } from "./data";
import { I1, I1b, I2, I3, I4, IE, IS } from "./Intro";
import { C, COND, Icon, LEnd, LS, TYPE, WA, clamp } from "./kit2";
import { B01, B02, B03, B04, B05, B07, B08, B09, B10, B12, B13, B14, B15, B16, SUSPECTS, Suspect } from "./Sahne1";
import { B18, B19, B20, B21, B23, B24, B25, B26, B27, B28, B29, B30 } from "./Sahne2";

type Beat = { line: number; C: React.FC<{ s: number }>; inter?: boolean };
const S = (n: number): React.FC<{ s: number }> => ({ s }) => <Suspect s={s} n={n} />;
const BEATS: Beat[] = [
  { line: 0, C: B01 }, { line: 2, C: B02 }, { line: 6, C: B03 }, { line: 10, C: B04 }, { line: 13, C: B05 },
  { line: 15, C: S(1), inter: true }, { line: 16, C: B07 }, { line: 20, C: B08 }, { line: 24, C: B09 }, { line: 27, C: B10 },
  { line: 31, C: S(2), inter: true }, { line: 32, C: B12 }, { line: 38, C: B13 }, { line: 43, C: B14 }, { line: 46, C: B15 }, { line: 49, C: B16 },
  { line: 53, C: S(3), inter: true }, { line: 54, C: B18 }, { line: 60, C: B19 }, { line: 62, C: B20 }, { line: 68, C: B21 },
  { line: 70, C: S(4), inter: true }, { line: 71, C: B23 }, { line: 77, C: B24 }, { line: 83, C: B25 }, { line: 89, C: B26 },
  { line: 93, C: B27 }, { line: 101, C: B28 }, { line: 108, C: B29 }, { line: 118, C: B30 },
];
// a beat starts a few frames before its first word so the sheet is already landing when the line begins
const LEAD = 6;
const starts = BEATS.map((b, i) => (i === 0 ? Math.max(LS(0) - LEAD, IE(7) + 1) : Math.max(LS(b.line) - LEAD, LEnd(b.line - 1) + 1)));
// cold open (Worlds final, part 1): four beats before the original first scene
const INTRO: { C: React.FC<{ s: number }>; at: number }[] = [
  { C: I1, at: 0 }, { C: I1b, at: Math.max(IS(1) - LEAD, IE(0) + 1) }, { C: I2, at: Math.max(IS(2) - LEAD, IE(1) + 1) }, { C: I3, at: Math.max(IS(4) - LEAD, IE(3) + 1) }, { C: I4, at: Math.max(IS(6) - LEAD, IE(5) + 1) },
];
const OUT = 10;

const BeatWrap: React.FC<{ len: number; i: number; children: React.ReactNode }> = ({ len, i, children }) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [len - 2, len + OUT - 2], [0, 1], clamp);
  const dir = i % 2 ? 1 : -1;
  return (
    <AbsoluteFill style={{ opacity: 1 - out, translate: `${out * dir * 420}px ${out * -60}px`, rotate: `${out * dir * 4}deg`, scale: `${1 - out * 0.06}` }}>{children}</AbsoluteFill>
  );
};

// cork board that drifts slowly; camera "breathes" so nothing is ever still
const Board: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#A87A4E" }}>
      <Img src={staticFile("doku/mantar.jpg")} style={{ position: "absolute", left: -80, top: -60, width: 2080, height: 1200, objectFit: "cover",
        translate: `${Math.sin(f / 240) * 40}px ${Math.cos(f / 300) * 26}px`, scale: `${1.04 + Math.sin(f / 420) * 0.02}` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(255,226,170,0.22) 0%, rgba(0,0,0,0) 45%, rgba(40,18,4,0.55) 100%)" }} />
      {/* lamp light sweep */}
      <AbsoluteFill style={{ background: `linear-gradient(105deg, rgba(255,240,200,0) ${30 + Math.sin(f / 200) * 20}%, rgba(255,240,200,0.10) ${45 + Math.sin(f / 200) * 20}%, rgba(255,240,200,0) ${60 + Math.sin(f / 200) * 20}%)` }} />
    </AbsoluteFill>
  );
};

const SUS_RANGE: [number, number][] = [[15, 30], [31, 52], [53, 69], [70, 92]];
const Hud: React.FC = () => {
  const f = useCurrentFrame();
  const show = interpolate(f, [LS(2), LS(2) + 12], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: 64, opacity: show, translate: `0px ${(1 - show) * -70}px` }}>
      <div style={{ position: "absolute", left: 28, top: 14, padding: "6px 18px", background: C.manila, borderRadius: "10px 10px 4px 4px", fontFamily: TYPE, fontWeight: 700, fontSize: 30, color: C.ink, boxShadow: "0 4px 10px rgba(0,0,0,0.3)" }}>DOSYA · TÜRKİYE NEDEN WORLDS'TE YOKTU?</div>
      <div style={{ position: "absolute", right: 28, top: 10, display: "flex", gap: 12 }}>
        {SUSPECTS.map((sx, i) => {
          const [a, b] = SUS_RANGE[i];
          const active = f >= LS(a) && f < LS(b + 1);
          const done = f >= LS(b + 1);
          const s = active ? 1 + 0.06 * Math.sin(f / 5) : 1;
          return (
            <div key={sx.name} style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 8, background: active ? C.red : done ? C.ink : "rgba(30,15,5,0.45)", scale: `${s}` }}>
              <Icon n={sx.icon} size={40} color="#fff" />
              <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 32, color: "#fff" }}>{sx.name}{done ? " ✓" : ""}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// quiet effects (Sidecutterr: short effects ×0.5 under speech)
const SFX: { at: number; name: string; vol: number }[] = [
  ...INTRO.slice(1).map((x) => ({ at: x.at, name: "gecis", vol: 0.09 })),
  { at: starts[0], name: "gecis", vol: 0.09 },
  ...starts.slice(1).map((st, i) => ({ at: st, name: BEATS[i + 1].inter ? "vurgu" : "gecis", vol: BEATS[i + 1].inter ? 0.14 : 0.09 })),
  { at: WA(11, "eledi"), name: "carpi", vol: 0.12 },
  { at: WA(27, "kapattı") + 4, name: "boom", vol: 0.12 },
  { at: WA(35, "18"), name: "rumble_deep", vol: 0.12 },
  { at: WA(113, "ertelendi"), name: "tik", vol: 0.14 },
  { at: LS(117), name: "ding", vol: 0.12 },
];

// background music (kullanıcı 2026-11-14: uzun videoda müzik istendi): kanal.json recete.muzik — konuşurken 0.06, arada 0.11
const talking = (t: number) => allLines.some((l) => t >= l.start - 0.15 && t <= l.end + 0.15);
const musicVol = (fr: number) => {
  const t = fr / FPS;
  // smooth: average the target over ±0.3 s so the level glides instead of jumping
  let acc = 0;
  for (let k = -3; k <= 3; k++) acc += talking(t + k * 0.1) ? 0.06 : 0.11;
  const base = acc / 7;
  const fade = interpolate(fr, [0, 2 * FPS, TOTAL_FRAMES - 4 * FPS, TOTAL_FRAMES - FPS], [0, 1, 1, 0], clamp);
  return base * fade;
};

export const MainVideo: React.FC<{ voice?: string }> = ({ voice = "voice.mp3" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill lang={LANG} style={{ backgroundColor: "#A87A4E" }}>
      <Board />
      {INTRO.map((x, i) => {
        const to = i < INTRO.length - 1 ? INTRO[i + 1].at : starts[0];
        const len = to - x.at;
        return (
          <Sequence key={`intro${i}`} name={`final açılış ${i + 1}`} from={x.at} durationInFrames={len + OUT}>
            <BeatWrap len={len} i={i + 1}><x.C s={x.at} /></BeatWrap>
          </Sequence>
        );
      })}
      {BEATS.map((b, i) => {
        const from = starts[i];
        const to = i < BEATS.length - 1 ? starts[i + 1] : TOTAL_FRAMES;
        const len = to - from;
        return (
          <Sequence key={i} name={`beat ${i} · line ${b.line}`} from={from} durationInFrames={len + OUT}>
            <BeatWrap len={len} i={i}><b.C s={from} /></BeatWrap>
          </Sequence>
        );
      })}
      <Hud />
      <AbsoluteFill style={{ background: "#000", opacity: interpolate(f, [TOTAL_FRAMES - 40, TOTAL_FRAMES - 5], [0, 0.9], clamp) }} />
      <Audio src={staticFile(voice)} />
      <Audio src={staticFile("muzik.mp3")} volume={(fr) => musicVol(fr)} />
      {SFX.map((x, i) => (
        <Sequence key={`sfx${i}`} from={Math.max(0, x.at)} durationInFrames={90}>
          <Audio src={staticFile(`sfx/${x.name}.mp3`)} volume={(t) => interpolate(t, [0, 3, 70, 90], [0, x.vol, x.vol, 0], clamp)} />
        </Sequence>
      ))}
      <QAProbe />
    </AbsoluteFill>
  );
};
