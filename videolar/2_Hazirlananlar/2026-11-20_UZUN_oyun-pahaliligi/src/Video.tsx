import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { QAProbe } from "./QAProbe";
import { FPS, LANG, TOTAL_FRAMES, allLines } from "./data";
import { COND, LEnd, LS, clamp } from "./kit2";
import { Arena, D } from "./ui";
import { A1, K4, K5, W1, W2, W3, T1, T2, T3, T5, T6, T7, T8, D1, D1b, D2, D3, D4, D5, D6, D7, D8, D9, D10, N0, N1, N1b, N2, N3, N4, N4b, N6, N8, Z1, Z2, Z3 } from "./Sahneler";

type Beat = { line: number; C: React.FC<{ s: number }>; ch?: string };
// ch = bölüm başlığı (üst şerit). Satır numaraları metin.txt v3 (timeline sırası, 0'dan).
const BEATS: Beat[] = [
  { line: 0, C: A1, ch: "GİRİŞ" }, { line: 5, C: K4 }, { line: 10, C: K5 },
  { line: 11, C: W1, ch: "DÜNYADA FİYAT" }, { line: 16, C: W2 }, { line: 20, C: W3 },
  { line: 24, C: T1, ch: "KUR VE MAĞAZALAR" }, { line: 27, C: T2 }, { line: 31, C: T3 }, { line: 33, C: T5 },
  { line: 35, C: T6, ch: "ASGARİ ÜCRETLE" }, { line: 41, C: T7 }, { line: 43, C: T8 },
  { line: 46, C: D1, ch: "DONANIM" }, { line: 48, C: D1b }, { line: 51, C: D2 }, { line: 55, C: D3 }, { line: 58, C: D4 }, { line: 59, C: D5 }, { line: 62, C: D6 }, { line: 66, C: D7 },
  { line: 68, C: D8, ch: "KONSOLLAR" }, { line: 71, C: D9 }, { line: 73, C: D10 },
  { line: 79, C: N0, ch: "NASIL TOPLANIR?" }, { line: 81, C: N1 }, { line: 84, C: N1b }, { line: 90, C: N2 }, { line: 95, C: N3 }, { line: 99, C: N4 }, { line: 102, C: N4b }, { line: 107, C: N6 }, { line: 110, C: N8 },
  { line: 113, C: Z1, ch: "TOPARLAYALIM" }, { line: 117, C: Z2 }, { line: 118, C: Z3 },
];
const LEAD = 6;
const OUT = 8;
const starts = BEATS.map((b, i) => (i === 0 ? 0 : Math.max(LS(b.line) - LEAD, LEnd(b.line - 1) + 1)));

// bölüm → arka plan (chatgpt.com sahne görselleri, bulanık)
const CH_BG: Record<string, string> = {
  "GİRİŞ": "img/1_masa.jpg", "DÜNYADA FİYAT": "img/2_salon.jpg", "KUR VE MAĞAZALAR": "img/1_masa.jpg", "ASGARİ ÜCRETLE": "img/6_birikim.jpg",
  "DONANIM": "img/4_veri_merkezi.jpg", "KONSOLLAR": "img/2_salon.jpg", "ABONELİKLER": "img/2_salon.jpg", "NASIL TOPLANIR?": "img/6_birikim.jpg", "TOPARLAYALIM": "img/1_masa.jpg",
};
const BGS = BEATS.map((b, i) => (b.ch ? { at: starts[i], src: CH_BG[b.ch] ?? "img/1_masa.jpg" } : null)).filter((x): x is { at: number; src: string } => !!x)
  .filter((x, i, a) => i === 0 || a[i - 1].src !== x.src);

const BeatWrap: React.FC<{ len: number; i: number; ch?: boolean; children: React.ReactNode }> = ({ len, i, ch, children }) => {
  const f = useCurrentFrame();
  const inn = i === 0 ? 1 : ch ? interpolate(f, [70, 82], [0, 1], clamp) : interpolate(f, [2, 8], [0, 1], clamp);
  const out = interpolate(f, [len - 3, len + OUT - 3], [0, 1], clamp);
  const dir = i % 2 ? 1 : -1;
  return (
    <AbsoluteFill style={{ opacity: Math.min(inn, 1 - out), translate: `${out * dir * 40}px 0px`, scale: `${1 - out * 0.05}` }}>{children}</AbsoluteFill>
  );
};

const ChapterCard: React.FC<{ t: string }> = ({ t }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8, 50, 62], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o }}>
      <div style={{ padding: "10px 60px", background: D.red, transform: "skewX(-10deg)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 130, color: "#fff", scale: `${0.9 + 0.1 * o}` }}>{t}</div>
    </AbsoluteFill>
  );
};

const Hud: React.FC = () => {
  const f = useCurrentFrame();
  let ch = "";
  for (let i = 0; i < BEATS.length; i++) if (f >= starts[i] + (i > 0 ? OUT : 0) && BEATS[i].ch) ch = BEATS[i].ch!;
  const prog = f / TOTAL_FRAMES;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: 60 }}>
      <div style={{ position: "absolute", left: 0, top: 0, height: 6, width: `${prog * 100}%`, background: D.gold }} />
      <div style={{ position: "absolute", left: 28, top: 16, padding: "4px 18px", background: "rgba(10,16,32,0.8)", border: `2px solid ${D.edge}`, borderRadius: 8, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 32, color: D.text }}>
        OYUN OYNAMAK NEDEN PAHALI? · <span style={{ color: D.gold }}>{ch}</span>
      </div>
    </div>
  );
};

const SFX: { at: number; name: string; vol: number }[] = starts.slice(1).map((st, i) => ({ at: st, name: BEATS[i + 1].ch ? "vurgu" : "gecis", vol: BEATS[i + 1].ch ? 0.12 : 0.08 }));

// müzik: kanal.json recete.muzik — konuşurken 0.06, arada 0.11
const talking = (t: number) => allLines.some((l) => t >= l.start - 0.15 && t <= l.end + 0.15);
const musicVol = (fr: number) => {
  const t = fr / FPS;
  let acc = 0;
  for (let k = -3; k <= 3; k++) acc += talking(t + k * 0.1) ? 0.06 : 0.11;
  const fade = interpolate(fr, [0, 2 * FPS, TOTAL_FRAMES - 4 * FPS, TOTAL_FRAMES - FPS], [0, 1, 1, 0], clamp);
  return (acc / 7) * fade;
};

export const MainVideo: React.FC<{ voice?: string }> = ({ voice = "voice.mp3" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill lang={LANG} style={{ backgroundColor: D.bg }}>
      <Arena bgs={BGS} />
      {BEATS.map((b, i) => {
        const from = starts[i];
        const to = i < BEATS.length - 1 ? starts[i + 1] : TOTAL_FRAMES;
        const len = to - from;
        return (
          <Sequence key={i} name={`beat ${i} · line ${b.line}`} from={from} durationInFrames={len + OUT}>
            <BeatWrap len={len} i={i} ch={!!b.ch && i > 0}><b.C s={from} /></BeatWrap>
          </Sequence>
        );
      })}
      {BEATS.map((b, i) => b.ch && i > 0 ? (
        <Sequence key={`ch${i}`} from={starts[i] + OUT} durationInFrames={70}>
          <ChapterCard t={b.ch} />
        </Sequence>
      ) : null)}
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
