import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, lineStart, SHORT_FRAMES } from "./data";
import { MASCOT, SCENES, THEME } from "./veri";

// 26.22 PATCH-LIST SHORTS — "espor yayın paketi" (kurgu_lol.md STANDART, kalıp: 2026-10-29 HLE–G2 Short.tsx) adapted to a patch list.
// Same file in all three 26.22 Shorts (zayıflayanlar / güçlenenler / mel-düzenlenenler); only src/veri.ts changes.
// Kept: kinetic headlines on the word timings, Ken Burns splash + tint + stripes + light leak, whip wipes, stamps, rings,
// flashes, counting numbers, broadcast top bar + progress, grain, mascot poses. Rules: colour meaning red/green/violet,
// "YAMA NOTLARI · 26.22" from the first frame, every champion / ability / item named is on screen with its Data Dragon
// icon at that moment, lanes from pro match data (notlar), nothing under y 1450, no channel name, own music, recete.sfx levels.

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

// ---------- data types (filled in src/veri.ts) ----------
export type Theme = {
  key: "zayif" | "guclu" | "duzen"; color: string; deep: string; soft: string; tint: [string, string];
  list: string; stamp: string; arrow: "down" | "up" | "cycle"; hasCover: boolean;
};
export type Row = {
  icon: string; key: string; ability: string; stat: string; note?: string; old?: string; nu: string; at: string;
  count?: [number, number]; prefix?: string; suffix?: string; text?: boolean; badge?: string; badgeColor?: string;
};
export type Pick = { id: string; name: string; at: string; item?: boolean };
type Quote = { who: string; text: string; at: string; hl?: string };
export type SceneData =
  | { tip: "giris"; label: string; art: string; pos: string; band: string; bandAt: string; champs: Pick[]; ban?: { ids: string[]; at: string; text: string }; extra?: { text: string; at: string; color: string }[] }
  | { tip: "champ"; label: string; id: string; name: string; nameAt?: string; art: string; pos: string; lanes: string[]; item?: boolean;
      hero?: number; heroLight?: number; stampAt?: string; stamp?: string; stampColor?: string; caption?: { text: string; at: string }; quote?: Quote; rows: Row[]; also?: Pick[]; ghost?: string }
  | { tip: "soru"; label: string; art: string; pos: string; champs: Pick[]; badge: string; badgeAt: string; question: [string, string]; questionAt: string; btnAt: string }
  | { tip: "takip"; label: string; art: string; pos: string; recap: { id: string; name: string; text: string; item?: boolean }[] }
  | { tip: "nova"; label: string; id: string; name: string; art: string; pos: string; spell: string; spellName: string; old: string;
      ringAt: string; destroyAt: string; retAt: string; chips: { text: string; at: string; color: string }[] };
export type MascotCfg = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [string, string][] };

const C = { navy: "#0B1F3A", muted: "#3E4F69", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC", green: "#1F9E55", red: "#E0322B", violet: "#7A4FD0" };
const T = THEME;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LANE_TR: Record<string, string> = { top: "ÜST", jungle: "ORMAN", middle: "ORTA", bottom: "ALT", utility: "DESTEK" };

// ---------- timing: everything follows public/timeline.json (the final ElevenLabs voice re-times itself) ----------
const N = SCENES.length;
const sceneStart = (i: number) => lineStart(i);
const sceneEnd = (i: number) => (i + 1 < N ? lineStart(i + 1) : SHORT_FRAMES);
const norm = (s: string) => s.toLocaleLowerCase("tr-TR").replace(/[^a-zçğıöşüâîû0-9%]/g, "");
// absolute frame of the first word of line i that starts with `key` (nth match); a wrong key stops the render on purpose
const kw = (i: number, key: string, nth = 0) => {
  const k = norm(key);
  const hits = lines[i].words.filter((w) => norm(w.text).startsWith(k));
  const w = hits[Math.min(nth, hits.length - 1)];
  if (!w) throw new Error(`veri.ts: "${key}" not found in line ${i}: ${lines[i].text}`);
  return Math.round(w.start * FPS);
};
const SceneIx = React.createContext(0);
const useAt = () => {
  const i = React.useContext(SceneIx);
  return (key: string, nth = 0) => kw(i, key, nth) - sceneStart(i);
};
const sp = (f: number, at: number, config = { damping: 13, stiffness: 170, mass: 0.7 }) => spring({ frame: f - at, fps: FPS, config });
const pulse = (f: number, at: number, amp = 0.14) => 1 + amp * interpolate(f - at, [0, 3, 12], [0, 1, 0], clamp);

// ---------- music (kanal.json recete.muzik: 0.06 while talking, 0.11 in gaps, soft in/out) ----------
const MUSIC = { talk: 0.06, gap: 0.11, ramp: 0.35, fade: 1.2 };
const talkingAt = (t: number) => Math.max(0, ...lines.map((L) => interpolate(t, [L.start - MUSIC.ramp, L.start, L.end, L.end + MUSIC.ramp], [0, 1, 1, 0], clamp)));
const musicVol = (f: number) => {
  const t = f / FPS;
  const edge = interpolate(t, [0, MUSIC.fade, SHORT_FRAMES / FPS - MUSIC.fade, SHORT_FRAMES / FPS], [0, 1, 1, 0], clamp);
  return (MUSIC.gap - (MUSIC.gap - MUSIC.talk) * talkingAt(t)) * edge;
};

// ---------- background: Ken Burns splash + list tint + moving stripes + light leak ----------
const Bg: React.FC<{ art: string; pos: string; ghost?: string; ghostTop?: number; ghostLeft?: boolean }> = ({ art, pos, ghost, ghostTop = 1100, ghostLeft }) => {
  const gH = 1440 - ghostTop; // espor pack: giant outline word in the free bottom strip, never below y 1450
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#DCE4EF" }}>
      <Img
        src={staticFile(`img/splash_${art}.jpg`)}
        style={{
          position: "absolute", top: 0, left: -300, width: 1680, height: 1920, objectFit: "cover", objectPosition: pos,
          scale: interpolate(f, [0, 160], [1.08, 1.2], clamp),
          translate: `${interpolate(f, [0, 160], [30, -50], clamp)}px 0px`,
          filter: "blur(7px) brightness(1.3) saturate(1.1)",
        }}
      />
      <AbsoluteFill style={{ background: `linear-gradient(176deg, ${T.tint[0]} 0%, ${T.tint[0]} 34%, ${T.tint[1]} 72%, ${T.tint[1]} 100%)` }} />
      <div data-qa-ignore style={{ position: "absolute", left: -400, top: 1180, width: 2000, height: 520, rotate: "-9deg", background: `linear-gradient(90deg, ${T.color}00, ${T.color}33 40%, ${T.color}55)`, translate: `${interpolate(f, [0, 160], [-60, 60])}px 0px` }} />
      <div data-qa-ignore style={{ position: "absolute", inset: -200, backgroundImage: "repeating-linear-gradient(115deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 3px, transparent 3px, transparent 54px)", translate: `${(f * 2.2) % 59}px 0px` }} />
      <div data-qa-ignore style={{ position: "absolute", width: 900, height: 900, borderRadius: 450, left: interpolate(f, [0, 160], [-380, -200]), top: -260, background: "radial-gradient(circle, rgba(255,214,150,0.55), rgba(255,214,150,0) 70%)", mixBlendMode: "screen" }} />
      {ghost && (
        <div data-qa-ignore style={{ position: "absolute", top: ghostTop, height: gH, ...(ghostLeft ? { left: 40 } : { right: 70 }), display: "flex", alignItems: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: Math.min(280, gH * 0.92, (ghostLeft ? 1050 : 1700) / Math.max(4, ghost.length)), lineHeight: 1, whiteSpace: "nowrap", color: "rgba(255,255,255,0.16)", WebkitTextStroke: `4px ${T.color}AA`, rotate: "-6deg", translate: `${interpolate(f, [0, 160], [40, 0], clamp)}px 0px`, opacity: interpolate(f, [0, 10], [0, 1], clamp) }}>{ghost}</div>
      )}
      <div data-qa-ignore style={{ position: "absolute", width: 700, height: 700, borderRadius: 350, left: interpolate(f, [0, 160], [700, 600]), top: 900, background: `radial-gradient(circle, ${T.color}44, ${T.color}00 70%)` }} />
    </AbsoluteFill>
  );
};

