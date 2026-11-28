import React from "react";
import { Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { BRAND, HS, INK, body, clamp, headline, pop } from "../theme";

// Animated chat pieces for AI explainers: message bubbles that type themselves, numbered tip cards.
// Every piece plays its own small sound (public/sfx, from Pixabay) when it appears.
export const ACCENT = BRAND.orange;
export const YELLOW = BRAND.yellow;

export const Sfx: React.FC<{ name: string; at?: number; vol?: number; dur?: number }> = ({ name, at = 0, vol = 0.5, dur = 60 }) => (
  <Sequence from={Math.round(at)} durationInFrames={Math.max(1, Math.round(dur))} layout="none">
    <Audio src={staticFile(`sfx/${name}.mp3`)} volume={(t) => interpolate(t, [0, Math.max(1, dur - 4), Math.max(2, dur)], [vol, vol, 0], clamp)} />
  </Sequence>
);
const enterUp = (f: number, at: number) => ({
  opacity: interpolate(f, [at, at + 8], [0, 1], clamp),
  translate: `0px ${interpolate(f, [at, at + 14], [40, 0], { ...clamp, easing: pop })}px`,
});

// Text appears letter by letter from `at` (frames), `cps` characters per second.
export const typed = (text: string, f: number, at: number, cps = 32) => {
  const n = Math.floor(Math.max(0, f - at) * (cps / 30));
  return text.slice(0, n);
};

export const Bubble: React.FC<{
  who: "user" | "ai";
  text: string;
  at?: number;
  cps?: number;
  w?: number;
  size?: number;
  mark?: "bad" | "good" | "focus";
  name?: string; // label above the text (default SEN / YAPAY ZEKA)
  silent?: boolean;
}> = ({ who, text, at = 0, cps = 32, w = 900, size = 54, mark, name, silent }) => {
  const f = useCurrentFrame();
  const user = who === "user";
  const shown = typed(text, f, at + 6, cps);
  const caret = shown.length < text.length && Math.floor(f / 8) % 2 === 0;
  const border = mark === "bad" ? "#8a8a8a" : mark === "good" ? "#3ddc84" : mark === "focus" ? ACCENT : user ? "#5a3410" : "#333";
  const typeFrames = Math.ceil((text.length / cps) * 30);
  return (
    <div style={{ display: "flex", justifyContent: user ? "flex-end" : "flex-start", ...enterUp(f, at) }}>
      {!silent && <Sfx name="typing" at={at + 6} dur={Math.min(typeFrames, 170)} vol={0.32} />}
      {mark === "good" && <Sfx name="ding" at={at + 6 + typeFrames} vol={0.45} />}
      <div
        style={{
          maxWidth: w,
          background: user ? "#2a1605" : "#1b1b1b",
          border: `${mark ? 5 : 3}px solid ${border}`,
          boxShadow: mark === "focus" ? `0 0 30px ${ACCENT}88` : "0 10px 30px rgba(0,0,0,0.45)",
          borderRadius: 28,
          borderBottomRightRadius: user ? 6 : 28,
          borderBottomLeftRadius: user ? 28 : 6,
          padding: "22px 30px",
          fontFamily: body,
          color: "#f4f4f4",
        }}
      >
        <div style={{ fontWeight: 800, fontSize: Math.max(16, size * 0.42), letterSpacing: 3, color: user ? YELLOW : "#9a9a9a", marginBottom: 8 }}>
          {name ?? (user ? "SEN" : "YAPAY ZEKA")}
        </div>
        <div style={{ fontWeight: 600, fontSize: size, lineHeight: 1.3, minHeight: size * 1.3 }}>
          {shown}
          <span style={{ opacity: caret ? 1 : 0, color: ACCENT }}>|</span>
        </div>
      </div>
    </div>
  );
};

export const Badge: React.FC<{ n: number | string; size?: number; at?: number }> = ({ n, size = 120, at = 0 }) => {
  const f = useCurrentFrame();
  return (
    <>
    <Sfx name="pop" at={at} vol={0.55} />
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: ACCENT,
        boxShadow: `0 0 40px ${ACCENT}99`,
        color: "#fff",
        fontFamily: headline,
        fontWeight: 700,
        fontSize: (size * 0.62) * HS,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        scale: interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: pop }),
      }}
    >
      {n}
    </div>
    </>
  );
};

// Numbered tip: badge + big title, then an example bubble typing underneath.
export const TipCard: React.FC<{ n: number; title: string; example?: string; at?: number }> = ({ n, title, example, at = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 34, ...enterUp(f, at) }}>
        <Badge n={n} at={at} />
        <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (104) * HS, color: YELLOW, lineHeight: 1, textTransform: "uppercase", textShadow: "0 6px 30px rgba(0,0,0,0.8)" }}>
          {title}
        </div>
      </div>
      {example && <Bubble who="user" text={example} at={at + 14} mark="focus" />}
    </div>
  );
};

// Big stamped word, e.g. "VASAT" over a bad answer.
export const Verdict: React.FC<{ text: string; color?: string; at?: number; rot?: number }> = ({ text, color = ACCENT, at = 0, rot = -8 }) => {
  const f = useCurrentFrame();
  return (
    <>
    <div
      style={{
        display: "inline-block",
        border: `8px solid ${color}`,
        color,
        fontFamily: headline,
        fontWeight: 700,
        fontSize: (92) * HS,
        letterSpacing: 6,
        padding: "4px 30px",
        borderRadius: 14,
        rotate: `${rot}deg`,
        background: "rgba(0,0,0,0.55)",
        opacity: interpolate(f, [at, at + 4], [0, 1], clamp),
        scale: interpolate(f, [at, at + 9], [1.8, 1], { ...clamp, easing: pop }),
      }}
    >
      {text}
    </div>
    </>
  );
};

// Standard closing card: a cursor moves to the subscribe button and clicks it.
export const FollowCard: React.FC<{ handle?: string }> = ({ handle = "@mothaai" }) => {
  const f = useCurrentFrame();
  const clickAt = 26;
  const clicked = f >= clickAt;
  const cx = interpolate(f, [4, clickAt - 4], [820, 600], { ...clamp, easing: pop });
  const cy = interpolate(f, [4, clickAt - 4], [520, 175], { ...clamp, easing: pop });
  const press = interpolate(f, [clickAt - 2, clickAt, clickAt + 5], [1, 0.9, 1], clamp);
  return (
    <div style={{ position: "absolute", top: 250, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 44, ...enterUp(f, 0) }}>
      <Sfx name="click" at={clickAt} vol={0.7} />
      <div style={{ fontFamily: body, fontWeight: 800, fontSize: 58, color: INK }}>{handle}</div>
      <div
        style={{
          fontFamily: body,
          fontWeight: 900,
          fontSize: 76,
          padding: "26px 70px",
          borderRadius: 999,
          color: clicked ? "#d0d0d0" : "#fff",
          background: clicked ? "#2a2a2a" : ACCENT,
          boxShadow: clicked ? "none" : `0 0 50px ${ACCENT}aa`,
          scale: press,
        }}
      >
        {clicked ? "ABONE OLUNDU ✓" : "ABONE OL"}
      </div>
      <svg width={90} height={110} viewBox="0 0 90 110" style={{ position: "absolute", left: cx, top: cy }}>
        <path d="M 8 6 L 8 86 L 28 68 L 42 100 L 56 94 L 42 62 L 70 62 Z" fill="#fff" stroke="#000" strokeWidth={6} strokeLinejoin="round" />
      </svg>
    </div>
  );
};
