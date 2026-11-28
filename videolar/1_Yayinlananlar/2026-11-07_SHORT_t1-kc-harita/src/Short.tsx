import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, lineStart, SHORT_FRAMES } from "./data";

// Sidecutterr · "harita simülasyonu": Worlds 2026 quarterfinal (Bo5), T1 3-1 KC. Lines 0-3 are fast esports-package scenes
// (KC's 5 jungle bans in game 2, Trundle + 29:42, KC's game 3); lines 4-8 play game 4 (35:15) on Riot's Summoner's Rift
// (Data Dragon map11.png) with champion icons; EVERYTHING on the map runs on GAME TIME (gol.gg timeline 83712).
// Locations: gol.gg's minimap point (512x512, same orientation as map11) for every kill -> fights stand where gol.gg puts them
// (tokens spread a little so icons do not cover each other). Pits, towers and bases are fixed map places (tower spots approximate).
// Keria's Neeko ult is NOT narrated: the timeline has no ability events and no source gives its minute. Nothing important below y 1450.

const HAS_COVER = true; // cover = first 4 frames (public/img/kapak.jpg)

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0B1F3A", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  kc: "#1D7FD6", kcDeep: "#0F4C8C", t1: "#D9182E", t1Deep: "#9C0F20", blg: "#1E9BD7", blgDeep: "#0E5F8C", red: "#E0322B", green: "#1F9E55",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LOGO: Record<string, string> = { T1: "t1.svg", KC: "kc.svg", BLG: "blg.png" };

// ---------- timing ----------
const N = 11;
const SCENE_DELAY: Record<number, number> = { 4: 9, 10: 4 };
const sceneStart = (i: number) => lineStart(i) + (SCENE_DELAY[i] ?? 0);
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

// ---------- match data (gol.gg 83712 timeline; KC = blue side, T1 = red side) ----------
type Team = "KC" | "T1";
const CH: Record<string, { team: Team; player: string; name: string }> = {
  Renekton: { team: "KC", player: "Canna", name: "Renekton" },
  MonkeyKing: { team: "KC", player: "Yike", name: "Wukong" },
  Ahri: { team: "KC", player: "Kyeahoo", name: "Ahri" },
  Xayah: { team: "KC", player: "Caliste", name: "Xayah" },
  Rakan: { team: "KC", player: "Busio", name: "Rakan" },
  Camille: { team: "T1", player: "Doran", name: "Camille" },
  Nocturne: { team: "T1", player: "Oner", name: "Nocturne" },
  Annie: { team: "T1", player: "Faker", name: "Annie" },
  MissFortune: { team: "T1", player: "Peyz", name: "Miss Fortune" },
  Neeko: { team: "T1", player: "Keria", name: "Neeko" },
};
// every kill: [game second, killer champ, victim champ] (gol.gg page-timeline, all 25: T1 17, KC 8)
const KILLS: [number, string, string][] = [
  [386, "Renekton", "Camille"], [758, "MissFortune", "Renekton"], [991, "Nocturne", "Rakan"], [994, "Xayah", "Nocturne"], [1004, "Annie", "Renekton"],
  [1307, "Xayah", "Nocturne"], [1309, "MissFortune", "MonkeyKing"], [1318, "MissFortune", "Ahri"], [1320, "MissFortune", "Rakan"], [1323, "Annie", "Xayah"],
  [1328, "Camille", "Renekton"], [1376, "Annie", "Rakan"], [1382, "MonkeyKing", "Nocturne"], [1388, "MonkeyKing", "Annie"], [1504, "Xayah", "Annie"],
  [1638, "MissFortune", "Renekton"], [1639, "MissFortune", "Rakan"], [1642, "Xayah", "Camille"], [1644, "MissFortune", "Xayah"], [1928, "Rakan", "Camille"],
  [1956, "MissFortune", "MonkeyKing"], [1960, "MissFortune", "Renekton"], [2079, "MissFortune", "Renekton"], [2109, "Camille", "Ahri"], [2110, "MissFortune", "Xayah"],
];
// 5:34 Okyanus (T1), 11:06 Bulut + 16:29 Kimyasal (KC), 21:45, 26:59, 32:14 Kimyasal (T1; the 4th T1 dragon = soul)
const DRAGONS: [number, Team][] = [[334, "T1"], [666, "KC"], [989, "KC"], [1305, "T1"], [1619, "T1"], [1934, "T1"]];
const BARONS: [number, Team][] = [[1369, "T1"], [1998, "T1"]];
// team gold difference KC − T1 per minute (gol.gg golddatas); index 36 = end of game 35:15
const GOLD = [0, -15, -47, -236, -382, -396, -397, 223, 333, 51, 132, -32, -219, -1259, -725, -574, 131, -307, -1119, -613, -791, -980, -1676, -4594, -2073, -2674, -1717, -1917, -3263, -3253, -3045, -3423, -3171, -3709, -5223, -7884, -9592];
// team total gold per minute (gol.gg page-timeline "golddatas", sum of the 5 players); KC − T1 equals GOLD above
const TOTAL: Record<Team, number[]> = {
  KC: [2500, 2505, 3895, 5464, 6760, 8235, 9757, 11866, 13642, 15035, 16836, 18383, 20106, 21470, 23361, 25059, 27160, 28981, 30775, 33234, 34937, 36621, 38742, 39457, 43557, 45075, 47671, 49346, 51808, 53450, 55368, 56819, 58469, 60375, 61952, 63467, 63634],
  T1: [2500, 2520, 3942, 5700, 7142, 8631, 10154, 11643, 13309, 14984, 16704, 18415, 20325, 22729, 24086, 25633, 27029, 29288, 31894, 33847, 35728, 37601, 40418, 44051, 45630, 47749, 49388, 51263, 55071, 56703, 58413, 60242, 61640, 64084, 67175, 71351, 73226],
};
const END = 2115;
// strip shows the gol.gg per-minute value (no interpolation: the number the narration says stays on screen)
const minIx = (sec: number) => (sec >= END ? 36 : Math.min(35, Math.floor(sec / 60)));
const goldAt = (sec: number) => GOLD[minIx(sec)];
const totalAt = (t: Team, sec: number) => TOTAL[t][minIx(sec)];
const fmtBin = (n: number) => `${(n / 1000).toLocaleString("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} BİN ALTIN`;
const count = <T,>(arr: [number, T, ...unknown[]][], sec: number, pred: (x: T) => boolean) => arr.filter((e) => e[0] <= sec && pred(e[1])).length;
const killsAt = (team: Team, sec: number) => KILLS.filter(([s, k]) => s <= sec && CH[k].team === team).length;
const fmtClock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