// ---------- building blocks ----------
const glass: React.CSSProperties = { background: "rgba(255,255,255,0.9)", border: "3px solid rgba(255,255,255,0.98)", borderRadius: 32, boxShadow: "0 26px 56px rgba(11,31,58,0.24)" };

const Pill: React.FC<{ children: React.ReactNode; bg: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, bg, color = "#fff", size = 34, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${size * 0.22}px ${size * 0.6}px`, borderRadius: 60, background: bg, color, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: size, letterSpacing: 1.5, whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(11,31,58,0.18)", ...style }}>{children}</div>
);

// champion square / item icon with white frame and a light sweep
const Icon: React.FC<{ src: string; size: number; shine?: number; ring?: string; radius?: number }> = ({ src, size, shine, ring, radius }) => {
  const f = useCurrentFrame();
  const sh = shine === undefined ? 2 : interpolate(f - shine, [0, 18], [-1, 1.6], clamp);
  return (
    <div data-qa-gorsel style={{ position: "relative", width: size, height: size, flexShrink: 0, borderRadius: radius ?? size * 0.2, overflow: "hidden", background: C.navy, boxShadow: "0 14px 30px rgba(11,31,58,0.28)", border: `${Math.max(3, Math.round(size * 0.035))}px solid ${ring ?? "rgba(255,255,255,0.95)"}` }}>
      <Img src={staticFile(`img/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div data-qa-ignore style={{ position: "absolute", top: -size * 0.3, height: size * 1.6, width: size * 0.3, left: `${sh * 100}%`, rotate: "22deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.75), rgba(255,255,255,0))" }} />
    </div>
  );
};
const champIcon = (p: { id: string; item?: boolean }) => (p.item ? `item_${p.id}.png` : `champion_${p.id}.png`);

