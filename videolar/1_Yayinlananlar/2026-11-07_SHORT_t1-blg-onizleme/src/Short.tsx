import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, SHORT_FRAMES } from "./data";

// Worlds 2026 semi-final preview T1–BLG (no prediction). Esports broadcast package, but its own look next to KC–T1:
// T1 red + BLG blue backgrounds with giant logo watermarks, big score cards and counters, winner on the left of every score.
// Rules kept: mid-tone (not dark, not white), nothing under y 1450, no channel name, logos only from public/logo,
// a team knocked out = red cross on its logo with "ELENDİ" outside the logo (G36).
// MSI series bar: sources only give game 1 (T1) and game 5 (BLG), games 2–4 stay neutral on purpose.

const HAS_COVER = true; // cover = first 4 frames (public/img/kapak.jpg)
const COVER_FILE = "img/kapak.jpg";

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0B1F3A", muted: "#4A5A73", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  t1: "#E2012D", t1Deep: "#A8001F", blg: "#2E9BE6", blgDeep: "#1A6FB0", dk: "#1B7FA0", hle: "#F47B20", kc: "#1E5BD8",
  red: "#E0322B", neutral: "#B8C2D0",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// all real logos: Kanal/varliklar/takim_logolari/KAYNAK.md
const LOGO: Record<string, string> = { T1: "t1.svg", BLG: "blg.png", DK: "dk.svg", HLE: "hle.svg", KC: "kc.svg" };
const TEAMC: Record<string, [string, string]> = {
  T1: [C.t1, C.t1Deep], BLG: [C.blg, C.blgDeep], DK: [C.dk, "#0E5A75"], HLE: [C.hle, "#D45A0A"], KC: [C.kc, "#0E3A99"],
};

// ---------- timing helpers (everything follows public/timeline.json, so the final voice re-times itself) ----------
const N = 9;
// final voice has very short gaps between lines: the wipe (B-8..B+8) may only start once the previous line's last word has ended
const sceneStart = (i: number) => (i === 0 ? 0 : Math.round(lines[i - 1].end * FPS) + 8);
const sceneEnd = (i: number) => (i + 1 < N ? sceneStart(i + 1) : SHORT_FRAMES);
const absWord = (line: number, w: number) => {
  const L = lines[line];
  const word = L.words[Math.min(w, L.words.length - 1)];
  return Math.round(word.start * FPS);
};
const SceneIx = React.createContext(0);
const useWF = () => {
  const i = React.useContext(SceneIx);
  return (w: number) => absWord(i, w) - sceneStart(i);
};
const sp = (f: number, at: number, config = { damping: 13, stiffness: 170, mass: 0.7 }) => spring({ frame: f - at, fps: FPS, config });
const pulse = (f: number, at: number, amp = 0.14) => 1 + amp * interpolate(f - at, [0, 3, 12], [0, 1, 0], clamp);

// ---------- background music (kanal.json recete.muzik) ----------
const MUSIC = { talk: 0.06, gap: 0.11, ramp: 0.35, fade: 1.2 };
const musicVol = (f: number) => {
  const t = f / FPS;
  const talking = Math.max(0, ...lines.map((L) => interpolate(t, [L.start - MUSIC.ramp, L.start, L.end, L.end + MUSIC.ramp], [0, 1, 1, 0], clamp)));
  const edge = interpolate(t, [0, MUSIC.fade, SHORT_FRAMES / FPS - MUSIC.fade, SHORT_FRAMES / FPS], [0, 1, 1, 0], clamp);
  return (MUSIC.gap - (MUSIC.gap - MUSIC.talk) * talking) * edge;
};

// ---------- background: espor yayın paketi (kurgu_lol.md, kalıp HLE–G2 / KC–T1 Bg): Ken Burns splash + team tint +
// accent slab + moving stripes + light leak. Tints stay team-coloured and strong: this video's titles are white.
// `logo` / `logoRight` are kept on the call sites but no longer draw a watermark (the template has none).
const THEME: Record<string, [string, string]> = { red: ["#EE5068", "#C72440"], blue: ["#46A9EC", "#1F7CC8"] }; // S1's T1 half
const TINT: Record<string, { tint: [string, string]; accent: string }> = {
  red: { tint: ["rgba(238,80,104,0.84)", "rgba(199,36,64,0.74)"], accent: "#FFD9A0" },
  blue: { tint: ["rgba(70,169,236,0.84)", "rgba(31,124,200,0.74)"], accent: "#FFD9A0" },
  split: { tint: ["rgba(238,80,104,0.82)", "rgba(31,124,200,0.76)"], accent: "#E2B04A" },
};
const Bg: React.FC<{ art: string; mode: "red" | "blue" | "split"; logo?: string; logoRight?: boolean; ghost?: string; pos?: string }> = ({ art, mode, ghost, pos = "50% 25%" }) => {
  const f = useCurrentFrame();
  const { tint, accent } = TINT[mode];
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#DCE4EF" }}>
      <Img
        data-qa-ignore
        src={staticFile(`img/${art}_splash.jpg`)}
        style={{
          position: "absolute", top: 0, left: -300, width: 1680, height: 1920, objectFit: "cover", objectPosition: pos,
          scale: interpolate(f, [0, 160], [1.08, 1.2], clamp),
          translate: `${interpolate(f, [0, 160], [30, -50], clamp)}px 0px`,
          filter: "blur(7px) brightness(1.06) saturate(1.15)",
        }}
      />
      <AbsoluteFill style={{ background: `linear-gradient(176deg, ${tint[0]} 0%, ${tint[0]} 34%, ${tint[1]} 72%, ${tint[1]} 100%)` }} />
      {/* diagonal accent slab + stripes drifting faster than the splash: parallax depth */}
      <div data-qa-ignore style={{ position: "absolute", left: -400, top: 1180, width: 2000, height: 520, rotate: "-9deg", background: `linear-gradient(90deg, ${accent}00, ${accent}33 40%, ${accent}55)`, translate: `${interpolate(f, [0, 160], [-60, 60])}px 0px` }} />
      <div data-qa-ignore style={{ position: "absolute", inset: -200, backgroundImage: "repeating-linear-gradient(115deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 3px, transparent 3px, transparent 54px)", translate: `${(f * 2.2) % 59}px 0px` }} />
      <div data-qa-ignore style={{ position: "absolute", width: 900, height: 900, borderRadius: 450, left: interpolate(f, [0, 160], [-380, -200]), top: -260, background: "radial-gradient(circle, rgba(255,214,150,0.55), rgba(255,214,150,0) 70%)", mixBlendMode: "screen" }} />
      {ghost && (
        <div data-qa-ignore style={{ position: "absolute", top: 1085, height: 360, left: 30, display: "flex", alignItems: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 300, lineHeight: 1, whiteSpace: "nowrap", color: "rgba(255,255,255,0.16)", WebkitTextStroke: `4px ${accent}AA`, rotate: "-6deg", translate: `${interpolate(f, [0, 160], [-40, 0], clamp)}px 0px`, opacity: interpolate(f, [0, 10], [0, 1], clamp) }}>{ghost}</div>
      )}
      <div data-qa-ignore style={{ position: "absolute", width: 700, height: 700, borderRadius: 350, left: interpolate(f, [0, 160], [700, 600]), top: 900, background: `radial-gradient(circle, ${accent}44, ${accent}00 70%)` }} />
    </AbsoluteFill>
  );
};

