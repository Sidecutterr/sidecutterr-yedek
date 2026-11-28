import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, lineStart, SHORT_FRAMES } from "./data";

// Sidecutterr · "harita simülasyonu": Worlds 2026 yarı final (Allen, TR 8 Kas 01:00), Gen.G 3-0 IG. Haritada 3. oyun (gol.gg 83715, 40:08).
// IG = blue side, Gen.G = red side. Everything on the map runs on GAME TIME; kill spots = gol.gg minimap points, pits fixed, other moves approximate.
// No word about T1/BLG. Nothing important below y 1450.

const HAS_COVER = true; // cover = first 4 frames (public/img/kapak.jpg)
const COVER_FRAMES = 4;

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0B1F3A", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  gen: "#C9971F", genDeep: "#7C5A0F", ig: "#1E9BD7", igDeep: "#0E5F8C", red: "#E0322B", green: "#1F9E55",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LOGO: Record<string, string> = { GEN: "geng.svg", IG: "ig.png" };

// ---------- timing ----------
const N = 11;
const SCENE_DELAY: Record<number, number> = {};
// a scene never starts before the previous line has ended (G37): sahne başı = önceki satır sonu + 1 + 3 kare (wipe scenes)
const WIPE_AT = [1, 2, 7, 8, 9, 10];

const sceneStart = (i: number) => (i === 0 ? 0 : Math.max(lineStart(i), Math.ceil(lines[i - 1].end * FPS) + 1 + (WIPE_AT.includes(i) ? 3 : 0)) + (SCENE_DELAY[i] ?? 0));
const sceneEnd = (i: number) => (i + 1 < N ? sceneStart(i + 1) : SHORT_FRAMES);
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

// ---------- match data (gol.gg 83715; IG = blue side, Gen.G = red side) ----------
type Team = "IG" | "GEN";
const CH: Record<string, { team: Team; player: string; name: string }> = {
  Gnar: { team: "IG", player: "TheShy", name: "Gnar" },
  Naafiri: { team: "IG", player: "Wei", name: "Naafiri" },
  Locke: { team: "IG", player: "Rookie", name: "Locke" },
  Ezreal: { team: "IG", player: "JiaQi", name: "Ezreal" },
  Alistar: { team: "IG", player: "Meiko", name: "Alistar" },
  Camille: { team: "GEN", player: "Kiin", name: "Camille" },
  Wukong: { team: "GEN", player: "Canyon", name: "Wukong" },
  Taliyah: { team: "GEN", player: "Chovy", name: "Taliyah" },
  Yunara: { team: "GEN", player: "Ruler", name: "Yunara" },
  Nautilus: { team: "GEN", player: "Duro", name: "Nautilus" },
  Camille2: { team: "GEN", player: "Kiin", name: "Camille" },
  Nautilus2: { team: "GEN", player: "Duro", name: "Nautilus" },
};
// every kill: [game second, killer champ, victim champ] (gol.gg page-timeline, all 34: IG 18, Gen.G 16)
const KILLS: [number, string, string][] = [
  [684, "Locke", "Camille"], [686, "Locke", "Nautilus"], [888, "Locke", "Wukong"], [979, "Gnar", "Taliyah"], [994, "Locke", "Camille2"], [1001, "Naafiri", "Nautilus2"],
  [1095, "Locke", "Nautilus"], [1097, "Taliyah", "Gnar"], [1143, "Yunara", "Alistar"], [1149, "Locke", "Yunara"], [1150, "Camille", "Locke"], [1156, "Ezreal", "Nautilus"],
  [1158, "Gnar", "Taliyah"], [1360, "Camille", "Gnar"], [1367, "Wukong", "Alistar"], [1381, "Locke", "Yunara"], [1550, "Taliyah", "Ezreal"], [1553, "Locke", "Taliyah"],
  [1564, "Locke", "Camille"], [1821, "Yunara", "Alistar"], [1826, "Yunara", "Ezreal"], [1834, "Yunara", "Naafiri"], [1867, "Yunara", "Gnar"], [2003, "Locke", "Yunara"],
  [2005, "Ezreal", "Nautilus"], [2011, "Ezreal", "Wukong"], [2155, "Taliyah", "Naafiri"], [2156, "Gnar", "Nautilus"], [2162, "Wukong", "Alistar"], [2163, "Locke", "Wukong"],
  [2351, "Yunara", "Ezreal"], [2354, "Camille", "Gnar"], [2358, "Camille", "Alistar"], [2403, "Yunara", "Locke"],
];
// 7:34 IG, 12:59 IG, 18:57 GEN, 24:19 IG, 30:18 GEN (Canyon steals the soul-point dragon), 35:53 IG (soul)
const DRAGONS: [number, Team][] = [[454, "IG"], [779, "IG"], [1137, "GEN"], [1459, "IG"], [1818, "GEN"], [2153, "IG"]];
const BARONS: [number, Team][] = [[1870, "GEN"]];
// team gold difference IG − GEN per minute (gol.gg golddatas); last entry = end of game 40:08
const GOLD = [0, -40, -18, -135, 169, 266, 313, 538, 209, 272, 469, 603, 1287, 2085, 2347, 2641, 2772, 4140, 4335, 3476, 3366, 3737, 3976, 2589, 3062, 2405, 2067, 2609, 2932, 2995, 2848, 123, -2195, -2891, -1696, -1565, -2091, -1735, -1328, -1872, -5694, -6489];
const TOTAL: Record<Team, number[]> = {
  IG: [2500, 2510, 3923, 5347, 7061, 8556, 10060, 11668, 13034, 14589, 16481, 17994, 20796, 23181, 25214, 27282, 29247, 32246, 34149, 35357, 38208, 40280, 41952, 43100, 45187, 46659, 48664, 50630, 52302, 53663, 54764, 55924, 57098, 59180, 62721, 64396, 65512, 67679, 69696, 70793, 71601, 71690],
  GEN: [2500, 2550, 3941, 5482, 6892, 8290, 9747, 11130, 12825, 14317, 16012, 17391, 19509, 21096, 22867, 24641, 26475, 28106, 29814, 31881, 34842, 36543, 37976, 40511, 42125, 44254, 46597, 48021, 49370, 50668, 51916, 55801, 59293, 62071, 64417, 65961, 67603, 69414, 71024, 72665, 77295, 78179],
};
const END = 2408;
const LAST = GOLD.length - 1; // index of the end-of-game entry (41 = 40:08)
const minIx = (sec: number) => (sec >= END ? LAST : Math.min(LAST - 1, Math.floor(sec / 60)));
// smooth between gol.gg minute points (minute m at 60·m s, last point at END); exact gol.gg value on every full minute
const lerpMin = (arr: number[], sec: number) => {
  if (sec >= END) return arr[LAST];
  const m = minIx(sec), t1 = m + 1 <= LAST - 1 ? 60 * (m + 1) : END, j = m + 1 <= LAST - 1 ? m + 1 : LAST;
  return Math.round(arr[m] + (arr[j] - arr[m]) * Math.max(0, Math.min(1, (sec - 60 * m) / (t1 - 60 * m))));
};
const goldAt = (sec: number) => lerpMin(GOLD, Math.floor(sec));
const totalAt = (t: Team, sec: number) => lerpMin(TOTAL[t], Math.floor(sec));
const fmtBin = (n: number) => `${(n / 1000).toLocaleString("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} BİN ALTIN`;
const count = <T,>(arr: [number, T, ...unknown[]][], sec: number, pred: (x: T) => boolean) => arr.filter((e) => e[0] <= sec && pred(e[1])).length;
const killsAt = (team: Team, sec: number) => KILLS.filter(([s, k]) => s <= sec && CH[k].team === team).length;
const fmtClock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

