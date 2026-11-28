// E-sporcu videosu (2026-11-17) ortak parçaları: arena arka planı, cam kart, kinetik başlık, sayı, alıntı, logo dizisi, yol.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FPS, lines } from "./data";
import { C, COND, SANS, Count, Logo, Mascot, WA, LS, clamp, easeOut, fadeIn, pulse, sp } from "./kit2";

export const D = {
  bg: "#060b18",
  glass: "rgba(12,20,40,0.82)",
  edge: "rgba(226,180,75,0.55)",
  text: "#F4F6FB",
  muted: "#CBD4E6",
  gold: C.gold,
  red: C.red,
  green: "#3CCB7F",
  blue: "#4C8DFF",
  purple: "#9B6CFF",
};

// anchor = [line, word?, nth?] → absolute frame
export type Anc = [number, string?, number?];
export const at = (a: Anc) => (a[1] ? WA(a[0], a[1], a[2] ?? 0) - 6 : LS(a[0]));
export const useLocal = (s: number) => (a: Anc) => at(a) - s;

// Arena arka planı: bölüme göre oyun sahnesi (kullanıcı 2026-11-18: "arka plan hep aynı, oyunlara göre farklı").
// bgs = [başlangıç karesi, görsel]; geçişte 24 karelik çapraz solma.
export type BgCue = { at: number; src: string };
export const Arena: React.FC<{ bgs?: BgCue[] }> = ({ bgs = [{ at: 0, src: "splash/JarvanIV_4.jpg" }] }) => {
  const f = useCurrentFrame();
  let cur = 0;
  for (let i = 0; i < bgs.length; i++) if (f >= bgs[i].at) cur = i;
  const layer = (src: string, op: number, key: string) => (
    <Img key={key} src={staticFile(src)} style={{ position: "absolute", left: -120, top: -80, width: 2160, height: 1216, objectFit: "cover", opacity: op,
      filter: src.includes("kapak") ? "blur(6px) saturate(1.1)" : "blur(6px) saturate(1.08) brightness(1.15)",
      translate: `${Math.sin(f / 260) * 50}px ${Math.cos(f / 320) * 24}px`, scale: `${1.05 + Math.sin(f / 500) * 0.03}` }} />
  );
  const fade = interpolate(f, [bgs[cur].at, bgs[cur].at + 24], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: D.bg, overflow: "hidden" }}>
      {cur > 0 && fade < 1 && layer(bgs[cur - 1].src, 1, "prev")}
      {layer(bgs[cur].src, cur > 0 ? fade : 1, "cur")}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(76,141,255,0.10) 0%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.3) 100%)" }} />
      <AbsoluteFill style={{ background: `linear-gradient(105deg, rgba(255,230,180,0) ${25 + Math.sin(f / 180) * 25}%, rgba(255,230,180,0.07) ${40 + Math.sin(f / 180) * 25}%, rgba(255,230,180,0) ${55 + Math.sin(f / 180) * 25}%)` }} />
    </AbsoluteFill>
  );
};

export const Glass: React.FC<{ x: number; y: number; w: number; h: number; at?: number; children?: React.ReactNode; accent?: string; style?: React.CSSProperties; from?: "up" | "down" | "left" | "right" }> = ({ x, y, w, h, at: a = 0, children, accent = D.edge, style, from = "up" }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 15, 130);
  const off = (1 - s) * 120;
  const tr = { up: `0px ${off}px`, down: `0px ${-off}px`, left: `${-off}px 0px`, right: `${off}px 0px` }[from];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 22, background: D.glass, border: `3px solid ${accent}`, boxShadow: "0 24px 60px rgba(0,0,0,0.55)",
      opacity: Math.min(1, s * 1.6), translate: tr, overflow: "hidden", ...style }}>
      {children}
    </div>
  );
};