// ---------- building blocks ----------
type Tok = { t?: string; w?: number; at?: number; c?: string; hi?: string; br?: boolean; size?: number };
const KHead: React.FC<{ toks: Tok[]; top: number; left?: number; size?: number; center?: boolean }> = ({ toks, top, left = 60, size = 108, center }) => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <div style={{ position: "absolute", left, right: 60, top, display: "flex", flexWrap: "wrap", justifyContent: center ? "center" : "flex-start", alignItems: "baseline", columnGap: size * 0.2, rowGap: 14, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1.02, color: "#fff", letterSpacing: 0.5 }}>
      {toks.map((k, j) => {
        if (k.br) return <div key={j} style={{ flexBasis: "100%", height: 0 }} />;
        const at = k.at ?? (k.w !== undefined ? wf(k.w) : 0);
        const s = sp(f, at - 2, { damping: 12, stiffness: 190, mass: 0.6 });
        const bar = interpolate(f - at, [0, 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <span key={j} style={{ position: "relative", display: "inline-block", fontSize: k.size ?? size, color: k.c ?? "#fff", padding: k.hi ? "0 16px" : 0, opacity: Math.min(1, s * 1.6), translate: `0px ${(1 - s) * 50}px`, scale: k.hi || k.c ? pulse(f, at + 2, 0.12) : undefined, textShadow: k.hi ? undefined : "0 4px 18px rgba(20,10,30,0.45)" }}>
            {k.hi && <span data-qa-ignore style={{ position: "absolute", left: 0, right: 0, top: "-9%", bottom: "-9%", background: k.hi, borderRadius: 10, transform: `skewX(-10deg) scaleX(${bar})`, transformOrigin: "left", boxShadow: "0 10px 24px rgba(11,31,58,0.3)" }} />}
            <span style={{ position: "relative" }}>{k.t}</span>
          </span>
        );
      })}
    </div>
  );
};

const Tile: React.FC<{ t: string; size: number; shine?: number; dim?: boolean }> = ({ t, size, shine, dim }) => {
  const f = useCurrentFrame();
  const sh = shine === undefined ? 2 : interpolate(f - shine, [0, 18], [-1, 1.6], clamp);
  const k = ({ HLE: 0.96, DK: 0.92, KC: 0.84 } as Record<string, number>)[t] ?? 0.74; // wide marks fill the tile, so a cross leaves them readable
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0, borderRadius: size * 0.2, overflow: "hidden", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 30px rgba(11,31,58,0.28)", border: `${Math.max(3, Math.round(size * 0.03))}px solid rgba(255,255,255,0.95)`, filter: dim ? "saturate(0.55)" : undefined }}>
      <Img src={staticFile(`logo/${LOGO[t]}`)} style={{ width: size * k, height: size * k, objectFit: "contain" }} />
      <div data-qa-ignore style={{ position: "absolute", top: -size * 0.3, height: size * 1.6, width: size * 0.3, left: `${sh * 100}%`, rotate: "22deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.8), rgba(255,255,255,0))" }} />
    </div>
  );
};

// red cross drawn over a knocked-out team's logo; the logo stays readable (G36)
const CrossTile: React.FC<{ t: string; size: number; at: number }> = ({ t, size, at }) => {
  const f = useCurrentFrame();
  const a = interpolate(f - at, [0, 5], [0, 1], clamp);
  const b = interpolate(f - at, [3, 8], [0, 1], clamp);
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <Tile t={t} size={size} dim={f >= at + 8} />
      {f >= at && (
        <svg data-qa-ignore width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0 }}>
          <g strokeLinecap="round" fill="none">
            <path d="M12 12L88 88" stroke="#fff" strokeWidth={8} strokeDasharray={108} strokeDashoffset={108 * (1 - a)} />
            <path d="M88 12L12 88" stroke="#fff" strokeWidth={8} strokeDasharray={108} strokeDashoffset={108 * (1 - b)} />
            <path d="M12 12L88 88" stroke={C.red} strokeWidth={5} strokeDasharray={108} strokeDashoffset={108 * (1 - a)} />
            <path d="M88 12L12 88" stroke={C.red} strokeWidth={5} strokeDasharray={108} strokeDashoffset={108 * (1 - b)} />
          </g>
        </svg>
      )}
    </div>
  );
};

