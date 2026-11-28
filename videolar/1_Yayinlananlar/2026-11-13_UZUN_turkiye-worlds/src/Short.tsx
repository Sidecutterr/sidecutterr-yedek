import React, { useMemo } from "react";
import { QAProbe } from "./QAProbe";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { FPS, L, LANG, SHORT_FRAMES, allWords, mouthAt } from "./data";
import { Avatar, AvatarMood } from "./components/Avatar";
import { LightBackground } from "./BgPreview";
import { buildPages } from "./components/ui";
import { Sfx } from "./components/Chat";
import { BRAND, LIGHT_VARS, body, clamp, pop } from "./theme";
import { AVATAR, HL, MOODS, SFX, SHOTS } from "./Shots";

// Vertical Short (1080x1920) in the long-video style: cream background, dark text, orange highlights.
// Animated cards on top (SHOTS), word-synced captions below them, the talking avatar at the bottom
// (AVATAR = false in Shots.tsx leaves it out, e.g. for Shorts cut from a long video; captions then sit lower).
const OVERLAP = 6;
const starts = SHOTS.map((s, i) => (i === 0 ? 0 : L(s.at[0], s.at[1] ?? 0)));
const ORANGE = "#ee6a0e";

const FadeIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: interpolate(f, [0, OVERLAP], [0, 1], clamp) }}>{children}</AbsoluteFill>;
};

// Sadece İngilizce dublaj / yabancı kanal için; Türkçe videoda kullanılmaz.
export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const pages = useMemo(() => buildPages(allWords(), 3), []);
  const hl = useMemo(() => new Set(HL.map((w) => w.toLocaleLowerCase(LANG))), []);
  const page = pages.find((p, i) => t >= p.start - 0.05 && t < Math.min(pages[i + 1]?.start ?? Infinity, p.end + 0.4));
  if (!page) return null;
  const pin = (page.start - 0.05) * FPS;
  return (
    <div
      style={{
        position: "absolute",
        left: 50,
        right: 50,
        top: AVATAR ? 1060 : 1290,
        textAlign: "center",
        fontFamily: body,
        fontWeight: 900,
        fontSize: 92,
        lineHeight: 1.08,
        textTransform: "uppercase",
        color: BRAND.ink,
        WebkitTextStroke: "14px #fff",
        paintOrder: "stroke fill",
        textShadow: "0 10px 24px rgba(120,70,10,0.25)",
        scale: interpolate(frame, [pin, pin + 7], [0.85, 1], { ...clamp, easing: pop }),
      }}
    >
      {page.words.map((w, i) => {
        const key = hl.has(w.text.replace(/[.,!?:;"“”]/g, "").toLocaleLowerCase(LANG));
        return (
          <span key={i} style={{ color: key ? ORANGE : BRAND.ink, marginRight: 22, display: "inline-block" }}>
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

const moodAt = (frame: number): AvatarMood => {
  let m: AvatarMood = "normal";
  for (const [line, mood] of MOODS) if (frame >= L(line)) m = mood;
  return m;
};

export const ShortVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill lang={LANG} style={{ background: BRAND.cream, ...LIGHT_VARS }}>
      <LightBackground variant="krem" />
      {SHOTS.map((s, i) => {
        const from = starts[i];
        const to = i < SHOTS.length - 1 ? starts[i + 1] : SHORT_FRAMES;
        return (
          <Sequence key={i} name={`card ${i} · line ${s.at[0]}`} from={from} durationInFrames={Math.max(1, to - from + OVERLAP)}>
            <FadeIn>{s.el}</FadeIn>
            {i > 0 && <Sfx name="gecis" vol={0.3} />}
          </Sequence>
        );
      })}
      {/* Türkçe videolarda ekrana gömülü altyazı yok (kullanıcı 2026-10-15); kontrol.py G6 */}
      {AVATAR && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: -60, display: "flex", justifyContent: "center" }}>
          <Avatar size={700} talk={mouthAt(f)} mood={moodAt(f)} />
        </div>
      )}
      <AbsoluteFill style={{ background: "#000", opacity: interpolate(f, [SHORT_FRAMES - 20, SHORT_FRAMES - 2], [0, 1], clamp) }} />
      <Audio src={staticFile("voice.mp3")} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={s.at} durationInFrames={110}>
          <Audio src={staticFile("sfx/boom.mp3")} volume={(t) => interpolate(t, [0, 4, 98, 110], [0, s.vol, s.vol, 0], clamp)} />
        </Sequence>
      ))}
      <QAProbe />
    </AbsoluteFill>
  );
};