// ---------- map geometry: Data Dragon map11.png is 512×512; screen square MS at (MX, MY) ----------
const MX = 122, MY = 488, MS = 836;
const K = MS / 512;
const sx = (x: number) => MX + x * K;
const sy = (y: number) => MY + y * K;
const PIT = { baron: [165, 150] as [number, number], dragon: [345, 362] as [number, number] };
const NEXUS_KC: [number, number] = [80, 432];

// ---------- per-scene game script ----------
// clock: [word index (or "end"), game second] keys; tokens: champ -> waypoints [game second, x, y] (map px)
// places: buildings lit in the destroying team's colour at that game second (tower spots approximate)
// hideAfter: champ -> game second after which its token leaves the map (scene jumps minutes ahead)
type Way = [number, number, number][];
type Place = { x: number; y: number; text: string; team: Team; sec: number; dy?: number };
type SceneCfg = { clock: [number | "end", number][]; tokens?: Record<string, Way>; places?: Place[]; nexus?: boolean; killTo?: number; hidePits?: boolean; hideAfter?: Record<string, number>; feedTo?: number; feedBack?: number; feedExtra?: number[]; noTrail?: boolean };
// kills drawn in a scene (strike line, death cross, kill feed): inside the clock range and not after killTo
const killWin = (cfg: SceneCfg) => [cfg.clock[0][1], Math.min(cfg.killTo ?? Infinity, cfg.clock[cfg.clock.length - 1][1])];
const T = (...w: Way) => w;
const CFG: (SceneCfg | null)[] = [
  null, null, null, null,
  // 4 · 5:34 Oner dragon (T1); 6:26 Canna -> Doran first blood (gol.gg point 203,21); 11:06 + 16:29 Yike dragons: KC leads dragons 2-1, gold +131 at 16:00
  {
    clock: [[0, 330], [3, 345], [4, 384], [5, 386], [6, 390], [7, 392], [8, 640], [9, 989], ["end", 990]], killTo: 400, feedTo: 600,
    hideAfter: { Renekton: 600, Camille: 600 },
    tokens: {
      Renekton: T([330, 140, 42], [384, 172, 34]), Camille: T([330, 262, 34], [384, 226, 26]),
      Nocturne: T([330, 290, 340], [334, 298, 352], [345, 298, 352], [640, 300, 280]),
      MonkeyKing: T([330, 170, 250], [640, 322, 330], [666, 392, 340], [800, 250, 270], [980, 340, 320], [989, 392, 340]),
    },
  },
  // 5 · 21:45 Oner dragon, 21:47 Caliste -> Oner (341,321), then 21:49 Peyz -> Yike (342,305), 21:58 Peyz -> Kyeahoo (277,326),
  //     22:00 Peyz -> Busio (276,310), 22:03 Faker -> Caliste (266,308), 22:08 Doran -> Canna (300,362): all 5 of KC in 19 s
  {
    clock: [[0, 1290], [3, 1300], [4, 1305], [6, 1307], [8, 1309], [11, 1318], [13, 1320], [15, 1323], [17, 1328], ["end", 1330]], noTrail: true,
    tokens: {
      Nocturne: T([1290, 290, 396], [1305, 306, 362], [1307, 326, 326]),
      MonkeyKing: T([1290, 290, 262], [1305, 338, 280], [1309, 350, 284]),
      Ahri: T([1290, 215, 300], [1312, 250, 330], [1318, 258, 352]),
      Rakan: T([1290, 246, 240], [1315, 270, 270], [1320, 272, 286]),
      Xayah: T([1290, 196, 324], [1318, 222, 300], [1323, 224, 304]),
      Renekton: T([1290, 262, 406], [1320, 285, 394], [1328, 292, 408]),
      MissFortune: T([1290, 420, 322], [1309, 402, 300], [1320, 376, 312], [1330, 376, 312]),
      Annie: T([1290, 400, 262], [1309, 392, 250], [1323, 310, 240], [1330, 310, 240]),
      Camille: T([1290, 436, 380], [1309, 408, 392], [1328, 356, 414], [1330, 356, 414]),
      Neeko: T([1290, 438, 330], [1309, 428, 344], [1328, 400, 356], [1330, 400, 356]),
    },
  },
  // 6 · 22:49 Oner Baron; 22:56 Faker -> Busio (152,154); min 23 T1 +4.594; 23:02 Yike -> Oner (192,125), 23:08 Yike -> Faker (290,93); min 24 T1 +2.073
  {
    clock: [[0, 1365], [1, 1369], [2, 1376], [3, 1381], [7, 1381.5], [9, 1382], [11, 1388], [13, 1400], [14, 1440], ["end", 1442]], killTo: 1395,
    tokens: {
      Nocturne: T([1340, 300, 190], [1369, 222, 140], [1382, 196, 112]),
      Annie: T([1340, 290, 230], [1369, 130, 205], [1376, 112, 178], [1381, 150, 192], [1383, 205, 182], [1388, 298, 96]),
      MissFortune: T([1340, 320, 260], [1369, 240, 210], [1442, 268, 232]),
      Neeko: T([1340, 345, 230], [1369, 250, 165], [1442, 300, 170]),
      Rakan: T([1340, 200, 250], [1376, 100, 130]),
      MonkeyKing: T([1340, 190, 70], [1376, 200, 62], [1382, 222, 88], [1388, 240, 54]),
      Ahri: T([1340, 130, 60], [1382, 150, 56], [1442, 170, 50]),
    },
  },
  // 7 · 26:59 third T1 dragon (Oner); 27:18–27:24 Peyz: Canna, Busio, Caliste (gol.gg ~ 300,185; Caliste -> Doran 27:22 at 339,223);
  //     32:14 fourth T1 dragon = soul (Oner); 33:18 second Baron (Peyz)
  {
    clock: [[0, 1615], [1, 1622], [2, 1634], [3, 1637], [5, 1638], [6, 1639], [7, 1642], [8, 1644], [9, 1650], [10, 1925], [12, 1934], [13, 1935], [14, 1940], [15, 1960], [16, 1998], ["end", 2000]], killTo: 1700,
    feedTo: 1700, feedBack: 1955.5, feedExtra: [1956, 1960], noTrail: true,
    hideAfter: { Renekton: 1700, Rakan: 1700, Xayah: 1700, Camille: 1700 },
    tokens: {
      MissFortune: T([1615, 350, 262], [1636, 346, 196], [1644, 340, 182], [1700, 330, 240], [1925, 262, 322], [1940, 262, 322], [1960, 225, 215], [1998, 205, 192]),
      Renekton: T([1615, 262, 236], [1636, 300, 214]),
      Rakan: T([1615, 248, 196], [1639, 270, 182]),
      Xayah: T([1615, 232, 158], [1644, 292, 142]),
      Camille: T([1615, 390, 290], [1642, 376, 262]),
      Nocturne: T([1615, 292, 350], [1636, 388, 232], [1700, 345, 300], [1925, 292, 352], [1940, 292, 352], [1960, 240, 180], [1985, 180, 108], [1998, 112, 126]),
      Annie: T([1615, 410, 220], [1636, 398, 172], [1700, 370, 250], [1925, 372, 322], [1940, 372, 322], [1960, 200, 240], [1998, 165, 215]),
      Neeko: T([1615, 420, 262], [1636, 412, 222], [1700, 396, 280], [1925, 402, 386], [1940, 402, 386], [1960, 180, 196], [1998, 118, 200]),
    },
  },
  // 8 · 34:18 top T2, 34:31 top T3, 34:37 top inhibitor, 34:39 Peyz -> Canna (150,344), 34:44 mid T3, 34:48 mid inhibitor,
  //     35:09 Doran -> Kyeahoo (39,472), 35:10 Peyz -> Caliste (11,480, kept inside the frame), 35:15 nexus
  {
    clock: [[0, 2058], [1, 2090], [2, 2105], [3, END], ["end", END]], nexus: true, noTrail: true,
    hideAfter: { Renekton: 2100 },
    places: [
      { x: 34, y: 296, text: "KULE", team: "T1", sec: 2071 }, { x: 44, y: 344, text: "İNHİBİTÖR", team: "T1", sec: 2077 },
      { x: 130, y: 310, text: "KULE", team: "T1", sec: 2084 },
    ],
    tokens: {
      MissFortune: T([2058, 180, 262], [2079, 205, 340], [2090, 135, 395], [2110, 112, 430], [2115, 112, 430]),
      Renekton: T([2058, 125, 360], [2079, 156, 366]),
      Camille: T([2058, 90, 252], [2090, 88, 372], [2109, 68, 432], [2115, 68, 432]),
      Nocturne: T([2058, 270, 240], [2079, 235, 300], [2095, 192, 345], [2115, 128, 375]),
      Neeko: T([2058, 215, 340], [2079, 205, 395], [2095, 170, 425], [2115, 158, 428]),
      Annie: T([2058, 250, 320], [2079, 240, 360], [2095, 205, 395], [2115, 178, 392]),
      Ahri: T([2058, 90, 470], [2109, 66, 488]),
      Xayah: T([2058, 40, 470], [2110, 24, 490]),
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
  if (!CFG[i]) return i < 4 ? 0 : END;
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

const glass: React.CSSProperties = { background: "rgba(255,255,255,0.9)", border: "3px solid rgba(255,255,255,0.98)", borderRadius: 28, boxShadow: "0 22px 50px rgba(11,31,58,0.24)" };
const cond = (size: number, color: string = C.navy, extra?: React.CSSProperties): React.CSSProperties => ({ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1, whiteSpace: "nowrap", ...extra });
const tcol = (t: Team) => (t === "KC" ? C.kc : C.t1);
const tdeep = (t: Team) => (t === "KC" ? C.kcDeep : C.t1Deep);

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
  const art = i < 2 ? "Nocturne" : i < 4 ? "Trundle" : i < 5 ? "Renekton" : "MissFortune";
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
  const shownNames = names.filter((c) => sec <= (cfg?.hideAfter?.[c] ?? Infinity));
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
          <Img src={staticFile("img/map11.png")} style={{ position: "absolute", inset: 0, width: MS, height: MS }} />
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
      {nexusF > 0 && <Ring at={nexusF} x={sx(NEXUS_KC[0])} y={sy(NEXUS_KC[1])} color={C.t1} r={300} />}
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
      {!cfg?.nexus && <PlaceLabel x={70} y={455} text="KC ÜSSÜ" dy={-10} />}
      <PlaceLabel x={442} y={58} text="T1 ÜSSÜ" dy={-20} />
      {(cfg?.places ?? []).map((p, j) => {
        const at = frameOf(ks, p.sec);
        return <PlaceLabel key={`pt${j}`} x={p.x} y={p.y} text={p.text} dy={p.dy} color={f >= at ? tcol(p.team) : undefined} at={at} />;
      })}
      </>}
      {(() => {
        const cur = [...strikes].reverse().find(([s]) => f >= frameOf(ks, s) - 3);
        if (!cur) return null;
        const at = frameOf(ks, cur[0]) - 3;
        if (f - at > 40 || !shownNames.includes(cur[2])) return null; // names only right after the kill (kill feed keeps them)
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
const Who: React.FC<{ c: string; right?: boolean; small?: boolean }> = ({ c, right, small }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: right ? "flex-end" : "flex-start", lineHeight: 1 }}>
    <div style={cond(small ? 27 : 36, tdeep(CH[c].team))}>{CH[c].player.toUpperCase()}</div>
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
  const feedSec = secAt(ks, f);
  if (cfg.feedTo !== undefined && feedSec > cfg.feedTo && feedSec < (cfg.feedBack ?? Infinity)) return null;
  const names = Object.keys(cfg.tokens);
  const evs = KILLS.filter(([s, k, v]) => (s >= killWin(cfg)[0] && s <= killWin(cfg)[1] && names.includes(k) && names.includes(v)) || (cfg.feedExtra ?? []).includes(s)).map(([s, k, v]) => ({ at: frameOf(ks, s), k, v }));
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
  const side: Team = g > 0 ? "KC" : "T1";
  const kd = killsAt("T1", sec), kt = killsAt("KC", sec);
  const obj = (t: Team) => `EJDER ${count(DRAGONS, sec, (x) => x === t)} · BARON ${count(BARONS, sec, (x) => x === t)}`;
  if (i < 4 || i > 8) return null;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 1338, height: 112, ...glass, borderRadius: 24, opacity: Math.min(1, enter * 1.4), translate: `0px ${(1 - enter) * 60}px` }}>
      <div style={{ position: "absolute", left: 14, top: 16 }}><Tile t="T1" size={80} /></div>
      <div style={{ position: "absolute", left: 104, top: 4, width: 176, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={cond(54, C.t1Deep)}>{kd}</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 14, color: C.navy, whiteSpace: "nowrap", marginTop: 3 }}>{obj("T1")}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 16, color: C.t1Deep, whiteSpace: "nowrap", marginTop: 3, fontVariantNumeric: "tabular-nums" }}>{fmtBin(totalAt("T1", sec))}</div>
      </div>
      <div style={{ position: "absolute", right: 104, top: 4, width: 176, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={cond(54, C.kcDeep)}>{kt}</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 14, color: C.navy, whiteSpace: "nowrap", marginTop: 3 }}>{obj("KC")}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 16, color: C.kcDeep, whiteSpace: "nowrap", marginTop: 3, fontVariantNumeric: "tabular-nums" }}>{fmtBin(totalAt("KC", sec))}</div>
      </div>
      <div style={{ position: "absolute", right: 14, top: 16 }}><Tile t="KC" size={80} /></div>
      {/* clock */}
      <div style={{ position: "absolute", left: 500 - 75, width: 150, top: 8, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "2px 16px", borderRadius: 10, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 34, letterSpacing: 1, fontVariantNumeric: "tabular-nums" }}>{fmtClock(sec)}</div>
      </div>
      {/* gold difference bar: grows toward the leading team's side */}
      <div data-qa-ignore style={{ position: "absolute", left: 500 - 190, width: 380, top: 58, height: 14, borderRadius: 7, background: "rgba(11,31,58,0.14)" }} />
      <div data-qa-ignore style={{ position: "absolute", top: 58, height: 14, borderRadius: 7, background: tcol(side), ...(side === "T1" ? { left: 500 - w } : { left: 500 }), width: w }} />
      <div data-qa-ignore style={{ position: "absolute", left: 498, top: 52, width: 4, height: 26, background: C.navy, borderRadius: 2 }} />
      <div style={{ position: "absolute", left: 310, width: 380, top: 76, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 18, color: tdeep(side), whiteSpace: "nowrap" }}>{lead < 50 ? "ALTIN EŞİT" : `${side} +${lead.toLocaleString("tr-TR")} ALTIN`}</div>
      </div>
    </div>
  );
};