const Pill: React.FC<{ children: React.ReactNode; bg: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, bg, color = "#fff", size = 34, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${size * 0.24}px ${size * 0.66}px`, borderRadius: 60, background: bg, color, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: size, letterSpacing: 1.5, whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(11,31,58,0.22)", ...style }}>{children}</div>
);

const Stamp: React.FC<{ text: string; color: string; at: number; rot?: number; size?: number; style?: React.CSSProperties; solid?: boolean }> = ({ text, color, at, rot = -5, size = 60, style, solid }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, { damping: 11, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: `${interpolate(s, [0, 1], [2.1, 1])}`, opacity: Math.min(1, s * 2.5), padding: `${size * 0.08}px ${size * 0.36}px`, border: `${Math.max(4, size * 0.09)}px solid ${solid ? "#fff" : color}`, borderRadius: size * 0.22, color: solid ? "#fff" : color, background: solid ? color : "rgba(255,255,255,0.95)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, letterSpacing: 2, lineHeight: 1.05, whiteSpace: "nowrap", boxShadow: `0 12px 30px rgba(11,31,58,0.35)`, ...style }}>{text}</div>
  );
};

const Flash: React.FC<{ at: number; max?: number; color?: string }> = ({ at, max = 0.4, color = "#fff" }) => {
  const f = useCurrentFrame();
  const o = interpolate(f - at, [0, 1, 9], [0, max, 0], clamp);
  return o > 0 ? <AbsoluteFill data-qa-ignore style={{ background: color, opacity: o }} /> : null;
};

const Ring: React.FC<{ at: number; x: number; y: number; color?: string; r?: number }> = ({ at, x, y, color = "#fff", r = 460 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - at, [0, 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (f <= at || p >= 1) return null;
  const R = r * p;
  return <div data-qa-ignore style={{ position: "absolute", left: x - R, top: y - R, width: R * 2, height: R * 2, borderRadius: R, border: `${14 * (1 - p) + 2}px solid ${color}`, opacity: 1 - p }} />;
};

// slot-machine roll for clock digits
const Clock: React.FC<{ text: string; at: number; size: number; color: string }> = ({ text, at, size, color }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1 }}>
      {text.split("").map((ch, k) => {
        if (ch === ":") return <span key={k} style={{ width: size * 0.24, textAlign: "center", opacity: f < at ? 0 : 1 }}>:</span>;
        const d = Number(ch);
        const p = interpolate(f - at - k * 2, [0, 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const span = [3, 4, 1, 6, 10][k] ?? 10; // valid digits per position, so the roll never shows an impossible time
        const shown = p >= 1 ? d : (d + 7 - Math.floor(p * 7) + 10 * span) % span;
        return (
          <span key={k} style={{ display: "inline-block", width: size * 0.5, textAlign: "center", opacity: f < at ? 0 : 1, translate: `0px ${p < 1 ? (((p * 7) % 1) - 0.5) * -size * 0.3 : 0}px`, filter: p < 1 ? "blur(1.5px)" : undefined }}>{shown}</span>
        );
      })}
    </div>
  );
};

const glass: React.CSSProperties = { background: "rgba(255,255,255,0.93)", border: "3px solid #fff", borderRadius: 32, boxShadow: "0 26px 56px rgba(11,31,58,0.3)" };

const useShake = (hits: number[], amp = 16) => {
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

const condTxt = (size: number, color: string, extra?: React.CSSProperties): React.CSSProperties => ({ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1, ...extra });

const Cup: React.FC<{ size: number; color?: string }> = ({ size, color = C.gold }) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <path d="M18 14H8c0 11 4 17 12 18M46 14h10c0 11-4 17-12 18" fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" />
    <path d="M17 7h30v13c0 11-6 19-15 19S17 31 17 20V7z" fill={color} />
    <rect x={28} y={38} width={8} height={11} fill={color} />
    <rect x={19} y={48} width={26} height={8} rx={3} fill={color} />
  </svg>
);

// the Faker photo (LoL Esports official Flickr 55614357785; his name is on the jacket), pre-cropped so the picture box = its window
const FakerPhoto: React.FC<{ src: string; w: number; h: number }> = ({ src, w, h }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: w, height: h, overflow: "hidden" }}>
      <Img src={staticFile(`img/${src}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, objectFit: "cover", scale: interpolate(f, [0, 200], [1, 1.03], clamp) }} />
    </div>
  );
};

// big score card, winner on the left: `start` until `rollFrom`, then "?-?" (series running), the real score from `landAt`.
const ScoreCard: React.FC<{ top: number; h?: number; title: string; titleAt: number; l: string; r: string; score: [number, number]; start?: [number, number]; rollFrom?: number; landAt: number; vs?: boolean; children?: React.ReactNode }> = ({ top, h = 430, title, titleAt, l, r, score, start = [0, 0], rollFrom, landAt, vs, children }) => {
  const f = useCurrentFrame();
  const s = sp(f, 2, { damping: 14, stiffness: 130, mass: 0.8 });
  const rolling = rollFrom !== undefined && f >= rollFrom && f < landAt;
  const shown: [number | string, number | string] = f >= landAt ? score : rolling ? ["?", "?"] : start; // no invented in-between scores
  const land = pulse(f, landAt, 0.2);
  const col = (t: string, x: number, won: boolean) => (
    <div style={{ position: "absolute", left: x, top: 100, width: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <Tile t={t} size={200} shine={won ? landAt : undefined} />
      <div style={condTxt(58, TEAMC[t][1])}>{t}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top, height: h, ...glass, opacity: Math.min(1, s * 1.5), scale: `${interpolate(s, [0, 1], [0.9, 1])}` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 22, display: "flex", justifyContent: "center", opacity: interpolate(f - titleAt, [-2, 3], [0, 1], clamp) }}>
        <Pill bg={C.navy} color={C.goldSoft} size={34}>{title}</Pill>
      </div>
      {col(l, 16, true)}
      {col(r, 960 - 16 - 230, false)}
      <div style={{ position: "absolute", left: 250, width: 460, top: 110, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, ...condTxt(220, C.navy) }}>
        {vs && f < landAt ? <span style={{ color: C.goldDeep, fontSize: 170 }}>VS</span> : (
          <>
            <span style={{ color: TEAMC[l][0], display: "inline-block", scale: `${land}` }}>{shown[0]}</span>
            <span style={{ color: C.gold }}>-</span>
            <span style={{ color: TEAMC[r][1], display: "inline-block", opacity: f >= landAt ? 0.75 : 1 }}>{shown[1]}</span>
          </>
        )}
      </div>
      {children}
    </div>
  );
};