const Arrow: React.FC<{ size: number; color: string; dir?: "down" | "up" | "cycle" | "right" }> = ({ size, color, dir = "right" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    {dir === "right" && <path d="M3 12h15M12 5l7 7-7 7" stroke={color} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    {dir === "down" && <path d="M3 5h18L12 20z" fill={color} />}
    {dir === "up" && <path d="M3 19h18L12 4z" fill={color} />}
    {dir === "cycle" && <path d="M19 12a7 7 0 1 1-2.05-4.95M19 4v5h-5" stroke={color} strokeWidth={3.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
  </svg>
);

const Stamp: React.FC<{ text: string; color: string; at: number; rot?: number; size?: number; style?: React.CSSProperties; solid?: boolean }> = ({ text, color, at, rot = -7, size = 60, style, solid }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, { damping: 11, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: `${interpolate(s, [0, 1], [2.3, 1])}`, opacity: Math.min(1, s * 2.5), padding: `${size * 0.08}px ${size * 0.36}px`, border: `${Math.max(4, size * 0.09)}px solid ${solid ? "#fff" : color}`, borderRadius: size * 0.22, color: solid ? "#fff" : color, background: solid ? color : "rgba(255,255,255,0.95)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, letterSpacing: 2, lineHeight: 1.05, whiteSpace: "nowrap", boxShadow: `0 12px 30px ${color}66`, ...style }}>{text}</div>
  );
};

const Flash: React.FC<{ at: number; max?: number; color?: string }> = ({ at, max = 0.4, color = "#fff" }) => {
  const f = useCurrentFrame();
  const o = interpolate(f - at, [0, 1, 9], [0, max, 0], clamp);
  return o > 0 ? <AbsoluteFill data-qa-ignore style={{ background: color, opacity: o }} /> : null;
};

const Ring: React.FC<{ at: number; x: number; y: number; color: string; r?: number }> = ({ at, x, y, color, r = 420 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - at, [0, 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (f < at || p >= 1) return null;
  const R = r * p;
  return <div data-qa-ignore style={{ position: "absolute", left: x - R, top: y - R, width: R * 2, height: R * 2, borderRadius: R, border: `${14 * (1 - p) + 2}px solid ${color}`, opacity: 1 - p }} />;
};

const useShake = (hits: number[], amp = 14) => {
  const f = useCurrentFrame();
  let x = 0, y = 0;
  for (const h of hits) {
    const t = f - h;
    if (t < 0 || t > 14) continue;
    const e = amp * Math.exp(-t / 3.5);
    x += e * Math.sin(t * 2.4);
    y += e * 0.6 * Math.cos(t * 3.1);
  }
  return `${x}px ${y}px`;
};

// slot-machine roll for the patch number (each digit spins in, staggered)
const Roll: React.FC<{ text: string; at: number; size: number; color: string }> = ({ text, at, size, color }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1, textShadow: "0 8px 0 rgba(255,255,255,0.6), 0 18px 40px rgba(11,31,58,0.25)" }}>
      {text.split("").map((ch, k) => {
        if (!/\d/.test(ch)) return <span key={k} style={{ width: size * 0.22, textAlign: "center" }}>{ch}</span>;
        // göz kontrolü 2026-11-05: a slot roll showed "27.33" while the voice said 26.22 → only the real digit, dropping in
        const p = sp(f, at - 8 + k * 2, { damping: 12, stiffness: 220, mass: 0.6 });
        return <span key={k} style={{ display: "inline-block", width: size * 0.5, textAlign: "center", opacity: Math.min(1, p * 1.5), translate: `0px ${(1 - p) * -size * 0.35}px` }}>{ch}</span>;
      })}
    </div>
  );
};

// red circle with a slash: "ban" mark for the most banned champions
const BanMark: React.FC<{ size: number; at: number }> = ({ size, at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, { damping: 9, stiffness: 230, mass: 0.5 });
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" style={{ scale: `${interpolate(s, [0, 1], [1.8, 1])}`, opacity: Math.min(1, s * 2), filter: "drop-shadow(0 6px 10px rgba(120,0,0,0.35))" }}>
      <circle cx={20} cy={20} r={17} fill="#fff" stroke={C.red} strokeWidth={5} />
      <path d="M8 32L32 8" stroke={C.red} strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
};

const LaneChip: React.FC<{ lane: string; at: number }> = ({ lane, at }) => {
  const f = useCurrentFrame();
  const s = sp(f, at);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 50, padding: "0 18px 0 8px", borderRadius: 25, background: C.navy, opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * 40}px 0px` }}>
      <Img src={staticFile(`koridor/${lane}.png`)} style={{ width: 40, height: 40 }} />
      <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 32, color: C.goldSoft, letterSpacing: 1.5 }}>{LANE_TR[lane]}</div>
    </div>
  );
};

// one ability / stat change: icon + key badge, ability pill + stat, old ⇒ new (strike, pop, count)
const ROW_H = 196;
const StatRow: React.FC<{ r: Row; at: number; top: number }> = ({ r, at, top }) => {
  const f = useCurrentFrame();
  const s = sp(f, at - 4, { damping: 14, stiffness: 160, mass: 0.7 });
  const strike = interpolate(f - at, [6, 12], [0, 1], clamp);
  const nuAt = at + 10;
  const nuS = sp(f, nuAt, { damping: 10, stiffness: 220, mass: 0.55 });
  // first shown value is already one step past the old one (no "54 → 54" frame)
  const counted = r.count ? Math.round(interpolate(f - nuAt, [0, 14], [r.count[0] + Math.sign(r.count[1] - r.count[0]), r.count[1]], clamp)) : null;
  const nuText = counted !== null ? `${r.prefix ?? ""}${counted}${r.suffix ?? ""}` : r.nu;
  const stacked = !r.text && (r.old ?? "").length + r.nu.length > 20;
  const hue = r.badgeColor ?? T.color;
  const keyBadge = r.key.length > 1;
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top, height: ROW_H, ...glass, borderRadius: 30, borderLeft: `14px solid ${hue}`, opacity: f < at - 4 ? 0 : Math.min(1, s * 1.6), translate: `${(1 - s) * 260}px 0px` }}>
      <div style={{ position: "absolute", left: 22, top: 34 }}>
        <Icon src={r.icon} size={124} shine={at + 2} ring={C.gold} radius={22} />
        <div style={{ position: "absolute", right: keyBadge ? -18 : -14, bottom: -12, minWidth: 52, height: 52, padding: keyBadge ? "0 12px" : 0, borderRadius: 26, background: hue, border: "4px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: keyBadge ? 22 : 30, color: "#fff", boxShadow: "0 6px 12px rgba(11,31,58,0.25)" }}>{r.key}</div>
      </div>
      <div style={{ position: "absolute", left: 186, right: 20, top: 20, display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap" }}>
        <Pill bg={C.navy} color={C.goldSoft} size={30}>{r.ability}</Pill>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 25, color: C.muted, letterSpacing: 0.5 }}>{r.stat}</div>
        {r.badge && <Pill bg={hue} size={26} style={{ marginLeft: "auto" }}>{r.badge}</Pill>}
        {r.note && <div style={{ marginLeft: "auto", fontFamily: SANS, fontWeight: 700, fontSize: 19, color: C.muted, opacity: 0.85 }}>{r.note}</div>}
      </div>
      {r.text ? (
        <div style={{ position: "absolute", left: 186, right: 24, top: 78, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 46, lineHeight: 1.05, color: C.navy, opacity: interpolate(f - at, [2, 8], [0, 1], clamp) }}>{r.nu}</div>
      ) : stacked ? (
        <div style={{ position: "absolute", left: 186, right: 20, top: 74, display: "flex", flexDirection: "column", gap: 2 }}>
          <div style={{ position: "relative", alignSelf: "flex-start", fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 46, lineHeight: 1, color: C.muted }}>
            {r.old}
            <div data-qa-ignore style={{ position: "absolute", left: -4, right: -4, top: "52%", height: 5, borderRadius: 3, background: C.navy, opacity: 0.7, transformOrigin: "left", scale: `${strike} 1` }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, opacity: f < nuAt ? 0 : 1 }}>
            <Arrow size={48} color={hue} />
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, lineHeight: 1, color: hue, display: "inline-block", transformOrigin: "left center", scale: `${interpolate(nuS, [0, 1], [1.5, 1]) * pulse(f, nuAt + 6, 0.08)}` }}>{nuText}</div>
          </div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 186, right: 20, top: 76, height: 96, display: "flex", alignItems: "center", gap: 18 }}>
          {r.old && (
            <div style={{ position: "relative", fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 64, lineHeight: 1, color: C.muted }}>
              {r.old}
              <div data-qa-ignore style={{ position: "absolute", left: -4, right: -4, top: "52%", height: 6, borderRadius: 3, background: C.navy, opacity: 0.7, transformOrigin: "left", scale: `${strike} 1` }} />
            </div>
          )}
          <div style={{ opacity: f < nuAt - 4 ? 0 : 1 }}><Arrow size={58} color={hue} /></div>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 86, lineHeight: 1, color: hue, display: "inline-block", opacity: f < nuAt ? 0 : 1, transformOrigin: "left center", scale: `${interpolate(nuS, [0, 1], [1.6, 1]) * pulse(f, nuAt + 6, 0.08)}` }}>{nuText}</div>
        </div>
      )}
    </div>
  );
};

// ---------- scenes ----------
const Giris: React.FC<{ d: Extract<SceneData, { tip: "giris" }> }> = ({ d }) => {
  const f = useCurrentFrame();
  const at = useAt();
  const bandAt = at(d.bandAt);
  const band = interpolate(f - bandAt + 3, [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const shake = useShake([bandAt + 3]);
  const plaque = sp(f, -10, { damping: 13, stiffness: 160, mass: 0.6 });
  const many = d.champs.length > 4;
  const size = many ? 162 : 214;
  const cols = many ? 5 : d.champs.length;
  const gapX = many ? 32 : 60;
  const rowW = cols * size + (cols - 1) * gapX;
  const banAt = d.ban ? at(d.ban.at) : 1e9;
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art={d.art} pos={d.pos} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 318, display: "flex", justifyContent: "center", opacity: Math.min(1, plaque * 1.5), translate: `0px ${(1 - plaque) * -40}px` }}>
        <div style={{ padding: "10px 46px", borderRadius: 18, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, border: "4px solid #fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 66, letterSpacing: 6, color: "#fff", boxShadow: "0 16px 34px rgba(185,133,42,0.4)" }}>YAMA NOTLARI</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 432, display: "flex", justifyContent: "center" }}>
        <Roll text="26.22" at={0} size={250} color={C.navy} />
      </div>
      <div style={{ position: "absolute", left: -40, width: 1160, top: 720, height: 180, rotate: "-3deg", background: `linear-gradient(90deg, ${T.deep}, ${T.color} 55%, ${T.color})`, clipPath: `inset(0 ${(1 - band) * 100}% 0 0)`, boxShadow: `0 20px 40px ${T.color}55`, display: "flex", alignItems: "center", justifyContent: "center", gap: 28 }}>
        <Arrow size={104} color="#fff" dir={T.arrow} />
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 140, color: "#fff", letterSpacing: 4, lineHeight: 1 }}>{d.band}</div>
      </div>
      <Flash at={bandAt + 3} max={0.3} />
      {d.champs.map((c, k) => {
        const col = k % cols, row = Math.floor(k / cols);
        const cAt = at(c.at) + (many ? k * 2 : 0); // one cue word for a 10-tile grid: tiles land one after another
        const s = sp(f, cAt - 3, { damping: 11, stiffness: 200, mass: 0.6 });
        const x = (1080 - rowW) / 2 + col * (size + gapX);
        const y = (many ? 950 : 975) + row * (size + 62);
        const banned = d.ban?.ids.includes(c.id);
        return (
          <div key={c.id} style={{ position: "absolute", left: x, top: y, width: size, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: f < cAt - 3 ? 0 : Math.min(1, s * 1.6), scale: `${interpolate(s, [0, 1], [0.4, 1])}` }}>
            <div style={{ position: "relative", filter: banned && f >= banAt ? `drop-shadow(0 0 18px ${C.red}AA)` : undefined }}>
              <Icon src={champIcon(c)} size={size} shine={cAt + 2} ring={banned && f >= banAt ? C.red : undefined} />
              {banned && <div style={{ position: "absolute", right: -16, top: -16 }}><BanMark size={many ? 56 : 70} at={banAt + d.ban!.ids.indexOf(c.id) * 4} /></div>}
            </div>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: many ? 34 : 48, color: C.navy, whiteSpace: "nowrap", textShadow: "0 3px 0 rgba(255,255,255,0.6)" }}>{c.name}</div>
          </div>
        );
      })}
      {d.ban && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1320, display: "flex", justifyContent: "center", opacity: interpolate(f - banAt, [0, 6], [0, 1], clamp), translate: `0px ${interpolate(f - banAt, [0, 8], [24, 0], clamp)}px` }}>
          <Pill bg={C.red} size={44} style={{ border: "4px solid #fff" }}><BanMark size={44} at={banAt} />{d.ban.text}</Pill>
        </div>
      )}
      {(d.extra ?? []).map((e, k) => {
        const eAt = at(e.at);
        return (
          <div key={k} style={{ position: "absolute", left: 0, right: 0, top: 1330, display: "flex", justifyContent: "center", opacity: interpolate(f - eAt, [0, 6], [0, 1], clamp), scale: `${pulse(f, eAt, 0.12)}` }}>
            <Pill bg={e.color} size={44} style={{ border: "4px solid #fff" }}>{e.text}</Pill>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Champ: React.FC<{ d: Extract<SceneData, { tip: "champ" }>; i: number }> = ({ d, i }) => {
  const f = useCurrentFrame();
  const at = useAt();
  const nameAt = d.nameAt ? Math.min(at(d.nameAt), 6) : -6; // header + hero are on screen from the scene start (no empty opening)
  const head = sp(f, nameAt - 3);
  const stampAt = d.stampAt ? at(d.stampAt) + 4 : -1;
  const shake = useShake(stampAt >= 0 ? [stampAt] : [], 12);
  const heroTop = 470;
  const heroH = d.hero ?? 0;
  const hero = sp(f, nameAt - 2, { damping: 15, stiffness: 120, mass: 0.8 });
  let y = heroH ? heroTop + heroH + 28 : 470;
  const quoteTop = y;
  // quote card fits its text: 3 lines next to the mascot, 1 line at full width (göz kontrolü 2026-11-05)
  const qH = d.quote ? (d.quote.text.length > (MASCOT[i] ? 30 : 50) ? 244 : 160) : 0;
  if (d.quote) y += qH + 24;
  const rowTops = d.rows.map((_, k) => y + k * (ROW_H + 22));
  const ghostTop = (d.rows.length ? rowTops[d.rows.length - 1] + ROW_H : y - 24) + 16;
    const capAt = d.caption ? at(d.caption.at) : 0;
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art={d.art} pos={d.pos} ghost={1440 - ghostTop < 150 ? undefined : d.ghost ?? d.name.split(" ")[0]} ghostLeft={!!MASCOT[i]} ghostTop={ghostTop} /> {/* bottom strip: mascot and/or giant word; none when the rows fill it (kullanıcı 2026-11-05) */}
      {/* header: icon + name + lanes */}
      <div style={{ position: "absolute", left: 60, top: 300, display: "flex", alignItems: "center", gap: 24, opacity: Math.min(1, head * 1.5), translate: `${(1 - head) * -70}px 0px` }}>
        <Icon src={d.item ? `item_${d.id}.png` : `champion_${d.id}.png`} size={142} shine={nameAt + 4} ring={C.gold} />
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: d.name.length > 14 ? 70 : 100, lineHeight: 0.95, color: C.navy, whiteSpace: "nowrap", textShadow: "0 3px 0 rgba(255,255,255,0.6)" }}>{d.name}</div>
          <div style={{ display: "flex", gap: 10 }}>
            {d.lanes.map((l, k) => <LaneChip key={l} lane={l} at={nameAt + 4 + k * 3} />)}
            {(d.also ?? []).map((p, k) => {
              const pAt = at(p.at);
              return (
                <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 8, height: 50, padding: "0 14px 0 0", borderRadius: 25, background: "rgba(255,255,255,0.92)", border: `3px solid ${C.gold}`, opacity: interpolate(f - pAt, [-3, 3], [0, 1], clamp), scale: `${pulse(f, pAt, 0.15)}`, marginLeft: k === 0 && d.lanes.length ? 22 : 0 }}>
                  <Icon src={champIcon(p)} size={50} ring={C.gold} radius={12} />
                  <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: C.navy }}>{p.name}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* hero splash card, flips in */}
      {heroH > 0 && (
        <div style={{ position: "absolute", left: 60, top: heroTop, width: 960, height: heroH, perspective: 1400, opacity: Math.min(1, hero * 1.6) }}>
          <div data-qa-gorsel style={{ position: "absolute", inset: 0, borderRadius: 34, overflow: "hidden", border: "5px solid #fff", boxShadow: "0 30px 60px rgba(11,31,58,0.32)", transform: `rotateY(${interpolate(hero, [0, 1], [-38, 0])}deg) translateX(${(1 - hero) * -120}px)`, transformOrigin: "left center" }}>
            <Img data-qa-ignore src={staticFile(`img/splash_${d.art}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: d.pos, scale: `${interpolate(f, [0, 200], [1.04, 1.14], clamp)}`, filter: `brightness(${d.heroLight ?? 1.12}) saturate(1.08)` }} /> {/* dark splashes brighter (kurgu_lol: brightness 1.35) */}
            <div data-qa-ignore style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(0,0,0,0) 55%, ${T.deep}88)` }} />
            <div data-qa-ignore style={{ position: "absolute", top: -100, height: heroH + 200, width: 140, left: interpolate(f - nameAt, [4, 26], [-200, 1200], clamp), rotate: "18deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.45), rgba(255,255,255,0))" }} />
          </div>
          {d.caption && (
            <div style={{ position: "absolute", left: 26, bottom: 24, opacity: interpolate(f - capAt, [-2, 4], [0, 1], clamp), translate: `${interpolate(f - capAt, [-2, 8], [-60, 0], clamp)}px 0px` }}>
              <Pill bg={C.navy} color={C.goldSoft} size={40} style={{ border: `3px solid ${C.gold}` }}>{d.caption.text}</Pill>
            </div>
          )}
          {stampAt >= 0 && <Stamp text={d.stamp ?? T.stamp} color={d.stampColor ?? T.color} at={stampAt} size={56} rot={-5} solid style={{ right: 34, bottom: 26 }} />} {/* bottom corner: never on the splash face (kullanıcı 2026-11-05) */}
        </div>
      )}
      {stampAt >= 0 && heroH > 0 && <Ring at={stampAt} x={830} y={heroTop + heroH - 60} color={d.stampColor ?? T.color} r={380} />}
      {d.quote && (() => {
        const qAt = at(d.quote.at);
        const s = sp(f, qAt - 3);
        const parts = (d.quote.hl ? d.quote.text.split(d.quote.hl) : [d.quote.text]).map((t) => t.trim());
        return (
          <div style={{ position: "absolute", left: 60, width: MASCOT[i] ? 640 : 960, top: quoteTop, height: qH, ...glass, borderRadius: 28, borderLeft: `14px solid ${T.color}`, padding: "18px 26px", opacity: f < qAt - 3 ? 0 : Math.min(1, s * 1.5), translate: `0px ${(1 - s) * 50}px` }}>
            <Pill bg={C.navy} color={C.goldSoft} size={28}>{d.quote.who}</Pill>
            <div style={{ marginTop: 10, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 52, lineHeight: 1.0, color: C.navy }}>
              {parts[0]}{parts[0] ? " " : ""}
              {d.quote.hl && <span style={{ color: T.color, display: "inline-block" }}>{d.quote.hl}</span>} {/* small pulse: a big one covered the spaces (göz kontrolü 0:53.5); real spaces, no margins (a margin indented a wrapped line) */}
              {parts[1] ? " " : ""}{parts[1]}
            </div>
          </div>
        );
      })()}
      {d.rows.map((r, k) => <StatRow key={k} r={r} at={at(r.at)} top={rowTops[k]} />)}
      {d.rows.map((r, k) => <Ring key={`r${k}`} at={at(r.at) + 10} x={144} y={rowTops[k] + 98} color={r.badgeColor ?? T.color} r={80} />)} {/* stays inside the row card (G2/G28) */}
      {stampAt >= 0 && <Flash at={stampAt} max={0.22} />}
    </AbsoluteFill>
  );
};

const Soru: React.FC<{ d: Extract<SceneData, { tip: "soru" }> }> = ({ d }) => {
  const f = useCurrentFrame();
  const at = useAt();
  const head = sp(f, -4);
  const card = sp(f, at(d.champs[0].at) - 4);
  const bAt = at(d.badgeAt);
  const qAt = at(d.questionAt);
  const q = sp(f, qAt - 3);
  const btnAt = at(d.btnAt);
  const btn = sp(f, btnAt - 2, { damping: 10, stiffness: 200, mass: 0.6 });
  const many = d.champs.length > 4; // 10-champion list: two rows of small tiles
  const size = many ? 100 : d.champs.length > 3 ? 120 : 150;
  return (
    <AbsoluteFill>
      <Bg art={d.art} pos={d.pos} />
      <div style={{ position: "absolute", left: 60, top: 300, opacity: Math.min(1, head * 1.5), scale: `${interpolate(head, [0, 1], [1.3, 1])}`, transformOrigin: "left center" }}>
        <div style={{ position: "relative", display: "inline-block", padding: "0 22px", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 130, lineHeight: 1.05, color: "#fff" }}>
          <span data-qa-ignore style={{ position: "absolute", left: 0, right: 0, top: "8%", bottom: "4%", background: C.navy, borderRadius: 12, transform: "skewX(-10deg)" }} />
          <span style={{ position: "relative" }}>SİZCE?</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 480, height: many ? 380 : 330, ...glass, opacity: Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 60}px` }}>
        <div style={{ position: "absolute", left: many ? 140 : 0, right: many ? 140 : 0, top: many ? 22 : 26, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: many ? "6px 34px" : 40 }}>
          {d.champs.map((c) => {
            const cAt = at(c.at);
            return (
              <div key={c.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, scale: `${pulse(f, cAt, 0.14)}`, opacity: interpolate(f - cAt, [-4, 2], [0.35, 1], clamp) }}>
                <Icon src={champIcon(c)} size={size} shine={cAt} />
                <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: many ? 24 : 40, color: C.navy, whiteSpace: "nowrap" }}>{c.name}</div>
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 16, display: "flex", justifyContent: "center", opacity: interpolate(f - bAt, [-2, 4], [0, 1], clamp), scale: `${pulse(f, bAt + 2, 0.15)}` }}>
          <Pill bg={T.color} size={40} style={{ border: "4px solid #fff" }}>{d.badge}</Pill>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: many ? 900 : 860, height: 190, ...glass, borderLeft: `16px solid ${T.color}`, display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 34, opacity: f < qAt - 3 ? 0 : Math.min(1, q * 1.5), translate: `${(1 - q) * -400}px 0px` }}>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 62, lineHeight: 1.02, color: C.navy }}>{d.question[0]}</div>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 62, lineHeight: 1.02, color: T.deep }}>{d.question[1]}</div>
      </div>
      <div style={{ position: "absolute", left: 60, width: 540, top: many ? 1125 : 1090, height: 110, borderRadius: 55, background: `linear-gradient(120deg, ${C.navy}, #22406E)`, border: `4px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, opacity: f < btnAt - 2 ? 0 : 1, scale: `${interpolate(btn, [0, 1], [0.75, 1]) * (1 + 0.04 * Math.sin((f - btnAt) / 3))}`, boxShadow: "0 16px 34px rgba(11,31,58,0.35)" }}>
        <div style={{ position: "relative", width: 54, height: 44, borderRadius: 12, background: C.gold }}>
          <div style={{ position: "absolute", left: 10, bottom: -12, width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: `14px solid ${C.gold}` }} />
        </div>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 54, color: C.goldSoft }}>YORUMLARA YAZ</div>
      </div>
    </AbsoluteFill>
  );
};

const Takip: React.FC<{ d: Extract<SceneData, { tip: "takip" }> }> = ({ d }) => {
  const f = useCurrentFrame();
  const btn = sp(f, 2, { damping: 9, stiffness: 200, mass: 0.6 });
  const card = sp(f, 8);
  const sh = interpolate(f, [12, 34], [-300, 1300], clamp);
  const grid = d.recap.length > 5;
  const cardH = grid ? 420 : 110 + d.recap.length * 96;
  return (
    <AbsoluteFill>
      <Bg art={d.art} pos={d.pos} />
      <div style={{ position: "absolute", left: 140, width: 800, top: 300, height: 170, borderRadius: 85, overflow: "hidden", background: `linear-gradient(120deg, ${C.red}, #F25B3A)`, border: "6px solid #fff", boxShadow: "0 22px 46px rgba(224,50,43,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, scale: `${interpolate(btn, [0, 1], [0.3, 1]) * (1 + 0.03 * Math.sin(f / 4))}` }}>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 130, color: "#fff", lineHeight: 1, marginTop: -8 }}>+</div>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 120, color: "#fff", lineHeight: 1 }}>TAKİP ET</div>
        <div data-qa-ignore style={{ position: "absolute", top: -60, height: 300, width: 120, left: sh, rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))" }} />
      </div>
      <div style={{ position: "absolute", left: 120, width: 840, top: 505, height: cardH, ...glass, padding: "20px 34px", opacity: Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 60}px` }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
          <Pill bg={T.color} size={32}><Arrow size={28} color="#fff" dir={T.arrow} />26.22 · {T.list}</Pill>
        </div>
        {grid ? (
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "18px 22px", marginTop: 14 }}>
            {d.recap.map((c, k) => (
              <div key={c.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: 128, opacity: interpolate(f - 8 - k * 2, [0, 5], [0, 1], clamp) }}>
                <Icon src={champIcon(c)} size={112} />
                <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 26, color: C.navy, whiteSpace: "nowrap" }}>{c.name}</div>
              </div>
            ))}
          </div>
        ) : (
          d.recap.map((c, k) => (
            <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 20, height: 96, borderTop: k ? "3px solid rgba(11,31,58,0.1)" : undefined, opacity: interpolate(f - 10 - k * 3, [0, 5], [0, 1], clamp) }}>
              <Icon src={champIcon(c)} size={76} />
              <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: C.navy, flex: 1, whiteSpace: "nowrap" }}>{c.name}</div>
              <Pill bg="rgba(11,31,58,0.08)" color={T.deep} size={32} style={{ boxShadow: "none" }}>{c.text}</Pill>
            </div>
          ))
        )}
      </div>
    </AbsoluteFill>
  );
};


// Mel's new W (Ret): a nova grows, enemy missiles fly in and are destroyed on its edge, then the nova retaliates outward.
// Drawn from the patch note text (no game footage): 400u nova over 0.75 s, destroys projectiles + shields, move speed, retaliation.
const NOVA = { x: 540, y: 830, r: 270 };
const ANG = [205, 245, 295, 335, 25, 155];
const Nova: React.FC<{ d: Extract<SceneData, { tip: "nova" }> }> = ({ d }) => {
  const f = useCurrentFrame();
  const at = useAt();
  const ringAt = at(d.ringAt), dAt = at(d.destroyAt), rAt = at(d.retAt);
  const head = sp(f, -6);
  const grow = interpolate(f - ringAt, [0, 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const R0 = NOVA.r * grow;
  const strike = interpolate(f - ringAt, [0, 8], [0, 1], clamp);
  const shake = useShake([rAt + 2], 10);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art={d.art} pos={d.pos} />
      <div style={{ position: "absolute", left: 60, top: 300, display: "flex", alignItems: "center", gap: 24, opacity: Math.min(1, head * 1.5), translate: `${(1 - head) * -70}px 0px` }}>
        <Icon src={`champion_${d.id}.png`} size={142} ring={C.gold} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 100, lineHeight: 0.95, color: C.navy, textShadow: "0 3px 0 rgba(255,255,255,0.6)" }}>{d.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Icon src={d.spell} size={50} ring={C.gold} radius={12} />
            <Pill bg={T.color} size={32}>W · {d.spellName} · YENİLENDİ</Pill>
          </div>
        </div>
      </div>
      {/* old behaviour, struck through when the new nova opens */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, zIndex: 5, display: "flex", justifyContent: "center", opacity: interpolate(f, [2, 8], [0, 1], clamp) }}> {/* above the nova particles (G3) */}
        <div style={{ position: "relative" }}>
          <Pill bg="rgba(255,255,255,0.92)" color={C.muted} size={36}>ESKİSİ: {d.old}</Pill>
          <div data-qa-ignore style={{ position: "absolute", left: 10, right: 10, top: "48%", height: 6, borderRadius: 3, background: C.red, transformOrigin: "left", scale: `${strike} 1` }} />
        </div>
      </div>
      {/* arena */}
      <div data-qa-ignore style={{ position: "absolute", left: NOVA.x - 320, top: NOVA.y - 320, width: 640, height: 640, borderRadius: 320, background: "radial-gradient(circle, rgba(255,255,255,0.55), rgba(255,255,255,0.15) 70%, rgba(255,255,255,0) 72%)" }} />
      {grow > 0 && (
        <div data-qa-ignore style={{ position: "absolute", left: NOVA.x - R0, top: NOVA.y - R0, width: R0 * 2, height: R0 * 2, borderRadius: R0, border: `${10 + 3 * Math.sin(f / 4)}px solid ${T.color}`, background: `radial-gradient(circle, ${T.color}10, ${T.color}38 80%, ${C.gold}55)`, boxShadow: `0 0 40px ${T.color}99, inset 0 0 40px ${C.gold}66` }} />
      )}
      {/* incoming enemy missiles: destroyed on the nova edge */}
      {ANG.map((a, k) => {
        const t0 = dAt - 10 + k * 3;
        const p = interpolate(f - t0, [0, 14], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
        if (f < t0) return null;
        const hit = f - t0 >= 14;
        const dist = 560 - (560 - NOVA.r) * p;
        const rad = (a * Math.PI) / 180;
        const x = NOVA.x + Math.cos(rad) * dist, y = NOVA.y + Math.sin(rad) * dist;
        const burst = interpolate(f - t0 - 14, [0, 10], [0, 1], clamp);
        return (
          <React.Fragment key={k}>
            {!hit && <div data-qa-ignore style={{ position: "absolute", left: x - 22, top: y - 22, width: 44, height: 44, borderRadius: 22, background: `radial-gradient(circle, #fff, ${C.red} 55%, ${C.red}00)`, boxShadow: `0 0 24px ${C.red}` }} />}
            {hit && burst < 1 && <div data-qa-ignore style={{ position: "absolute", left: x - 40 * burst - 10, top: y - 40 * burst - 10, width: 80 * burst + 20, height: 80 * burst + 20, borderRadius: 999, border: `${6 * (1 - burst) + 1}px solid ${C.goldSoft}`, opacity: 1 - burst }} />}
          </React.Fragment>
        );
      })}
      {/* retaliation: gold missiles go back out */}
      {ANG.map((a, k) => {
        const t0 = rAt + k * 2;
        const p = interpolate(f - t0, [0, 16], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
        if (f < t0 || p >= 1) return null;
        const dist = NOVA.r + (560 - NOVA.r) * p;
        const rad = (a * Math.PI) / 180;
        const x = NOVA.x + Math.cos(rad) * dist, y = NOVA.y + Math.sin(rad) * dist;
        return <div key={`r${k}`} data-qa-ignore style={{ position: "absolute", left: x - 26, top: y - 12, width: 52, height: 24, borderRadius: 12, rotate: `${a}deg`, background: `linear-gradient(90deg, ${C.gold}00, ${C.gold}, #fff)`, boxShadow: `0 0 20px ${C.gold}`, opacity: 1 - p * 0.6 }} />;
      })}
      <div style={{ position: "absolute", left: NOVA.x - 85, top: NOVA.y - 85, scale: `${pulse(f, ringAt, 0.12) * pulse(f, rAt, 0.15)}` }}>
        <Icon src={`champion_${d.id}.png`} size={170} ring={C.gold} radius={85} />
      </div>
      {d.chips.map((c, k) => {
        const cAt = at(c.at);
        const s = sp(f, cAt - 2);
        if (k === 0) return (
          <div key={k} style={{ position: "absolute", left: 0, right: 0, top: NOVA.y + 105, display: "flex", justifyContent: "center", opacity: f < cAt - 2 ? 0 : Math.min(1, s * 1.5), scale: `${interpolate(s, [0, 1], [0.6, 1])}` }}>
            <Pill bg={c.color} size={30} style={{ border: "3px solid #fff" }}>{c.text}</Pill>
          </div>
        );
        return (
          <div key={k} style={{ position: "absolute", left: 60, right: 60, top: 1140 + (k - 1) * 84, display: "flex", justifyContent: k % 2 ? "flex-end" : "flex-start", opacity: f < cAt - 2 ? 0 : Math.min(1, s * 1.5), translate: `${(1 - s) * (k % 2 ? 200 : -200)}px 0px` }}>
            <Pill bg={c.color} size={38} style={{ border: "4px solid #fff" }}>{c.text}</Pill>
          </div>
        );
      })}
      <Ring at={ringAt} x={NOVA.x} y={NOVA.y} color={T.color} r={360} />
      <Flash at={rAt + 2} max={0.18} color={C.goldSoft} />
    </AbsoluteFill>
  );
};