// Headline: words drop in on their own anchors; hi = coloured band.
export type HW = { t: string; a: number; hi?: string; c?: string };
export const Head: React.FC<{ words: HW[]; size: number; y: number; x?: number; w?: number; center?: boolean }> = ({ words, size, y, x = 0, w, center = true }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, right: w ? undefined : x, width: w, top: y, display: "flex", flexWrap: "wrap", justifyContent: center ? "center" : "flex-start", columnGap: size * 0.24,
      fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1.05, color: D.text, textShadow: "0 8px 26px rgba(0,0,0,0.6)" }}>
      {words.map((k, j) => {
        const s = sp(f, k.a, 12, 170);
        return (
          <span key={j} style={{ position: "relative", display: "inline-block", opacity: Math.min(1, s * 1.8), translate: `0px ${(1 - s) * 60}px`, scale: k.hi ? `${pulse(f, k.a + 3, 0.1)}` : undefined,
            color: k.hi ? "#fff" : k.c ?? D.text, padding: k.hi ? `0 ${size * 0.16}px` : 0, marginLeft: k.hi && j > 0 ? size * 0.14 : 0 }}>
            {k.hi && <span style={{ position: "absolute", inset: `${size * 0.08}px 0`, background: k.hi, transform: "skewX(-10deg)", zIndex: -1, scale: `${interpolate(s, [0, 1], [0, 1])} 1`, transformOrigin: "left" }} />}
            {k.t}
          </span>
        );
      })}
    </div>
  );
};

export const Label: React.FC<{ text: string; a: number; x: number; y: number; size?: number; color?: string; w?: number; center?: boolean; weight?: number }> = ({ text, a, x, y, size = 40, color = D.muted, w, center, weight = 700 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: center ? "center" : "left", fontFamily: SANS, fontWeight: weight, fontSize: size, color, lineHeight: 1.2, textShadow: "0 2px 12px rgba(0,0,0,0.95), 0 0 4px rgba(0,0,0,0.8)", WebkitTextStroke: "2px rgba(6,11,24,0.75)", paintOrder: "stroke fill", opacity: fadeIn(f, a, 10), translate: `0px ${(1 - fadeIn(f, a, 10)) * 20}px` }}>{text}</div>
  );
};

export const Big: React.FC<{ from: number; to: number; a: number; x: number; y: number; size: number; color?: string; w?: number; fmt?: (n: number) => string; suffix?: string; len?: number }> = ({ from, to, a, x, y, size, color = D.gold, w, fmt, suffix = "", len = 30 }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 12, 160);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: w ? "center" : "left", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1, color, opacity: Math.min(1, s * 2), scale: `${interpolate(s, [0, 1], [0.6, 1])}`, textShadow: "0 10px 30px rgba(0,0,0,0.6)" }}>
      <Count from={from} to={to} at={a} len={len} fmt={fmt} />{suffix}
    </div>
  );
};

export const Quote: React.FC<{ text: string; who: string; a: number; x: number; y: number; w: number; size?: number; accent?: string; solid?: boolean; hiz?: number }> = ({ text, who, a, x, y, w, size = 52, accent = D.gold, solid, hiz = 1.65 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + text.length * hiz], [Math.min(4, text.length), text.length], clamp);
  return (
    <Glass x={x} y={y} w={w} h={0} at={a} accent={accent} style={{ height: "auto", padding: "64px 56px 36px", background: solid ? "rgba(10,16,32,0.96)" : "rgba(8,13,28,0.9)" }}>
      <div style={{ position: "absolute", left: 24, top: 2, fontFamily: COND, fontWeight: 900, fontSize: 110, lineHeight: 1, color: accent, opacity: 0.45 }}>“</div>
      <div style={{ position: "relative", fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.25, color: D.text }}>
        <span>{text.slice(0, Math.round(p))}</span><span style={{ opacity: 0 }}>{text.slice(Math.round(p))}</span>
      </div>
      <div style={{ marginTop: 22, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 44, color: "#fff", opacity: fadeIn(f, a + 12) }}><span style={{ color: accent }}>—</span> {who}</div>
    </Glass>
  );
};