// ---------- scenes (one per narration line, metin.txt order) ----------

// red ban cross drawn over an icon (no sound: map/ban videos have no marker effect)
const BanX: React.FC<{ at: number; size: number }> = ({ at, size }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const a = interpolate(f - at, [0, 5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const b = interpolate(f - at - 3, [0, 5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <svg data-qa-ignore width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {([["M12 12L88 88", a], ["M88 12L12 88", b]] as [string, number][]).map(([d, p], k) => (
        <g key={k}>
          <path d={d} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" strokeDasharray={108} strokeDashoffset={108 * (1 - p)} />
          <path d={d} stroke={C.red} strokeWidth={8.5} strokeLinecap="round" fill="none" strokeDasharray={108} strokeDashoffset={108 * (1 - p)} />
        </g>
      ))}
    </svg>
  );
};

// one ban slot: empty dark square until the icon drops in, then grey + red cross (in-game ban feel)
const BanSlot: React.FC<{ c: string; name: string; at: number; size: number; font?: number }> = ({ c, name, at, size, font = 27 }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, { damping: 11, stiffness: 240, mass: 0.55 });
  const grey = interpolate(f - at - 4, [0, 7], [0, 1], clamp);
  const pop = interpolate(f - at, [2, 5, 12], [0, 1, 0], clamp);
  return (
    <div style={{ width: size, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div style={{ position: "relative", width: size, height: size, borderRadius: 14, background: "rgba(255,255,255,0.09)", border: "3px solid rgba(255,255,255,0.3)", boxShadow: pop > 0 ? `0 0 ${34 * pop}px ${C.red}` : undefined }}>
        {f >= at && (
          <div data-qa-ignore style={{ position: "absolute", inset: 0, translate: `0px ${Math.max(0, 1 - s) * -300}px`, opacity: Math.min(1, s * 2.5) }}>
            <Img src={staticFile(`img/${c}_ikon.png`)} style={{ width: "100%", height: "100%", borderRadius: 11, filter: `grayscale(${grey * 0.9}) brightness(${1 - grey * 0.22})` }} />
          </div>
        )}
        <BanX at={at + 5} size={size} />
      </div>
      <div style={{ ...cond(font, f >= at + 4 ? "#fff" : "rgba(255,255,255,0)"), letterSpacing: 0.5 }}>{name}</div>
    </div>
  );
};
const BANS: [string, string][] = [["Vi", "VI"], ["Qiyana", "QIYANA"], ["Nocturne", "NOCTURNE"], ["XinZhao", "XIN ZHAO"], ["MonkeyKing", "WUKONG"]];

// 0 · hook: KC's 5 bans in game 2, all junglers; T1 still in the semifinal
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const panel = sp(f, -10, { damping: 14, stiffness: 170, mass: 0.7 });
  const ats = [wf(2) - 3, wf(3), wf(4), wf(5) + 6, wf(6) + 4];
  const hit = wf(9);
  const t1 = sp(f, hit - 3, { damping: 11, stiffness: 190, mass: 0.7 });
  const pTop = Math.max(414, interpolate(sp(f, hit - 12, { damping: 15, stiffness: 130, mass: 0.8 }), [0, 1], [590, 414]));
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "KARMINE CORP", at: -8, hi: C.kc }, { t: "2. OYUN", at: -6 }]} />
      <div style={{ position: "absolute", left: 40, width: 1000, top: pTop, height: 372, borderRadius: 26, background: `linear-gradient(165deg, #142C52, ${C.navy})`, border: `4px solid ${C.gold}`, boxShadow: "0 24px 54px rgba(11,31,58,0.4)", opacity: Math.min(1, panel * 1.5), translate: `0px ${(1 - panel) * 70}px` }}>
        <div style={{ position: "absolute", left: 24, top: 18, display: "flex", alignItems: "center", gap: 16 }}>
          <Tile t="KC" size={72} />
          <div style={{ ...cond(50, C.goldSoft), letterSpacing: 1 }}>YASAKLAR</div>
        </div>
        <div style={{ position: "absolute", right: 28, top: 22, ...cond(62, "#fff"), fontVariantNumeric: "tabular-nums" }}>{ats.filter((a) => f >= a + 4).length}/5</div>
        <div style={{ position: "absolute", left: 22, right: 22, top: 106, display: "flex", justifyContent: "space-between" }}>
          {BANS.map(([c, n], k) => <BanSlot key={c} c={c} name={n} at={ats[k]} size={176} />)}
        </div>
      </div>
      {f >= wf(6) && (
        <div style={{ position: "absolute", left: 0, right: 0, top: pTop + 398, display: "flex", justifyContent: "center", scale: `${sp(f, wf(6))}` }}>
          <Pill bg={C.red} size={52}><Img src={staticFile("img/orman_ikon.png")} style={{ width: 60, height: 60 }} /><span>5'İ DE ORMANCI</span></Pill>
        </div>
      )}
      {f >= hit - 3 && (
        <div style={{ position: "absolute", left: 90, top: 960, display: "flex", alignItems: "center", gap: 36, translate: `${(1 - t1) * -160}px 0px`, opacity: Math.min(1, t1 * 2) }}>
          <Tile t="T1" size={270} shine={hit + 2} />
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ ...cond(84, C.navy), textShadow: "0 3px 0 rgba(255,255,255,0.55)" }}>T1 YİNE DE</div>
            <div style={{ ...cond(96, "#fff"), padding: "6px 26px", borderRadius: 16, background: C.t1, boxShadow: `0 16px 34px ${C.t1}66`, scale: `${pulse(f, wf(12), 0.1)}` }}>YARI FİNALDE</div>
          </div>
        </div>
      )}
      <Flash at={hit} max={0.25} />
    </AbsoluteFill>
  );
};