const Scene: React.FC<{ i: number }> = ({ i }) => {
  const d = SCENES[i];
  if (d.tip === "giris") return <Giris d={d} />;
  if (d.tip === "champ") return <Champ d={d} i={i} />;
  if (d.tip === "soru") return <Soru d={d} />;
  if (d.tip === "nova") return <Nova d={d} />;
  return <Takip d={d} />;
};

// ---------- mascot: one character, a pose per scene + reactions on spoken words (hidden where the scene needs the space) ----------
const Mascot: React.FC = () => {
  const f = useCurrentFrame();
  let i = 0;
  while (i + 1 < N && f >= sceneStart(i + 1)) i++;
  const m = MASCOT[i];
  if (!m) return null;
  const local = f - sceneStart(i);
  let pose = m.pose, since = -100;
  for (const [key, p] of m.react ?? []) {
    const at = kw(i, key) - sceneStart(i);
    if (local >= at) { pose = p; since = at; }
  }
  const enter = spring({ frame: local - 3, fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.7 } });
  const pop = interpolate(local - since, [0, 3, 10], [0, 1, 0], clamp);
  const bob = Math.sin(f / 9) * 6;
  return (
    <Img
      data-qa-gorsel
      src={staticFile(`maskot/${pose}.png`)}
      style={{
        position: "absolute", left: m.x, top: m.y + (1 - enter) * 320 + bob - 6, width: m.size, height: m.size,
        opacity: Math.min(1, enter * 2), transformOrigin: "50% 100%",
        scale: `${(m.flip ? -1 : 1) * (1 + 0.07 * pop)} ${1 - 0.05 * pop + 0.012 * Math.sin(f / 7)}`,
        filter: `drop-shadow(0 18px 22px rgba(11,31,58,0.32)) drop-shadow(0 0 16px ${T.color}77)`,
      }}
    />
  );
};