// ---------- map geometry: Data Dragon map11.png is 512×512; screen square MS at (MX, MY) ----------
const MX = 122, MY = 488, MS = 836;
const PAD = 22; // map image inset inside the frame: corner fountain circles stay whole
const K = (MS - 2 * PAD) / 512;
const sx = (x: number) => MX + PAD + x * K;
const sy = (y: number) => MY + PAD + y * K;
const PIT = { baron: [165, 150] as [number, number], dragon: [345, 362] as [number, number] };
const NEXUS_IG: [number, number] = [80, 432];

// ---------- per-scene game script ----------
// clock: [word index (or "end"), game second] keys; tokens: champ -> waypoints [game second, x, y] (map px)
// places: buildings lit in the destroying team's colour at that game second (tower spots approximate)
// hideAfter: champ -> game second after which its token leaves the map (dead earlier / scene jumps minutes ahead)
type Way = [number, number, number][];
type Place = { x: number; y: number; text: string; team: Team; sec: number; dy?: number };
type SceneCfg = { killFrom?: number; clock: [number | "end" | "start", number][]; tokens?: Record<string, Way>; places?: Place[]; nexus?: boolean; killTo?: number; hidePits?: boolean; hideAfter?: Record<string, number>; hideBefore?: Record<string, number>; feedTo?: number; feedBack?: number; feedExtra?: number[]; noTrail?: boolean; noNames?: boolean };
// kills drawn in a scene (strike line, death cross, kill feed): inside the clock range and not after killTo
const killWin = (cfg: SceneCfg) => [cfg.killFrom ?? cfg.clock[0][1], Math.min(cfg.killTo ?? Infinity, cfg.clock[cfg.clock.length - 1][1])];
const T = (...w: Way) => w;

const CFG: (SceneCfg | null)[] = [
  null, null,
  // 2 · clock runs up to 18:00 (no located event narrated: map steps back, gold card takes the stage; gold card counts to +4.335)
  // 2 · 11:24 Rookie -> Kiin (148,32), 11:26 -> Duro (154,54), 14:48 -> Canyon (412,266), 16:19 TheShy -> Chovy (354,427), 16:34 Rookie -> Kiin (483,353), 16:41 Wei -> Duro (425,294): 6-0
  {
    clock: [[0, 680], [2, 690], [4, 900], [6, 1003], [7, 1080], ["end", 1080]], killFrom: 683, killTo: 1002, hidePits: true, noNames: true, noTrail: true,
    hideAfter: { Camille: 800, Nautilus: 800, Wukong: 950, Taliyah: 985, Gnar: 1000, Camille2: 1060 },
    hideBefore: { Wukong: 800, Gnar: 930, Taliyah: 930, Camille2: 980, Nautilus2: 990, Naafiri: 990 },
    tokens: {
      Locke: T([680, 130, 34], [684, 140, 34], [686, 146, 48], [870, 395, 262], [888, 402, 264], [975, 470, 345], [994, 474, 350]),
      Camille: T([680, 160, 26], [684, 148, 32]),
      Nautilus: T([680, 168, 58], [686, 154, 54]),
      Wukong: T([870, 430, 262], [888, 412, 266]),
      Gnar: T([960, 340, 415], [979, 342, 420]),
      Taliyah: T([960, 366, 438], [979, 354, 427]),
      Camille2: T([985, 492, 340], [994, 483, 353]),
      Nautilus2: T([990, 435, 284], [1001, 425, 294]),
      Naafiri: T([990, 408, 300], [1001, 416, 296]),
    },
  },
  // 3 · 30:00 IG +2.848, walks to the dragon (approximate)
  {
    clock: [[0, 1790], [1, 1800], ["end", 1800]], hidePits: false,
    tokens: {
      Alistar: T([1790, 250, 320], [1800, 322, 346]),
      Ezreal: T([1790, 255, 345], [1800, 352, 335]),
      Locke: T([1790, 240, 300], [1800, 318, 322]),
      Gnar: T([1790, 190, 232], [1800, 208, 234]),
      Naafiri: T([1790, 282, 300], [1800, 345, 318]),
    },
  },
  // 4 · 30:18 Canyon steals the soul-point dragon (gol.gg; Inven / Sports Khan: IG started it, Wukong stole)
  {
    clock: [[0, 1808], [5, 1817], ["end", 1818.4]], hidePits: true, noTrail: false, killTo: 1818.2,
    tokens: {
      Alistar: T([1808, 322, 346]),
      Ezreal: T([1808, 352, 335]),
      Locke: T([1808, 318, 322]),
      Gnar: T([1808, 208, 234]),
      Naafiri: T([1808, 345, 318]),
      Wukong: T([1808, 424, 414], [1812, 396, 394], [1818, 345, 362]),
    },
  },
  // 5 · 30:21 Ruler -> Meiko (342,299), 30:26 -> JiaQi (357,351), 30:34 -> Wei (261,338), 31:07 -> TheShy (182,184): 46 s, 4 kills; 31:10 Baron; 32:00 IG −2.195
  {
    clock: [[0, 1819], [2, 1826], [4, 1834], [5, 1867], [6, 1870], [9, 1890], [11, 1920], ["end", 1920]],
    killFrom: 1820, killTo: 1868, noNames: true, noTrail: true, hidePits: true,
    hideAfter: { Alistar: 1885, Ezreal: 1885, Naafiri: 1885 },
    tokens: {
      Alistar: T([1819, 342, 299]),
      Ezreal: T([1819, 352, 340], [1826, 357, 351]),
      Naafiri: T([1819, 300, 330], [1834, 261, 338]),
      Locke: T([1819, 322, 372], [1860, 270, 410]),
      Gnar: T([1819, 208, 234], [1867, 182, 184]),
      Yunara: T([1819, 322, 284], [1826, 344, 322], [1834, 292, 330], [1860, 216, 214], [1867, 212, 200]),
      Wukong: T([1819, 345, 362], [1860, 202, 176], [1870, 170, 156]),
      Camille: T([1819, 372, 300], [1840, 244, 252], [1867, 196, 170]),
      Taliyah: T([1819, 300, 298], [1867, 226, 178]),
      Nautilus: T([1819, 330, 318], [1867, 212, 190]),
    },
  },
  // 6 · 35:53 IG dragon soul (Wei); 39:11 Nautilus hook -> Ruler -> JiaQi (260,231), 39:14 Kiin -> TheShy (253,210), 39:18 Kiin -> Meiko (273,276); 40:08 nexus
  {
    clock: [[0, 2145], [3, 2153], [5, 2348], [9, 2351], [11, 2354], [13, 2358], [15, 2402], [16, END], ["end", END]],
    killFrom: 2350, killTo: 2359, noNames: true, noTrail: true, hidePits: true, nexus: true,
    hideAfter: { Naafiri: 2200 },
    hideBefore: { Ezreal: 2340, Gnar: 2340, Alistar: 2340, Yunara: 2340, Camille: 2340, Nautilus: 2340, Wukong: 2340, Taliyah: 2340 },
    tokens: {
      Naafiri: T([2145, 318, 346], [2153, 345, 362]),
      Ezreal: T([2340, 264, 240], [2351, 260, 231]),
      Gnar: T([2340, 250, 204], [2354, 253, 210]),
      Alistar: T([2340, 282, 268], [2358, 273, 276]),
      Yunara: T([2340, 214, 296], [2351, 248, 268], [2358, 262, 262], [2402, 130, 392], [END, 108, 408]),
      Camille: T([2340, 318, 254], [2354, 278, 226], [2358, 288, 250], [2402, 150, 376], [END, 128, 392]),
      Nautilus: T([2340, 292, 288], [2351, 284, 264], [2402, 118, 372], [END, 96, 386]),
      Wukong: T([2340, 330, 226], [2402, 142, 420], [END, 120, 430]),
      Taliyah: T([2340, 348, 280], [2402, 168, 404], [END, 146, 418]),
    },
  },
  null, null, null, null,
];