// 1 · context: quarterfinal, 7 November (TR), game 1 T1 35:39, then every ban goes to junglers
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const hit = wf(0) + 6;
  const a = sp(f, hit - 6, { damping: 12, stiffness: 170, mass: 0.7 });
  const shake = useShake([hit], 12);
  const on = sp(f, wf(13) - 4);
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "ÇEYREK FİNAL", w: 0, hi: C.navy }, { t: "7 KASIM", w: 2, hi: C.goldDeep }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 410, height: 240, translate: shake }}>
        <div style={{ position: "absolute", left: 150, top: 0, translate: `${(1 - a) * -130}px 0px`, opacity: Math.min(1, a * 1.5) }}><Tile t="T1" size={230} shine={hit + 2} /></div>
        <div style={{ position: "absolute", right: 150, top: 0, translate: `${(1 - a) * 130}px 0px`, opacity: Math.min(1, a * 1.5) }}><Tile t="KC" size={230} shine={hit + 4} /></div>
        <div style={{ position: "absolute", left: 540 - 70, top: 60, width: 140, height: 100, display: "flex", alignItems: "center", justifyContent: "center", ...cond(86, C.navy), textShadow: "0 3px 0 rgba(255,255,255,0.7)", scale: `${pulse(f, hit, 0.3)}`, opacity: a }}>VS</div>
      </div>
      <Ring at={hit} x={540} y={525} color="#fff" r={420} />
      {f >= wf(4) && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 672, display: "flex", justifyContent: "center", scale: `${sp(f, wf(4))}` }}>
          <Pill bg={C.t1} size={46}>1. OYUN · T1 · 35:39</Pill>
        </div>
      )}
      {f >= wf(5) && f < wf(13) + 8 && (
        <div style={{ position: "absolute", left: 150, width: 780, top: 790, height: 240, ...glass, display: "flex", alignItems: "center", justifyContent: "space-around", scale: `${interpolate(sp(f, wf(5)), [0, 1], [0.85, 1])}`, opacity: Math.min(1, sp(f, wf(5)) * 1.6) }}>
          {([["Yunara", "YUNARA"], ["Viktor", "VIKTOR"], ["Ornn", "ORNN"]] as [string, string][]).map(([c, n]) => (
            <div key={c} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ position: "relative", width: 150, height: 150 }}>
                <div data-qa-ignore style={{ position: "absolute", inset: -4, borderRadius: 18, background: C.t1 }} />
                <Img src={staticFile(`img/${c}_ikon.png`)} style={{ position: "absolute", inset: 0, width: 150, height: 150, borderRadius: 14 }} />
              </div>
              <div style={cond(34, C.t1Deep)}>{n}</div>
            </div>
          ))}
        </div>
      )}
      {f >= wf(13) - 4 && (
        <div style={{ position: "absolute", left: 60, width: 960, top: 780, height: 500, borderRadius: 26, background: `linear-gradient(165deg, #142C52, ${C.navy})`, border: `4px solid ${C.gold}`, boxShadow: "0 24px 54px rgba(11,31,58,0.4)", opacity: Math.min(1, on * 1.6), translate: `0px ${(1 - on) * 60}px` }}>
          <div style={{ position: "absolute", left: 28, top: 24, display: "flex", alignItems: "center", gap: 22 }}>
            <Tile t="T1" size={120} />
            <div>
              <div style={{ ...cond(92, "#fff") }}>ONER</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
                <Img src={staticFile("img/orman_ikon.png")} style={{ width: 40, height: 40 }} />
                <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, color: C.goldSoft }}>ORMANCI</div>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", left: 28, right: 28, top: 172, display: "flex", justifyContent: "space-between" }}>
            {BANS.map(([c, n], k) => <BanSlot key={c} c={c} name={n} at={wf(16) + k * 5} size={166} font={26} />)}
          </div>
          {f >= wf(18) && (
            <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", scale: `${sp(f, wf(18))}` }}>
              <Pill bg={C.red} size={46}>BÜTÜN YASAKLAR ORMANCIYA</Pill>
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};

// 2 · Oner's Trundle, 29:42 counter, series 2-0
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const card = sp(f, 2, { damping: 14, stiffness: 170, mass: 0.7 });
  const pick = sp(f, wf(1) - 2, { damping: 12, stiffness: 210, mass: 0.6 });
  const secs = Math.round(interpolate(f, [wf(2), wf(6)], [0, 1782], { ...clamp, easing: Easing.out(Easing.quad) }));
  const done = wf(6);
  const sc = sp(f, done - 2);
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "ONER", w: 0, hi: C.t1 }, { t: "TRUNDLE", w: 1, c: C.t1Deep }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 414, height: 450, borderRadius: 26, overflow: "hidden", border: `5px solid ${C.gold}`, boxShadow: "0 24px 54px rgba(11,31,58,0.38)", translate: `${(1 - card) * -90}px 0px`, opacity: Math.min(1, card * 1.6) }}>
        <Img src={staticFile("img/Trundle_splash.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% 22%", scale: `${1.04 + 0.0012 * f}` }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 128, background: "linear-gradient(0deg, rgba(11,31,58,0.92), rgba(11,31,58,0.55))", display: "flex", alignItems: "center", gap: 20, padding: "0 22px", translate: `0px ${(1 - pick) * 128}px` }}>
          <Img src={staticFile("img/Trundle_ikon.png")} style={{ width: 96, height: 96, borderRadius: 14, border: "3px solid #fff" }} />
          <div>
            <div style={cond(62, "#fff")}>ONER · TRUNDLE</div>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 25, color: C.goldSoft, marginTop: 4 }}>2. OYUN · 1/1/16</div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, width: 460, top: 890, height: 240, ...glass, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, color: C.navy }}>OYUN SÜRESİ</div>
        <div style={{ ...cond(128, f >= done ? C.t1 : C.navy), fontVariantNumeric: "tabular-nums", scale: `${pulse(f, done, 0.14)}` }}>{fmtClock(secs)}</div>
      </div>
      <div style={{ position: "absolute", left: 550, width: 470, top: 890, height: 240, ...glass, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, opacity: f >= done - 2 ? Math.min(1, sc * 1.6) : 0.0, scale: `${f >= done - 2 ? interpolate(sc, [0, 1], [0.8, 1]) : 1}` }}>
        <Tile t="T1" size={128} />
        <div style={cond(92)}>2-0</div>
        <Tile t="KC" size={128} />
      </div>
      {f >= done && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1170, display: "flex", justifyContent: "center", scale: `${sp(f, done)}` }}>
          <Pill bg={C.t1} size={50}>30 DAKİKAYA VARMADAN</Pill>
        </div>
      )}
    </AbsoluteFill>
  );
};