// ---------- whip wipes between scenes ----------
const ACCENT = SCENES.map((_, k) => (k % 2 ? T.deep : T.color)); // list colour only (göz kontrolü 2026-11-05: navy wipe read as a dark empty frame)
const Wipes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: N - 1 }, (_, k) => {
        const B = sceneStart(k + 1);
        if (f < B - 8 || f > B + 8) return null;
        const x = interpolate(f, [B - 8, B + 8], [-2895, 1365], clamp);
        const col = ACCENT[k + 1];
        return (
          <div key={k} data-qa-ignore style={{ position: "absolute", inset: 0, overflow: "hidden", scale: k % 2 ? "-1 1" : undefined }}>
            <div style={{ position: "absolute", top: 0, height: 1920, left: x, width: 2600, transform: "skewX(-16deg)", background: `linear-gradient(90deg, ${col}, ${col} 70%, ${C.gold})` }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x + 2600, width: 70, transform: "skewX(-16deg)", background: "#fff" }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x - 90, width: 40, transform: "skewX(-16deg)", background: C.gold, opacity: 0.9 }} />
          </div>
        );
      })}
    </>
  );
};

// ---------- broadcast bar (top, inside the safe area): patch · list · current champion ----------
const TopBar: React.FC = () => {
  const f = useCurrentFrame();
  let i = 0;
  while (i + 1 < N && f >= sceneStart(i + 1)) i++;
  const label = SCENES[i].label;
  let from = i;
  while (from > 0 && SCENES[from - 1].label === label) from--;
  const s = spring({ frame: f - (from === 0 ? -12 : sceneStart(from)), fps: FPS, config: { damping: 14, stiffness: 160 } });
  const prog = f / SHORT_FRAMES;
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 60, top: 206, height: 58, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ padding: "6px 20px", borderRadius: 12, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 34, letterSpacing: 2, whiteSpace: "nowrap" }}>YAMA NOTLARI · 26.22</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 12, background: T.color, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 32, letterSpacing: 1.5, whiteSpace: "nowrap" }}><Arrow size={26} color="#fff" dir={T.arrow} />{T.list}</div>
        {label !== "26.22" && (
          <div style={{ marginLeft: "auto", padding: "6px 18px", borderRadius: 12, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 32, letterSpacing: 1.5, whiteSpace: "nowrap", opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * -20}px` }}>{label}</div>
        )}
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(11,31,58,0.14)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${C.gold}, ${T.color})` }} />
      </div>
    </>
  );
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg data-qa-ignore width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.08, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 9} stitchTiles="stitch" /></filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  );
};

