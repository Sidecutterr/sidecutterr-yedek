import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, lineStart, SHORT_FRAMES } from "./data";

// Sidecutterr DENEME · "harita simülasyonu": Worlds 2026 Swiss R2, Dplus KIA 1-0 T1 (41:31), told on Riot's Summoner's Rift
// map (Data Dragon map11.png) with Data Dragon champion icons moving on it. Design language = "espor yayın paketi"
// (kinetic headlines, top broadcast bar, team tiles, stamps, rings, counting numbers, mascot).
// EVERYTHING on the map runs on GAME TIME: each scene maps its frames to game seconds (CLOCK keys on spoken words);
// kills, dragons, Barons, gold difference and token positions are looked up from that game second (gol.gg timeline 83652).
// Locations: pits (Baron, dragon), lanes, towers and bases are fixed map places. Where a source gives no place
// (river fight at 3:19, Career caught at 24:25, Siwoo caught at 32:18) tokens stand in the general area and the narration
// does not name a spot. Monsters have no Data Dragon icon -> text label at the pit. Nothing important below y 1450.

const HAS_COVER = true;

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0B1F3A", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  dk: "#16A894", dkDeep: "#0D6E62", t1: "#E2012D", t1Deep: "#A30020", red: "#E0322B", green: "#1F9E55", violet: "#7A4FD0",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LOGO: Record<string, string> = { DK: "dk.svg", T1: "t1.svg" };

// ---------- timing ----------
const N = 12;
const sceneStart = (i: number) => lineStart(i);
const sceneEnd = (i: number) => (i + 1 < N ? lineStart(i + 1) : SHORT_FRAMES);
const absWord = (line: number, w: number) => {
  const L = lines[line];
  const word = L.words[Math.min(w, L.words.length - 1)];
  return Math.round(word.start * FPS);
};
const lineEndF = (i: number) => Math.round(lines[i].end * FPS);
const SceneIx = React.createContext(0);
const useWF = () => {
  const i = React.useContext(SceneIx);
  return (w: number) => absWord(i, w) - sceneStart(i);
};
const sp = (f: number, at: number, config = { damping: 13, stiffness: 170, mass: 0.7 }) => spring({ frame: f - at, fps: FPS, config });
const pulse = (f: number, at: number, amp = 0.14) => 1 + amp * interpolate(f - at, [0, 3, 12], [0, 1, 0], clamp);
const sceneAt = (f: number) => {
  let i = 0;
  while (i + 1 < N && f >= sceneStart(i + 1)) i++;
  return i;
};

// ---------- music (kanal.json recete.muzik) ----------
const MUSIC = { talk: 0.06, gap: 0.11, ramp: 0.35, fade: 1.2 };
const musicVol = (f: number) => {
  const t = f / FPS;
  const talking = Math.max(0, ...lines.map((L) => interpolate(t, [L.start - MUSIC.ramp, L.start, L.end, L.end + MUSIC.ramp], [0, 1, 1, 0], clamp)));
  const edge = interpolate(t, [0, MUSIC.fade, SHORT_FRAMES / FPS - MUSIC.fade, SHORT_FRAMES / FPS], [0, 1, 1, 0], clamp);
  return (MUSIC.gap - (MUSIC.gap - MUSIC.talk) * talking) * edge;
};

// ---------- match data (gol.gg 83652 timeline; DK = blue side, T1 = red side) ----------
type Team = "DK" | "T1";
const CH: Record<string, { team: Team; player: string; name: string }> = {
  KSante: { team: "DK", player: "Siwoo", name: "K'Sante" },
  JarvanIV: { team: "DK", player: "Lucid", name: "Jarvan IV" },
  Viktor: { team: "DK", player: "ShowMaker", name: "Viktor" },
  Kalista: { team: "DK", player: "Smash", name: "Kalista" },
  Renata: { team: "DK", player: "Career", name: "Renata Glasc" },
  Jayce: { team: "T1", player: "Doran", name: "Jayce" },
  Vi: { team: "T1", player: "Oner", name: "Vi" },
  Anivia: { team: "T1", player: "Faker", name: "Anivia" },
  Caitlyn: { team: "T1", player: "Peyz", name: "Caitlyn" },
  Neeko: { team: "T1", player: "Keria", name: "Neeko" },
};
// every kill: [game second, killer champ, victim champ]
const KILLS: [number, string, string][] = [
  [199, "Anivia", "JarvanIV"], [201, "Kalista", "Vi"], [659, "Caitlyn", "JarvanIV"], [802, "Vi", "Viktor"],
  [1036, "Viktor", "Jayce"], [1036, "Jayce", "Viktor"], [1343, "Caitlyn", "KSante"], [1367, "Viktor", "Jayce"],
  [1465, "Caitlyn", "Renata"], [1560, "Kalista", "Vi"], [1681, "Kalista", "Anivia"], [1938, "Caitlyn", "KSante"],
  [2228, "Vi", "JarvanIV"], [2436, "Kalista", "Neeko"], [2437, "Renata", "Jayce"], [2438, "JarvanIV", "Caitlyn"],
  [2448, "JarvanIV", "Anivia"], [2454, "Renata", "Vi"],
];
const DRAGONS: [number, Team][] = [[699, "T1"], [1013, "T1"], [1340, "DK"], [1666, "T1"], [1983, "T1"], [2441, "DK"]];
const BARONS: [number, Team][] = [[1516, "T1"], [1938, "DK"]];
// team gold difference DK − T1 per minute (gol.gg gold graph); index 42 = end of game 41:31
const GOLD = [0, -10, -132, -476, -779, -856, -814, -1005, -1056, -1118, -1127, -1513, -1501, -2484, -2482, -3024, -2386, -1991, -1644, -2203, -2453, -2770, -2970, -3822, -4084, -4727, -3967, -3497, -3098, -2257, -1945, -2272, -2209, -2381, -2311, -2467, -2591, -1632, -2316, -2059, -2084, 3184, 4946];
// team total gold per minute (gol.gg page-timeline "golddatas", sum of the 5 players); DK − T1 equals GOLD above
const TOTAL: Record<Team, number[]> = {
  DK: [2500, 2505, 3874, 5441, 7042, 8507, 10158, 11468, 13107, 14596, 16292, 17872, 19793, 21318, 23261, 24741, 26786, 29049, 31187, 33043, 34705, 36639, 38244, 39813, 41369, 43217, 46149, 48091, 50837, 53574, 55604, 57560, 59534, 61715, 63647, 65978, 68313, 71000, 73008, 74628, 75972, 82174, 84273],
  T1: [2500, 2515, 4006, 5917, 7821, 9363, 10972, 12473, 14163, 15714, 17419, 19385, 21294, 23802, 25743, 27765, 29172, 31040, 32831, 35246, 37158, 39409, 41214, 43635, 45453, 47944, 50116, 51588, 53935, 55831, 57549, 59832, 61743, 64096, 65958, 68445, 70904, 72632, 75324, 76687, 78056, 78990, 79327],
};
const END = 2491;
const minIx = (sec: number) => (sec >= END ? 42 : Math.min(41, Math.floor(sec / 60)));
const goldAt = (sec: number) => GOLD[minIx(sec)];
const totalAt = (t: Team, sec: number) => TOTAL[t][minIx(sec)];
const fmtBin = (n: number) => `${(n / 1000).toLocaleString("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} BİN ALTIN`;
const count = <T,>(arr: [number, T, ...unknown[]][], sec: number, pred: (x: T) => boolean) => arr.filter((e) => e[0] <= sec && pred(e[1])).length;
const killsAt = (team: Team, sec: number) => KILLS.filter(([s, k]) => s <= sec && CH[k].team === team).length;
const fmtClock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