// match card: T1 – BLG, 9 November, 01:00 Turkish time, Bo5
const MatchCard: React.FC<{ top: number; at: number; h?: number }> = ({ top, at, h = 210 }) => {
  const f = useCurrentFrame();
  const s = sp(f, at);
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top, height: h, ...glass, display: "flex", alignItems: "center", gap: 16, padding: "0 28px", opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * 60}px` }}>
      <Tile t="T1" size={140} />
      <div style={condTxt(46, C.goldDeep, { width: 56, textAlign: "center" })}>VS</div>
      <Tile t="BLG" size={140} />
      <div style={{ marginLeft: "auto", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
        <div style={condTxt(40, C.muted, { fontWeight: 800 })}>9 KASIM · TR SAATİ</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Clock text="01:00" at={-100} size={84} color={C.navy} />
          <Pill bg={C.gold} color={C.navy} size={32}>Bo5</Pill>
        </div>
      </div>
    </div>
  );
};

// ---------- scenes (one per narration line, metin.txt order) ----------

// 0 · Faker's quote + BLG 2-0 this year
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const c1 = wf(11), c2 = wf(12), hit = wf(16);
  const shake = useShake([hit], 16);
  const s = sp(f, wf(8) - 2, { damping: 13, stiffness: 150, mass: 0.7 });
  const n = f >= c2 ? 2 : f >= c1 ? 1 : 0;
  // the quote is on screen from the first frame (it is the hook); each word punches when it is spoken
  const quote = (t: string, at: number, size: number, color: string) => (
    <div style={{ ...condTxt(size, color, { whiteSpace: "nowrap", transformOrigin: "left center" }), scale: `${pulse(f, at, 0.1)}` }}>{t}</div>
  );
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Ahri" mode="red" logo="T1" logoRight />
      <Ring at={hit} x={540} y={1015} r={520} />
      <div style={{ position: "absolute", left: 60, top: 300, width: 400, height: 560, borderRadius: 28, overflow: "hidden", border: "5px solid #fff", boxShadow: "0 26px 56px rgba(11,31,58,0.35)" }}>
        <FakerPhoto src="faker_dik" w={390} h={550} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 108, background: `linear-gradient(120deg, ${C.t1}, ${C.t1Deep})`, display: "flex", alignItems: "center", gap: 16, padding: "0 16px" }}>
          <Tile t="T1" size={84} />
          <div style={condTxt(72, "#fff")}>FAKER</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 480, top: 300, width: 540, height: 560, ...glass, padding: "0 28px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
          <Tile t="BLG" size={90} shine={wf(1)} />
          <div style={condTxt(52, C.blgDeep)}>BLG İÇİN</div>
        </div>
        {quote("“MUHTEMELEN", wf(4), 88, C.navy)}
        {quote("PİŞMAN", wf(5), 138, C.t1)}
        {quote("OLACAK”", wf(6), 138, C.t1)}
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 880, height: 270, ...glass, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px", opacity: f < wf(8) - 2 ? 0 : Math.min(1, s * 1.5), scale: `${interpolate(s, [0, 1], [0.86, 1])}` }}>
        <Tile t="BLG" size={200} shine={hit} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Pill bg={C.navy} color={C.goldSoft} size={32}>BU YIL</Pill>
          <div style={{ ...condTxt(190, C.blg), scale: `${pulse(f, c1, 0.12) * pulse(f, c2, 0.16) * pulse(f, hit, 0.18)}` }}>{n}<span style={{ color: C.gold }}>-</span><span style={{ color: C.t1Deep, opacity: 0.75 }}>0</span></div>
        </div>
        <Tile t="T1" size={200} dim />
      </div>
      <Stamp text="İKİSİNİ DE BLG KAZANDI" color={C.blgDeep} at={wf(14)} size={54} rot={-3} solid style={{ left: 60, top: 1230 }} />
      <Flash at={hit} max={0.3} />
    </AbsoluteFill>
  );
};

// 1 · semi-final card, T1 falls from the top, BLG comes from below; 9 Nov 01:00 TR, Bo5, winner goes to the final
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const hitAt = 13;
  const drop = sp(f, 1, { damping: 10, stiffness: 95, mass: 0.9 });
  const rise = sp(f, 1, { damping: 10, stiffness: 95, mass: 0.9 });
  const vs = sp(f, hitAt, { damping: 8, stiffness: 230, mass: 0.6 });
  const seam = interpolate(f, [0, 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const band = interpolate(f - wf(13), [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const shake = useShake([hitAt], 14);
  const yari = sp(f, wf(1) - 2);
  const dateS = sp(f, wf(5) - 3);
  const bo = sp(f, wf(10) - 2, { damping: 10, stiffness: 220, mass: 0.5 });
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Azir" mode="blue" logo="BLG" logoRight />
      <AbsoluteFill style={{ clipPath: `polygon(0 0, 100% 0, 100% ${35 * seam}%, 0 ${40 * seam}%)`, background: `linear-gradient(170deg, ${THEME.red[0]}, ${THEME.red[1]})` }} />
      <div style={{ position: "absolute", left: 90, top: interpolate(drop, [0, 1], [-320, 310]) }}>
        <Tile t="T1" size={290} shine={hitAt + 2} />
      </div>
      <div style={{ position: "absolute", left: 410, top: 330, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
        <div style={condTxt(130, "#fff", { textShadow: "0 4px 18px rgba(20,10,30,0.45)", opacity: interpolate(f, [hitAt - 4, hitAt], [0, 1], clamp) })}>T1</div>
        <Pill bg={C.navy} color={C.goldSoft} size={62} style={{ opacity: f < wf(1) - 2 ? 0 : Math.min(1, yari * 1.6), scale: `${pulse(f, wf(1), 0.12)}` }}>YARI FİNAL</Pill>
      </div>
      <div style={{ position: "absolute", left: 700, top: interpolate(rise, [0, 1], [1500, 760]) }}>
        <Tile t="BLG" size={290} shine={hitAt + 5} />
      </div>
      <div style={{ position: "absolute", left: 700, width: 290, top: 1060, textAlign: "center", ...condTxt(84, "#fff", { textShadow: "0 4px 18px rgba(20,10,30,0.45)", opacity: interpolate(f, [hitAt - 4, hitAt], [0, 1], clamp) }) }}>BLG</div>
      <Ring at={hitAt} x={540} y={690} r={600} />
      <div style={{ position: "absolute", left: 540 - 85, top: 690 - 85, width: 170, height: 170, borderRadius: 85, background: `linear-gradient(145deg, ${C.gold}, ${C.goldDeep})`, border: "7px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...condTxt(88, "#fff"), scale: `${interpolate(vs, [0, 1], [2.6, 1])}`, opacity: Math.min(1, vs * 2), boxShadow: "0 12px 34px rgba(0,0,0,0.35)" }}>VS</div>
      <div style={{ position: "absolute", left: 60, width: 610, top: 800, height: 240, ...glass, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, opacity: f < wf(5) - 3 ? 0 : Math.min(1, dateS * 1.5), translate: `${(1 - dateS) * -200}px 0px` }}>
        <div style={condTxt(84, C.navy)}>9 KASIM</div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Clock text="01:00" at={wf(7)} size={116} color={C.t1} />
          <div style={condTxt(52, C.muted, { fontWeight: 800 })}>TR</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, width: 610, top: 1062, display: "flex", justifyContent: "center", opacity: f < wf(10) - 2 ? 0 : Math.min(1, bo * 2), scale: `${interpolate(bo, [0, 1], [1.5, 1])}` }}>
        <Pill bg={C.gold} color={C.navy} size={52}>Bo5 · 5 MAÇ</Pill>
      </div>
      <div style={{ position: "absolute", left: -40, width: 740, top: 1200, height: 130, rotate: "-3deg", background: `linear-gradient(90deg, ${C.navy}, #22406E)`, clipPath: `inset(0 ${(1 - band) * 100}% 0 0)`, boxShadow: "0 20px 40px rgba(11,31,58,0.4)", display: "flex", alignItems: "center", paddingLeft: 100, gap: 20 }}>
        <Cup size={84} />
        <div style={condTxt(80, "#fff", { letterSpacing: 2, whiteSpace: "nowrap" })}>KAZANAN FİNALE</div>
      </div>
      <Flash at={hitAt} max={0.4} />
    </AbsoluteFill>
  );
};