export const Pill: React.FC<{ text: string; a: number; x: number; y: number; bg?: string; color?: string; size?: number; rot?: number }> = ({ text, a, x, y, bg = D.red, color = "#fff", size = 40, rot = 0 }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 10, 220);
  if (f < a) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, rotate: `${rot}deg`, scale: `${interpolate(s, [0, 1], [1.3, 1])}`, opacity: Math.min(1, s * 2.5), padding: `${size * 0.18}px ${size * 0.5}px`,
      background: bg, color, borderRadius: 10, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, letterSpacing: 1, whiteSpace: "nowrap", boxShadow: "0 10px 24px rgba(0,0,0,0.45)" }}>{text}</div>
  );
};

// h = yükseklik (geniş logolar için dikdörtgen kutu); plate'te logo kenara yapışmasın diye iç boşluk.
export const LogoPop: React.FC<{ id: string; a: number; x: number; y: number; size: number; h?: number; gray?: number; cross?: number; plate?: boolean | "dark" }> = ({ id, a, x, y, size, h, gray = 0, cross, plate }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 11, 180);
  const c = cross !== undefined ? interpolate(f, [cross, cross + 10], [0, 1], clamp) : 0;
  const H = h ?? size;
  const pad = plate ? Math.round(Math.min(size, H) * 0.1) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: size, height: H, opacity: Math.min(1, s * 2), scale: `${interpolate(s, [0, 1], [0.4, 1])}`, background: plate === "dark" ? "#1b2233" : plate ? "rgba(240,244,252,0.92)" : undefined, border: plate === "dark" ? `3px solid ${D.edge}` : undefined, boxSizing: "border-box", borderRadius: plate ? Math.min(size, H) * 0.16 : undefined }}>
      <Logo id={id} size={size - 2 * pad} gray={gray + c * 0.25} style={{ position: "absolute", left: pad, top: pad, width: size - 2 * pad, height: H - 2 * pad }} />
      {c > 0 && (
        <svg width={size} height={H} style={{ position: "absolute", left: 0, top: 0 }} viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M14 14L86 86" stroke={D.red} strokeWidth={9} strokeLinecap="round" strokeDasharray={102} strokeDashoffset={102 * (1 - Math.min(1, c * 2))} />
          <path d="M86 14L14 86" stroke={D.red} strokeWidth={9} strokeLinecap="round" strokeDasharray={102} strokeDashoffset={102 * (1 - Math.max(0, c * 2 - 1))} />
        </svg>
      )}
    </div>
  );
};