// ---------- map geometry: Data Dragon map11.png is 512×512; screen square MS at (MX, MY) ----------
const MX = 115, MY = 488, MS = 850;
const K = MS / 512;
const sx = (x: number) => MX + x * K;
const sy = (y: number) => MY + y * K;
const PIT = { baron: [165, 150] as [number, number], dragon: [345, 362] as [number, number] };
const NEXUS_T1: [number, number] = [432, 80];

// ---------- per-scene game script ----------
// clock: [word index (or "end"), game second] keys; tokens: champ -> waypoints [game second, x, y] (map px)
type Way = [number, number, number][];
type SceneCfg = { clock: [number | "end", number][]; tokens?: Record<string, Way>; river?: boolean; elder?: boolean; nexus?: boolean };
const T = (...w: Way) => w;
const CFG: (SceneCfg | null)[] = [
  // 0 hook: clock sweeps the whole game over the gold graph
  { clock: [[0, 0], [6, 2400], [10, 2441], [13, END], ["end", END]] },
  // 1 context: start of game
  { clock: [[0, 0], ["end", 0]] },
  // 2 · 3:19–3:21 river fight (river side not given by the sources -> general river spot)
  {
    clock: [[0, 180], [3, 199], [6, 201], ["end", 201]], river: true,
    tokens: {
      Anivia: T([180, 287, 225], [196, 300, 250]), Vi: T([180, 330, 150], [196, 348, 268]), Caitlyn: T([180, 450, 392], [196, 392, 238]), Neeko: T([180, 455, 345], [196, 340, 212]),
      JarvanIV: T([180, 170, 360], [196, 258, 312]), Kalista: T([180, 380, 455], [196, 278, 336]), Viktor: T([180, 225, 287], [196, 215, 350]), Renata: T([180, 350, 458], [196, 255, 392]),
    },
  },
  // 3 · 10:59 T1 collapses bottom on Lucid, 11:39 first dragon to T1
  {
    clock: [[0, 650], [6, 659], [9, 699], ["end", 700]],
    tokens: {
      Caitlyn: T([650, 455, 400], [657, 392, 452], [664, 392, 452], [695, 395, 338]), Vi: T([650, 260, 380], [657, 292, 438], [664, 292, 438], [695, 300, 338]),
      Neeko: T([650, 455, 360], [657, 352, 412], [664, 352, 412], [695, 348, 312]), JarvanIV: T([650, 250, 455], [658, 340, 456]),
    },
  },
  // 4 · 13:22 Oner dives mid (DK side of mid lane), Faker follows
  {
    clock: [[0, 790], [5, 802], ["end", 802]],
    tokens: { Viktor: T([790, 195, 318]), Vi: T([790, 310, 350], [800, 238, 328]), Anivia: T([790, 282, 232], [800, 236, 276]) },
  },
  // 5 · 24:25 Career caught (place not given -> DK top-side jungle, general), 25:16 T1 Baron
  {
    clock: [[0, 1460], [4, 1465], [6, 1514], [7, 1516], ["end", 1516]],
    tokens: {
      Renata: T([1460, 100, 280], [1465, 112, 278]), Caitlyn: T([1460, 200, 240], [1465, 160, 262], [1470, 160, 262], [1510, 200, 195]),
      Vi: T([1460, 60, 210], [1465, 88, 236], [1470, 88, 236], [1510, 135, 198]), Anivia: T([1460, 175, 330], [1465, 140, 320], [1470, 140, 320], [1510, 218, 145]),
      Jayce: T([1460, 60, 120], [1510, 102, 170]), Neeko: T([1460, 240, 200], [1510, 168, 104]),
    },
  },
  // 6 · 27:56 Smash takes T1's outer mid tower, 28:01 catches Faker there
  {
    clock: [[0, 1675], [8, 1681], ["end", 1681]],
    tokens: { Kalista: T([1675, 262, 268], [1680, 282, 238]), JarvanIV: T([1675, 236, 210], [1680, 262, 196]), Renata: T([1675, 240, 300], [1680, 240, 262]), Anivia: T([1675, 350, 172], [1679, 322, 200]) },
  },
  // 7 · 32:18 DK Baron + Siwoo caught away from his team (place not given -> general, west side), 33:03 T1 4th dragon = soul
  {
    clock: [[0, 1930], [4, 1937.5], [7, 1938], [9, 1941], [11, 1983], ["end", 1983]],
    tokens: {
      JarvanIV: T([1930, 102, 170]), Viktor: T([1930, 218, 140]), Kalista: T([1930, 140, 200]), Renata: T([1930, 196, 196]),
      KSante: T([1930, 72, 305]),
      Jayce: T([1930, 40, 230], [1936, 50, 255], [1941, 50, 255], [1980, 300, 322]), Vi: T([1930, 130, 260], [1936, 112, 280], [1941, 112, 280], [1980, 345, 310]),
      Anivia: T([1930, 140, 360], [1936, 112, 335], [1941, 112, 335], [1980, 298, 405]), Caitlyn: T([1930, 70, 400], [1936, 66, 352], [1941, 66, 352], [1980, 395, 330]),
      Neeko: T([1930, 25, 330], [1936, 32, 305], [1941, 32, 305], [1980, 392, 400]),
    },
  },
  // 8 · 40:36–40:54 Elder Dragon fight at the dragon pit: ace in 18 seconds (label sits on the pit, T1 north, DK south)
  {
    clock: [[0, 2430], [8, 2433], [12, 2435], [13, 2436], [14, 2437], [15, 2438], [16, 2441], [17, 2448], [19, 2454], ["end", 2454]], elder: true,
    tokens: {
      Anivia: T([2430, 258, 318]), Jayce: T([2430, 302, 300]), Vi: T([2430, 346, 294]), Caitlyn: T([2430, 390, 304]), Neeko: T([2430, 432, 290]),
      Viktor: T([2430, 175, 420], [2436, 252, 408]), KSante: T([2430, 215, 440], [2436, 296, 412]), JarvanIV: T([2430, 250, 455], [2436, 340, 414]),
      Kalista: T([2430, 165, 460], [2436, 384, 418]), Renata: T([2430, 205, 470], [2436, 318, 452]),
    },
  },
  // 9 · DK walks mid to T1's nexus, 41:31
  {
    clock: [[0, 2455], [9, 2488], [10, END], ["end", END]], nexus: true,
    tokens: {
      KSante: T([2455, 296, 412], [2470, 268, 238], [2488, 392, 112]), JarvanIV: T([2455, 340, 414], [2470, 300, 210], [2488, 432, 126]),
      Viktor: T([2455, 252, 408], [2470, 240, 270], [2488, 408, 62]), Kalista: T([2455, 384, 418], [2470, 330, 250], [2488, 368, 76]),
      Renata: T([2455, 318, 452], [2470, 285, 285], [2488, 458, 92]),
    },
  },
  null,
  null,
];