// 3 · KC's game 3: 2 Barons + Elder Dragon (36:44), series 2-1; the real story is game 4
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const kc = sp(f, wf(2) - 2, { damping: 12, stiffness: 170, mass: 0.7 });
  const sc = sp(f, wf(8) - 2);
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "3. OYUN", w: 0, hi: C.navy }, { t: "KC ALIYOR", w: 2, c: C.kcDeep }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 414, height: 300, ...glass, display: "flex", alignItems: "center", gap: 40, padding: "0 40px", opacity: Math.min(1, kc * 1.6), translate: `0px ${(1 - kc) * 60}px` }}>
        <Tile t="KC" size={230} shine={wf(2) + 4} />
        <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
          <Pill bg={C.kc} size={50} style={{ scale: `${sp(f, wf(4))}`, visibility: f >= wf(4) ? "visible" : "hidden" }}>2 BARON</Pill>
          <Pill bg={C.kcDeep} size={50} style={{ scale: `${sp(f, wf(6))}`, visibility: f >= wf(6) ? "visible" : "hidden" }}>KADİM EJDERHA</Pill>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, color: C.navy, visibility: f >= wf(4) ? "visible" : "hidden" }}>Oyun süresi 36:44</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 200, width: 680, top: 740, height: 240, ...glass, display: "flex", alignItems: "center", justifyContent: "center", gap: 44, opacity: f >= wf(8) - 2 ? Math.min(1, sc * 1.6) : 0, scale: `${f >= wf(8) - 2 ? interpolate(sc, [0, 1], [0.8, 1]) : 1}` }}>
        <Tile t="T1" size={150} />
        <div style={{ ...cond(130), scale: `${pulse(f, wf(8), 0.14)}` }}>2-1</div>
        <Tile t="KC" size={150} />
      </div>
      {f >= wf(10) && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1040, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <div style={{ ...cond(80, C.navy), textShadow: "0 3px 0 rgba(255,255,255,0.55)", scale: `${sp(f, wf(10))}` }}>ASIL HİKÂYE</div>
          {f >= wf(12) - 2 && <div style={{ ...cond(150, "#fff"), padding: "6px 44px", borderRadius: 22, background: C.red, boxShadow: `0 20px 44px ${C.red}66`, scale: `${sp(f, wf(12) - 2, { damping: 10, stiffness: 220, mass: 0.6 })}` }}>4. OYUN</div>}
        </div>
      )}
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
// pill under the dragon pit
const PitPill: React.FC<{ at: number; until?: number; bg: string; children: React.ReactNode; dy?: number }> = ({ at, until, bg, children, dy = 130 }) => {
  const f = useCurrentFrame();
  if (f < at || (until !== undefined && f >= until)) return null;
  return (
    <div style={{ position: "absolute", left: sx(PIT.dragon[0]) - 320, width: 640, top: sy(PIT.dragon[1]) + dy, display: "flex", justifyContent: "center", scale: `${sp(f, at)}` }}>
      <Pill bg={bg} size={34}>{children}</Pill>
    </div>
  );
};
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

