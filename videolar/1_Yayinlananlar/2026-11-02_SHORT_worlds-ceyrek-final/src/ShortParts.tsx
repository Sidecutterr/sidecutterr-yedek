import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND, HL, HS, INK, body, clamp, headline, pop } from "./theme";
import { Sfx } from "./components/Chat";
import { appear, popIn } from "./components/Scenes";

// Pieces shared by the Shorts cut from a long video (no avatar): card area, scaling, pills,
// a drawn pixel block, and the end card that points viewers to the long video.
const O = BRAND.orange;
const Y = BRAND.yellow;

// Card area above the captions (captions start at y=1290).
export const S: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 40 }) => (
  <div style={{ position: "absolute", top: 150, left: 0, right: 0, height: 1080, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap }}>
    {children}
  </div>
);

// Shrinks a 16:9-sized scene so it fits the 1080 px width.
export const Fit: React.FC<{ children: React.ReactNode; s: number }> = ({ children, s }) => <div style={{ scale: s }}>{children}</div>;

export const Pill: React.FC<{ text: string; at?: number; dark?: boolean; size?: number }> = ({ text, at = 0, dark, size = 40 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ fontFamily: body, fontWeight: 900, fontSize: size, letterSpacing: 2, textAlign: "center", color: dark ? "#fff" : "#000", background: dark ? "#1b1b1b" : Y, border: dark ? `3px solid ${O}` : "none", borderRadius: 999, padding: "12px 38px", maxWidth: 980, ...appear(f, at, 20) }}>
      <Sfx name="pop" at={at} vol={0.35} />
      {text}
    </div>
  );
};

// Isometric block drawn from scratch (grass top, dirt sides); drops in and bounces.
export const PixelBlock: React.FC<{ size?: number; at?: number }> = ({ size = 420, at = 0 }) => {
  const f = useCurrentFrame();
  const y = interpolate(f, [at, at + 12, at + 17, at + 22], [-900, 0, -40, 0], { ...clamp, easing: pop });
  const n = 6;
  const tops = ["#5fbf3a", "#4fa82e", "#6ccf44", "#57b334"];
  const dirt = ["#8a5a2b", "#7a4e24", "#9a6633", "#6e4520"];
  const cell = (face: "top" | "left" | "right", i: number, j: number) => {
    const u = 100 / n;
    // unit square (i, j) mapped onto the three cube faces of a 200x230 viewBox
    const map = (a: number, b: number): [number, number] => {
      if (face === "top") return [100 + (a - b) * 0.866, 20 + (a + b) * 0.5];
      if (face === "left") return [100 - (100 - a) * 0.866, 120 - (100 - a) * 0.5 + b];
      return [100 + a * 0.866, 120 - a * 0.5 + b];
    };
    const pts = [map(i * u, j * u), map((i + 1) * u, j * u), map((i + 1) * u, (j + 1) * u), map(i * u, (j + 1) * u)];
    const k = (i * 7 + j * 13) % 4;
    const grassEdge = face !== "top" && j < 2 && (j === 0 || (i + j) % 3 === 0);
    const fill = face === "top" ? tops[k] : grassEdge ? tops[k] : dirt[k];
    const shade = face === "left" ? 0.82 : face === "right" ? 0.66 : 1;
    return <polygon key={`${face}${i}${j}`} points={pts.map((p) => p.join(",")).join(" ")} fill={fill} style={{ filter: `brightness(${shade})` }} />;
  };
  const grid = (face: "top" | "left" | "right") => Array.from({ length: n * n }, (_, q) => cell(face, q % n, Math.floor(q / n)));
  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 200 230" style={{ translate: `0px ${y}px`, filter: `drop-shadow(0 30px 40px rgba(0,0,0,0.6)) drop-shadow(0 0 40px ${O}55)` }}>
      {grid("top")}
      {grid("left")}
      {grid("right")}
    </svg>
  );
};