// Vertical road of steps (yol haritası): each step lights up on its anchor.
export const Road: React.FC<{ steps: { t: string; a: number; sub?: string }[]; x: number; y: number; gap: number; size?: number; color?: string }> = ({ steps, x, y, gap, size = 52, color = D.gold }) => {
  const f = useCurrentFrame();
  return (
    <>
      {steps.map((st, i) => {
        const on = fadeIn(f, st.a, 10);
        const s = sp(f, st.a, 12, 180);
        return (
          <React.Fragment key={i}>
            {i > 0 && <div style={{ position: "absolute", left: x + 34, top: y + (i - 1) * gap + 70, width: 6, height: (gap - 70) * on, background: color, borderRadius: 3 }} />}
            <div style={{ position: "absolute", left: x, top: y + i * gap, width: 74, height: 74, borderRadius: 37, opacity: on, background: on > 0.5 ? color : "rgba(255,255,255,0.12)", border: `4px solid ${color}`,
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontWeight: 900, fontSize: 40, color: D.bg, scale: `${pulse(f, st.a, 0.2)}` }}>{i + 1}</div>
            <div style={{ position: "absolute", left: x + 110, top: y + i * gap + 2, opacity: Math.min(1, s * 2), translate: `${(1 - s) * 60}px 0px` }}>
              <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color: D.text, lineHeight: 1 }}>{st.t}</div>
              {st.sub && <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: size * 0.56, color: D.text, marginTop: 6, paddingLeft: 4, textShadow: "0 2px 10px rgba(0,0,0,0.95)", WebkitTextStroke: "1.5px rgba(6,11,24,0.75)", paintOrder: "stroke fill" }}>{st.sub}</div>}
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

export const Bars: React.FC<{ items: { label: string; v: number; a: number; c?: string; txt: string }[]; x: number; y: number; w: number; h: number; max: number }> = ({ items, x, y, w, h, max }) => {
  const f = useCurrentFrame();
  const bw = w / items.length;
  return (
    <>
      {items.map((it, i) => {
        const g = interpolate(f, [it.a, it.a + 26], [0, 1], { ...clamp, easing: easeOut });
        const bh = (it.v / max) * h * g;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: x + i * bw + bw * 0.18, top: y + h - bh, width: bw * 0.64, height: bh, borderRadius: "12px 12px 0 0", background: it.c ?? D.blue, boxShadow: "0 0 30px rgba(76,141,255,0.35)" }} />
            <div style={{ position: "absolute", left: x + i * bw, width: bw, top: y + h - bh - 80, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: D.text, opacity: g, textShadow: "0 3px 12px rgba(0,0,0,0.95), 0 0 4px rgba(0,0,0,0.95)" }}><span style={{ background: "rgba(6,11,24,0.62)", borderRadius: 10, padding: "0 14px" }}>{it.txt}</span></div>
            <div style={{ position: "absolute", left: x + i * bw, width: bw, top: y + h + 16, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 38, color: D.text, textShadow: "0 2px 12px rgba(0,0,0,0.95)", opacity: fadeIn(f, it.a - 6) }}>{it.label}</div>
          </React.Fragment>
        );
      })}
    </>
  );
};

export const Masc: React.FC<{ pose: "duruyor" | "gosterme" | "gulme" | "sasirma" | "selam" | "sirt"; a: number; x: number; y: number; size?: number; flip?: boolean }> = ({ pose, a, x, y, size = 420, flip }) => (
  <Mascot pose={pose} size={size} at={a} style={{ left: x, top: y, transform: flip ? "scaleX(-1)" : undefined }} />
);

export const lineCount = lines.length;
export { FPS };

// Pro oyuncu fotoğrafı (kullanıcı 2026-11-18): çerçeve + altta ad şeridi.
export const Pro: React.FC<{ id: string; name: string; a: number; x: number; y: number; w: number; h: number; pos?: string; accent?: string }> = ({ id, name, a, x, y, w, h, pos = "50% 30%", accent = D.gold }) => (
  <>
    <Photo src={`oyuncu/${id}.jpg`} a={a} x={x} y={y} w={w} h={h} pos={pos} accent={accent} />
    <Label text={name} a={a + 6} x={x} y={y + h - 58} w={w} center size={36} color="#fff" weight={900} />
  </>
);

// Sahne görseli (chatgpt.com, 2026-11-18): çerçeveli, yavaş Ken Burns.
export const Photo: React.FC<{ src: string; a: number; x: number; y: number; w: number; h: number; pos?: string; accent?: string }> = ({ src, a, x, y, w, h, pos = "50% 50%", accent = D.edge }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 15, 120);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 22, overflow: "hidden", border: `3px solid ${accent}`, boxShadow: "0 24px 60px rgba(0,0,0,0.55)", opacity: Math.min(1, s * 1.6), scale: `${interpolate(s, [0, 1], [0.92, 1])}` }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: `${Math.min(1.07, 1.04 + Math.max(0, f - a) * 0.00025)}` }} />
      {src.startsWith("oyuncu/") && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 90, background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.75) 100%)" }} />}
    </div>
  );
};