const S4: React.FC = () => {
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "KC", w: 0, hi: C.kc }, { t: "İYİ BAŞLIYOR", w: 2 }]}>
      <PitPill at={wf(9)} bg={C.kc}>EJDERLERDE 2-1 KC</PitPill>
    </MapScene>
  );
};
const S5: React.FC = () => {
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "KIRILMA", w: 0, hi: C.t1 }, { t: "22. DK", w: 1, c: C.t1Deep }]}>
      <Stamp text="19 SN" color={C.t1} at={wf(11)} size={62} rot={-3} solid style={{ left: 730, top: 1244 }} />
      <Stamp text="5 OYUNCU" color={C.t1} at={wf(17)} size={62} rot={-3} solid style={{ left: 430, top: 1244 }} />
    </MapScene>
  );
};
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const second = f >= wf(14);
  return (
    <MapScene toks={[{ t: "T1 BARON", w: 1, hi: C.t1 }, { t: "KC", w: 7, hi: C.kc }, { t: "BIRAKMIYOR", w: 9 }]}>
      {f >= wf(3) && (
        <div style={{ position: "absolute", left: 530, top: 1240, scale: `${sp(f, second ? wf(14) : wf(3))}` }}>
          <Pill bg={C.t1} size={44}>T1 +{second ? "2.073" : "4.594"} ALTIN</Pill>
        </div>
      )}
    </MapScene>
  );
};
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const late = f >= wf(10);
  return (
    <MapScene toks={late ? [{ t: "32. DK", at: wf(10), hi: C.navy, size: 68 }, { t: "EJDER RUHU", at: wf(12), hi: C.t1, size: 68 }, { t: "+ 2. BARON", at: wf(15), c: C.t1Deep, size: 68 }] : [{ t: "27. DK", w: 0, hi: C.navy, size: 68 }, { t: "PEYZ", w: 2, hi: C.t1, size: 68 }, { t: "6 SN'DE 3 LEŞ", w: 5, c: C.t1Deep, size: 68 }]}>
      <ChampCard at={wf(3)} until={wf(10)} c="MissFortune" top={1236} left={570} title="PEYZ" sub="Miss Fortune" />
      <PitPill at={wf(12)} until={wf(15)} bg={C.t1}>4. EJDER · RUH T1'İN</PitPill>
    </MapScene>
  );
};
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <MapScene toks={f < wf(1) ? [{ t: "T1 ÜSSTE", at: 0, hi: C.t1 }] : [{ t: "35. DK", w: 1, hi: C.navy }, { t: "MAÇ BİTİYOR", w: 3, c: C.t1Deep }]}>
      <PlaceLabel x={150} y={488} text="KC NEXUS" color={C.t1} at={wf(3)} big />
      <Stamp text="T1 KAZANDI" color={C.t1} at={wf(3)} size={84} rot={-5} solid style={{ left: 480, top: 610 }} />
      <ChampCard at={wf(4)} c="MissFortune" top={1056} left={500} title="PEYZ · 11 / 0 / 5" sub="11 leş, 0 ölüm" />
      <ChampCard at={wf(12)} c="Neeko" top={1160} left={500} title="KERIA · 0 / 0 / 14" sub="Neeko, 14 asist" />
      <Flash at={wf(3)} max={0.3} />
    </MapScene>
  );
};