// frames (scene-local) <-> game seconds
const clockKeys = (i: number, wf: (w: number) => number) => {
  const cfg = CFG[i]!;
  const end = lineEndF(i) - sceneStart(i);
  const ks = cfg.clock.map(([w, s]) => [w === "end" ? Math.max(end, 1) : wf(w as number), s] as [number, number]);
  for (let k = 1; k < ks.length; k++) if (ks[k][0] <= ks[k - 1][0]) ks[k][0] = ks[k - 1][0] + 1;
  return ks;
};
const secAt = (ks: [number, number][], f: number) => (ks.length < 2 ? ks[0][1] : interpolate(f, ks.map((k) => k[0]), ks.map((k) => k[1]), { ...clamp, easing: Easing.inOut(Easing.quad) }));
const frameOf = (ks: [number, number][], sec: number) => {
  for (let k = 1; k < ks.length; k++) {
    const [f0, s0] = ks[k - 1], [f1, s1] = ks[k];
    if (sec >= s0 && sec <= s1 && s1 > s0) {
      // invert the eased segment by search
      for (let f = f0; f <= f1; f++) if (secAt(ks, f) >= sec - 0.001) return f;
    }
  }
  return sec <= ks[0][1] ? ks[0][0] : ks[ks.length - 1][0];
};
const posAt = (w: Way, sec: number): [number, number] => {
  if (w.length === 1 || sec <= w[0][0]) return [w[0][1], w[0][2]];
  for (let k = 1; k < w.length; k++) {
    if (sec <= w[k][0]) {
      const p = interpolate(sec, [w[k - 1][0], w[k][0]], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
      return [w[k - 1][1] + (w[k][1] - w[k - 1][1]) * p, w[k - 1][2] + (w[k][2] - w[k - 1][2]) * p];
    }
  }
  return [w[w.length - 1][1], w[w.length - 1][2]];
};

// global game second for the HUD (holds the last value through question/follow scenes)
const gameSecAt = (f: number) => {
  const i = sceneAt(f);
  if (!CFG[i]) return END;
  const wf = (w: number) => absWord(i, w) - sceneStart(i);
  return secAt(clockKeys(i, wf), f - sceneStart(i));
};

// ---------- small building blocks ----------
type Tok = { t?: string; w?: number; at?: number; c?: string; hi?: string; br?: boolean; size?: number };
const KHead: React.FC<{ toks: Tok[]; top: number; size?: number; color?: string; center?: boolean; right?: number }> = ({ toks, top, size = 78, color = C.navy, center, right = 230 }) => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <div style={{ position: "absolute", left: 60, right, top, display: "flex", flexWrap: "wrap", justifyContent: center ? "center" : "flex-start", alignItems: "baseline", columnGap: size * 0.22, rowGap: 4, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1.02, color, letterSpacing: 0.5 }}>
      {toks.map((k, j) => {
        if (k.br) return <div key={j} style={{ flexBasis: "100%", height: 0 }} />;
        const at = k.at ?? (k.w !== undefined ? wf(k.w) : 0);
        const s = sp(f, at - 2, { damping: 12, stiffness: 190, mass: 0.6 });
        const bar = interpolate(f - at, [0, 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <span key={j} style={{ position: "relative", display: "inline-block", fontSize: k.size ?? size, color: k.hi ? "#fff" : k.c ?? color, padding: k.hi ? "0 14px" : 0, opacity: Math.min(1, s * 1.6), translate: `0px ${(1 - s) * 40}px`, scale: k.hi || k.c ? pulse(f, at + 2, 0.1) : undefined, textShadow: k.hi ? undefined : "0 3px 0 rgba(255,255,255,0.55)" }}>
            {k.hi && <span data-qa-ignore style={{ position: "absolute", left: 0, right: 0, top: "8%", bottom: "4%", background: k.hi, borderRadius: 10, transform: `skewX(-10deg) scaleX(${bar})`, transformOrigin: "left", boxShadow: "0 10px 24px rgba(11,31,58,0.25)" }} />}
            <span style={{ position: "relative" }}>{k.t}</span>
          </span>
        );
      })}
    </div>
  );
};