// ---------- sound effects (Pixabay library in public/sfx) — kanal.json recete.sfx: short effects ×0.5 on speech ----------
const SFX_GAIN = 0.7;
const sfxList = (): [number, string, number][] => {
  const out: [number, string, number][] = [];
  for (let i = 1; i < N; i++) out.push([sceneStart(i) - 6, "gecis", 0.14]); // S9 final 2026-11-05: tight gaps put the swoosh on the first word (0.45 measured -0.1 dB)
  SCENES.forEach((d, i) => {
    if (d.tip === "giris") {
      // one pop per tile; a 10-tile grid shares one cue word → a single pop (10 stacked pops measured -5.8 dB under the voice, S9)
      if (d.champs.length > 4) out.push([kw(i, d.champs[0].at) - 3, "pop", 0.3]);
      else d.champs.forEach((c) => out.push([kw(i, c.at) - 3, "pop", 0.3]));
      out.push([kw(i, d.bandAt) + 3, "vurgu", 0.25]); // S9 final 2026-11-05 (-5.3 dB)
      if (d.ban) out.push([kw(i, d.ban.at), "carpi", 0.4]);
      (d.extra ?? []).forEach((e) => out.push([kw(i, e.at), "vurgu", 0.18]));
    } else if (d.tip === "champ") {
      if (d.stampAt) out.push([kw(i, d.stampAt) + 4, "vurgu", 0.2]); // S9 final 2026-11-05
      d.rows.forEach((r) => out.push([kw(i, r.at) - 3, "pop", 0.2], [kw(i, r.at) + 10, "ding", 0.2])); // S9 final 2026-11-05
    } else if (d.tip === "nova") {
      out.push([kw(i, d.ringAt), "vurgu", 0.4], [kw(i, d.destroyAt) + 4, "pop", 0.3], [kw(i, d.retAt) + 2, "vurgu", 0.18]); // S9 final 2026-11-05 (-4.4 dB)
      d.chips.forEach((c) => out.push([kw(i, c.at) - 2, "pop", 0.25]));
    } else if (d.tip === "soru") {
      out.push([kw(i, d.questionAt) - 2, "pop", 0.3], [kw(i, d.btnAt), "click", 0.4]);
    } else {
      out.push([sceneStart(i) + 2, "pop", 0.4]);
    }
  });
  return out.map(([at, name, vol]) => [at, name, talkingAt(at / FPS) > 0.5 ? vol * 0.5 : vol]);
};

