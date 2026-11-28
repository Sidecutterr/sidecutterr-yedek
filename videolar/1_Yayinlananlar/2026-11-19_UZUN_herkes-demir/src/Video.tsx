import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { QAProbe } from "./QAProbe";
import { FPS, LANG, TOTAL_FRAMES, allLines } from "./data";
import { COND, LEnd, LS, clamp } from "./kit2";
import { Arena, D } from "./ui";
import { K1, K2, K3, R1, R2, R3, R4, M1, M2, M3, M4, M5, M6, D1, D2, D3, D4, T1, T2, T3, T4, T5, O1, O2, O3, O4, P1, P2, P3, P4, P5, S1, S2, S3, S4, B1, B2, A0, A1, A2, A3, A4, A5, Z1 } from "./Sahneler";

type Beat = { line: number; C: React.FC<{ s: number }>; ch?: string };
// ch = bölüm başlığı (üst şerit)
const BEATS: Beat[] = [
  { line: 0, C: K1, ch: "GİRİŞ" }, { line: 3, C: K2 }, { line: 7, C: K3 },
  { line: 8, C: R1, ch: "RIOT NE DEDİ?" }, { line: 11, C: R2 }, { line: 14, C: R3 }, { line: 15, C: R4 },
  { line: 18, C: M1, ch: "MMR VE LP" }, { line: 20, C: M2 }, { line: 22, C: M3 }, { line: 24, C: M4 }, { line: 27, C: M5 }, { line: 32, C: M6 },
  { line: 36, C: D1, ch: "DEMİR'İN HİKÂYESİ" }, { line: 39, C: D2 }, { line: 40, C: D3 }, { line: 42, C: D4 },
  { line: 44, C: T1, ch: "SIFIRLAMA GEÇMİŞİ" }, { line: 48, C: T2 }, { line: 52, C: T3 }, { line: 55, C: T4 }, { line: 59, C: T5 },
  { line: 60, C: O1, ch: "BAŞKA OYUNLAR" }, { line: 64, C: O2 }, { line: 67, C: O3 }, { line: 70, C: O4 },
  { line: 72, C: P1, ch: "OYUNCULAR NE DİYOR?" }, { line: 74, C: P2 }, { line: 76, C: P3 }, { line: 79, C: P4 }, { line: 83, C: P5 },
  { line: 88, C: S1, ch: "ZAMANSIZ ŞANLI" }, { line: 91, C: S2 }, { line: 93, C: S3 }, { line: 96, C: S4 },
  { line: 98, C: B1, ch: "BİLMEDİKLERİMİZ" }, { line: 105, C: B2 },
  { line: 109, C: A0, ch: "OCAK'TA NE YAPMALI?" }, { line: 110, C: A1 }, { line: 112, C: A2 }, { line: 114, C: A3 }, { line: 117, C: A4 }, { line: 119, C: A5 },
  { line: 123, C: Z1, ch: "SÖZ SİZDE" },
];
const LEAD = 6;
const OUT = 8;
const starts = BEATS.map((b, i) => (i === 0 ? 0 : Math.max(LS(b.line) - LEAD, LEnd(b.line - 1) + 1)));

// bölüm → oyun arka planı
const CH_BG: Record<string, string> = {
  "GİRİŞ": "splash/JarvanIV_4.jpg", "RIOT NE DEDİ?": "splash/Sejuani_36.jpg", "MMR VE LP": "splash/Orianna_8.jpg", "DEMİR'İN HİKÂYESİ": "splash/Maokai_7.jpg",
  "SIFIRLAMA GEÇMİŞİ": "splash/Graves_14.jpg", "BAŞKA OYUNLAR": "splash/Lucian_25.jpg", "OYUNCULAR NE DİYOR?": "splash/Blitzcrank_36.jpg", "ZAMANSIZ ŞANLI": "splash/Janna_4.jpg",
  "BİLMEDİKLERİMİZ": "splash/Morgana_6.jpg", "OCAK'TA NE YAPMALI?": "splash/Braum_51.jpg", "SÖZ SİZDE": "splash/Rengar_49.jpg",
};
const BGS = BEATS.map((b, i) => (b.ch ? { at: starts[i], src: CH_BG[b.ch] ?? "splash/JarvanIV_4.jpg" } : null)).filter((x): x is { at: number; src: string } => !!x)
  .filter((x, i, a) => i === 0 || a[i - 1].src !== x.src);

const BeatWrap: React.FC<{ len: number; i: number; ch?: boolean; children: React.ReactNode }> = ({ len, i, ch, children }) => {
  const f = useCurrentFrame();
  // bölüm başında önce bölüm kartı (0–62), sahne onun arkasından gelir
  const inn = ch ? interpolate(f, [70, 82], [0, 1], clamp) : interpolate(f, [OUT - 1, OUT + 5], [0, 1], clamp);
  const out = interpolate(f, [len - 3, len + OUT - 3], [0, 1], clamp);
  const dir = i % 2 ? 1 : -1;
  return (
    <AbsoluteFill style={{ opacity: Math.min(inn, 1 - out), translate: `${out * dir * 40}px 0px`, scale: `${1 - out * 0.05}` }}>{children}</AbsoluteFill>
  );
};

// bölüm kartı: yeni bölüm başlarken ilk ~2,5 sn ortada büyük başlık (boş ekran kalmasın)
// bölüm kartı altında, kartın kapladığı sırada okunan tarih (söz ekranda karşılıksız kalmasın)
const CH_SUB: Record<string, string> = { "RIOT NE DEDİ?": "16 KASIM 2026" };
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
        LOL 2027 · HERKES DEMİR IV · <span style={{ color: D.gold }}>{ch}</span>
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