// frames (scene-local) <-> game seconds
const clockKeys = (i: number, wf: (w: number) => number) => {
  const cfg = CFG[i]!;
  const end = lineEndF(i) - sceneStart(i);
  const ks = cfg.clock.map(([w, s]) => [w === "end" ? Math.max(end, 1) : w === "start" ? 0 : wf(w as number), s] as [number, number]);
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
  if (!CFG[i]) return i < 2 ? 0 : END;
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

const Tile: React.FC<{ t: string; size: number; shine?: number; out?: number }> = ({ t, size, shine, out }) => {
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
              <path d={d as string} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" strokeDasharray={102} strokeDashoffset={102 * (1 - (p as number))} opacity={0.8} />
              <path d={d as string} stroke={C.red} strokeWidth={3.6} strokeLinecap="round" fill="none" strokeDasharray={102} strokeDashoffset={102 * (1 - (p as number))} opacity={0.9} />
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

const glass: React.CSSProperties = { background: "#fff", border: "3px solid rgba(255,255,255,0.98)", borderRadius: 28, boxShadow: "0 22px 50px rgba(11,31,58,0.24)" };
const cond = (size: number, color: string = C.navy, extra?: React.CSSProperties): React.CSSProperties => ({ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1, whiteSpace: "nowrap", ...extra });
const tcol = (t: Team) => (t === "IG" ? C.ig : C.gen);
const tdeep = (t: Team) => (t === "IG" ? C.igDeep : C.genDeep);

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

// ---------- background (mid-tone: splash of the scene's champion, blurred, light veil) ----------
const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const i = sceneAt(f);
  const art = ["Wukong", "Wukong", "Taliyah", "Taliyah", "Wukong", "Yunara", "Nautilus", "Yunara", "Wukong", "Taliyah", "Yunara"][i];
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
    <div style={{ position: "absolute", left: sx(x) - 80, width: 160, top: above ? sy(y) - TS / 2 - 40 : sy(y) + TS / 2 + 6, display: "flex", justifyContent: "center", opacity: interpolate(f - enter, [2, 8, 34, 40], [0, 1, 1, 0], clamp) }}>
      <div style={{ padding: "1px 9px", borderRadius: 8, background: tdeep(team), color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 23, letterSpacing: 0.5, whiteSpace: "nowrap" }}>{CH[c].player}</div>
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
      <div style={{ padding: big ? "4px 16px" : "2px 12px", borderRadius: 10, background: lit ? color : "#0B1F3A", border: "2px solid rgba(255,255,255,0.85)", color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: big ? 34 : 26, letterSpacing: 1.5, whiteSpace: "nowrap", boxShadow: lit ? `0 0 24px ${color}` : undefined }}>{text}</div>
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
const MapClip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div data-qa-ignore style={{ position: "absolute", left: MX, top: MY, width: MS, height: MS, borderRadius: 16, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -MX, top: -MY, width: 1080, height: 1920 }}>{children}</div>
  </div>
);
const MapStage: React.FC<{ dim?: number; bare?: boolean }> = ({ dim = 0, bare }) => {
  const f = useCurrentFrame();
  const i = React.useContext(SceneIx);
  const wf = useWF();
  const cfg = CFG[i];
  const ks = cfg ? clockKeys(i, wf) : [[0, END]] as [number, number][];
  const sec = cfg ? secAt(ks, f) : END;
  const toks = cfg?.tokens ?? {};
  const names = Object.keys(toks);
  // a token only dies on screen when its killer is on the map too (same rule as the strike lines)
  const deathF = (c: string) => {
    const k = KILLS.find(([s, kk, v]) => v === c && !!cfg && s >= killWin(cfg)[0] && s <= killWin(cfg)[1] && names.includes(v) && names.includes(kk));
    return k ? frameOf(ks, k[0]) : undefined;
  };
  const strikes = KILLS.filter(([s, k, v]) => cfg && s >= killWin(cfg)[0] && s <= killWin(cfg)[1] && names.includes(k) && names.includes(v));
  const inScene = ([s]: [number, Team]) => !!cfg && s > cfg.clock[0][1] && s <= cfg.clock[cfg.clock.length - 1][1];
  const drags = DRAGONS.filter(inScene);
  const barons = BARONS.filter(inScene);
  const curDrag = [...drags].reverse().find(([s]) => f >= frameOf(ks, s));
  const curBaron = [...barons].reverse().find(([s]) => f >= frameOf(ks, s));
  const shownNames = names.filter((c) => sec <= (cfg?.hideAfter?.[c] ?? Infinity) && sec >= (cfg?.hideBefore?.[c] ?? -Infinity));
  const mapIn = 1 as number;
  const nexusF = cfg?.nexus ? frameOf(ks, END) : -1;
  const hits = [...strikes.map(([s]) => frameOf(ks, s)), ...(nexusF > 0 ? [nexusF] : [])];
  const shake = useShake(hits, 7);
  return (
    <div style={{ position: "absolute", inset: 0, translate: shake }}>
      {/* frame + Riot map (Data Dragon map11.png) */}
      <div style={{ position: "absolute", left: MX - 12, top: MY - 12, width: MS + 24, height: MS + 24, borderRadius: 26, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, boxShadow: "0 26px 60px rgba(11,31,58,0.35)", scale: `${interpolate(mapIn, [0, 1], [0.9, 1])}`, opacity: Math.min(1, mapIn * 1.5) }}>
        {/* Riot map in its own colors (kullanıcı 2026-11-02: "harita normal renklerine dön"); dim only under text cards */}
        <div data-qa-ignore style={{ position: "absolute", left: 12, top: 12, width: MS, height: MS, borderRadius: 16, overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "#000" }} />
          <Img src={staticFile("img/map11.png")} style={{ position: "absolute", left: PAD, top: PAD, width: MS - 2 * PAD, height: MS - 2 * PAD }} />
        </div>
        <div data-qa-ignore style={{ position: "absolute", left: 12, top: 12, width: MS, height: MS, borderRadius: 16, background: `rgba(11,31,58,${dim})` }} />
      </div>
      {/* pit glows */}
      <MapClip>
      {drags.map(([s, t], j) => <Ring key={`dr${j}`} at={frameOf(ks, s)} x={sx(PIT.dragon[0])} y={sy(PIT.dragon[1])} color={tcol(t)} r={190} />)}
      {barons.map(([s, t], j) => <Ring key={`br${j}`} at={frameOf(ks, s)} x={sx(PIT.baron[0])} y={sy(PIT.baron[1])} color={tcol(t)} r={190} />)}
      </MapClip>
      {/* movement trails */}
      {!cfg?.noTrail && shownNames.map((c) => <Trail key={`tr${c}`} w={toks[c]} color={tcol(CH[c].team)} sec={sec} />)}
      {/* strikes */}
      {strikes.filter(([, , v]) => shownNames.includes(v)).map(([s, k, v], j) => {
        const at = frameOf(ks, s);
        return <Strike key={`st${j}`} from={posAt(toks[k], s)} to={posAt(toks[v], s)} at={at} color={tcol(CH[k].team)} />;
      })}
      <MapClip>
      {strikes.map(([s, , v], j) => {
        const p = posAt(toks[v], s);
        return <Ring key={`rg${j}`} at={frameOf(ks, s)} x={sx(p[0])} y={sy(p[1])} color={C.red} r={110} />;
      })}
      {nexusF > 0 && <Ring at={nexusF} x={sx(NEXUS_IG[0])} y={sy(NEXUS_IG[1])} color={C.gen} r={300} />}
      {(cfg?.places ?? []).map((p, j) => <Ring key={`pl${j}`} at={frameOf(ks, p.sec)} x={sx(p.x)} y={sy(p.y)} color={tcol(p.team)} r={120} />)}
      </MapClip>
      {/* tokens, then their names on top */}
      {shownNames.map((c, j) => {
        const [x, y] = posAt(toks[c], sec);
        return <Token key={c} c={c} x={x} y={y} deadAt={deathF(c)} enter={j - 10} hot={strikes.some(([s, k]) => k === c && Math.abs(frameOf(ks, s) - f) < 14)} />;
      })}
      {/* fixed places (map scenes only) */}
      {!bare && <>
      {!cfg?.hidePits && <PlaceLabel x={PIT.baron[0]} y={PIT.baron[1]} text="BARON" color={curBaron ? tcol(curBaron[1]) : undefined} at={curBaron ? frameOf(ks, curBaron[0]) : -100} />}
      {!cfg?.hidePits && <PlaceLabel x={PIT.dragon[0]} y={PIT.dragon[1]} text="EJDER" color={curDrag ? tcol(curDrag[1]) : undefined} at={curDrag ? frameOf(ks, curDrag[0]) : -100} />}
      <PlaceLabel x={70} y={455} text="IG ÜSSÜ" dy={-10} color={nexusF > 0 && f >= nexusF ? C.gen : undefined} at={nexusF > 0 ? nexusF : -100} big={nexusF > 0 && f >= nexusF} />
      <PlaceLabel x={442} y={58} text="GEN.G ÜSSÜ" dy={-20} />
      {(cfg?.places ?? []).map((p, j) => {
        const at = frameOf(ks, p.sec);
        return <PlaceLabel key={`pt${j}`} x={p.x} y={p.y} text={p.text} dy={p.dy} color={f >= at ? tcol(p.team) : undefined} at={at} />;
      })}
      </>}
      {(() => {
        const cur = [...strikes].reverse().find(([s]) => f >= frameOf(ks, s) - 3);
        if (!cur) return null;
        const at = frameOf(ks, cur[0]) - 3;
        if (cfg?.noNames || f - at > 40 || !shownNames.includes(cur[2])) return null; // names only right after the kill (kill feed keeps them)
        return [cur[1], cur[2]].map((c, j) => {
          const [x, y] = posAt(toks[c], sec);
          return <NameTag key={`n${c}${at}`} c={c} x={x} y={y} enter={at} above={j === 1 && y > 70} />;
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

// kill feed: champion icons only (no player names: only what the narration names is written)
const KillFeed: React.FC = () => {
  const f = useCurrentFrame();
  const i = React.useContext(SceneIx);
  const wf = useWF();
  const cfg = CFG[i];
  if (!cfg || !cfg.tokens) return null;
  const ks = clockKeys(i, wf);
  const feedSec = secAt(ks, f);
  if (cfg.feedTo !== undefined && feedSec > cfg.feedTo && feedSec < (cfg.feedBack ?? Infinity)) return null;
  const names = Object.keys(cfg.tokens);
  const evs = KILLS.filter(([s, k, v]) => (s >= killWin(cfg)[0] && s <= killWin(cfg)[1] && names.includes(k) && names.includes(v)) || (cfg.feedExtra ?? []).includes(s)).map(([s, k, v]) => ({ at: frameOf(ks, s), k, v }));
  const shown = evs.filter((e) => f >= e.at - 3).slice(-2);
  if (!shown.length) return null;
  const s = sp(f, shown[0].at - 3, { damping: 13, stiffness: 220, mass: 0.6 });
  return (
    <div style={{ position: "absolute", left: 60, width: shown.length === 1 ? 340 : 640, top: 386, height: 78, background: "#fff", border: "3px solid #fff", boxShadow: "0 22px 50px rgba(11,31,58,0.24)", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "0 14px", opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * -60}px 0px` }}>
      {shown.map((e, j) => {
        const pop = sp(f, e.at - 3, { damping: 12, stiffness: 220, mass: 0.6 });
        const col = tcol(CH[e.k].team);
        return (
          <div key={j} style={{ display: "flex", alignItems: "center", gap: 16, opacity: Math.min(1, pop * 1.5), scale: `${interpolate(pop, [0, 1], [0.85, 1])}` }}>
            <FeedIcon c={e.k} size={64} />
            <svg width={56} height={36} viewBox="0 0 70 40" style={{ flexShrink: 0 }}>
              <path d="M4 20H56" stroke={col} strokeWidth={8} strokeLinecap="round" />
              <path d="M44 6L62 20L44 34" stroke={col} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
            <FeedIcon c={e.v} size={64} />
          </div>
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
  const enter = spring({ frame: f - sceneStart(2) + 6, fps: FPS, config: { damping: 14, stiffness: 140 } });
  if (i < 2 || i > 6) return null;
  const g = goldAt(sec); // always game time: clock still -> gold still
  const lead = Math.abs(g);
  const side: Team = g > 0 ? "IG" : "GEN";
  const kg = killsAt("GEN", sec), ki = killsAt("IG", sec);
  const obj = (t: Team) => `EJDER ${count(DRAGONS, sec, (x) => x === t)} · BARON ${count(BARONS, sec, (x) => x === t)}`;
  const side3 = (t: Team, right?: boolean) => (
    <div style={{ position: "absolute", ...(right ? { right: 98 } : { left: 98 }), top: 4, width: 236, display: "flex", flexDirection: "column", alignItems: right ? "flex-end" : "flex-start", lineHeight: 1 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexDirection: right ? "row-reverse" : "row" }}>
        <div style={cond(46, tdeep(t))}>{t === "GEN" ? kg : ki}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 22, color: C.navy }}>LEŞ</div>
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 22, color: C.navy, whiteSpace: "nowrap", marginTop: 4 }}>{obj(t)}</div>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 22, color: tdeep(t), whiteSpace: "nowrap", marginTop: 4, fontVariantNumeric: "tabular-nums" }}>{fmtBin(totalAt(t, sec))}</div>
    </div>
  );
  const w2 = Math.min(1, lead / 5000) * 130;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 1336, height: 114, ...glass, borderRadius: 24, opacity: Math.min(1, enter * 1.4), translate: `0px ${(1 - enter) * 60}px` }}>
      <div style={{ position: "absolute", left: 10, top: 18 }}><Tile t="GEN" size={78} /></div>
      {side3("GEN")}
      {side3("IG", true)}
      <div style={{ position: "absolute", right: 10, top: 18 }}><Tile t="IG" size={78} /></div>
      <div style={{ position: "absolute", left: 500 - 75, width: 150, top: 6, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "2px 16px", borderRadius: 10, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 34, letterSpacing: 1, fontVariantNumeric: "tabular-nums" }}>{fmtClock(sec)}</div>
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 500 - 130, width: 260, top: 56, height: 12, borderRadius: 6, background: "rgba(11,31,58,0.14)" }} />
      <div data-qa-ignore style={{ position: "absolute", top: 56, height: 12, borderRadius: 6, background: tcol(side), ...(side === "GEN" ? { left: 500 - w2 } : { left: 500 }), width: w2 }} />
      <div data-qa-ignore style={{ position: "absolute", left: 498, top: 50, width: 4, height: 24, background: C.navy, borderRadius: 2 }} />
      <div style={{ position: "absolute", left: 340, width: 320, top: 76, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 23, color: tdeep(side), whiteSpace: "nowrap" }}>{lead < 50 ? "ALTIN EŞİT" : `${side === "GEN" ? "GEN.G" : "IG"} +${lead.toLocaleString("tr-TR")} ALTIN`}</div>
      </div>
    </div>
  );
};

// one game chip: number + winner logo
const GameChip: React.FC<{ n: number; team: Team; at: number }> = ({ n, team, at }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, { damping: 12, stiffness: 220, mass: 0.6 });
  if (f < at) {
    // skeleton until its word: game number + dashed "?" slot (winner comes on the word)
    const blink = 0.45 + 0.35 * Math.abs(Math.sin(f / 8));
    return (
      <div style={{ width: 270, height: 230, ...glass, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
        <div style={cond(40, C.navy)}>{n}. OYUN</div>
        <div style={{ width: 104, height: 104, borderRadius: 22, border: `4px dashed rgba(11,31,58,${blink})`, display: "flex", alignItems: "center", justifyContent: "center", ...cond(52, `rgba(11,31,58,${blink})`) }}>?</div>
        <div style={{ height: 36 }} />
      </div>
    );
  }
  return (
    <div style={{ width: 270, height: 230, ...glass, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, opacity: Math.min(1, s * 1.6), scale: `${interpolate(s, [0, 1], [0.7, 1])}`, borderColor: tcol(team) }}>
      <div style={cond(40, C.navy)}>{n}. OYUN</div>
      <Tile t={team} size={104} shine={at + 2} />
      <div style={{ padding: "2px 16px", borderRadius: 10, background: tcol(team), ...cond(34, "#fff") }}>GEN.G ALDI</div>
    </div>
  );
};
// spell / champion square with team frame
const Sq: React.FC<{ src: string; team: Team; size: number; style?: React.CSSProperties }> = ({ src, team, size, style }) => (
  <div style={{ position: "relative", width: size, height: size, flexShrink: 0, ...style }}>
    <div data-qa-ignore style={{ position: "absolute", inset: -5, borderRadius: 16, background: tcol(team) }} />
    <Img src={staticFile(`img/${src}.png`)} style={{ position: "absolute", inset: 0, width: size, height: size, borderRadius: 12 }} />
  </div>
);
// generic map scene with a headline
const MapScene: React.FC<{ toks: Tok[]; children?: React.ReactNode }> = ({ toks, children }) => (
  <AbsoluteFill>
    <MapStage />
    <KHead top={300} toks={toks} />
    <KillFeed />
    {children}
  </AbsoluteFill>
);
// player card with champion icon and match line (Data Dragon icon; everything narrated is on screen)
const ChampCard: React.FC<{ at: number; until?: number; c: string; top: number; left?: number; title: string; sub: string }> = ({ at, until, c, top, left = 132, title, sub }) => {
  const f = useCurrentFrame();
  if (f < at - 2 || (until !== undefined && f >= until)) return null;
  const s = sp(f, at - 2, { damping: 13, stiffness: 220, mass: 0.6 });
  return (
    <div style={{ position: "absolute", left, top, display: "flex", alignItems: "center", gap: 14, padding: "7px 22px 7px 8px", ...glass, borderRadius: 18, opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * -80}px 0px` }}>
      <FeedIcon c={c} size={70} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <div style={cond(38, tdeep(CH[c].team))}>{title}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 25, color: C.navy, marginTop: 5, whiteSpace: "nowrap" }}>{sub}</div>
      </div>
    </div>
  );
};

// 0 · hook: one dragon steal flips the game (Wukong splash on screen from frame 0, first frame stops the scroll)
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const s4 = sp(f, wf(4) - 2, { damping: 11, stiffness: 220, mass: 0.6 });
  const flip = interpolate(f - wf(7), [-2, 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "TEK EJDER", at: -30, hi: C.navy }, { t: "ÇALMASI", w: 3, c: C.red }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 414, height: interpolate(s4, [0, 1], [980, 650]), borderRadius: 26, overflow: "hidden", border: `5px solid ${C.gold}`, boxShadow: "0 24px 54px rgba(11,31,58,0.38)" }}>
        <Img src={staticFile("img/Wukong_splash.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "70% 20%", scale: `${1.05 + 0.0014 * f}` }} />
        {f >= wf(3) - 2 && <Stamp text="ÇALDI" color={C.red} at={wf(3) - 2} size={120} rot={-8} solid style={{ left: 300, top: 250 }} />}
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 1094, height: 300, ...glass, display: "flex", alignItems: "center", justifyContent: "center", gap: 46, opacity: f >= wf(4) - 2 ? Math.min(1, s4 * 2) : 0, translate: `0px ${(1 - s4) * 60}px` }}>
        <div style={{ scale: `${Math.max(0.01, s4)}` }}><Tile t="IG" size={200} shine={wf(4)} /></div>
        <div style={{ ...cond(92, C.navy), opacity: f >= wf(6) - 2 ? 1 : 0 }}>OYUNU</div>
        <div style={{ ...cond(92, "#fff"), padding: "8px 26px", borderRadius: 18, background: C.red, opacity: f >= wf(7) - 2 ? 1 : 0, rotate: `${(1 - flip) * -180}deg`, transformOrigin: "center" }}>DÖNDÜ</div>
      </div>
      <Flash at={wf(3)} max={0.2} />
    </AbsoluteFill>
  );
};

// 1 · series 2-0 (top-bar chip hidden in this scene, the big card owns the score)
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const hit = wf(0) + 2;
  const a = sp(f, hit - 6, { damping: 12, stiffness: 170, mass: 0.7 });
  const shake = useShake([hit], 12);
  const on = f >= wf(2) - 2;
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "GEN.G", w: 0, hi: C.gen }, { t: "SERİDE", w: 1 }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 414, height: 230, translate: shake }}>
        <div style={{ position: "absolute", left: 150, top: 0, translate: `${(1 - a) * -130}px 0px`, opacity: Math.min(1, a * 1.5) }}><Tile t="GEN" size={220} shine={hit + 2} /></div>
        <div style={{ position: "absolute", right: 150, top: 0, translate: `${(1 - a) * 130}px 0px`, opacity: Math.min(1, a * 1.5) }}><Tile t="IG" size={220} shine={hit + 4} /></div>
        <div style={{ position: "absolute", left: 540 - 70, top: 60, width: 140, height: 100, display: "flex", alignItems: "center", justifyContent: "center", ...cond(86, C.navy), textShadow: "0 3px 0 rgba(255,255,255,0.7)", scale: `${pulse(f, hit, 0.3)}`, opacity: a }}>VS</div>
      </div>
      <Ring at={hit} x={540} y={520} color="#fff" r={420} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 690, display: "flex", justifyContent: "space-between" }}>
        <GameChip n={1} team="GEN" at={wf(2) - 2} />
        <GameChip n={2} team="GEN" at={wf(2) + 2} />
        <GameChip n={3} team="GEN" at={100000} />
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 970, height: 400, ...glass, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
          <Tile t="GEN" size={200} />
          <div style={{ ...cond(200), fontVariantNumeric: "tabular-nums", scale: `${pulse(f, wf(2), 0.16)}` }}>{on ? "2-0" : "0-0"}</div>
          <Tile t="IG" size={200} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 2 · IG's six kills on the map (gol.gg spots), then the card: leş 6-0, +4.335 (no counter: same number as the strip)
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const cardAt = wf(7) - 2;
  const late = f >= cardAt;
  const head = f >= wf(4);
  const c = sp(f, cardAt, { damping: 14, stiffness: 190, mass: 0.6 });
  const g = f >= wf(10) - 2 ? sp(f, wf(10) - 2, { damping: 14, stiffness: 200, mass: 0.6 }) : 0;
  const dim = interpolate(f - cardAt, [0, 8], [0, 0.55], clamp);
  return (
    <MapScene toks={head ? [{ t: "18. DK", at: wf(4), hi: C.navy }, { t: "IG ÖNDE", at: wf(14) - 2, c: C.igDeep }] : [{ t: "3. OYUN", w: 0, hi: C.navy }, { t: "IG UYANIYOR", w: 2, c: C.igDeep }]}>
      {late && <div data-qa-ignore style={{ position: "absolute", left: MX, top: MY, width: MS, height: MS, borderRadius: 16, background: `rgba(11,31,58,${dim})` }} />}
      {late && (
        <div style={{ position: "absolute", left: 150, width: 780, top: 600, height: interpolate(g, [0, 1], [320, 620]), overflow: "hidden", ...glass, opacity: Math.min(1, c * 1.6), scale: `${interpolate(c, [0, 1], [0.85, 1])}` }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 26, display: "flex", justifyContent: "center" }}>
            <Pill bg={C.navy} color={C.goldSoft} size={36}>3. OYUN · 18:00</Pill>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 110, display: "flex", alignItems: "center", justifyContent: "center", gap: 36 }}>
            <Tile t="IG" size={170} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: f >= wf(8) - 2 ? 1 : 0, scale: `${pulse(f, wf(8), 0.14)}` }}>
              <div style={{ ...cond(130, C.igDeep), fontVariantNumeric: "tabular-nums" }}>6-0</div>
              <div style={cond(46, C.navy)}>LEŞ</div>
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 370, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: Math.min(1, g * 1.6) }}>
            <div style={cond(38, C.navy)}>FARK</div>
            <div style={{ ...cond(120, C.ig), fontVariantNumeric: "tabular-nums", scale: `${pulse(f, wf(12), 0.16)}` }}>+4.335</div>
            <div style={cond(40, C.igDeep)}>ALTIN</div>
          </div>
        </div>
      )}
    </MapScene>
  );
};