export const Short: React.FC = () => (
  <AbsoluteFill style={{ background: "#DCE4EF", fontFamily: SANS }}>
    {SCENES.map((_, i) => (
      <Sequence key={i} name={`S${i}`} from={sceneStart(i)} durationInFrames={Math.max(1, sceneEnd(i) - sceneStart(i))}>
        <SceneIx.Provider value={i}>
          <Scene i={i} />
        </SceneIx.Provider>
      </Sequence>
    ))}
    <Mascot />
    <Wipes />
    <TopBar />
    <Grain />
    {T.hasCover && (
      <Sequence from={0} durationInFrames={4}>
        <Img src={staticFile("kapak.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      </Sequence>
    )}
    <Audio src={staticFile("voice.mp3")} />
    <Audio src={staticFile("muzik.mp3")} volume={musicVol} />
    {sfxList().map(([at, name, vol], k) => (
      <Sequence key={`sfx${k}`} from={Math.max(0, at)} durationInFrames={45} layout="none">
        <Audio src={staticFile(`sfx/${name}.mp3`)} volume={vol * SFX_GAIN} />
      </Sequence>
    ))}
    <QAProbe />
  </AbsoluteFill>
);

export const SCENE_COUNT = SCENES.length;
export const LINE_COUNT = lines.length;