// End card: a drawn player card with the long video's title (no avatar), then a subscribe button that gets clicked.
// small / big ("|" = line break) / tag / dur describe the long video, e.g. "KODU VERMEDİLER…", "YAPAY ZEKÂ|ÇÖZDÜ!", "TERSİNE MÜHENDİSLİK", "8:28".
export const EndCard: React.FC<{ followAt: number; small: string; big: string; tag: string; dur: string }> = ({ followAt, small, big, tag, dur }) => {
  const f = useCurrentFrame();
  const clickAt = followAt + 14;
  const clicked = f >= clickAt;
  // cursor position relative to the button's top-left corner
  const cx = interpolate(f, [followAt, clickAt - 3], [560, 300], { ...clamp, easing: pop });
  const cy = interpolate(f, [followAt, clickAt - 3], [200, 50], { ...clamp, easing: pop });
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 46 }}>
      <div style={{ fontFamily: headline, fontWeight: 700, fontSize: 104 * HS, color: HL, letterSpacing: 2, ...appear(f, 0) }}>TAMAMI UZUN VİDEODA</div>
      <div style={{ position: "relative", width: 920, height: 518, borderRadius: 26, overflow: "hidden", border: `5px solid ${O}`, boxShadow: `0 0 40px ${O}55, 0 24px 50px rgba(120,70,10,0.35)`, rotate: "-2deg", scale: popIn(f, 3) }}>
        <Sfx name="pop" at={3} vol={0.45} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 25% 25%, #3a1a05 0%, #121212 70%)", padding: "50px 56px" }}>
          <div style={{ fontFamily: headline, fontWeight: 900, fontSize: 52, color: "#fff", letterSpacing: -1 }}>{small}</div>
          <div style={{ fontFamily: headline, fontWeight: 900, fontSize: 96, lineHeight: 1, color: O, marginTop: 8 }}>
            {big.split("|").map((l, i) => (
              <div key={i}>{l}</div>
            ))}
          </div>
          <div style={{ fontFamily: body, fontWeight: 900, fontSize: 30, color: "#000", background: Y, borderRadius: 10, padding: "6px 18px", display: "inline-block", marginTop: 22 }}>{tag}</div>
        </div>
        <div style={{ position: "absolute", right: 16, bottom: 22, fontFamily: body, fontWeight: 900, fontSize: 28, color: "#fff", background: "rgba(0,0,0,0.8)", borderRadius: 8, padding: "2px 12px" }}>{dur}</div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 10, background: "#00000044" }}>
          <div style={{ width: `${interpolate(f, [3, 60], [0, 35], clamp)}%`, height: "100%", background: "#e8321e" }} />
        </div>
        <svg width={150} height={150} viewBox="0 0 100 100" style={{ position: "absolute", right: 70, top: 184, scale: 1 + Math.sin(f / 5) * 0.06 }}>
          <circle cx={50} cy={50} r={46} fill="rgba(0,0,0,0.65)" stroke="#fff" strokeWidth={4} />
          <path d="M 40 30 L 72 50 L 40 70 Z" fill="#fff" />
        </svg>
      </div>
      <div style={{ position: "relative", ...appear(f, followAt, 30) }}>
        <Sfx name="click" at={clickAt} vol={0.7} />
        <div
          style={{
            fontFamily: body,
            fontWeight: 900,
            fontSize: 64,
            padding: "20px 64px",
            borderRadius: 999,
            color: clicked ? "#d0d0d0" : "#fff",
            background: clicked ? "#2a2a2a" : "#e8321e",
            boxShadow: clicked ? "none" : "0 0 50px #e8321eaa",
            scale: interpolate(f, [clickAt - 2, clickAt, clickAt + 5], [1, 0.9, 1], clamp),
          }}
        >
          {clicked ? "ABONE OLUNDU ✓" : "ABONE OL"}
        </div>
        {f >= followAt && (
          <svg width={80} height={100} viewBox="0 0 90 110" style={{ position: "absolute", left: cx, top: cy }}>
            <path d="M 8 6 L 8 86 L 28 68 L 42 100 L 56 94 L 42 62 L 70 62 Z" fill="#fff" stroke="#000" strokeWidth={6} strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  );
};

// Big two-tone text: parts split by | alternate between the ink and highlight colours.
export const BigQ: React.FC<{ text: string; at?: number; size?: number }> = ({ text, at = 0, size = 130 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ maxWidth: 960, textAlign: "center", fontFamily: headline, fontWeight: 700, fontSize: size * HS, lineHeight: 1.1, color: INK, ...appear(f, at) }}>
      {text.split("|").map((p, i) => (
        <span key={i} style={{ color: i % 2 ? HL : INK }}>{p}</span>
      ))}
    </div>
  );
};

export const zoomIn = (f: number, at: number) => interpolate(f, [at, at + 12], [1.3, 1], { ...clamp, easing: pop });