// dragon slots: three taken + the soul point (no invented icons)
const DragonRow: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const blink = 0.5 + 0.5 * Math.abs(Math.sin(f / 7));
  if (f < wf(7) - 3) return null;
  return (
    <div style={{ position: "absolute", left: 340, width: 600, top: 1224, height: 88, ...glass, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px" }}>
      <div style={{ ...cond(44, C.igDeep), whiteSpace: "nowrap" }}>IG EJDER</div>
      {[0, 1, 2].map((k) => {
        const at = wf(7) + k * 3;
        const on = f >= at;
        const s = sp(f, at, { damping: 12, stiffness: 240, mass: 0.6 });
        return (
          <div key={k} style={{ width: 72, height: 72, borderRadius: 14, background: on ? C.ig : "rgba(11,31,58,0.1)", border: `4px solid ${on ? C.igDeep : "rgba(11,31,58,0.25)"}`, display: "flex", alignItems: "center", justifyContent: "center", scale: `${on ? interpolate(s, [0, 1], [1.3, 1]) : 1}` }}>
            <div style={cond(52, on ? "#fff" : "rgba(11,31,58,0.3)")}>{on ? "✓" : k + 1}</div>
          </div>
        );
      })}
      <div style={{ width: 130, height: 72, borderRadius: 14, background: C.navy, border: `4px dashed ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: f >= wf(11) - 2 ? 1 : 0, boxShadow: `0 0 ${24 * blink}px ${C.gold}` }}>
        <div style={cond(50, C.goldSoft)}>RUH?</div>
      </div>
    </div>
  );
};

// 3 · 30:00 still +2.848, three dragons, the fourth = soul
const S3: React.FC = () => (
  <MapScene toks={[{ t: "30. DK", w: 0, hi: C.navy }, { t: "HÂLÂ ÖNDE", w: 2, c: C.igDeep }]}>
    <DragonRow />
  </MapScene>
);

// 4 · 30:18 Canyon's Wukong steals the dragon
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "EJDERE", w: 0, hi: C.navy }, { t: "CANYON", w: 3, hi: C.gen }]}>
      <ChampCard at={wf(3)} c="Wukong" top={1222} left={360} title="CANYON · WUKONG" sub="30:18" />
      {f >= wf(6) - 4 && <Stamp text="ÇALDI" color={C.gen} at={wf(6) - 4} size={130} rot={-7} solid style={{ left: 320, top: 740 }} />}
      <Flash at={wf(6)} max={0.3} />
    </MapScene>
  );
};

// 5 · Ruler 4 kills in 46 s, Baron Gen.G, IG −2.195 at 32:00
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "RULER", w: 0, hi: C.gen }, { t: "4 LEŞ", w: 3, c: C.genDeep }]}>
      {f < wf(0) && <Stamp text="ÇALDI" color={C.gen} at={-30} size={130} rot={-7} solid style={{ left: 320, top: 740 }} />}
      {f < wf(9) && <Stamp text="46 SN" color={C.gen} at={wf(1) - 2} size={64} rot={-3} solid style={{ left: 420, top: 1216 }} />}
      {f >= wf(6) && f < wf(9) && <Stamp text="BARON GEN.G" color={C.gen} at={wf(6)} size={78} rot={-4} solid style={{ left: 170, top: 560 }} />}
      {f >= wf(11) && (
        <div style={{ position: "absolute", left: 360, top: 1220, display: "flex", scale: `${sp(f, wf(11))}` }}>
          <Pill bg={C.gen} size={56}>GEN.G +2.195 ALTIN</Pill>
        </div>
      )}
    </MapScene>
  );
};

// 6 · 35:53 IG soul; Nautilus Q catches Ezreal; 7 s, 3 down; nexus
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const qc = sp(f, wf(5) - 2, { damping: 13, stiffness: 220, mass: 0.6 });
  const ec = sp(f, wf(8) - 2, { damping: 13, stiffness: 220, mass: 0.6 });
  const stage = f >= wf(10) ? 2 : f >= wf(5) ? 1 : 0;
  const toks: Tok[] = stage === 0
    ? [{ t: "IG RUHU", w: 0, hi: C.ig }, { t: "ALIYOR", w: 3, c: C.igDeep }]
    : stage === 1
      ? [{ t: "NAUTILUS", at: wf(5), hi: C.gen }, { t: "Q", at: wf(6), c: C.genDeep }]
      : [{ t: "7 SN", at: wf(10), hi: C.gen }, { t: "3 KİŞİ YERDE", at: wf(12), c: C.genDeep }];
  return (
    <MapScene toks={toks}>
      {stage === 0 && f >= wf(3) - 2 && <Stamp text="RUH IG" color={C.ig} at={wf(3) - 2} size={86} rot={-5} solid style={{ left: 570, top: 1130 }} />}
      {stage >= 1 && f < wf(10) && (
        <div style={{ position: "absolute", left: 340, top: 1222, display: "flex", alignItems: "center", gap: 14, padding: "8px 22px 8px 8px", ...glass, borderRadius: 18, opacity: Math.min(1, qc * 1.5), translate: `${(1 - qc) * -80}px 0px` }}>
          <Sq src="NautilusQ" team="GEN" size={70} />
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <div style={cond(38, C.genDeep)}>Q · Demir At</div>
            <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 25, color: C.navy, marginTop: 5, whiteSpace: "nowrap" }}>Nautilus</div>
          </div>
          {f >= wf(8) - 2 && (
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginLeft: 22, opacity: Math.min(1, ec * 1.5), scale: `${interpolate(ec, [0, 1], [0.8, 1])}` }}>
              <svg width={46} height={32} viewBox="0 0 70 40"><path d="M4 20H56" stroke={C.gen} strokeWidth={8} strokeLinecap="round" /><path d="M44 6L62 20L44 34" stroke={C.gen} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
              <FeedIcon c="Ezreal" size={70} />
              <div style={cond(42, C.igDeep)}>EZREAL</div>
            </div>
          )}
        </div>
      )}
      {f >= wf(15) && <Stamp text="NEXUS" color={C.gen} at={wf(15)} size={110} rot={-6} solid style={{ left: 330, top: 880 }} />}
      <Flash at={wf(15)} max={0.3} />
    </MapScene>
  );
};

// 7 · kills 18-16 IG; the result card opens on "seri" (cross on the logo, ELENDİ outside it, G36); until then the kills card fills the screen
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const nA = f >= wf(1) ? 18 : 0, nB = f >= wf(2) ? 16 : 0;
  const c = sp(f, wf(5) - 2, { damping: 13, stiffness: 200, mass: 0.6 });
  const open = f >= wf(5) - 2 ? c : 0;
  const big = interpolate(open, [0, 1], [1.5, 1]);
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "LEŞ", w: 0, hi: C.navy }, { t: "IG'NİN", w: 3, c: C.igDeep }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 414, height: interpolate(open, [0, 1], [996, 400]), ...glass, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 70, scale: `${big}` }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="GEN" size={170} />
            <div style={{ ...cond(120, C.genDeep), fontVariantNumeric: "tabular-nums", opacity: f >= wf(2) - 1 ? 1 : 0 }}>{nB}</div>
          </div>
          <div style={cond(64, C.navy)}>LEŞ</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="IG" size={170} />
            <div style={{ ...cond(120, C.igDeep), fontVariantNumeric: "tabular-nums", opacity: f >= wf(1) - 1 ? 1 : 0 }}>{nA}</div>
          </div>
        </div>
      </div>
      {f >= wf(5) - 2 && (
        <div style={{ position: "absolute", left: 60, width: 960, top: 850, height: 560, ...glass, opacity: Math.min(1, c * 1.6), scale: `${interpolate(c, [0, 1], [0.9, 1])}` }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 30, display: "flex", justifyContent: "center" }}>
            <Pill bg={C.navy} color={C.goldSoft} size={40}>SERİ</Pill>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 130, display: "flex", alignItems: "center", justifyContent: "center", gap: 46 }}>
            <Tile t="GEN" size={220} shine={wf(5)} />
            <div style={{ ...cond(180), fontVariantNumeric: "tabular-nums", scale: `${pulse(f, wf(5), 0.16)}` }}>3-0</div>
            <Tile t="IG" size={220} out={wf(5)} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 410, display: "flex", justifyContent: "center", alignItems: "center", gap: 28 }}>
            <Pill bg={C.gen} size={50}>GEN.G KAZANDI</Pill>
            <Pill bg={C.red} size={50}>IG ELENDİ</Pill>
          </div>
        </div>
      )}
      <Flash at={wf(5)} max={0.2} />
    </AbsoluteFill>
  );
};

// 8 · ranked lesson
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const pill = sp(f, wf(2) - 2, { damping: 12, stiffness: 210, mass: 0.6 });
  const band = sp(f, wf(5) - 2, { damping: 12, stiffness: 210, mass: 0.6 });
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "EJDERE", w: 0, hi: C.navy }, { t: "BAŞLARKEN", w: 1, c: C.navy }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 414, height: 720, borderRadius: 26, overflow: "hidden", border: `5px solid ${C.gold}`, boxShadow: "0 24px 54px rgba(11,31,58,0.38)" }}>
        <Img src={staticFile("img/Wukong_splash.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "70% 20%", scale: `${1.05 + 0.0004 * f}` }} />
        {f >= wf(2) - 2 && (
          <div style={{ position: "absolute", left: 30, bottom: 28, display: "flex", alignItems: "center", gap: 16, padding: "10px 24px", borderRadius: 20, background: C.navy, scale: `${pill}`, transformOrigin: "left bottom" }}>
            <Img src={staticFile("img/jungle.png")} style={{ width: 72, height: 72 }} />
            <div style={cond(62, "#fff")}>RAKİP ORMANCI</div>
          </div>
        )}
        {f >= wf(4) - 2 && <Stamp text="?" color={C.red} at={wf(4) - 2} size={150} rot={-8} solid style={{ right: 60, top: 60 }} />}
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 1176, height: 230, borderRadius: 24, background: C.red, boxShadow: "0 22px 46px rgba(224,50,43,0.4)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: f >= wf(5) - 2 ? Math.min(1, band * 2) : 0, translate: `0px ${(1 - band) * 50}px` }}>
        <div style={cond(84, "#fff")}>O EJDER</div>
        <div style={cond(84, C.goldSoft)}>HENÜZ SİZİN DEĞİL</div>
      </div>
    </AbsoluteFill>
  );
};

// 9 · final: Gen.G, 14 Nov 22:00 TR (true either way: no opponent shown) + question
const S9: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const q = sp(f, wf(8) + 3);
  const dy = interpolate(f, [wf(8) - 6, wf(8) + 4], [130, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const s22 = f >= wf(5) - 2 ? sp(f, wf(5) - 2, { damping: 14, stiffness: 190, mass: 0.6 }) : 0;
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "GEN.G", w: 0, hi: C.gen }, { t: "FİNALDE", w: 7, hi: C.navy }]} />
      <div style={{ position: "absolute", left: 50, width: 980, top: 414 + dy, height: 600, overflow: "hidden", ...glass }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 30, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <Tile t="GEN" size={320} shine={6} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
          <div style={{ ...cond(98, "#fff"), padding: "6px 30px", borderRadius: 20, background: C.navy, opacity: f >= wf(1) - 2 ? 1 : 0, scale: `${f >= wf(1) - 2 ? sp(f, wf(1) - 2) : 1}`, translate: `${(1 - s22) * 131}px 0px` }}>14 KASIM</div>
          <div style={{ ...cond(98, C.goldSoft), padding: "6px 30px", borderRadius: 20, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, opacity: f >= wf(5) - 2 ? 1 : 0, scale: `${f >= wf(5) - 2 ? sp(f, wf(5) - 2) : 1}` }}>22:00</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 510, display: "flex", justifyContent: "center", ...cond(46, C.navy), opacity: f >= wf(3) - 2 ? 1 : 0 }}>TÜRKİYE SAATİ</div>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 1050, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: f >= wf(8) + 3 ? Math.min(1, q * 1.5) : 0, scale: `${interpolate(q, [0, 1], [0.85, 1])}` }}>
        <div style={{ ...cond(84, "#fff"), padding: "6px 26px", borderRadius: 20, background: C.ig, boxShadow: "0 18px 40px rgba(11,31,58,0.35)" }}>EJDERİ KAPTIRDINIZ MI?</div>
        {f >= wf(15) && <Pill bg={C.red} size={72} style={{ scale: `${sp(f, wf(15))}` }}>YORUMLARA YAZIN</Pill>}
      </div>
    </AbsoluteFill>
  );
};

// 10 · ending: follow + series card (IG out: thin cross over a clear logo, ELENDİ outside) + question again
const S10: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const btnAt = wf(5) - 2; // "takip"
  const btn = sp(f, btnAt, { damping: 9, stiffness: 200, mass: 0.6 });
  const sh = interpolate(f, [btnAt + 10, btnAt + 32], [-300, 1300], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 140, width: 800, top: 330, height: 160, borderRadius: 80, overflow: "hidden", background: `linear-gradient(120deg, ${C.red}, #F25B3A)`, border: "6px solid #fff", boxShadow: "0 22px 46px rgba(224,50,43,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, opacity: f >= btnAt ? Math.min(1, btn * 2) : 0, scale: `${interpolate(btn, [0, 1], [0.4, 1]) * (1 + 0.03 * Math.sin(f / 4))}` }}>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 120, color: "#fff", lineHeight: 1, marginTop: -8 }}>+</div>
        <div style={cond(112, "#fff")}>TAKİP EDİN</div>
        <div data-qa-ignore style={{ position: "absolute", top: -60, height: 300, width: 120, left: sh, rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))" }} />
      </div>
      <div style={{ position: "absolute", left: 90, width: 900, top: 520, height: 350, ...glass, padding: "22px 40px" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
          <Pill bg={C.navy} color={C.goldSoft} size={30}>WORLDS 2026 · YARI FİNAL</Pill>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "0 30px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="GEN" size={160} />
            <Pill bg={C.green} size={26}>FİNALDE</Pill>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 18, gap: 6 }}>
            <div style={cond(120)}>3-0</div>
            <div style={cond(44, C.navy)}>SERİ</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="IG" size={160} out={-20} />
            <Pill bg={C.red} size={26}>ELENDİ</Pill>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 896, display: "flex", justifyContent: "center" }}>
        <div style={{ ...cond(68, "#fff"), padding: "6px 24px", borderRadius: 18, background: C.ig, boxShadow: "0 18px 40px rgba(11,31,58,0.3)" }}>EJDERİ KAPTIRDINIZ MI?</div>
      </div>
    </AbsoluteFill>
  );
};


const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];
const ACCENT = [C.gen, C.navy, C.ig, C.ig, C.gen, C.gen, C.gen, C.navy, C.red, C.navy, C.red];

// ---------- mascot: small, in the headline row, never on the map ----------
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string][] };
const MASCOT: MK[] = [
  { pose: "sc_sasirma", x: 906, y: 286, size: 122 },
  { pose: "sc_gosterme", x: 906, y: 286, size: 122, flip: true },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160 },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true },
  { pose: "sc_sasirma", x: 890, y: 286, size: 160 },
  { pose: "sc_sasirma", x: 890, y: 286, size: 160, react: [[9, "sc_gosterme"]] },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true },
  { pose: "sc_gulme", x: 906, y: 286, size: 122 },
  { pose: "sc_gosterme", x: 906, y: 286, size: 122, flip: true },
  { pose: "sc_gosterme", x: 906, y: 286, size: 122, flip: true },
  { pose: "sc_selam", x: 380, y: 1060, size: 340 },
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
  const enter = (moved && i === 10) || i === 0 ? spring({ frame: local - (i === 0 ? -14 : 3), fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.7 } }) : 1;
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
// whip wipes between package scenes, into the map and into the ending — map scenes flow into each other on game time
const Wipes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {WIPE_AT.map((k) => {
        const B = sceneStart(k);
        if (f < B - 3 || f > B + 3) return null;
        const x = interpolate(f, [B - 3, B + 3], [-2000, 1400], clamp);
        const col = ACCENT[k];
        return (
          <div key={k} data-qa-ignore style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, height: 1920, left: x, width: 1700, transform: "skewX(-16deg)", background: `linear-gradient(90deg, ${col}, ${col} 70%, ${C.gold})` }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x + 1700, width: 70, transform: "skewX(-16deg)", background: "#fff" }} />
          </div>
        );
      })}
    </>
  );
};