// 2 · 4 July, MSI: T1 took game 1, went to game 5, BLG 3-2, T1 dropped to the lower bracket
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const g1 = wf(6), land = wf(15);
  const shake = useShake([land], 12);
  const segAt = [g1, wf(9), wf(10), wf(11), wf(14)];
  const seg = (k: number) => {
    const w = k === 0 ? "T1" : "BLG";
    const at = segAt[k];
    const q = sp(f, at, { damping: 10, stiffness: 220, mass: 0.5 });
    const on = f >= at;
    return (
      <div style={{ width: 180, height: 160, borderRadius: 20, background: !on ? "rgba(255,255,255,0.28)" : w === "T1" ? C.t1 : C.navy, border: "4px solid #fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, scale: `${on ? interpolate(q, [0, 1], [0.7, 1]) : 1}`, boxShadow: "0 10px 22px rgba(11,31,58,0.25)" }}>
        <div style={condTxt(38, "#fff", { fontWeight: 800 })}>{k + 1}. OYUN</div>
        {on && <div style={condTxt(68, "#fff")}>{w}</div>}
      </div>
    );
  };
  const alt = sp(f, wf(19) - 2, { damping: 10, stiffness: 210, mass: 0.6 });
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Kaisa" mode="blue" logo="BLG" />
      <Ring at={land} x={540} y={620} r={520} />
      <KHead top={296} size={112} toks={[{ t: "4 TEMMUZ", w: 1, at: 0, hi: C.navy }, { t: "MSI", w: 3 }]} />
      <ScoreCard top={430} title="MSI 2026" titleAt={wf(3)} l="BLG" r="T1" score={[3, 2]} start={[0, f >= g1 ? 1 : 0]} rollFrom={wf(9)} landAt={land} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 880, height: 160, display: "flex", gap: 12 }}>
        {seg(0)}
        <div style={{ flex: 1, height: 160, borderRadius: 20, background: "rgba(255,255,255,0.93)", border: "4px solid #fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, boxShadow: "0 10px 22px rgba(11,31,58,0.25)", opacity: f < wf(9) - 2 ? 0.55 : 1 }}>
          <div style={{ display: "flex", gap: 10 }}>
            {[1, 2, 3].map((k) => (
              <div key={k} style={{ width: 172, height: 56, borderRadius: 12, background: f >= segAt[k] ? C.neutral : "rgba(11,31,58,0.1)", display: "flex", alignItems: "center", justifyContent: "center", ...condTxt(36, C.navy, { fontWeight: 800 }) }}>{k + 1}. OYUN</div>
            ))}
          </div>
          <div style={{ ...condTxt(52, C.navy, { whiteSpace: "nowrap" }), opacity: interpolate(f - wf(10), [-1, 3], [0, 1], clamp) }}>SERİ 5. OYUNA GİTTİ</div>
        </div>
        {seg(4)}
      </div>
      <div style={{ position: "absolute", left: 60, top: 1215, display: "flex", alignItems: "center", gap: 22, opacity: f < wf(19) - 2 ? 0 : Math.min(1, alt * 2), scale: `${interpolate(alt, [0, 1], [1.5, 1])}` }}>
        <Tile t="T1" size={130} />
        <svg width={70} height={110} viewBox="0 0 70 110"><path d="M35 6v86M9 66l26 30 26-30" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <Pill bg={C.t1} size={68}>ALT TABLOYA</Pill>
      </div>
      <Flash at={land} max={0.28} />
    </AbsoluteFill>
  );
};

// 3 · 12 days later, Paris, Esports World Cup, one game, BLG again
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const land = wf(7);
  const shake = useShake([land], 12);
  const days = Math.round(interpolate(f, [2, Math.max(8, wf(2))], [0, 12], clamp));
  const top = sp(f, 1);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Ezreal" mode="blue" logo="BLG" logoRight />
      <Ring at={land} x={540} y={850} r={520} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 300, height: 290, ...glass, display: "flex", alignItems: "center", padding: "0 36px", gap: 18, opacity: Math.min(1, top * 1.5), translate: `0px ${(1 - top) * -60}px` }}>
        <div style={{ ...condTxt(225, C.blgDeep), width: 300, textAlign: "center", scale: `${pulse(f, wf(1), 0.03)}` }}>{days}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={condTxt(84, C.navy)}>GÜN SONRA</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Pill bg={C.muted} size={34}>4 TEMMUZ</Pill>
            <svg width={44} height={30} viewBox="0 0 44 30"><path d="M2 15h36M26 3l14 12-14 12" stroke={C.navy} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <Pill bg={C.navy} color={C.goldSoft} size={34}>16 TEMMUZ</Pill>
          </div>
        </div>
      </div>
      <ScoreCard top={615} h={530} title="ESPORTS WORLD CUP · PARİS" titleAt={wf(3)} l="BLG" r="T1" score={[1, 0]} landAt={land} vs>
        <div style={{ position: "absolute", left: 0, right: 0, top: 410, display: "flex", justifyContent: "center", opacity: interpolate(f - wf(4), [-2, 3], [0, 1], clamp) }}>
          <Pill bg={C.gold} color={C.navy} size={54}>TEK OYUN</Pill>
        </div>
      </ScoreCard>
      <Stamp text="YİNE BLG" color={C.blgDeep} at={wf(7) + 3} size={84} rot={-4} solid style={{ left: 70, top: 1215 }} />
      <Flash at={land} max={0.25} />
    </AbsoluteFill>
  );
};

