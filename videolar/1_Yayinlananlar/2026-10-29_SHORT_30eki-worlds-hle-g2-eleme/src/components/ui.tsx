import React, { useMemo } from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";
import { FPS, Word, allWords } from "../data";
import { C, HL, HS, INK, body, clamp, headline, pop } from "../theme";

export const enter = (f: number, at: number, dy = 30) => ({
  opacity: interpolate(f, [at, at + 8], [0, 1], clamp),
  translate: `0px ${interpolate(f, [at, at + 14], [dy, 0], { ...clamp, easing: pop })}px`,
});
export const fade = (f: number, at: number, len = 10) => interpolate(f, [at, at + len], [0, 1], clamp);
export const countUp = (f: number, at: number, len: number, to: number) =>
  interpolate(f, [at, at + len], [0, to], { ...clamp, easing: pop });
// Overlays on footage fade in at `at`, stay `hold` frames (~3.5 s), then fade out.
export const HOLD = 105;
export const vis = (f: number, at: number, hold = HOLD) =>
  interpolate(f, [at, at + 8, at + hold, at + hold + 10], [0, 1, 1, 0], clamp);

export type Pos = "bl" | "br" | "tl" | "tr";
export const corner = (pos: Pos): React.CSSProperties => ({
  position: "absolute",
  ...(pos[0] === "b" ? { bottom: 80 } : { top: 120 }),
  ...(pos[1] === "l" ? { left: 70 } : { right: 70 }),
});

export const fmt = (n: number, digits = 0) =>
  n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });

const veil = (dim: number) =>
  `linear-gradient(180deg, rgba(7,20,35,${dim * 0.6}) 0%, rgba(7,20,35,${dim}) 55%, rgba(7,20,35,${Math.min(0.85, dim + 0.3)}) 100%)`;

const ARCHIVAL = "sepia(0.6) contrast(1.08) brightness(1.02) saturate(0.8)";

// Full-frame moving footage with a slow push-in.
export const Clip: React.FC<{ src: string; trim?: number; dim?: number; zoom?: [number, number]; archival?: boolean; rate?: number }> = ({
  src,
  trim = 0,
  dim = 0.25,
  zoom = [1.02, 1.08],
  archival,
  rate = 1,
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: C.night, overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: interpolate(f, [0, durationInFrames], zoom, clamp), filter: archival ? ARCHIVAL : undefined }}>
        <Video src={staticFile(src)} loop muted playbackRate={rate} trimBefore={Math.round(trim * FPS)} objectFit="cover" style={{ width: "100%", height: "100%" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: veil(dim) }} />
    </AbsoluteFill>
  );
};

// Still photo with a Ken Burns move.
export const Photo: React.FC<{ src: string; dim?: number; from?: [number, number, number]; to?: [number, number, number]; archival?: boolean }> = ({
  src,
  dim = 0.22,
  from = [1.05, 0, 0],
  to = [1.16, -2, -1],
  archival,
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(f, [0, durationInFrames], [0, 1], clamp);
  const s = from[0] + (to[0] - from[0]) * t;
  const x = from[1] + (to[1] - from[1]) * t;
  const y = from[2] + (to[2] - from[2]) * t;
  return (
    <AbsoluteFill style={{ backgroundColor: C.night, overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{ width: "100%", height: "100%", objectFit: "cover", scale: s, translate: `${x}% ${y}%`, filter: archival ? ARCHIVAL : undefined }}
      />
      <AbsoluteFill style={{ background: veil(dim) }} />
    </AbsoluteFill>
  );
};

// Place/date label, top-left.
export const Tag: React.FC<{ text: string; at?: number; hold?: number }> = ({ text, at = 0, hold = 120 }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        top: 56,
        opacity: vis(f, at, hold),
        fontFamily: body,
        fontWeight: 800,
        fontSize: 24,
        letterSpacing: 5,
        color: C.night,
        background: C.text,
        padding: "6px 16px",
        borderRadius: 6,
      }}
    >
      {text}
    </div>
  );
};

