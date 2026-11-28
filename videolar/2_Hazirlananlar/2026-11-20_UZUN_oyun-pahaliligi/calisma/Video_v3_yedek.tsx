import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { QAProbe } from "./QAProbe";
import { FPS, LANG, TOTAL_FRAMES, allLines } from "./data";
import { COND, LEnd, LS, clamp } from "./kit2";
import { Arena, D } from "./ui";
import { K1, K2, K3, K4, K5, W1, W2, W3, T1, T2, T3, T4, T5, T6, T7, T8, D1, D2, D3, D4, D5, D7, D8, D9, D10, A1, A2, N0, N1, N2, N3, N4, N5, N6, N7, N8, Z1, Z2, Z3 } from "./Sahneler";

type Beat = { line: number; C: React.FC<{ s: number }>; ch?: string };
// ch = bölüm başlığı (üst şerit). Satır numaraları metin.txt v3 (timeline sırası, 0'dan).
const BEATS: Beat[] = [
  { line: 0, C: K1, ch: "GİRİŞ" }, { line: 2, C: K2 }, { line: 4, C: K3 }, { line: 5, C: K4 }, { line: 10, C: K5 },
  { line: 11, C: W1, ch: "DÜNYADA FİYAT" }, { line: 17, C: W2 }, { line: 22, C: W3 },
  { line: 26, C: T1, ch: "KUR VE MAĞAZALAR" }, { line: 30, C: T2 }, { line: 34, C: T3 }, { line: 37, C: T4 }, { line: 41, C: T5 },
  { line: 44, C: T6, ch: "ASGARİ ÜCRETLE" }, { line: 50, C: T7 }, { line: 52, C: T8 },
  { line: 55, C: D1, ch: "DONANIM" }, { line: 60, C: D2 }, { line: 63, C: D3 }, { line: 67, C: D4 }, { line: 71, C: D5 }, { line: 75, C: D7 },
  { line: 77, C: D8, ch: "KONSOLLAR" }, { line: 81, C: D9 }, { line: 84, C: D10 },
  { line: 92, C: A1, ch: "ABONELİKLER" }, { line: 97, C: A2 },
  { line: 100, C: N0, ch: "NE YAPMALI?" }, { line: 102, C: N1 }, { line: 107, C: N2 }, { line: 113, C: N3 }, { line: 118, C: N4 }, { line: 123, C: N5 },
  { line: 129, C: N6 }, { line: 133, C: N7 }, { line: 138, C: N8 },
  { line: 144, C: Z1, ch: "TOPARLAYALIM" }, { line: 148, C: Z2 }, { line: 150, C: Z3 },
];
const LEAD = 6;
const OUT = 8;
const starts = BEATS.map((b, i) => (i === 0 ? 0 : Math.max(LS(b.line) - LEAD, LEnd(b.line - 1) + 1)));

// bölüm → arka plan (chatgpt.com sahne görselleri, bulanık)
const CH_BG: Record<string, string> = {
  "GİRİŞ": "img/1_masa.jpg", "DÜNYADA FİYAT": "img/2_salon.jpg", "KUR VE MAĞAZALAR": "img/1_masa.jpg", "ASGARİ ÜCRETLE": "img/6_birikim.jpg",
  "DONANIM": "img/4_veri_merkezi.jpg", "KONSOLLAR": "img/2_salon.jpg", "ABONELİKLER": "img/2_salon.jpg", "NE YAPMALI?": "img/6_birikim.jpg", "TOPARLAYALIM": "img/1_masa.jpg",
};
const BGS = BEATS.map((b, i) => (b.ch ? { at: starts[i], src: CH_BG[b.ch] ?? "img/1_masa.jpg" } : null)).filter((x): x is { at: number; src: string } => !!x)
  .filter((x, i, a) => i === 0 || a[i - 1].src !== x.src);

const BeatWrap: React.FC<{ len: number; i: number; ch?: boolean; children: React.ReactNode }> = ({ len, i, ch, children }) => {
  const f = useCurrentFrame();
  const inn = ch ? interpolate(f, [70, 82], [0, 1], clamp) : interpolate(f, [2, 8], [0, 1], clamp);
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
        OYUN NEDEN PAHALANDI? · <span style={{ color: D.gold }}>{ch}</span>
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