// 4 · Worlds is another story: T1 never lost to BLG at Worlds, 2024 final T1 3-2
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const land = wf(16);
  const shake = useShake([wf(10), land], 12);
  const cup = sp(f, wf(16) + 2, { damping: 9, stiffness: 200, mass: 0.6 });
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Yone" mode="red" logo="T1" />
      <Ring at={land} x={540} y={950} r={500} />
      <div style={{ position: "absolute", left: 60, top: 296, opacity: interpolate(f, [1, 5], [0, 1], clamp) }}>
        <Pill bg="#fff" color={C.t1Deep} size={40}>WORLDS BAŞKA BİR HİKÂYE</Pill>
      </div>
      <KHead top={368} size={100} toks={[{ t: "T1", w: 5 }, { t: "WORLDS'TE", w: 6 }, { br: true }, { t: "BLG'YE", w: 8 }, { t: "HİÇ", w: 9, hi: C.navy }, { br: true }, { t: "KAYBETMEDİ", w: 10, hi: C.navy, size: 118 }]} />
      <ScoreCard top={760} h={385} title={f < wf(13) ? "T1 – BLG · WORLDS" : "WORLDS 2024 · FİNAL"} titleAt={0} l="T1" r="BLG" score={[3, 2]} landAt={land} vs />
      <div style={{ position: "absolute", left: 60, top: 1205, display: "flex", alignItems: "center", gap: 22, opacity: f < wf(16) + 2 ? 0 : Math.min(1, cup * 2), scale: `${interpolate(cup, [0, 1], [0.5, 1])}` }}>
        <div style={{ width: 170, height: 170, borderRadius: 85, background: "#fff", border: `6px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 30px rgba(11,31,58,0.3)" }}><Cup size={120} /></div>
        <Pill bg={C.navy} color={C.goldSoft} size={66}>KUPA T1'İN</Pill>
      </div>
      <Flash at={wf(10)} max={0.2} />
    </AbsoluteFill>
  );
};

// 5 · form: BLG 3-0 DK, BLG knocked out HLE (MSI champion), T1 3-1 KC
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const row = (win: string, lose: string, score: string, tag: string, note: string, top: number, at: number, logoAt: number, scoreAt: number, xAt: number) => {
    const s = sp(f, at);
    const logo = sp(f, logoAt - 1, { damping: 11, stiffness: 220, mass: 0.5 });
    const sc = sp(f, scoreAt - 1, { damping: 11, stiffness: 220, mass: 0.5 });
    const el = sp(f, xAt + 6, { damping: 11, stiffness: 220, mass: 0.5 });
    return (
      <div style={{ position: "absolute", left: 60, width: 960, top, height: 240, ...glass, borderLeft: `16px solid ${TEAMC[win][0]}`, opacity: f < at ? 0 : Math.min(1, s * 1.5), translate: `${(1 - s) * -220}px 0px` }}>
        <div style={{ position: "absolute", left: 14, top: 29, width: 170, display: "flex", justifyContent: "center" }}>
          <Tile t={win} size={170} shine={at + 3} />
        </div>
        <div style={{ position: "absolute", left: 184, width: 262, top: 30, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={condTxt(34, C.muted, { fontWeight: 800, whiteSpace: "nowrap" })}>{tag}</div>
          <div style={{ ...condTxt(130, TEAMC[win][0], { whiteSpace: "nowrap" }), opacity: f < scoreAt - 1 ? 0 : Math.min(1, sc * 2), scale: `${interpolate(sc, [0, 1], [0.6, 1]) * pulse(f, scoreAt + 2, 0.1)}` }}>{score}</div>
        </div>
        <div style={{ position: "absolute", left: 448, top: 29, width: 170, height: 170 }}>
          <div data-qa-ignore style={{ position: "absolute", inset: 0, borderRadius: 34, border: "4px dashed rgba(11,31,58,0.22)", opacity: f < logoAt - 1 ? 1 : 0 }} />
          <div style={{ opacity: f < logoAt - 1 ? 0 : Math.min(1, logo * 2), scale: `${interpolate(logo, [0, 1], [0.6, 1])}` }}>
            <CrossTile t={lose} size={170} at={xAt} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 632, width: 310, top: 54, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
          <div style={{ ...condTxt(72, C.red), opacity: f < xAt + 6 ? 0 : Math.min(1, el * 2), scale: `${interpolate(el, [0, 1], [0.6, 1])}`, transformOrigin: "left center" }}>ELENDİ</div>
          <div style={{ ...condTxt(32, C.navy, { fontWeight: 800, whiteSpace: "nowrap" }), opacity: f < logoAt - 1 ? 0 : Math.min(1, logo * 2) }}>{note}</div>
        </div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Bg art="Jinx" mode="split" ghost="FORM" />
      <KHead top={294} size={92} toks={[{ t: "FORMLARA", at: 0 }, { t: "BAKIN", w: 1, hi: C.navy }]} />
      {row("BLG", "DK", "3-0", "ÇEYREK FİNAL", "DPLUS KIA", 400, wf(2), wf(5), wf(6), wf(8))}
      {row("BLG", "HLE", "2-0", "İSVİÇRE · 5. TUR", "HLE · MSI ŞAMPİYONU", 655, wf(9), wf(11), wf(12), wf(12))}
      {row("T1", "KC", "3-1", "ÇEYREK FİNAL", "KARMINE CORP", 910, wf(15), wf(17), wf(19), wf(19) - 2)}
    </AbsoluteFill>
  );
};

// 6 · T1 could go for a fourth cup in a row: 2023, 2024, 2025 filled, 2026 empty
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const boxes: [string, number][] = [["2023", wf(4)], ["2024", wf(4) + 5], ["2025", wf(5)], ["2026", wf(6)]];
  const pill = sp(f, wf(9) - 2);
  const shake = useShake([wf(13)], 12);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Xayah" mode="red" logo="T1" logoRight />
      <div style={{ position: "absolute", left: 60, top: 296 }}><Tile t="T1" size={112} shine={2} /></div>
      <KHead top={298} left={196} size={108} toks={[{ t: "ÜST ÜSTE", w: 4 }, { t: "4. KUPA", w: 6, hi: C.navy }]} />
      {boxes.map(([y, at], k) => {
        const empty = y === "2026";
        const s = sp(f, at, { damping: 10, stiffness: 200, mass: 0.6 });
        const on = f >= at;
        return (
          <div key={y} style={{ position: "absolute", left: k % 2 ? 550 : 60, top: k < 2 ? 430 : 785, width: 470, height: 340, borderRadius: 30, background: empty ? "rgba(255,255,255,0.2)" : on ? "rgba(255,255,255,0.94)" : "rgba(255,255,255,0.28)", border: empty ? "6px dashed #fff" : "4px solid #fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: on && !empty ? "0 22px 46px rgba(11,31,58,0.3)" : undefined }}>
            <div style={condTxt(78, on && !empty ? C.navy : "#fff")}>{y}</div>
            {on && (empty
              ? <div style={{ ...condTxt(190, "#fff", { textShadow: "0 6px 20px rgba(20,10,30,0.4)" }), scale: `${interpolate(s, [0, 1], [0.3, 1]) * (1 + 0.05 * Math.sin((f - at) / 4))}` }}>?</div>
              : <div style={{ scale: `${interpolate(s, [0, 1], [0.3, 1])}`, height: 190 }}><Cup size={190} /></div>)}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 60, top: 1148, opacity: f < wf(9) - 2 ? 0 : Math.min(1, pill * 1.6), translate: `${(1 - pill) * -160}px 0px` }}>
        <Pill bg="#fff" color={C.t1Deep} size={46}>SERİYİ ALIRSA FİNALDE</Pill>
      </div>
      <Stamp text="KİMSE YAPAMADI" color={C.navy} at={wf(13)} size={78} rot={-3} solid style={{ left: 60, top: 1270 }} />
    </AbsoluteFill>
  );
};

// 7 · question: Faker right, or BLG a third time? (no prediction) + match card
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const btn = sp(f, wf(12) - 2, { damping: 10, stiffness: 200, mass: 0.6 });
  const card = (t: string, x: number, at: number, top: React.ReactNode, a: string, b: string) => {
    const s = sp(f, at);
    return (
      <div style={{ position: "absolute", left: x, top: 300, width: 470, height: 450, ...glass, overflow: "hidden", borderTop: `12px solid ${TEAMC[t][0]}`, opacity: f < at ? 0 : Math.min(1, s * 1.5), translate: `${(1 - s) * (x < 500 ? -300 : 300)}px 0px` }}>
        <div style={{ position: "relative", height: 270, overflow: "hidden" }}>{top}</div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, paddingTop: 22 }}>
          <div style={condTxt(68, TEAMC[t][1], { whiteSpace: "nowrap" })}>{a}</div>
          <div style={condTxt(68, C.navy, { whiteSpace: "nowrap" })}>{b}</div>
        </div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Bg art="Gnar" mode="split" />
      {card("T1", 60, wf(1) - 3,
        <>
          <FakerPhoto src="faker_genis" w={464} h={270} />
          <div style={{ position: "absolute", left: 12, top: 12 }}><Tile t="T1" size={84} /></div>
        </>, "FAKER HAKLI", "ÇIKAR MI?")}
      {card("BLG", 550, wf(6) - 3,
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(150deg, ${C.blg}, ${C.blgDeep})`, display: "flex", alignItems: "center", justifyContent: "center" }}><Tile t="BLG" size={210} shine={wf(6)} /></div>,
        "BU YIL 3. KEZ", "Mİ KAZANIR?")}
      <div style={{ position: "absolute", left: 200, width: 680, top: 772, height: 110, borderRadius: 55, background: `linear-gradient(120deg, ${C.navy}, #22406E)`, border: `4px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, opacity: f < wf(12) - 2 ? 0 : 1, scale: `${interpolate(btn, [0, 1], [0.4, 1]) * (1 + 0.03 * Math.sin((f - wf(12)) / 3))}`, boxShadow: "0 16px 34px rgba(11,31,58,0.35)" }}>
        <div style={{ position: "relative", width: 54, height: 44, borderRadius: 12, background: C.gold }}>
          <div style={{ position: "absolute", left: 10, bottom: -12, width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: `14px solid ${C.gold}` }} />
        </div>
        <div style={condTxt(60, C.goldSoft)}>YORUMLARA YAZ</div>
      </div>
      <MatchCard top={910} at={3} />
    </AbsoluteFill>
  );
};

// 8 · follow + the match card
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const btn = sp(f, 2, { damping: 9, stiffness: 200, mass: 0.6 });
  const sh = interpolate(f, [12, 34], [-300, 1300], clamp);
  return (
    <AbsoluteFill>
      <Bg art="Aatrox" mode="split" />
      <MatchCard top={310} at={0} h={230} />
      <div style={{ position: "absolute", left: 140, width: 800, top: 580, height: 170, borderRadius: 85, overflow: "hidden", background: `linear-gradient(120deg, ${C.navy}, #22406E)`, border: "6px solid #fff", boxShadow: "0 22px 46px rgba(11,31,58,0.45)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, scale: `${interpolate(btn, [0, 1], [0.3, 1]) * (1 + 0.03 * Math.sin(f / 4))}` }}>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 124, color: C.gold, lineHeight: 1, marginTop: -8 }}>+</div>
        <div style={condTxt(116, "#fff")}>TAKİP ET</div>
        <div data-qa-ignore style={{ position: "absolute", top: -60, height: 300, width: 120, left: sh, rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))" }} />
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8];
const ACCENT = [C.t1, C.t1, C.blg, C.blgDeep, C.t1, C.navy, C.t1, C.blg, C.navy];

// ---------- mascot: one character across the video, a pose per scene + reactions on spoken words ----------
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string][] };
const MASCOT: MK[] = [
  { pose: "sc_duruyor", x: 800, y: 1160, size: 250, flip: true, react: [[14, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 790, y: 1160, size: 250, flip: true },
  { pose: "sc_duruyor", x: 800, y: 1160, size: 250, flip: true, react: [[20, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 790, y: 1160, size: 250, flip: true },
  { pose: "sc_gosterme", x: 790, y: 1160, size: 250, flip: true, react: [[18, "sc_gulme"]] },
  { pose: "sc_duruyor", x: 800, y: 1160, size: 250, flip: true, react: [[21, "sc_gosterme"]] },
  { pose: "sc_sasirma", x: 800, y: 1160, size: 250, flip: true, react: [[14, "sc_gulme"]] },
  { pose: "sc_gosterme", x: 790, y: 1160, size: 250, flip: true },
  { pose: "sc_selam", x: 320, y: 800, size: 440 },
];

const Mascot: React.FC = () => {
  const f = useCurrentFrame();
  let i = 0;
  while (i + 1 < N && f >= sceneStart(i + 1)) i++;
  const m = MASCOT[i];
  const local = f - sceneStart(i);
  let pose = m.pose, since = -100;
  for (const [w, p] of m.react ?? []) {
    const at = absWord(i, w) - sceneStart(i);
    if (local >= at) { pose = p; since = at; }
  }
  const enter = spring({ frame: local - (i === 0 ? -14 : 3), fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.7 } });
  const pop = interpolate(local - since, [0, 3, 10], [0, 1, 0], clamp);
  const bob = Math.sin(f / 9) * 4;
  return (
    <Img
      data-qa-gorsel
      src={staticFile(`maskot/${pose}.png`)}
      style={{
        position: "absolute", left: m.x, top: m.y + (1 - enter) * 320 + bob, width: m.size, height: m.size,
        opacity: Math.min(1, enter * 2), transformOrigin: "50% 100%",
        scale: `${(m.flip ? -1 : 1) * (1 + 0.07 * pop)} ${1 - 0.05 * pop + 0.012 * Math.sin(f / 7)}`,
        rotate: i === N - 1 ? `${Math.sin(f / 5) * 2.5}deg` : undefined,
        filter: "drop-shadow(0 16px 20px rgba(11,31,58,0.38))",
      }}
    />
  );
};

// ---------- whip wipes between scenes ----------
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
            <div style={{ position: "absolute", top: 0, height: 1920, left: x, width: 2600, transform: "skewX(-16deg)", background: col }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x + 2600, width: 70, transform: "skewX(-16deg)", background: "#fff" }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x - 90, width: 40, transform: "skewX(-16deg)", background: k % 2 ? C.t1 : C.blg, opacity: 0.9 }} />
          </div>
        );
      })}
    </>
  );
};