const Tile: React.FC<{ t: Team; size: number; shine?: number; out?: number }> = ({ t, size, shine, out }) => {
  const f = useCurrentFrame();
  const sh = shine === undefined ? 2 : interpolate(f - shine, [0, 18], [-1, 1.6], clamp);
  const d1 = out === undefined ? 0 : interpolate(f - out, [0, 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const d2 = out === undefined ? 0 : interpolate(f - out - 4, [0, 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: size * 0.22, overflow: "hidden", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 26px rgba(11,31,58,0.25)", border: `${Math.max(3, Math.round(size * 0.03))}px solid rgba(255,255,255,0.95)` }}>
        <Img src={staticFile(`logo/${LOGO[t]}`)} style={{ width: size * 0.74, height: size * 0.74, objectFit: "contain" }} />
        <div data-qa-ignore style={{ position: "absolute", top: -size * 0.3, height: size * 1.6, width: size * 0.3, left: `${sh * 100}%`, rotate: "22deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.8), rgba(255,255,255,0))" }} />
      </div>
      {out !== undefined && f >= out && (
        <svg data-qa-ignore width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {[["M14 14L86 86", d1], ["M86 14L14 86", d2]].map(([d, p], k) => (
            <g key={k}>
              <path d={d as string} stroke="#fff" strokeWidth={11.5} strokeLinecap="round" fill="none" strokeDasharray={102} strokeDashoffset={102 * (1 - (p as number))} />
              <path d={d as string} stroke={C.red} strokeWidth={7.5} strokeLinecap="round" fill="none" strokeDasharray={102} strokeDashoffset={102 * (1 - (p as number))} opacity={0.93} />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
};

const Pill: React.FC<{ children: React.ReactNode; bg: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, bg, color = "#fff", size = 34, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${size * 0.24}px ${size * 0.62}px`, borderRadius: 60, background: bg, color, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: size, letterSpacing: 1.5, boxShadow: "0 8px 20px rgba(11,31,58,0.18)", whiteSpace: "nowrap", ...style }}>{children}</div>
);

const Stamp: React.FC<{ text: string; color: string; at: number; rot?: number; size?: number; style?: React.CSSProperties; solid?: boolean }> = ({ text, color, at, rot = -7, size = 60, style, solid }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, { damping: 11, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: `${interpolate(s, [0, 1], [1.35, 1])}`, opacity: Math.min(1, s * 2.5), padding: `${size * 0.08}px ${size * 0.36}px`, border: `${Math.max(4, size * 0.09)}px solid ${solid ? "#fff" : color}`, borderRadius: size * 0.22, color: solid ? "#fff" : color, background: solid ? color : "rgba(255,255,255,0.95)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, letterSpacing: 2, lineHeight: 1.05, whiteSpace: "nowrap", boxShadow: `0 12px 30px ${color}66`, ...style }}>{text}</div>
  );
};

const Flash: React.FC<{ at: number; max?: number; color?: string }> = ({ at, max = 0.4, color = "#fff" }) => {
  const f = useCurrentFrame();
  const o = interpolate(f - at, [0, 1, 9], [0, max, 0], clamp);
  return o > 0 ? <AbsoluteFill data-qa-ignore style={{ background: color, opacity: o }} /> : null;
};

const Ring: React.FC<{ at: number; x: number; y: number; color: string; r?: number }> = ({ at, x, y, color, r = 160 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - at, [0, 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (f < at || p >= 1) return null;
  const R = r * p;
  return <div data-qa-ignore style={{ position: "absolute", left: x - R, top: y - R, width: R * 2, height: R * 2, borderRadius: R, border: `${10 * (1 - p) + 2}px solid ${color}`, opacity: 1 - p }} />;
};

const Count: React.FC<{ to: number; at: number; dur?: number; style?: React.CSSProperties; fmt?: (n: number) => string }> = ({ to, at, dur = 12, style, fmt }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f - at, [0, dur], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return <span style={{ display: "inline-block", fontVariantNumeric: "tabular-nums", scale: `${pulse(f, at + dur, 0.18)}`, ...style }}>{fmt ? fmt(v) : v}</span>;
};

const glass: React.CSSProperties = { background: "rgba(255,255,255,0.9)", border: "3px solid rgba(255,255,255,0.98)", borderRadius: 28, boxShadow: "0 22px 50px rgba(11,31,58,0.24)" };
const cond = (size: number, color: string = C.navy, extra?: React.CSSProperties): React.CSSProperties => ({ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1, whiteSpace: "nowrap", ...extra });
const tcol = (t: Team) => (t === "DK" ? C.dk : C.t1);

const useShake = (hits: number[], amp = 12) => {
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

// ---------- background (mid-tone: Kalista/Anivia splash, blurred, light veil) ----------
const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const art = f < sceneStart(6) ? "Anivia" : "Kalista";
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#DCE4EF" }}>
      <Img src={staticFile(`img/${art}_splash.jpg`)} style={{ position: "absolute", top: 0, left: -300, width: 1680, height: 1920, objectFit: "cover", objectPosition: "50% 25%", scale: 1.12 + 0.0004 * (f % 600), filter: "blur(9px) brightness(1.05) saturate(1.1)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(176deg, rgba(246,249,253,0.82) 0%, rgba(232,240,250,0.72) 40%, rgba(214,226,242,0.62) 100%)" }} />
      <div data-qa-ignore style={{ position: "absolute", inset: -200, backgroundImage: "repeating-linear-gradient(115deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 3px, transparent 3px, transparent 54px)", translate: `${(f * 2.2) % 59}px 0px` }} />
    </AbsoluteFill>
  );
};

// ---------- champion token on the map ----------
const TS = 58;
const Token: React.FC<{ c: string; x: number; y: number; deadAt?: number; hot?: boolean; enter?: number }> = ({ c, x, y, deadAt, hot, enter = 0 }) => {
  const f = useCurrentFrame();
  const team = CH[c].team;
  const dead = deadAt !== undefined && f >= deadAt;
  const dx = deadAt === undefined ? 0 : interpolate(f - deadAt, [0, 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const e = sp(f, enter, { damping: 12, stiffness: 180, mass: 0.6 });
  const size = hot ? TS * 1.14 : TS;
  return (
    <div style={{ position: "absolute", left: sx(x) - size / 2, top: sy(y) - size / 2, width: size, height: size, scale: `${Math.min(1, e) * (dead ? 1 : 1)}`, opacity: Math.min(1, e * 2) * (dead ? interpolate(f - deadAt!, [6, 16], [1, 0.62], clamp) : 1) }}>
      <div data-qa-ignore style={{ position: "absolute", inset: -6, borderRadius: "50%", background: tcol(team), boxShadow: `0 6px 16px rgba(0,0,0,0.45), 0 0 ${hot ? 22 : 0}px ${tcol(team)}` }} />
      <Img data-qa-ignore src={staticFile(`img/${c}_ikon.png`)} style={{ position: "absolute", inset: 0, width: size, height: size, borderRadius: "50%", filter: dead ? `grayscale(${dx})` : undefined }} />
      {dead && (
        <svg data-qa-ignore width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {["M18 18L82 82", "M82 18L18 82"].map((d, k) => (
            <path key={k} d={d} stroke={C.red} strokeWidth={13} strokeLinecap="round" fill="none" strokeDasharray={92} strokeDashoffset={92 * (1 - interpolate(f - deadAt! - k * 3, [0, 5], [0, 1], clamp))} />
          ))}
        </svg>
      )}
    </div>
  );
};

// player name under a token
const NameTag: React.FC<{ c: string; x: number; y: number; enter?: number; above?: boolean }> = ({ c, x, y, enter = 0, above }) => {
  const f = useCurrentFrame();
  const team = CH[c].team;
  return (
    <div style={{ position: "absolute", left: sx(x) - 80, width: 160, top: above ? sy(y) - TS / 2 - 40 : sy(y) + TS / 2 + 6, display: "flex", justifyContent: "center", opacity: interpolate(f - enter, [2, 8], [0, 1], clamp) }}>
      <div style={{ padding: "1px 9px", borderRadius: 8, background: team === "DK" ? C.dkDeep : C.t1Deep, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 23, letterSpacing: 0.5, whiteSpace: "nowrap" }}>{CH[c].player}</div>
    </div>
  );
};

// monster / place label at a fixed map spot (no invented icons: text only)
const PlaceLabel: React.FC<{ x: number; y: number; text: string; color?: string; at?: number; big?: boolean; dy?: number }> = ({ x, y, text, color, at = -100, big, dy = 0 }) => {
  const f = useCurrentFrame();
  const s = at < -50 || f < at ? 1 : Math.max(0.6, sp(f, at, { damping: 10, stiffness: 220, mass: 0.6 }));
  const lit = !!color && f >= at;
  return (
    <div style={{ position: "absolute", left: sx(x) - 160, width: 320, top: sy(y) - 22 + dy, display: "flex", justifyContent: "center", scale: `${(lit ? pulse(f, at, 0.25) : 1) * Math.max(0.01, Math.min(1, s * 1.2))}` }}>
      <div style={{ padding: big ? "4px 16px" : "2px 12px", borderRadius: 10, background: lit ? color : "rgba(11,31,58,0.78)", border: "2px solid rgba(255,255,255,0.85)", color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: big ? 34 : 26, letterSpacing: 1.5, whiteSpace: "nowrap", boxShadow: lit ? `0 0 24px ${color}` : undefined }}>{text}</div>
    </div>
  );
};

// line from killer to victim
const Strike: React.FC<{ from: [number, number]; to: [number, number]; at: number; color: string }> = ({ from, to, at, color }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - at, [-5, 0], [0, 1], clamp);
  const o = interpolate(f - at, [-5, -3, 14, 22], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  const [x1, y1, x2, y2] = [sx(from[0]), sy(from[1]), sx(to[0]), sy(to[1])];
  return (
    <svg data-qa-ignore width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: o }}>
      <defs>
        <marker id={`ah${at}${x1}`} markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill={color} /></marker>
      </defs>
      <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke="#fff" strokeWidth={13} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={color} strokeWidth={7} strokeLinecap="round" markerEnd={`url(#ah${at}${x1})`} />
    </svg>
  );
};

// movement trail (dashed) between two waypoints
const Trail: React.FC<{ w: Way; color: string; sec: number }> = ({ w, color, sec }) => {
  if (w.length < 2) return null;
  const pts = w.filter((p, k) => k === 0 || p[0] <= sec + 0.01 || (k > 0 && w[k - 1][0] < sec));
  const cur = posAt(w, sec);
  const path = [...pts.filter((p) => p[0] <= sec).map((p) => [p[1], p[2]]), cur];
  if (path.length < 2) return null;
  return (
    <svg data-qa-ignore width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: 0.8 }}>
      <polyline points={path.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ")} fill="none" stroke={color} strokeWidth={5} strokeDasharray="10 9" strokeLinecap="round" />
    </svg>
  );
};

// ---------- the map stage: map + labels + tokens + strikes, all from game time ----------
const MapStage: React.FC<{ dim?: number; bare?: boolean }> = ({ dim = 0, bare }) => {
  const f = useCurrentFrame();
  const i = React.useContext(SceneIx);
  const wf = useWF();
  const cfg = CFG[i];
  const ks = cfg ? clockKeys(i, wf) : [[0, END]] as [number, number][];
  const sec = cfg ? secAt(ks, f) : END;
  const toks = cfg?.tokens ?? {};
  const names = Object.keys(toks);
  const deathF = (c: string) => {
    const k = KILLS.find(([s, , v]) => v === c && s >= (cfg ? cfg.clock[0][1] : 0) && s <= (cfg ? cfg.clock[cfg.clock.length - 1][1] : 0) && names.includes(v));
    return k ? frameOf(ks, k[0]) : undefined;
  };
  const strikes = KILLS.filter(([s, k, v]) => cfg && s >= cfg.clock[0][1] && s <= cfg.clock[cfg.clock.length - 1][1] && names.includes(k) && names.includes(v));
  const dragonT = DRAGONS.find(([s]) => cfg && s > cfg.clock[0][1] && s <= cfg.clock[cfg.clock.length - 1][1]);
  const baronT = BARONS.find(([s]) => cfg && s > cfg.clock[0][1] && s <= cfg.clock[cfg.clock.length - 1][1]);
  const mapIn = i === 0 ? sp(f, -10, { damping: 14, stiffness: 120, mass: 0.8 }) : 1;
  const nexusF = cfg?.nexus ? frameOf(ks, END) : -1;
  const hits = [...strikes.map(([s]) => frameOf(ks, s)), ...(nexusF > 0 ? [nexusF] : [])];
  const shake = useShake(hits, 7);
  return (
    <div style={{ position: "absolute", inset: 0, translate: shake }}>
      {/* frame + Riot map (Data Dragon map11.png) */}
      <div style={{ position: "absolute", left: MX - 12, top: MY - 12, width: MS + 24, height: MS + 24, borderRadius: 26, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, boxShadow: "0 26px 60px rgba(11,31,58,0.35)", scale: `${interpolate(mapIn, [0, 1], [0.9, 1])}`, opacity: Math.min(1, mapIn * 1.5) }}>
        {/* Riot map in its own colors (kullanıcı 2026-11-02: "harita normal renklerine dön"); dim only under text cards */}
        <div data-qa-ignore style={{ position: "absolute", left: 12, top: 12, width: MS, height: MS, borderRadius: 16, overflow: "hidden" }}>
          <Img src={staticFile("img/map11.png")} style={{ position: "absolute", inset: 0, width: MS, height: MS }} />
        </div>
        <div data-qa-ignore style={{ position: "absolute", left: 12, top: 12, width: MS, height: MS, borderRadius: 16, background: `rgba(11,31,58,${dim})` }} />
      </div>
      {/* pit glows */}
      {dragonT && <Ring at={frameOf(ks, dragonT[0])} x={sx(PIT.dragon[0])} y={sy(PIT.dragon[1])} color={tcol(dragonT[1])} r={190} />}
      {baronT && <Ring at={frameOf(ks, baronT[0])} x={sx(PIT.baron[0])} y={sy(PIT.baron[1])} color={tcol(baronT[1])} r={190} />}
      {/* movement trails */}
      {names.map((c) => <Trail key={`tr${c}`} w={toks[c]} color={tcol(CH[c].team)} sec={sec} />)}
      {/* strikes */}
      {strikes.map(([s, k, v], j) => {
        const at = frameOf(ks, s);
        return <Strike key={`st${j}`} from={posAt(toks[k], s)} to={posAt(toks[v], s)} at={at} color={tcol(CH[k].team)} />;
      })}
      {strikes.map(([s, , v], j) => {
        const p = posAt(toks[v], s);
        return <Ring key={`rg${j}`} at={frameOf(ks, s)} x={sx(p[0])} y={sy(p[1])} color={C.red} r={110} />;
      })}
      {nexusF > 0 && <Ring at={nexusF} x={sx(NEXUS_T1[0])} y={sy(NEXUS_T1[1])} color={C.dk} r={300} />}
      {/* tokens, then their names on top */}
      {names.map((c, j) => {
        const [x, y] = posAt(toks[c], sec);
        return <Token key={c} c={c} x={x} y={y} deadAt={deathF(c)} enter={j * 2 - 4} hot={strikes.some(([s, k]) => k === c && Math.abs(frameOf(ks, s) - f) < 14)} />;
      })}
      {/* fixed places (map scenes only) */}
      {!bare && <>
      <PlaceLabel x={PIT.baron[0]} y={PIT.baron[1]} text="BARON" color={baronT ? tcol(baronT[1]) : undefined} at={baronT ? frameOf(ks, baronT[0]) : -100} />
      <PlaceLabel x={PIT.dragon[0]} y={PIT.dragon[1]} text={cfg?.elder ? "KADİM EJDERHA" : "EJDER"} big={cfg?.elder} color={dragonT ? tcol(dragonT[1]) : undefined} at={dragonT ? frameOf(ks, dragonT[0]) : -100} />
      <PlaceLabel x={70} y={455} text="DK ÜSSÜ" dy={-10} />
      {!cfg?.nexus && <PlaceLabel x={442} y={58} text="T1 ÜSSÜ" dy={-20} />}
      {cfg?.river && <PlaceLabel x={425} y={350} text="NEHİR" />}
      </>}
      {(() => {
        const cur = [...strikes].reverse().find(([s]) => f >= frameOf(ks, s) - 3);
        if (!cur) return null;
        const at = frameOf(ks, cur[0]) - 3;
        return [cur[1], cur[2]].map((c, j) => {
          const [x, y] = posAt(toks[c], sec);
          return <NameTag key={`n${c}${at}`} c={c} x={x} y={y} enter={at} above={j === 1} />;
        });
      })()}
    </div>
  );
};

// ---------- kill feed row under the headline (latest kill / objective of the scene) ----------
const FeedIcon: React.FC<{ c: string; size?: number }> = ({ c, size = 64 }) => (
  <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
    <div data-qa-ignore style={{ position: "absolute", inset: -4, borderRadius: 14, background: tcol(CH[c].team) }} />
    <Img src={staticFile(`img/${c}_ikon.png`)} style={{ position: "absolute", inset: 0, width: size, height: size, borderRadius: 10 }} />
  </div>
);
const Who: React.FC<{ c: string; right?: boolean; small?: boolean }> = ({ c, right, small }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: right ? "flex-end" : "flex-start", lineHeight: 1 }}>
    <div style={cond(small ? 27 : 36, CH[c].team === "DK" ? C.dkDeep : C.t1Deep)}>{CH[c].player.toUpperCase()}</div>
    <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: small ? 15 : 20, color: C.navy, marginTop: 4, whiteSpace: "nowrap" }}>{CH[c].name}</div>
  </div>
);
const KillFeed: React.FC = () => {
  const f = useCurrentFrame();
  const i = React.useContext(SceneIx);
  const wf = useWF();
  const cfg = CFG[i];
  if (!cfg || !cfg.tokens) return null;
  const ks = clockKeys(i, wf);
  const names = Object.keys(cfg.tokens);
  const evs = KILLS.filter(([s, k, v]) => s >= cfg.clock[0][1] && s <= cfg.clock[cfg.clock.length - 1][1] && names.includes(k) && names.includes(v)).map(([s, k, v]) => ({ at: frameOf(ks, s), k, v }));
  const shown = evs.filter((e) => f >= e.at - 3).slice(-2);
  if (!shown.length) return null;
  const s = sp(f, shown[0].at - 3, { damping: 13, stiffness: 220, mass: 0.6 });
  const two = shown.length === 2;
  return (
    <div style={{ position: "absolute", left: 60, width: 790, top: 392, height: 84, ...glass, borderRadius: 20, display: "flex", alignItems: "center", gap: 12, padding: "0 14px", opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * -60}px 0px` }}>
      {shown.map((e, j) => {
        const pop = sp(f, e.at - 3, { damping: 12, stiffness: 220, mass: 0.6 });
        const col = tcol(CH[e.k].team);
        return (
          <React.Fragment key={j}>
            {j === 1 && <div data-qa-ignore style={{ width: 3, height: 56, background: "rgba(11,31,58,0.18)", borderRadius: 2 }} />}
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: two ? 8 : 16, opacity: Math.min(1, pop * 1.5), scale: `${interpolate(pop, [0, 1], [0.85, 1])}` }}>
              <FeedIcon c={e.k} size={two ? 52 : 64} />
              <Who c={e.k} small={two} />
              <svg width={two ? 34 : 70} height={40} viewBox="0 0 70 40" style={{ flexShrink: 0, margin: "0 auto" }}>
                <path d="M4 20H56" stroke={col} strokeWidth={8} strokeLinecap="round" />
                <path d="M44 6L62 20L44 34" stroke={col} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
              <Who c={e.v} right small={two} />
              <FeedIcon c={e.v} size={two ? 52 : 64} />
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ---------- bottom score strip: logos, kills, dragons/Barons, clock, gold difference ----------
const Strip: React.FC = () => {
  const f = useCurrentFrame();
  const sec = gameSecAt(f);
  const i = sceneAt(f);
  const enter = spring({ frame: f + 6, fps: FPS, config: { damping: 14, stiffness: 140 } });
  const g = goldAt(sec);
  const lead = Math.abs(g);
  const w = Math.min(1, lead / 5000) * 180;
  const side: Team = g > 0 ? "DK" : "T1";
  const kd = killsAt("DK", sec), kt = killsAt("T1", sec);
  const obj = (t: Team) => `EJDER ${count(DRAGONS, sec, (x) => x === t)} · BARON ${count(BARONS, sec, (x) => x === t)}`;
  if (i >= 10) return null;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 1338, height: 112, ...glass, borderRadius: 24, opacity: Math.min(1, enter * 1.4), translate: `0px ${(1 - enter) * 60}px` }}>
      <div style={{ position: "absolute", left: 14, top: 16 }}><Tile t="DK" size={80} /></div>
      <div style={{ position: "absolute", left: 104, top: 4, width: 176, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={cond(54, C.dkDeep)}>{kd}</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 14, color: C.navy, whiteSpace: "nowrap", marginTop: 3 }}>{obj("DK")}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 16, color: C.dkDeep, whiteSpace: "nowrap", marginTop: 3, fontVariantNumeric: "tabular-nums" }}>{fmtBin(totalAt("DK", sec))}</div>
      </div>
      <div style={{ position: "absolute", right: 104, top: 4, width: 176, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={cond(54, C.t1Deep)}>{kt}</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 14, color: C.navy, whiteSpace: "nowrap", marginTop: 3 }}>{obj("T1")}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 16, color: C.t1Deep, whiteSpace: "nowrap", marginTop: 3, fontVariantNumeric: "tabular-nums" }}>{fmtBin(totalAt("T1", sec))}</div>
      </div>
      <div style={{ position: "absolute", right: 14, top: 16 }}><Tile t="T1" size={80} /></div>
      {/* clock */}
      <div style={{ position: "absolute", left: 500 - 75, width: 150, top: 8, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "2px 16px", borderRadius: 10, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 34, letterSpacing: 1, fontVariantNumeric: "tabular-nums" }}>{fmtClock(sec)}</div>
      </div>
      {/* gold difference bar: grows toward the leading team's side */}
      <div data-qa-ignore style={{ position: "absolute", left: 500 - 190, width: 380, top: 58, height: 14, borderRadius: 7, background: "rgba(11,31,58,0.14)" }} />
      <div data-qa-ignore style={{ position: "absolute", top: 58, height: 14, borderRadius: 7, background: tcol(side), ...(side === "DK" ? { left: 500 - w } : { left: 500 }), width: w }} />
      <div data-qa-ignore style={{ position: "absolute", left: 498, top: 52, width: 4, height: 26, background: C.navy, borderRadius: 2 }} />
      <div style={{ position: "absolute", left: 310, width: 380, top: 76, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 18, color: side === "DK" ? C.dkDeep : C.t1Deep, whiteSpace: "nowrap" }}>{lead < 50 ? "ALTIN EŞİT" : `${side} +${lead.toLocaleString("tr-TR")} ALTIN`}</div>
      </div>
    </div>
  );
};

// ---------- scenes (one per narration line, metin.txt order) ----------

// 0 · hook: gold-difference graph over the dimmed map, T1 ahead for 40 minutes, flips at the Elder fight
const GoldGraph: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const ks = clockKeys(0, wf);
  const sec = secAt(ks, f);
  const L = 175, R = 905, MID = 900, H = 230; // screen px: x range, zero line y, half height
  const X = (m: number) => L + (m / 41.52) * (R - L);
  const Y = (g: number) => MID + (g / 5000) * H; // T1 lead (negative g) goes up
  const pts = GOLD.map((g, m) => [m === 42 ? 41.52 : m, g] as [number, number]).filter(([m]) => m * 60 <= sec + 0.5);
  const flip = frameOf(ks, 2441);
  const card = sp(f, -8, { damping: 14, stiffness: 150, mass: 0.7 });
  return (
    <>
      <div style={{ position: "absolute", left: L - 45, width: R - L + 90, top: MID - H - 70, height: 2 * H + 140, ...glass, background: "rgba(255,255,255,0.86)", opacity: Math.min(1, card * 1.5), scale: `${interpolate(card, [0, 1], [0.92, 1])}` }}>
        <div style={{ position: "absolute", left: 30, top: 16, ...cond(30, C.t1Deep) }}>T1 ÖNDE ▲</div>
        <div style={{ position: "absolute", left: 30, bottom: 16, ...cond(30, C.dkDeep) }}>DK ÖNDE ▼</div>
        <div style={{ position: "absolute", right: 30, top: 16, fontFamily: SANS, fontWeight: 800, fontSize: 22, color: C.navy }}>ALTIN FARKI</div>
      </div>
      <svg data-qa-ignore width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: Math.min(1, card * 1.5) }}>
        <line x1={L} x2={R} y1={MID} y2={MID} stroke={C.navy} strokeOpacity={0.35} strokeWidth={3} />
        {[10, 20, 30, 40].map((m) => (
          <g key={m}>
            <line x1={X(m)} x2={X(m)} y1={MID - H} y2={MID + H} stroke={C.navy} strokeOpacity={0.12} strokeWidth={2} />
            <text x={X(m)} y={MID + H + 34} textAnchor="middle" fontFamily={COND} fontStyle="italic" fontWeight={800} fontSize={26} fill={C.navy}>{m}. DK</text>
          </g>
        ))}
        {pts.length > 1 && (
          <>
            <polygon points={`${X(0)},${MID} ${pts.map(([m, g]) => `${X(m)},${Y(g)}`).join(" ")} ${X(pts[pts.length - 1][0])},${MID}`} fill={C.t1} fillOpacity={0.18} />
            <polyline points={pts.map(([m, g]) => `${X(m)},${Y(g)}`).join(" ")} fill="none" stroke={pts[pts.length - 1][1] > 0 ? C.dk : C.t1} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
          </>
        )}
      </svg>
      <Ring at={flip} x={X(40.7)} y={MID} color={C.dk} r={170} />
      <Stamp text="TEK SAVAŞ" color={C.dk} at={flip + 2} size={54} rot={-6} solid style={{ left: 600, top: MID + 70 }} />
    </>
  );
};
const S0: React.FC = () => {
  const wf = useWF();
  return (
    <AbsoluteFill>
      <MapStage dim={0.45} bare />
      <GoldGraph />
      <KHead top={300} toks={[{ t: "T1", at: -8, hi: C.t1 }, { t: "40 DAKİKA ÖNDE", at: -6 }, { t: "AMA…", w: 7, c: C.dkDeep }]} />
      <Flash at={wf(10)} max={0.3} />
    </AbsoluteFill>
  );
};

// 1 · context: Swiss round 2, 24 October, T1 vs Dplus KIA, Bo1
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const hit = wf(5);
  const a = sp(f, hit - 4, { damping: 12, stiffness: 160, mass: 0.7 });
  const shake = useShake([hit + 4], 12);
  return (
    <AbsoluteFill>
      <MapStage dim={0.4} bare />
      <KHead top={300} toks={[{ t: "İSVİÇRE", w: 0 }, { t: "2. TUR", w: 0, hi: C.navy }, { t: "25 EKİM", w: 2, c: C.goldDeep }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, height: 330, translate: shake }}>
        <div style={{ position: "absolute", left: 130, top: 0, translate: `${(1 - a) * -120}px 0px`, opacity: Math.min(1, a * 1.5), display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Tile t="T1" size={250} shine={hit + 4} />
          <Pill bg={C.t1} size={30}>KIRMIZI TARAF</Pill>
        </div>
        <div style={{ position: "absolute", right: 130, top: 0, translate: `${(1 - a) * 120}px 0px`, opacity: Math.min(1, a * 1.5), display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Tile t="DK" size={250} shine={hit + 6} />
          <Pill bg={C.dk} size={30}>MAVİ TARAF</Pill>
        </div>
        <div style={{ position: "absolute", left: 540 - 70, top: 80, width: 140, height: 100, display: "flex", alignItems: "center", justifyContent: "center", ...cond(90, "#fff"), textShadow: "0 6px 18px rgba(0,0,0,0.6)", scale: `${pulse(f, hit + 4, 0.3)}`, opacity: a }}>VS</div>
      </div>
      <Ring at={hit + 4} x={540} y={830} color="#fff" r={420} />
      <Stamp text="TEK MAÇ" color={C.navy} at={wf(9)} size={62} rot={-4} solid style={{ left: 390, top: 1110 }} />
    </AbsoluteFill>
  );
};

// generic map scene with a headline
const MapScene: React.FC<{ toks: Tok[]; children?: React.ReactNode }> = ({ toks, children }) => (
  <AbsoluteFill>
    <MapStage />
    <KHead top={300} toks={toks} />
    <KillFeed />
    {children}
  </AbsoluteFill>
);

const S2: React.FC = () => <MapScene toks={[{ t: "3. DAKİKA", w: 0, hi: C.navy }, { t: "İLK KAN", w: 2, c: C.t1Deep }]} />;
const S3: React.FC = () => <MapScene toks={[{ t: "T1", w: 3, hi: C.t1 }, { t: "ALTA YÜKLENİYOR", w: 4 }]} />;
const S4: React.FC = () => <MapScene toks={[{ t: "ONER", w: 1, hi: C.t1 }, { t: "ORTAYA DALIYOR", w: 2 }]} />;
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "BARON", w: 6, hi: C.t1 }, { t: "T1'İN", w: 6, c: C.t1Deep }]}>
      <div style={{ position: "absolute", left: 600, top: 1210, opacity: 1 }}>
        {f >= wf(8) && <Pill bg={C.t1} size={36}><span>T1 +<Count to={4727} at={wf(9)} dur={12} fmt={(n) => n.toLocaleString("tr-TR")} /> ALTIN</span></Pill>}
      </div>
    </MapScene>
  );
};
const S6: React.FC = () => <MapScene toks={[{ t: "DK", w: 1, hi: C.dk }, { t: "PES ETMİYOR", w: 2 }]} />;
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "BARON DK'NİN", w: 3, c: C.dkDeep }, { t: "RUH T1'İN", w: 11, hi: C.t1 }]}>
      {f >= wf(11) && (
        <div style={{ position: "absolute", left: sx(PIT.dragon[0]) - 300, width: 600, top: sy(PIT.dragon[1]) + 130, display: "flex", justifyContent: "center", scale: `${sp(f, wf(11))}` }}>
          <Pill bg={C.t1} size={36}>4. EJDER · EJDER RUHU T1'İN</Pill>
        </div>
      )}
    </MapScene>
  );
};
const S8: React.FC = () => {
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "40. DK", w: 0, hi: C.navy }, { t: "KADİM EJDERHA", w: 8, c: C.dkDeep }]}>
      <Stamp text="ACE · 18 SN" color={C.dk} at={wf(20)} size={90} rot={-6} solid style={{ left: 470, top: 1190 }} />
      <Flash at={wf(20)} max={0.3} />
    </MapScene>
  );
};
const S9: React.FC = () => {
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "DK", w: 0, hi: C.dk }, { t: "ÜSSE YÜRÜYOR", w: 2 }]}>
      <PlaceLabel x={405} y={168} text="T1 NEXUS" color={C.dk} at={wf(10)} big />
      <Stamp text="DK KAZANDI" color={C.dk} at={wf(10) + 4} size={84} rot={-5} solid style={{ left: 300, top: 1180 }} />
      <Flash at={wf(10)} max={0.35} />
    </MapScene>
  );
};

// 10 · T1 still made the quarterfinals + question
const S10: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const card = sp(f, 0);
  const q = sp(f, wf(6) - 3);
  return (
    <AbsoluteFill>
      <MapStage dim={0.55} bare />
      <div style={{ position: "absolute", left: 200, width: 680, top: 540, height: 280, ...glass, display: "flex", alignItems: "center", justifyContent: "center", gap: 40, padding: "0 30px", opacity: Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 60}px` }}>
        <Tile t="T1" size={200} shine={6} />
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={cond(64, C.t1Deep)}>T1 · 3-1</div>
          <Pill bg={C.green} size={36}>ÇEYREK FİNALDE</Pill>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 880, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: Math.min(1, q * 1.5), scale: `${interpolate(q, [0, 1], [0.85, 1])}` }}>
        <div style={{ ...cond(104, "#fff"), padding: "6px 30px", borderRadius: 20, background: C.navy, boxShadow: "0 18px 40px rgba(11,31,58,0.35)" }}>NEREDE KAYBETTİ?</div>
        {f >= wf(11) && <Pill bg={C.red} size={44} style={{ scale: `${sp(f, wf(11))}` }}>YORUMLARA YAZ</Pill>}
      </div>
    </AbsoluteFill>
  );
};

// 11 · follow + result card
const S11: React.FC = () => {
  const f = useCurrentFrame();
  const btn = sp(f, 2, { damping: 9, stiffness: 200, mass: 0.6 });
  const card = sp(f, 8);
  const sh = interpolate(f, [12, 34], [-300, 1300], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 140, width: 800, top: 420, height: 170, borderRadius: 85, overflow: "hidden", background: `linear-gradient(120deg, ${C.red}, #F25B3A)`, border: "6px solid #fff", boxShadow: "0 22px 46px rgba(224,50,43,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, scale: `${interpolate(btn, [0, 1], [0.3, 1]) * (1 + 0.03 * Math.sin(f / 4))}` }}>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 130, color: "#fff", lineHeight: 1, marginTop: -8 }}>+</div>
        <div style={cond(120, "#fff")}>TAKİP ET</div>
        <div data-qa-ignore style={{ position: "absolute", top: -60, height: 300, width: 120, left: sh, rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))" }} />
      </div>
      <div style={{ position: "absolute", left: 120, width: 840, top: 640, height: 330, ...glass, padding: "22px 40px", opacity: Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 60}px` }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
          <Pill bg={C.navy} color={C.goldSoft} size={30}>İSVİÇRE · 2. TUR · 41:31</Pill>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "0 20px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="DK" size={150} />
            <Pill bg={C.green} size={26}>KAZANDI</Pill>
          </div>
          <div style={{ ...cond(120), marginTop: 20 }}>10-8</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="T1" size={150} />
            <Pill bg={C.red} size={26}>KAYBETTİ</Pill>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];
const BAR = ["DK – T1", "DK – T1", "ERKEN OYUN", "ERKEN OYUN", "ERKEN OYUN", "BARON", "ORTA OYUN", "BARON · RUH", "KADİM EJDERHA", "SONUÇ", "ÇEYREK FİNAL", "DK 1-0 T1"];
const ACCENT = [C.t1, C.navy, C.t1, C.t1, C.t1, C.t1, C.dk, C.dk, C.dk, C.dk, C.green, C.red];

// ---------- mascot: small, in the headline row, never on the map ----------
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string][] };
const MASCOT: MK[] = [
  { pose: "sc_duruyor", x: 890, y: 286, size: 160, react: [[10, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160 },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true },
  { pose: "sc_sasirma", x: 890, y: 286, size: 160 },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160, react: [[6, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160, react: [[7, "sc_sasirma"]] },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160, react: [[16, "sc_sasirma"]] },
  { pose: "sc_gulme", x: 890, y: 286, size: 160 },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true },
  { pose: "sc_selam", x: 330, y: 1020, size: 420 },
];
const Mascot: React.FC = () => {
  const f = useCurrentFrame();
  const i = sceneAt(f);
  const m = MASCOT[i];
  const local = f - sceneStart(i);
  let pose = m.pose, since = -100;
  for (const [w, p] of m.react ?? []) {
    const at = absWord(i, w) - sceneStart(i);
    if (local >= at) { pose = p; since = at; }
  }
  const moved = i > 0 && (MASCOT[i - 1].x !== m.x || MASCOT[i - 1].size !== m.size);
  const enter = moved || i === 0 ? spring({ frame: local - (i === 0 ? -14 : 3), fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.7 } }) : 1;
  const pp = interpolate(local - since, [0, 3, 10], [0, 1, 0], clamp);
  const bob = Math.sin(f / 9) * 4;
  return (
    <Img
      data-qa-gorsel
      src={staticFile(`maskot/${pose}.png`)}
      style={{
        position: "absolute", left: m.x, top: m.y + (1 - enter) * 200 + bob, width: m.size, height: m.size,
        opacity: Math.min(1, enter * 2), transformOrigin: "50% 100%",
        scale: `${(m.flip ? -1 : 1) * (1 + 0.07 * pp)} ${1 - 0.05 * pp + 0.012 * Math.sin(f / 7)}`,
        filter: `drop-shadow(0 12px 16px rgba(11,31,58,0.32)) drop-shadow(0 0 12px ${ACCENT[i]}77)`,
      }}
    />
  );
};

// whip wipe only into the non-map ending (question, follow) — map scenes flow into each other on game time
const Wipes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {[1, 10].map((k) => {
        const B = sceneStart(k);
        if (f < B - 8 || f > B + 8) return null;
        const x = interpolate(f, [B - 8, B + 8], [-2895, 1365], clamp);
        const col = ACCENT[k];
        return (
          <div key={k} data-qa-ignore style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, height: 1920, left: x, width: 2600, transform: "skewX(-16deg)", background: `linear-gradient(90deg, ${col}, ${col} 70%, ${C.gold})` }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x + 2600, width: 70, transform: "skewX(-16deg)", background: "#fff" }} />
          </div>
        );
      })}
    </>
  );
};

const TopBar: React.FC = () => {
  const f = useCurrentFrame();
  const i = sceneAt(f);
  let first = i;
  while (first > 0 && BAR[first - 1] === BAR[i]) first--;
  const changeAt = first === 0 ? -12 : sceneStart(first);
  const s = spring({ frame: f - changeAt, fps: FPS, config: { damping: 14, stiffness: 160 } });
  const prog = f / SHORT_FRAMES;
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 60, top: 206, height: 58, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ padding: "6px 20px", borderRadius: 12, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 36, letterSpacing: 2 }}>WORLDS 2026</div>
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "rgba(255,255,255,0.9)", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>İSVİÇRE · 2. TUR</div>
        <div style={{ marginLeft: "auto", padding: "6px 20px", borderRadius: 12, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5, whiteSpace: "nowrap", opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * -20}px` }}>{BAR[i]}</div>
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(11,31,58,0.14)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${C.t1}, ${C.dk})` }} />
      </div>
    </>
  );
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg data-qa-ignore width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.07, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 9} stitchTiles="stitch" /></filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  );
};

// ---------- sound effects: pop per objective, quiet under the voice ----------
// kanal.json recete.sfx (kullanıcı 2026-11-03): effects never bury the voice; no marker/"kalem" sound in map videos
const SFX_GAIN = 0.7;
const talkingAt = (f: number) => lines.some((L) => f / FPS >= L.start - 0.1 && f / FPS <= L.end + 0.1);
const sfxList = (): [number, string, number][] => {
  const out: [number, string, number][] = [];
  out.push([sceneStart(1) - 6, "gecis", 0.45], [sceneStart(10) - 6, "gecis", 0.45], [sceneStart(11) + 2, "pop", 0.4]);
  out.push([absWord(0, 10), "vurgu", 0.45]);
  for (let i = 2; i <= 9; i++) {
    const cfg = CFG[i]!;
    const wf = (w: number) => absWord(i, w) - sceneStart(i);
    const ks = clockKeys(i, wf);
    const s0 = cfg.clock[0][1], s1 = cfg.clock[cfg.clock.length - 1][1];
    const names = Object.keys(cfg.tokens ?? {});
    for (const [s] of [...DRAGONS, ...BARONS]) if (s > s0 && s <= s1) out.push([sceneStart(i) + frameOf(ks, s), "ding", 0.4]);
  }
  out.push([absWord(8, 20), "vurgu", 0.5], [absWord(9, 10), "vurgu", 0.5]);
  return out.map(([at, name, vol]) => [at, name, talkingAt(at) ? vol * 0.5 : vol]);
};
// ElevenLabs arena cheer on the ace (library effect, no new credits): 0.04 while talking, 0.06 in gaps
const ARENA_AT = () => absWord(8, 17);
const arenaVol = (f: number) =>
  (talkingAt(ARENA_AT() + f) ? 0.04 : 0.06) * interpolate(f, [0, 4.5, 4.5 + 75, 4.5 + 75 + 48], [0, 1, 1, 0], clamp);

export const Short: React.FC = () => (
  <AbsoluteFill style={{ background: "#DCE4EF", fontFamily: SANS }}>
    <Bg />
    {SCENES.map((Scene, i) => (
      <Sequence key={i} name={`S${i}`} from={sceneStart(i)} durationInFrames={Math.max(1, sceneEnd(i) - sceneStart(i))}>
        <SceneIx.Provider value={i}>
          <Scene />
        </SceneIx.Provider>
      </Sequence>
    ))}
    <Strip />
    <Mascot />
    <Wipes />
    <TopBar />
    <Grain />
    {HAS_COVER && (
      <Sequence from={0} durationInFrames={4}>
        <Img src={staticFile("kapak.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      </Sequence>
    )}
    <Audio src={staticFile("voice.mp3")} />
    <Audio src={staticFile("muzik.mp3")} volume={musicVol} />
    <Sequence from={ARENA_AT()} durationInFrames={130} layout="none">
      <Audio src={staticFile("sfx/elevenlabs_arena_coskusu_1.mp3")} volume={arenaVol} />
    </Sequence>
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
