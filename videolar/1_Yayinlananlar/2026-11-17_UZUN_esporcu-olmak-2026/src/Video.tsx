import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { QAProbe } from "./QAProbe";
import { FPS, LANG, TOTAL_FRAMES, allLines } from "./data";
import { COND, LEnd, LS, clamp } from "./kit2";
import { Arena, D } from "./ui";
import { A1, A2, A3, A4, K3, C1, C2, C3, C4, C5, C6, K1, K2, P1, P2, P3, P4, P5 } from "./Sahneler1";
import { H1, H2, H3, H4, H5, L1, L2, L3, S1, S2, S3, S4, S5, S6, V1, V2, V3, V4 } from "./Sahneler2";
import { M1, M2, M3, M4, T1, T2, W1, W2, W3, Y1, Y2, Y3, Z1 } from "./Sahneler3";

type Beat = { line: number; C: React.FC<{ s: number }>; ch?: string };
// ch = bölüm başlığı (üst şerit)
const BEATS: Beat[] = [
  { line: 0, C: K1, ch: "GİRİŞ" }, { line: 5, C: K2 }, { line: 7, C: K3 },
  { line: 12, C: P1, ch: "PANDEMİ" }, { line: 14, C: P2 }, { line: 16, C: P3 }, { line: 20, C: P4 }, { line: 22, C: P5 },
  { line: 25, C: A1, ch: "ALTIN YILLAR" }, { line: 30, C: A2 }, { line: 32, C: A3 }, { line: 34, C: A4 },
  { line: 36, C: C1, ch: "KULÜPLER ÇEKİLİYOR" }, { line: 40, C: C2 }, { line: 44, C: C3 }, { line: 47, C: C4 }, { line: 52, C: C5 }, { line: 56, C: C6 },
  { line: 61, C: L1, ch: "LİG BUGÜN" }, { line: 68, C: L2 }, { line: 72, C: L3 },
  { line: 75, C: S1, ch: "CS VE BAHİS" }, { line: 79, C: S2 }, { line: 83, C: S3 }, { line: 87, C: S4 }, { line: 91, C: S5 }, { line: 94, C: S6 },
  { line: 98, C: H1, ch: "HYPE BİTTİ Mİ?" }, { line: 102, C: H2 }, { line: 109, C: H3 }, { line: 114, C: H4 }, { line: 118, C: H5 },
  { line: 122, C: V1, ch: "VALORANT" }, { line: 125, C: V2 }, { line: 128, C: V3 }, { line: 133, C: V4 },
  { line: 136, C: M1, ch: "MOBİL" }, { line: 138, C: M2 }, { line: 146, C: M3 }, { line: 151, C: M4 },
  { line: 154, C: W1, ch: "LOL · CS · DÜNYA" }, { line: 157, C: W2 }, { line: 161, C: W3 },
  { line: 165, C: Y1, ch: "YAŞ" }, { line: 168, C: Y2 }, { line: 174, C: Y3 },
  { line: 180, C: T1, ch: "TOPARLAYALIM" }, { line: 188, C: T2 },
  { line: 191, C: Z1, ch: "SÖZ SİZDE" },
];
const LEAD = 6;
const OUT = 10;
const starts = BEATS.map((b, i) => (i === 0 ? 0 : Math.max(LS(b.line) - LEAD, LEnd(b.line - 1) + 1)));

// bölüm → oyun arka planı
const CH_BG: Record<string, string> = {
  "GİRİŞ": "img/kapak_sahne.png", "PANDEMİ": "img/kapak_sahne.png", "ALTIN YILLAR": "img/bg_lol.png", "KULÜPLER ÇEKİLİYOR": "img/bg_lol.png",
  "LİG BUGÜN": "img/bg_lol.png", "CS VE BAHİS": "img/bg_cs.png", "HYPE BİTTİ Mİ?": "img/kapak_sahne.png", "VALORANT": "img/bg_valorant.png",
  "MOBİL": "img/bg_mobil.png", "LOL · CS · DÜNYA": "img/bg_lol.png", "YAŞ": "img/kapak_sahne.png", "TOPARLAYALIM": "img/kapak_sahne.png", "SÖZ SİZDE": "img/kapak_sahne.png",
};
const BGS = BEATS.map((b, i) => (b.ch ? { at: starts[i], src: CH_BG[b.ch] ?? "img/kapak_sahne.png" } : null)).filter((x): x is { at: number; src: string } => !!x)
  .filter((x, i, a) => i === 0 || a[i - 1].src !== x.src);

const BeatWrap: React.FC<{ len: number; i: number; ch?: boolean; children: React.ReactNode }> = ({ len, i, ch, children }) => {
  const f = useCurrentFrame();
  // bölüm başında önce bölüm kartı (0–62), sahne onun arkasından gelir
  const inn = ch ? interpolate(f, [70, 82], [0, 1], clamp) : interpolate(f, [0, 10], [0, 1], clamp);
  const out = interpolate(f, [len - 2, len + OUT - 2], [0, 1], clamp);
  const dir = i % 2 ? 1 : -1;
  return (
    <AbsoluteFill style={{ opacity: Math.min(inn, 1 - out), translate: `${out * dir * 380}px 0px`, scale: `${1 - out * 0.05}` }}>{children}</AbsoluteFill>
  );
};

// bölüm kartı: yeni bölüm başlarken ilk ~2,5 sn ortada büyük başlık (boş ekran kalmasın)
// bölüm kartı altında, kartın kapladığı sırada okunan tarih (söz ekranda karşılıksız kalmasın)
const CH_SUB: Record<string, string> = { "PANDEMİ": "MART 2020", "KULÜPLER ÇEKİLİYOR": "18 KASIM 2022" };
const ChapterCard: React.FC<{ t: string }> = ({ t }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8, 50, 62], [0, 1, 1, 0], clamp);
  const sub = CH_SUB[t];
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o, flexDirection: "column", gap: 24 }}>
      {sub && <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 90, color: D.gold, textShadow: "0 6px 24px rgba(0,0,0,0.8)", scale: `${0.9 + 0.1 * o}` }}>{sub}</div>}
      <div style={{ padding: "10px 60px", background: D.red, transform: "skewX(-10deg)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 130, color: "#fff", scale: `${0.9 + 0.1 * o}` }}>{t}</div>
    </AbsoluteFill>
  );
};

// üst şerit: bölüm adı + ilerleme
const Hud: React.FC = () => {
  const f = useCurrentFrame();
  let ch = "";
  for (let i = 0; i < BEATS.length; i++) if (f >= starts[i] + (i > 0 ? OUT : 0) && BEATS[i].ch) ch = BEATS[i].ch!;
  const prog = f / TOTAL_FRAMES;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: 60 }}>
      <div style={{ position: "absolute", left: 0, top: 0, height: 6, width: `${prog * 100}%`, background: D.gold }} />
      <div style={{ position: "absolute", left: 28, top: 16, padding: "4px 18px", background: "rgba(10,16,32,0.8)", border: `2px solid ${D.edge}`, borderRadius: 8, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 32, color: D.text }}>
        2026'DA E-SPORCU OLMAK · <span style={{ color: D.gold }}>{ch}</span>
      </div>
    </div>
  );
};

// kısık efektler (Sidecutterr: kısa efektler konuşma üstünde ×0.5)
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