// ---------- persistent broadcast bar (top, inside the safe area) ----------
const BAR: [number, string][] = [[0, "FAKER'IN SÖZÜ"], [1, "9 KASIM · 01:00 TR"], [2, "4 TEMMUZ · MSI"], [3, "16 TEMMUZ · EWC"], [4, "WORLDS"], [5, "FORM"], [6, "ÜST ÜSTE 4. KUPA"], [7, "9 KASIM · 01:00 TR"]];
const TopBar: React.FC = () => {
  const f = useCurrentFrame();
  let i = 0;
  while (i + 1 < N && f >= sceneStart(i + 1)) i++;
  let k = 0;
  while (k + 1 < BAR.length && i >= BAR[k + 1][0]) k++;
  const changeAt = k === 0 ? -12 : sceneStart(BAR[k][0]);
  const s = spring({ frame: f - changeAt, fps: FPS, config: { damping: 14, stiffness: 160 } });
  const prog = f / SHORT_FRAMES;
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 60, top: 206, height: 58, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ padding: "6px 20px", borderRadius: 12, background: `linear-gradient(120deg, ${C.t1Deep}, ${C.blgDeep})`, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 36, letterSpacing: 2, border: "2px solid #fff" }}>WORLDS 2026</div>
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "#fff", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>YARI FİNAL</div>
        <div style={{ marginLeft: "auto", padding: "6px 20px", borderRadius: 12, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5, opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * -20}px` }}>{BAR[k][1]}</div>
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(255,255,255,0.4)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: "#fff" }} />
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

// ---------- sound effects (public/sfx, quiet under the voice; crosses stay silent) ----------
const SFX_GAIN = 0.7;
// kanal.json recete.sfx: short effects over the voice x0.5 (effects never cover the narration)
const TALK_MUL = 0.5;
const talkingAt = (frame: number) => lines.some((L) => frame / FPS >= L.start - 0.05 && frame / FPS <= L.end);
const sfxList = (): [number, string, number][] => {
  const out: [number, string, number][] = [];
  for (let i = 1; i < N; i++) out.push([sceneStart(i) - 6, "gecis", 0.14]);
  out.push([absWord(0, 12), "pop", 0.25], [absWord(0, 16), "vurgu", 0.15]);
  out.push([sceneStart(1) + 13, "vurgu", 0.2], [absWord(1, 7) + 16, "ding", 0.3], [absWord(1, 13), "pop", 0.3]);
  out.push([absWord(2, 6), "pop", 0.3], [absWord(2, 15), "vurgu", 0.3], [absWord(2, 19), "pop", 0.3]);
  out.push([absWord(3, 7), "vurgu", 0.3]);
  out.push([absWord(4, 10), "vurgu", 0.18], [absWord(4, 16), "pop", 0.3], [absWord(4, 16) + 4, "ding", 0.3]);
  out.push([absWord(5, 2), "pop", 0.3], [absWord(5, 9), "pop", 0.3], [absWord(5, 15), "pop", 0.3]);
  out.push([absWord(6, 4), "pop", 0.25], [absWord(6, 5), "pop", 0.25], [absWord(6, 13), "vurgu", 0.25]);
  out.push([absWord(7, 12) - 2, "click", 0.4]);
  out.push([sceneStart(8) + 2, "pop", 0.4]);
  return out.map(([at, n, v]) => [at, n, talkingAt(at) ? v * TALK_MUL : v]);
};

export const Short: React.FC = () => (
  <AbsoluteFill style={{ background: "#D9324B", fontFamily: SANS }}>
    {SCENES.map((Scene, i) => (
      <Sequence key={i} name={`S${i}`} from={sceneStart(i)} durationInFrames={Math.max(1, sceneEnd(i) - sceneStart(i))}>
        <SceneIx.Provider value={i}>
          <Scene />
        </SceneIx.Provider>
      </Sequence>
    ))}
    <Mascot />
    <Wipes />
    <TopBar />
    <Grain />
    {HAS_COVER && (
      <Sequence from={0} durationInFrames={4}>
        <Img src={staticFile(COVER_FILE)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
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