export const Panel: React.FC<{ x: number; y: number; w: number; at?: number; color?: string; children: React.ReactNode }> = ({
  x,
  y,
  w,
  at = 0,
  color = C.route,
  children,
}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        ...enter(f, at),
        background: "rgba(7,20,35,0.84)",
        borderLeft: `8px solid ${color}`,
        borderRadius: 10,
        padding: "22px 30px",
        fontFamily: body,
        color: C.text,
        boxShadow: "0 12px 40px rgba(0,0,0,0.45)",
      }}
    >
      {children}
    </div>
  );
};

export const Card: React.FC<{ pos?: Pos; w?: number; at?: number; hold?: number; color?: string; children: React.ReactNode }> = ({
  pos = "bl",
  w = 640,
  at = 0,
  hold = HOLD,
  color = C.cape,
  children,
}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        ...corner(pos),
        width: w,
        opacity: vis(f, at, hold),
        translate: `0px ${interpolate(f, [at, at + 12], [16, 0], { ...clamp, easing: pop })}px`,
        background: "rgba(7,20,35,0.82)",
        borderLeft: `6px solid ${color}`,
        borderRadius: 8,
        padding: "14px 22px",
        fontFamily: body,
        color: C.text,
        boxShadow: "0 8px 28px rgba(0,0,0,0.4)",
      }}
    >
      {children}
    </div>
  );
};

export const Kicker: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = C.muted }) => (
  <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: 4, color, textTransform: "uppercase", marginBottom: 8 }}>{children}</div>
);

// Small number card in a corner; auto-hides.
export const Stat: React.FC<{ at?: number; value: React.ReactNode; label: string; color?: string; pos?: Pos; w?: number; size?: number; hold?: number }> = ({
  at = 0,
  value,
  label,
  color = C.cape,
  pos = "bl",
  w = 520,
  size = 84,
  hold,
}) => (
  <Card pos={pos} w={w} at={at} color={color} hold={hold}>
    <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (size) * HS, lineHeight: 1, color }}>{value}</div>
    <div style={{ fontWeight: 700, fontSize: 26, marginTop: 6, lineHeight: 1.25 }}>{label}</div>
  </Card>
);

// Quote as a small lower-third; auto-hides.
export const Quote: React.FC<{ at?: number; who: string; text: string; pos?: Pos; w?: number; color?: string; hold?: number }> = ({
  at = 0,
  who,
  text,
  pos = "bl",
  w = 720,
  color = C.cape,
  hold,
}) => (
  <Card pos={pos} w={w} at={at} color={color} hold={hold}>
    <div style={{ fontWeight: 800, fontSize: 17, letterSpacing: 3, color: C.muted, textTransform: "uppercase", marginBottom: 6 }}>{who}</div>
    <div style={{ fontWeight: 800, fontSize: 34, lineHeight: 1.2 }}>“{text}”</div>
  </Card>
);

// Title: big and centred only on plain graphic backgrounds (center); otherwise a lower-left line. Auto-hides.
export const Title: React.FC<{ at?: number; text: string; color?: string; size?: number; y?: number; center?: boolean; hold?: number }> = ({
  at = 0,
  text,
  color = C.text,
  size,
  y = 380,
  center = false,
  hold = 100,
}) => {
  const f = useCurrentFrame();
  const common: React.CSSProperties = {
    opacity: vis(f, at, hold),
    fontFamily: headline,
    fontWeight: 700,
    letterSpacing: 3,
    lineHeight: 1.05,
    color,
    textTransform: "uppercase",
    textShadow: "0 6px 30px rgba(0,0,0,0.8)",
  };
  if (center) {
    return (
      <div style={{ ...common, position: "absolute", left: 60, right: 60, top: y, textAlign: "center", fontSize: size ?? 150, scale: interpolate(f, [at, at + 12], [1.15, 1], { ...clamp, easing: pop }) }}>
        {text}
      </div>
    );
  }
  return (
    <div style={{ ...common, position: "absolute", left: 70, bottom: 80, maxWidth: 1100, fontSize: size ?? 72, translate: `0px ${interpolate(f, [at, at + 12], [16, 0], { ...clamp, easing: pop })}px` }}>
      {text}
    </div>
  );
};