// 9 · series 3-1, KC out (red cross on the logo, "ELENDİ" outside the logo, G36), semifinal vs BLG + question
const S9: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const card = sp(f, 0);
  const sf = sp(f, wf(7) - 3);
  const q = sp(f, wf(15) - 3);
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "ÜST ÜSTE", w: 0 }, { t: "6. YARI FİNAL", w: 3, hi: C.t1 }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 414, height: 330, ...glass, display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "24px 60px", opacity: Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 60}px` }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <Tile t="T1" size={190} shine={6} />
          <Pill bg={C.green} size={28}>YARI FİNALDE</Pill>
        </div>
        <div style={{ ...cond(130), marginTop: 36 }}>3-1</div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <Tile t="KC" size={190} out={8} />
          {f >= 10 && <Pill bg={C.red} size={28} style={{ scale: `${sp(f, 10)}` }}>ELENDİ</Pill>}
        </div>
      </div>
      {f >= wf(7) - 3 && (
        <div style={{ position: "absolute", left: 90, width: 900, top: 768, height: 200, ...glass, display: "flex", alignItems: "center", justifyContent: "center", gap: 30, opacity: Math.min(1, sf * 1.5), translate: `0px ${(1 - sf) * 50}px` }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <div style={cond(40, C.navy)}>YARI FİNAL</div>
            {f >= wf(11) - 2 && <Pill bg={C.navy} color={C.goldSoft} size={28} style={{ scale: `${sp(f, wf(11) - 2)}` }}>9 KASIM · 01:00</Pill>}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <Tile t="T1" size={124} />
            <div style={cond(28, C.t1Deep)}>T1</div>
          </div>
          <div style={cond(56, C.navy)}>VS</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, scale: `${sp(f, wf(8) - 2)}` }}>
            <Tile t="BLG" size={124} shine={wf(8)} />
            <div style={cond(28, C.blgDeep)}>BLG</div>
          </div>
        </div>
      )}
      <div style={{ position: "absolute", left: 40, right: 40, top: 996, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, opacity: f >= wf(15) - 3 ? Math.min(1, q * 1.5) : 0, scale: `${interpolate(q, [0, 1], [0.85, 1])}` }}>
        <div style={{ ...cond(84, "#fff"), padding: "8px 26px", borderRadius: 20, background: C.navy, boxShadow: "0 18px 40px rgba(11,31,58,0.35)" }}>ÜST ÜSTE 4. KUPA?</div>
        {f >= wf(23) && <Pill bg={C.red} size={46} style={{ scale: `${sp(f, wf(23))}` }}>YORUMLARA YAZ</Pill>}
      </div>
    </AbsoluteFill>
  );
};

// 10 · follow + result card
const S10: React.FC = () => {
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
          <Pill bg={C.navy} color={C.goldSoft} size={30}>ÇEYREK FİNAL · 4. OYUN · 35:15</Pill>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "0 20px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="T1" size={150} />
            <Pill bg={C.green} size={26}>KAZANDI</Pill>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 14, gap: 6 }}>
            <div style={cond(120)}>17-8</div>
            <div style={cond(44, C.navy)}>LEŞ</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="KC" size={150} out={-20} />
            <Pill bg={C.red} size={26}>KAYBETTİ</Pill>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];
const ACCENT = [C.kc, C.navy, C.t1, C.kc, C.kc, C.t1, C.t1, C.t1, C.t1, C.green, C.red];
// series score in the top bar: 1-0, 2-0, 2-1, 3-1 (changes on the spoken word that ends the game)
const seriesAt = (f: number) => (f >= absWord(8, 3) ? "3-1" : f >= absWord(3, 8) ? "2-1" : f >= absWord(2, 6) ? "2-0" : "1-0");
const seriesChange = (f: number) => [absWord(2, 6), absWord(3, 8), absWord(8, 3)].filter((a) => a <= f).pop() ?? -100;

// ---------- mascot: small, in the headline row, never on the map ----------
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string][] };
const MASCOT: MK[] = [
  { pose: "sc_sasirma", x: 906, y: 286, size: 122, react: [[9, "sc_gosterme"]] },
  { pose: "sc_gosterme", x: 906, y: 286, size: 122, flip: true },
  { pose: "sc_duruyor", x: 906, y: 286, size: 122 },
  { pose: "sc_gosterme", x: 906, y: 286, size: 122, flip: true, react: [[10, "sc_sasirma"]] },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160 },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160, react: [[11, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true },
  { pose: "sc_sasirma", x: 890, y: 286, size: 160 },
  { pose: "sc_gulme", x: 890, y: 286, size: 160 },
  { pose: "sc_gosterme", x: 906, y: 286, size: 122, flip: true },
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

// whip wipes between package scenes, into the map and into the ending — map scenes flow into each other on game time
const WIPE_AT = [1, 2, 3, 4, 9];
const Wipes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {WIPE_AT.map((k) => {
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
  const prog = f / SHORT_FRAMES;
  const change = seriesChange(f);
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 60, top: 206, height: 58, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ padding: "6px 20px", borderRadius: 12, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 36, letterSpacing: 2 }}>WORLDS 2026</div>
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "rgba(255,255,255,0.9)", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>ÇEYREK FİNAL</div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, padding: "4px 14px", borderRadius: 12, background: C.navy, scale: `${pulse(f, change, 0.14)}` }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 20, color: C.goldSoft, letterSpacing: 1 }}>SERİ</div>
          <Tile t="T1" size={46} />
          <div style={{ ...cond(42, C.goldSoft), fontVariantNumeric: "tabular-nums" }}>{seriesAt(f)}</div>
          <Tile t="KC" size={46} />
        </div>
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(11,31,58,0.14)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${C.kc}, ${C.t1})` }} />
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