const TopBar: React.FC = () => {
  const f = useCurrentFrame();
  const prog = f / SHORT_FRAMES;
  const i = sceneAt(f);
  const chip = i >= 2 && i <= 6; // the middle cards own the series score in the other scenes
  const final = i === 9;
  const change = absWord(6, 15);
  const series = f >= change ? "3-0" : "2-0";
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 60, top: 206, height: 58, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ padding: "6px 20px", borderRadius: 12, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 36, letterSpacing: 2 }}>WORLDS 2026</div>
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "#fff", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>{final ? "FİNAL" : "YARI FİNAL"}</div>
        {chip && (
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, padding: "4px 14px", borderRadius: 12, background: C.navy, scale: `${pulse(f, change, 0.14)}` }}>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, color: C.goldSoft, letterSpacing: 1 }}>SERİ</div>
            <Tile t="GEN" size={46} />
            <div style={{ ...cond(42, C.goldSoft), fontVariantNumeric: "tabular-nums" }}>{series}</div>
            <Tile t="IG" size={46} />
          </div>
        )}
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(11,31,58,0.14)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${C.gen}, ${C.ig})` }} />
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

// ---------- sound effects: quiet under the voice (kanal.json recete.sfx), no marker sound in map videos ----------
const SFX_GAIN = 0.45;
const talkingAt = (f: number) => lines.some((L) => f / FPS >= L.start - 0.1 && f / FPS <= L.end + 0.1);
const sfxList = (): [number, string, number][] => {
  const out: [number, string, number][] = [];
  for (const k of WIPE_AT) out.push([sceneStart(k) - 3, "gecis", 0.45]);
  const w = absWord;
  out.push([w(0, 3) - 2, "vurgu", 0.45], [w(0, 4) - 2, "pop", 0.4], [w(0, 7), "vurgu", 0.45]);
  out.push([w(1, 2) - 2, "pop", 0.4], [w(1, 2) + 2, "pop", 0.4]);
  out.push([w(2, 12), "vurgu", 0.45]);
  out.push([w(3, 7), "pop", 0.4], [w(3, 7) + 3, "pop", 0.4], [w(3, 7) + 6, "pop", 0.4], [w(3, 11) - 2, "ding", 0.4]);
  out.push([w(4, 6) - 2, "vurgu", 0.5]);
  { const i = 5; const wf = (x: number) => absWord(i, x) - sceneStart(i); out.push([sceneStart(i) + frameOf(clockKeys(i, wf), BARONS[0][0]), "ding", 0.4]); }
  out.push([w(6, 15), "vurgu", 0.5], [w(7, 6), "vurgu", 0.45]);
  out.push([w(10, 5), "pop", 0.4], [w(9, 15), "pop", 0.4]);
  return out.map(([at, name, vol]) => [at, name, talkingAt(at) ? vol * 0.5 : vol]);
};
// ElevenLabs arena cheer on the nexus (library effect): 0.04 while talking, 0.06 in gaps
const ARENA_AT = () => absWord(6, 15);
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
      <Sequence from={0} durationInFrames={COVER_FRAMES}>
        <Img src={staticFile("img/kapak.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      </Sequence>
    )}
    <Audio src={staticFile("voice.mp3")} />
    <Audio src={staticFile("muzik.mp3")} volume={musicVol} loop loopVolumeCurveBehavior="extend" />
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