export const Stamp: React.FC<{ at: number; text: string; color: string; rot?: number; size?: number }> = ({ at, text, color, rot = -6, size = 40 }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        display: "inline-block",
        marginTop: 14,
        opacity: fade(f, at, 4),
        scale: interpolate(f, [at, at + 8], [1.6, 1], { ...clamp, easing: pop }),
        rotate: `${rot}deg`,
        border: `5px solid ${color}`,
        color,
        fontFamily: headline,
        fontWeight: 700,
        fontSize: (size) * HS,
        letterSpacing: 4,
        padding: "2px 16px",
        borderRadius: 6,
        background: "rgba(7,20,35,0.6)",
      }}
    >
      {text}
    </div>
  );
};

// Word-synced English captions, bottom centre.
export type Page = { words: Word[]; start: number; end: number };
export const buildPages = (words: Word[], maxWords = 7): Page[] => {
  const pages: Page[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (cur.length) pages.push({ words: cur, start: cur[0].start, end: cur[cur.length - 1].end });
    cur = [];
  };
  words.forEach((w, i) => {
    cur.push(w);
    const next = words[i + 1];
    const stop = /[.?!,:;]["”]?$/.test(w.text);
    const pause = next ? next.start - w.end > 0.35 : true;
    if (cur.length >= maxWords || stop || pause) flush();
  });
  flush();
  return pages;
};

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const pages = useMemo(() => buildPages(allWords()), []);
  const idx = pages.findIndex((p, i) => t >= p.start - 0.05 && t < Math.min(pages[i + 1]?.start ?? Infinity, p.end + 0.5));
  if (idx === -1) return null;
  const page = pages[idx];
  const pageIn = (page.start - 0.05) * FPS;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 64 }}>
      <div
        style={{
          maxWidth: 1600,
          textAlign: "center",
          fontFamily: body,
          fontWeight: 800,
          fontSize: 52,
          lineHeight: 1.2,
          color: C.text,
          textShadow: "0 3px 0 rgba(0,0,0,0.85), 0 0 24px rgba(0,0,0,0.75)",
          opacity: interpolate(frame, [pageIn, pageIn + 4], [0, 1], clamp),
        }}
      >
        {page.words.map((w, i) => {
          const active = t >= w.start - 0.03 && t < (page.words[i + 1]?.start ?? w.end + 0.5);
          return (
            <span key={i} style={{ color: active ? C.cape : C.text, marginRight: 14, display: "inline-block" }}>
              {w.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Emphasis lines: only selected narration lines appear on screen, word-synced, key words in colour.
export type EmphasisItem = { line: number; hl: string[] };

export const Emphasis: React.FC<{ lines: { words: Word[] }[]; items: EmphasisItem[] }> = ({ lines, items }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const pages = useMemo(
    () =>
      items.flatMap(({ line, hl }) =>
        buildPages(lines[line].words)
          .map((p) => ({ ...p, hl: new Set(hl.map((h) => h.toLowerCase())) }))
          // only the part of the sentence that carries the emphasis
          .filter((p) => p.words.some((w) => p.hl.has(w.text.toLowerCase()))),
      ),
    [lines, items],
  );
  const page = pages.find((p, i) => t >= p.start - 0.05 && t < Math.min(pages[i + 1]?.start ?? Infinity, p.end + 0.6));
  if (!page) return null;
  const pageIn = (page.start - 0.05) * FPS;
  const out = (page.end + 0.6) * FPS;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 70 }}>
      <div
        style={{
          maxWidth: 1500,
          textAlign: "center",
          fontFamily: headline,
          fontWeight: 700,
          fontSize: (66) * HS,
          lineHeight: 1.15,
          letterSpacing: 1,
          textTransform: "uppercase",
          color: INK,
          textShadow: "0 2px 0 rgba(255,255,255,0.35)",
          opacity: interpolate(frame, [pageIn, pageIn + 5, out - 6, out], [0, 1, 1, 0], clamp),
          scale: interpolate(frame, [pageIn, pageIn + 8], [1.08, 1], { ...clamp, easing: pop }),
        }}
      >
        {page.words.map((w, i) => {
          const spoken = t >= w.start - 0.05;
          const key = page.hl.has(w.text.toLowerCase());
          return (
            <span key={i} style={{ color: key ? HL : INK, opacity: spoken ? 1 : 0.35, marginRight: 16, display: "inline-block" }}>
              {w.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