// ---------- sound effects: pop per ban and objective, quiet under the voice ----------
// kanal.json recete.sfx (kullanıcı 2026-11-03): effects never bury the voice; no marker/"kalem" sound in map videos
const SFX_GAIN = 0.45;
const talkingAt = (f: number) => lines.some((L) => f / FPS >= L.start - 0.1 && f / FPS <= L.end + 0.1);
const sfxList = (): [number, string, number][] => {
  const out: [number, string, number][] = [];
  for (const k of WIPE_AT) out.push([sceneStart(k) - 6, "gecis", 0.45]);
  out.push([sceneStart(10) + 2, "pop", 0.4]);
  const w0 = (w: number) => absWord(0, w);
  for (const at of [w0(2) - 3, w0(3), w0(4), w0(5) + 6, w0(6) + 4]) out.push([at + 1, "pop", 0.4]);
  out.push([absWord(0, 9), "vurgu", 0.45], [absWord(2, 6), "vurgu", 0.45], [absWord(3, 4), "ding", 0.4], [absWord(3, 12), "vurgu", 0.45]);
  for (let i = 4; i <= 8; i++) {
    const cfg = CFG[i]!;
    const wf = (w: number) => absWord(i, w) - sceneStart(i);
    const ks = clockKeys(i, wf);
    const s0 = cfg.clock[0][1], s1 = cfg.clock[cfg.clock.length - 1][1];
    for (const [s] of [...DRAGONS, ...BARONS]) if (s > s0 && s <= s1) out.push([sceneStart(i) + frameOf(ks, s), "ding", 0.4]);
  }
  out.push([absWord(5, 17), "vurgu", 0.5], [absWord(8, 3), "vurgu", 0.5]);
  return out.map(([at, name, vol]) => [at, name, talkingAt(at) ? vol * 0.5 : vol]);
};
// ElevenLabs arena cheer on the nexus (library effect, no new credits): 0.04 while talking, 0.06 in gaps
const ARENA_AT = () => absWord(8, 3);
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
        <Img src={staticFile("img/kapak.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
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
