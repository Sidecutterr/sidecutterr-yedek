import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, lineStart, SHORT_FRAMES } from "./data";

// Sidecutterr · "harita simülasyonu": Worlds 2026 Swiss R5 (elimination, Bo3), BLG–HLE game 1 (41:51), told on Riot's
// Summoner's Rift map (Data Dragon map11.png) with Data Dragon champion icons moving on it. Design language = "espor yayın paketi".
// EVERYTHING on the map runs on GAME TIME: each scene maps its frames to game seconds (CLOCK keys on spoken words);
// kills, dragons, Barons, gold difference and token positions are looked up from that game second (gol.gg timeline 83692).
// Locations: gol.gg's timeline has a minimap point (512×512, same orientation as map11) for every kill -> fights stand
// where gol.gg puts them (tokens spread a little so icons do not cover each other). Pits, lanes, towers and bases are fixed
// map places (tower spots approximate). Monsters have no Data Dragon icon -> text label at the pit. Nothing important below y 1450.

const HAS_COVER = true; // final: cover in the first 4 frames (calisma/kapak/birlestir.py)

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0B1F3A", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  blg: "#1E9BD7", blgDeep: "#0E5F8C", hle: "#F27420", hleDeep: "#B04F0B", dk: "#16A894", red: "#E0322B", green: "#1F9E55", violet: "#7A4FD0",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LOGO: Record<string, string> = { BLG: "blg.png", HLE: "hle.svg", DK: "dk.svg" };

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

// ---------- match data (gol.gg 83692 timeline; BLG = blue side, HLE = red side) ----------
type Team = "BLG" | "HLE";
const CH: Record<string, { team: Team; player: string; name: string }> = {
  Gnar: { team: "BLG", player: "Bin", name: "Gnar" },
  LeeSin: { team: "BLG", player: "Xun", name: "Lee Sin" },
  Orianna: { team: "BLG", player: "Knight", name: "Orianna" },
  Ezreal: { team: "BLG", player: "Viper", name: "Ezreal" },
  Nautilus: { team: "BLG", player: "ON", name: "Nautilus" },
  Rumble: { team: "HLE", player: "Zeus", name: "Rumble" },
  JarvanIV: { team: "HLE", player: "Kanavi", name: "Jarvan IV" },
  Cassiopeia: { team: "HLE", player: "Zeka", name: "Cassiopeia" },
  Corki: { team: "HLE", player: "Gumayusi", name: "Corki" },
  Alistar: { team: "HLE", player: "Delight", name: "Alistar" },
};
// every kill: [game second, killer champ, victim champ] (gol.gg page-timeline, all 37: BLG 19, HLE 18)
const KILLS: [number, string, string][] = [
  [309, "LeeSin", "Cassiopeia"], [532, "Corki", "Nautilus"], [532, "Cassiopeia", "LeeSin"], [689, "LeeSin", "Alistar"], [689, "Gnar", "Cassiopeia"],
  [717, "Orianna", "Rumble"], [939, "Orianna", "Rumble"], [998, "Cassiopeia", "Gnar"], [1001, "Rumble", "Nautilus"], [1007, "Corki", "LeeSin"],
  [1007, "Orianna", "JarvanIV"], [1113, "Cassiopeia", "Nautilus"], [1113, "LeeSin", "Alistar"], [1121, "JarvanIV", "Gnar"], [1395, "Orianna", "Alistar"],
  [1399, "Rumble", "Orianna"], [1401, "Ezreal", "JarvanIV"], [1412, "Ezreal", "Rumble"], [1414, "Cassiopeia", "Nautilus"], [1416, "Cassiopeia", "LeeSin"],
  [1489, "Cassiopeia", "LeeSin"], [1493, "Ezreal", "Alistar"], [1494, "Corki", "Gnar"], [1801, "Ezreal", "Alistar"], [2114, "Corki", "LeeSin"],
  [2119, "Rumble", "Nautilus"], [2318, "Corki", "Nautilus"], [2326, "Gnar", "Alistar"], [2327, "JarvanIV", "Gnar"], [2329, "Corki", "LeeSin"],
  [2367, "Ezreal", "Corki"], [2464, "Corki", "Gnar"], [2465, "Orianna", "JarvanIV"], [2466, "Orianna", "Corki"], [2466, "Orianna", "Cassiopeia"],
  [2469, "Orianna", "Rumble"], [2472, "Ezreal", "Alistar"],
];
// 6:07 Cehennem, 11:20 Bulut (HLE); 18:25, 24:46, 30:27 Dağ (BLG); 35:37 Dağ (HLE, blocks soul); 40:46 Dağ = BLG soul
const DRAGONS: [number, Team][] = [[367, "HLE"], [680, "HLE"], [1105, "BLG"], [1486, "BLG"], [1827, "BLG"], [2137, "HLE"], [2446, "BLG"]];
const BARONS: [number, Team][] = [[2171, "HLE"]];
// team gold difference BLG − HLE per minute (gol.gg golddatas); index 42 = end of game 41:51
const GOLD = [0, 0, 218, 184, -101, -114, 546, 868, 338, -359, -611, -808, 878, 313, 426, 197, 1107, -726, -1222, -1593, -1570, -1884, -2372, -1919, -1294, -2220, -2347, -2461, -2744, -2237, -2090, -1591, -495, -460, -346, -713, -1621, -2921, -2766, -5201, -4403, -4078, 2011];
// team total gold per minute (gol.gg page-timeline "golddatas", sum of the 5 players); BLG − HLE equals GOLD above
const TOTAL: Record<Team, number[]> = {
  BLG: [2500, 2500, 4055, 5603, 6873, 8378, 10465, 12231, 13381, 15155, 16621, 18131, 21276, 22972, 24781, 26298, 28991, 30931, 32223, 34182, 35934, 37723, 39191, 41304, 44290, 45888, 47406, 49203, 50849, 52833, 54374, 56652, 58708, 60265, 62072, 63651, 64770, 66418, 67980, 69314, 72030, 73387, 80910],
  HLE: [2500, 2500, 3837, 5419, 6974, 8492, 9919, 11363, 13043, 15514, 17232, 18939, 20398, 22659, 24355, 26101, 27884, 31657, 33445, 35775, 37504, 39607, 41563, 43223, 45584, 48108, 49753, 51664, 53593, 55070, 56464, 58243, 59203, 60725, 62418, 64364, 66391, 69339, 70746, 74515, 76433, 77465, 78899],
};
const END = 2511;
// strip shows the gol.gg per-minute value (no interpolation: the number the narration says stays on screen)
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
const NEXUS_HLE: [number, number] = [432, 80];

// ---------- per-scene game script ----------
// clock: [word index (or "end"), game second] keys; tokens: champ -> waypoints [game second, x, y] (map px)
// places: buildings lit in the destroying team's colour at that game second (tower spots approximate)
type Way = [number, number, number][];
type Place = { x: number; y: number; text: string; team: Team; sec: number; dy?: number };
type SceneCfg = { clock: [number | "end", number][]; tokens?: Record<string, Way>; places?: Place[]; nexus?: boolean; killTo?: number; hidePits?: boolean };
// kills drawn in a scene (strike line, death cross, kill feed): inside the clock range and not after killTo
const killWin = (cfg: SceneCfg) => [cfg.clock[0][1], Math.min(cfg.killTo ?? Infinity, cfg.clock[cfg.clock.length - 1][1])];
const T = (...w: Way) => w;
const CFG: (SceneCfg | null)[] = [
  // 0 hook: clock sweeps the whole game over the gold graph (39:00 HLE +5.201, the fight at 41:05 flips it)
  { clock: [[0, 0], [6, 2340], [11, 2465], [15, END], ["end", END]] },
  // 1 context: start of game
  { clock: [[0, 0], ["end", 0]] },
  // 2 · 5:09 Xun first blood on Zeka (gol.gg point, mid), 6:07 + 11:20 HLE dragons (Kanavi)
  {
    clock: [[0, 295], [4, 309], [7, 330], [9, 367], [10, 680], ["end", 682]], killTo: 320,
    tokens: {
      Cassiopeia: T([295, 300, 226], [305, 280, 244]), LeeSin: T([295, 205, 318], [307, 262, 258]), Orianna: T([295, 228, 290]),
      JarvanIV: T([295, 395, 252], [330, 380, 300], [367, 358, 336], [680, 358, 336]),
    },
  },
  // 3 · 16:38–16:47 mid/river fight (gol.gg points: Bin, ON, Xun fall; Knight kills Kanavi), 16:51 HLE first tower (BLG outer mid)
  {
    clock: [[0, 985], [3, 996], [4, 998], [5, 1001], [6, 1007], [8, 1011], [9, 1020], ["end", 1022]],
    places: [{ x: 150, y: 296, text: "İLK KULE", team: "HLE", sec: 1011 }],
    tokens: {
      Gnar: T([985, 330, 362], [996, 305, 325]), Nautilus: T([985, 245, 330], [999, 268, 300]), LeeSin: T([985, 205, 290], [1005, 238, 250]),
      Orianna: T([985, 215, 345], [1004, 232, 336], [1011, 205, 372]), Ezreal: T([985, 190, 372], [1004, 200, 366], [1011, 172, 400]),
      Cassiopeia: T([985, 365, 285], [996, 345, 300]), Rumble: T([985, 318, 240], [999, 305, 268]),
      Corki: T([985, 285, 200], [1005, 268, 220], [1011, 198, 268]), JarvanIV: T([985, 330, 330], [1005, 275, 348]),
      Alistar: T([985, 360, 330], [998, 340, 345]),
    },
  },
  // 4 · BLG dragons 18:25 + 24:46 (Xun), 30:27 (Bin) -> 3 dragons, soul is one away
  {
    clock: [[0, 1095], [2, 1105], [3, 1486], [6, 1827], ["end", 1832]],
    tokens: {
      LeeSin: T([1095, 312, 402], [1105, 330, 392], [1480, 318, 404], [1486, 330, 392], [1800, 300, 430]),
      Gnar: T([1095, 285, 440], [1800, 292, 445], [1827, 372, 392]),
    },
  },
  // 5 · 35:14 Gumayusi -> Xun, 35:19 Zeus -> ON (gol.gg points), 35:37 Kanavi takes the dragon (soul blocked), 36:11 Baron
  {
    clock: [[0, 2105], [1, 2114], [2, 2119], [4, 2130], [6, 2137], [9, 2150], [10, 2171], ["end", 2172]],
    tokens: {
      LeeSin: T([2105, 304, 322], [2112, 288, 296]), Nautilus: T([2105, 302, 376], [2117, 284, 348]),
      Corki: T([2105, 340, 250], [2112, 330, 262], [2125, 330, 318], [2140, 318, 318], [2166, 218, 192]),
      Rumble: T([2105, 245, 270], [2117, 250, 330], [2140, 270, 330], [2166, 122, 196]),
      JarvanIV: T([2105, 372, 300], [2130, 380, 340], [2140, 380, 340], [2168, 170, 210]),
      Cassiopeia: T([2105, 350, 215], [2125, 350, 285], [2140, 350, 285], [2166, 218, 138]),
      Alistar: T([2105, 300, 245], [2125, 300, 290], [2140, 296, 290], [2166, 118, 138]),
    },
  },
  // 6 · Baron push: 36:01 mid T2, 37:14 bot T2, 38:43 top T2, 39:02 top T3, 39:05 top inhibitor (BLG's);
  //     38:38–38:49 fight at BLG's top tower (gol.gg points: ON, Delight, Bin, Xun); 39:00 HLE +5.201
  {
    clock: [[0, 2175], [1, 2240], [2, 2316], [3, 2329], [4, 2340], ["end", 2345]],
    places: [
      { x: 246, y: 466, text: "KULE", team: "HLE", sec: 2234 },
      { x: 42, y: 262, text: "KULE", team: "HLE", sec: 2323 }, { x: 42, y: 318, text: "KULE", team: "HLE", sec: 2342 },
      { x: 50, y: 360, text: "İNHİBİTÖR", team: "HLE", sec: 2345 },
    ],
    tokens: {
      Corki: T([2175, 220, 170], [2300, 175, 215], [2318, 180, 240]),
      Rumble: T([2175, 190, 150], [2300, 165, 185], [2340, 160, 196]),
      JarvanIV: T([2175, 236, 196], [2310, 200, 290], [2327, 182, 310]),
      Alistar: T([2175, 208, 214], [2315, 150, 266], [2326, 140, 276]),
      Cassiopeia: T([2175, 250, 226], [2320, 222, 262], [2345, 215, 282]),
      Nautilus: T([2175, 118, 410], [2310, 100, 280], [2318, 100, 250]),
      Gnar: T([2175, 142, 420], [2320, 100, 330], [2327, 100, 318]),
      LeeSin: T([2175, 168, 430], [2322, 140, 360], [2329, 140, 350]),
    },
  },
  // 7 · 40:46 Xun takes the 4th BLG dragon = soul; both teams gather around the dragon side of the river
  {
    clock: [[0, 2425], [5, 2440], [6, 2446], ["end", 2452]],
    tokens: {
      LeeSin: T([2425, 300, 446], [2440, 372, 404], [2446, 384, 386]), Orianna: T([2425, 258, 426], [2446, 312, 404]),
      Ezreal: T([2425, 280, 466], [2446, 388, 412]), Nautilus: T([2425, 322, 474], [2446, 366, 436]), Gnar: T([2425, 238, 446], [2446, 296, 440]),
      Rumble: T([2425, 250, 250], [2446, 300, 300]), JarvanIV: T([2425, 292, 238], [2446, 345, 292]),
      Cassiopeia: T([2425, 322, 216], [2446, 322, 258]), Corki: T([2425, 352, 238], [2446, 380, 270]), Alistar: T([2425, 384, 258], [2446, 405, 304]),
    },
  },
  // 8 · 41:04 Gumayusi -> Bin, 41:05–41:09 Knight: Kanavi, Gumayusi, Zeka, Zeus; 41:12 Viper -> Delight = ace
  //     (gol.gg puts all five kills at ~(335–345, 282–290); icons spread around that spot)
  {
    clock: [[0, 2455], [1, 2464], [2, 2464.4], [10, 2465], [12, 2466], [14, 2469], [17, 2472], ["end", 2474]], hidePits: true,
    tokens: {
      Rumble: T([2452, 300, 300], [2462, 300, 280]), JarvanIV: T([2452, 345, 292], [2462, 348, 282]),
      Corki: T([2452, 380, 270], [2462, 388, 250]), Cassiopeia: T([2452, 322, 258], [2462, 330, 236]),
      Alistar: T([2452, 405, 304], [2462, 418, 300], [2468, 430, 268], [2472, 432, 240]),
      Gnar: T([2452, 296, 440], [2462, 300, 322]), LeeSin: T([2452, 384, 386], [2462, 378, 312]),
      Orianna: T([2452, 312, 404], [2464, 338, 326]), Ezreal: T([2452, 388, 412], [2466, 418, 338], [2472, 420, 290]),
      Nautilus: T([2452, 366, 436], [2464, 400, 352]),
    },
  },
  // 9 · BLG walks up mid to HLE's nexus: 41:24 T2, 41:31 T3, 41:34 inhibitor, 41:51 nexus
  {
    clock: [[0, 2474], [3, 2484], [5, 2494], [9, END], ["end", END]], nexus: true,
    tokens: {
      LeeSin: T([2474, 378, 312], [2484, 332, 236], [2511, 400, 112]), Orianna: T([2474, 338, 326], [2484, 300, 226], [2511, 418, 140]),
      Ezreal: T([2474, 420, 290], [2484, 352, 200], [2511, 448, 124]), Nautilus: T([2474, 400, 352], [2484, 322, 250], [2511, 380, 92]),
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

const Count: React.FC<{ to: number; at: number; dur?: number; style?: React.CSSProperties; fmt?: (n: number) => string }> = ({ to, at, dur = 12, style, fmt }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f - at, [0, dur], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return <span style={{ display: "inline-block", fontVariantNumeric: "tabular-nums", scale: `${pulse(f, at + dur, 0.18)}`, ...style }}>{fmt ? fmt(v) : v}</span>;
};

const glass: React.CSSProperties = { background: "rgba(255,255,255,0.9)", border: "3px solid rgba(255,255,255,0.98)", borderRadius: 28, boxShadow: "0 22px 50px rgba(11,31,58,0.24)" };
const cond = (size: number, color: string = C.navy, extra?: React.CSSProperties): React.CSSProperties => ({ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1, whiteSpace: "nowrap", ...extra });
const tcol = (t: Team) => (t === "BLG" ? C.blg : C.hle);
const tdeep = (t: Team) => (t === "BLG" ? C.blgDeep : C.hleDeep);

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

// ---------- background (mid-tone: Corki splash while HLE leads, Orianna from the soul on; blurred, light veil) ----------
const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const art = f < sceneStart(7) ? "Corki" : "Orianna";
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
      {drags.map(([s, t], j) => <Ring key={`dr${j}`} at={frameOf(ks, s)} x={sx(PIT.dragon[0])} y={sy(PIT.dragon[1])} color={tcol(t)} r={190} />)}
      {barons.map(([s, t], j) => <Ring key={`br${j}`} at={frameOf(ks, s)} x={sx(PIT.baron[0])} y={sy(PIT.baron[1])} color={tcol(t)} r={190} />)}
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
      {nexusF > 0 && <Ring at={nexusF} x={sx(NEXUS_HLE[0])} y={sy(NEXUS_HLE[1])} color={C.blg} r={300} />}
      {(cfg?.places ?? []).map((p, j) => <Ring key={`pl${j}`} at={frameOf(ks, p.sec)} x={sx(p.x)} y={sy(p.y)} color={tcol(p.team)} r={120} />)}
      {/* tokens, then their names on top */}
      {names.map((c, j) => {
        const [x, y] = posAt(toks[c], sec);
        return <Token key={c} c={c} x={x} y={y} deadAt={deathF(c)} enter={j * 2 - 4} hot={strikes.some(([s, k]) => k === c && Math.abs(frameOf(ks, s) - f) < 14)} />;
      })}
      {/* fixed places (map scenes only) */}
      {!bare && <>
      {!cfg?.hidePits && <PlaceLabel x={PIT.baron[0]} y={PIT.baron[1]} text="BARON" color={curBaron ? tcol(curBaron[1]) : undefined} at={curBaron ? frameOf(ks, curBaron[0]) : -100} />}
      {!cfg?.hidePits && <PlaceLabel x={PIT.dragon[0]} y={PIT.dragon[1]} text="EJDER" color={curDrag ? tcol(curDrag[1]) : undefined} at={curDrag ? frameOf(ks, curDrag[0]) : -100} />}
      <PlaceLabel x={70} y={455} text="BLG ÜSSÜ" dy={-10} />
      {!cfg?.nexus && <PlaceLabel x={442} y={58} text="HLE ÜSSÜ" dy={-20} />}
      {(cfg?.places ?? []).map((p, j) => {
        const at = frameOf(ks, p.sec);
        return <PlaceLabel key={`pt${j}`} x={p.x} y={p.y} text={p.text} dy={p.dy} color={f >= at ? tcol(p.team) : undefined} at={at} />;
      })}
      </>}
      {(() => {
        const cur = [...strikes].reverse().find(([s]) => f >= frameOf(ks, s) - 3);
        if (!cur) return null;
        const at = frameOf(ks, cur[0]) - 3;
        if (f - at > 40) return null; // names only right after the kill (kill feed keeps them)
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
  const names = Object.keys(cfg.tokens);
  const evs = KILLS.filter(([s, k, v]) => s >= killWin(cfg)[0] && s <= killWin(cfg)[1] && names.includes(k) && names.includes(v)).map(([s, k, v]) => ({ at: frameOf(ks, s), k, v }));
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
  const side: Team = g > 0 ? "BLG" : "HLE";
  const kd = killsAt("BLG", sec), kt = killsAt("HLE", sec);
  const obj = (t: Team) => `EJDER ${count(DRAGONS, sec, (x) => x === t)} · BARON ${count(BARONS, sec, (x) => x === t)}`;
  if (i >= 10) return null;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 1338, height: 112, ...glass, borderRadius: 24, opacity: Math.min(1, enter * 1.4), translate: `0px ${(1 - enter) * 60}px` }}>
      <div style={{ position: "absolute", left: 14, top: 16 }}><Tile t="BLG" size={80} /></div>
      <div style={{ position: "absolute", left: 104, top: 4, width: 176, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={cond(54, C.blgDeep)}>{kd}</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 14, color: C.navy, whiteSpace: "nowrap", marginTop: 3 }}>{obj("BLG")}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 16, color: C.blgDeep, whiteSpace: "nowrap", marginTop: 3, fontVariantNumeric: "tabular-nums" }}>{fmtBin(totalAt("BLG", sec))}</div>
      </div>
      <div style={{ position: "absolute", right: 104, top: 4, width: 176, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={cond(54, C.hleDeep)}>{kt}</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 14, color: C.navy, whiteSpace: "nowrap", marginTop: 3 }}>{obj("HLE")}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 16, color: C.hleDeep, whiteSpace: "nowrap", marginTop: 3, fontVariantNumeric: "tabular-nums" }}>{fmtBin(totalAt("HLE", sec))}</div>
      </div>
      <div style={{ position: "absolute", right: 14, top: 16 }}><Tile t="HLE" size={80} /></div>
      {/* clock */}
      <div style={{ position: "absolute", left: 500 - 75, width: 150, top: 8, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "2px 16px", borderRadius: 10, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 34, letterSpacing: 1, fontVariantNumeric: "tabular-nums" }}>{fmtClock(sec)}</div>
      </div>
      {/* gold difference bar: grows toward the leading team's side */}
      <div data-qa-ignore style={{ position: "absolute", left: 500 - 190, width: 380, top: 58, height: 14, borderRadius: 7, background: "rgba(11,31,58,0.14)" }} />
      <div data-qa-ignore style={{ position: "absolute", top: 58, height: 14, borderRadius: 7, background: tcol(side), ...(side === "BLG" ? { left: 500 - w } : { left: 500 }), width: w }} />
      <div data-qa-ignore style={{ position: "absolute", left: 498, top: 52, width: 4, height: 26, background: C.navy, borderRadius: 2 }} />
      <div style={{ position: "absolute", left: 310, width: 380, top: 76, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 18, color: tdeep(side), whiteSpace: "nowrap" }}>{lead < 50 ? "ALTIN EŞİT" : `${side} +${lead.toLocaleString("tr-TR")} ALTIN`}</div>
      </div>
    </div>
  );
};

// ---------- scenes (one per narration line, metin.txt order) ----------

// 0 · hook: gold-difference graph over the dimmed map, HLE ahead (39:00 +5.201), flips in the 41:05 fight
const GoldGraph: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const ks = clockKeys(0, wf);
  const sec = secAt(ks, f);
  const L = 175, R = 905, MID = 900, H = 230; // screen px: x range, zero line y, half height
  const X = (m: number) => L + (m / (END / 60)) * (R - L);
  const Y = (g: number) => MID + (g / 5600) * H; // HLE lead (negative g) goes up
  const pts = GOLD.map((g, m) => [m === 42 ? END / 60 : m, g] as [number, number]).filter(([m]) => m * 60 <= sec + 0.5);
  const flip = frameOf(ks, 2465);
  const card = sp(f, -8, { damping: 14, stiffness: 150, mass: 0.7 });
  return (
    <>
      <div style={{ position: "absolute", left: L - 45, width: R - L + 90, top: MID - H - 70, height: 2 * H + 140, ...glass, background: "rgba(255,255,255,0.86)", opacity: Math.min(1, card * 1.5), scale: `${interpolate(card, [0, 1], [0.92, 1])}` }}>
        <div style={{ position: "absolute", left: 30, top: 16, ...cond(30, C.hleDeep) }}>HLE ÖNDE ▲</div>
        <div style={{ position: "absolute", left: 30, bottom: 16, ...cond(30, C.blgDeep) }}>BLG ÖNDE ▼</div>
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
            <polygon points={`${X(0)},${MID} ${pts.map(([m, g]) => `${X(m)},${Y(g)}`).join(" ")} ${X(pts[pts.length - 1][0])},${MID}`} fill={C.hle} fillOpacity={0.18} />
            {pts.slice(1).map(([m, g], k) => {
              const [m0, g0] = pts[k];
              return <line key={k} x1={X(m0)} y1={Y(g0)} x2={X(m)} y2={Y(g)} stroke={g + g0 > 0 ? C.blg : C.hle} strokeWidth={7} strokeLinecap="round" />;
            })}
          </>
        )}
      </svg>
      {sec >= 2340 && (
        <div style={{ position: "absolute", left: X(39) - 520, width: 300, top: Y(-5201) - 4, display: "flex", justifyContent: "center", scale: `${sp(f, frameOf(ks, 2340))}` }}>
          <Pill bg={C.hle} size={30}>39. DK · HLE +5.201</Pill>
        </div>
      )}
      <Ring at={flip} x={X(41.1)} y={MID} color={C.blg} r={170} />
      <Stamp text="TEK KAVGA" color={C.blg} at={flip + 2} size={54} rot={-6} solid style={{ left: 600, top: MID + 70 }} />
    </>
  );
};
const S0: React.FC = () => {
  const wf = useWF();
  const ks = clockKeys(0, wf);
  return (
    <AbsoluteFill>
      <MapStage dim={0.45} bare />
      <GoldGraph />
      <KHead top={300} toks={[{ t: "HLE", at: -8, hi: C.hle }, { t: "5 BİN ALTIN ÖNDE", at: -6 }, { t: "AMA…", w: 11, c: C.blgDeep }]} />
      <Flash at={frameOf(ks, 2465)} max={0.3} />
    </AbsoluteFill>
  );
};

// 1 · context: Swiss round 5, 1 November (TR), MSI final rematch, loser is out
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const hit = wf(2);
  const a = sp(f, hit - 4, { damping: 12, stiffness: 160, mass: 0.7 });
  const shake = useShake([hit + 4], 12);
  return (
    <AbsoluteFill>
      <MapStage dim={0.4} bare />
      <KHead top={300} toks={[{ t: "İSVİÇRE", w: 0 }, { t: "5. TUR", w: 0, hi: C.navy }, { t: "1 KASIM", w: 4, c: C.goldDeep }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, height: 330, translate: shake }}>
        <div style={{ position: "absolute", left: 130, top: 0, translate: `${(1 - a) * -120}px 0px`, opacity: Math.min(1, a * 1.5), display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Tile t="BLG" size={250} shine={hit + 4} />
          <Pill bg={C.blg} size={30}>MAVİ TARAF</Pill>
        </div>
        <div style={{ position: "absolute", right: 130, top: 0, translate: `${(1 - a) * 120}px 0px`, opacity: Math.min(1, a * 1.5), display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Tile t="HLE" size={250} shine={hit + 6} />
          <Pill bg={C.hle} size={30}>KIRMIZI TARAF</Pill>
        </div>
        <div style={{ position: "absolute", left: 540 - 70, top: 80, width: 140, height: 100, display: "flex", alignItems: "center", justifyContent: "center", ...cond(90, "#fff"), textShadow: "0 6px 18px rgba(0,0,0,0.6)", scale: `${pulse(f, hit + 4, 0.3)}`, opacity: a }}>VS</div>
      </div>
      <Ring at={hit + 4} x={540} y={830} color="#fff" r={420} />
      <Stamp text="MSI RÖVANŞI" color={C.navy} at={wf(6)} size={62} rot={-4} solid style={{ left: 320, top: 1100 }} />
      {f >= wf(10) && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1222, display: "flex", justifyContent: "center", scale: `${0.4 + 0.6 * sp(f, wf(10))}`, opacity: Math.min(1, sp(f, wf(10)) * 2) }}>
          <Pill bg={C.red} size={34}>KAYBEDEN ELENİR</Pill>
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
const PitPill: React.FC<{ at: number; bg: string; children: React.ReactNode; dy?: number }> = ({ at, bg, children, dy = 130 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: sx(PIT.dragon[0]) - 320, width: 640, top: sy(PIT.dragon[1]) + dy, display: "flex", justifyContent: "center", scale: `${sp(f, at)}` }}>
      <Pill bg={bg} size={34}>{children}</Pill>
    </div>
  );
};
// ability chip: Data Dragon spell icon + official Turkish name (tr_TR)
const Ability: React.FC<{ at: number; icon: string; champ: string; name: string; top: number; team: Team }> = ({ at, icon, champ, name, top, team }) => {
  const f = useCurrentFrame();
  if (f < at - 2) return null;
  const s = sp(f, at - 2, { damping: 13, stiffness: 220, mass: 0.6 });
  return (
    <div style={{ position: "absolute", left: 132, top, display: "flex", alignItems: "center", gap: 12, padding: "6px 16px 6px 6px", ...glass, borderRadius: 16, opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * -80}px 0px` }}>
      <div style={{ position: "relative", width: 52, height: 52 }}>
        <div data-qa-ignore style={{ position: "absolute", inset: -3, borderRadius: 10, background: tcol(team) }} />
        <Img src={staticFile(`img/${icon}`)} style={{ position: "absolute", inset: 0, width: 52, height: 52, borderRadius: 8 }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <div style={cond(26, tdeep(team))}>{champ} ULTİSİ</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 18, color: C.navy, marginTop: 4, whiteSpace: "nowrap" }}>{name}</div>
      </div>
    </div>
  );
};

const S2: React.FC = () => {
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "İLK KAN", w: 2, hi: C.blg }, { t: "XUN", w: 4, c: C.blgDeep }]}>
      <PitPill at={wf(9)} bg={C.hle}>İLK İKİ EJDER HLE'NİN</PitPill>
    </MapScene>
  );
};
const S3: React.FC = () => <MapScene toks={[{ t: "HLE", w: 0, hi: C.hle }, { t: "3-1 KAZANIYOR", w: 6 }]} />;
const S4: React.FC = () => {
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "BLG", w: 0, hi: C.blg }, { t: "3 EJDER", w: 6, c: C.blgDeep }]}>
      <PitPill at={wf(8)} bg={C.blg}>RUHA 1 EJDER KALDI</PitPill>
    </MapScene>
  );
};
const S5: React.FC = () => <MapScene toks={[{ t: "HLE", w: 1, hi: C.hle }, { t: "RUH YOK", w: 7, c: C.hleDeep }, { t: "+ BARON", w: 10, c: C.hleDeep }]} />;
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "HLE", w: 0, hi: C.hle }, { t: "ÜSSE GİRİYOR", w: 2 }]}>
      <div style={{ position: "absolute", left: 600, top: 1210 }}>
        {f >= wf(4) && <Pill bg={C.hle} size={36}><span>HLE +<Count to={5201} at={wf(4) + 2} dur={10} fmt={(n) => n.toLocaleString("tr-TR")} /> ALTIN</span></Pill>}
      </div>
    </MapScene>
  );
};
const S7: React.FC = () => {
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "40. DAKİKA", w: 0, hi: C.navy }, { t: "XUN", w: 5, c: C.blgDeep }, { t: "RUHU ALIYOR", w: 6, c: C.blgDeep }]}>
      <PitPill at={wf(9)} bg={C.blg} dy={168}>4. EJDER · EJDER RUHU BLG'NİN</PitPill>
    </MapScene>
  );
};
const S8: React.FC = () => {
  const wf = useWF();
  const ks = clockKeys(8, wf);
  const lee = posAt(CFG[8]!.tokens!.LeeSin, secAt(ks, wf(2)));
  const ori = posAt(CFG[8]!.tokens!.Orianna, secAt(ks, wf(6)));
  return (
    <MapScene toks={[{ t: "KNIGHT", w: 0, hi: C.blg }, { t: "4 SN'DE 4 LEŞ", w: 10, c: C.blgDeep }]}>
      <Ring at={wf(2)} x={sx(lee[0])} y={sy(lee[1])} color={C.blg} r={150} />
      <Ring at={wf(6)} x={sx(ori[0])} y={sy(ori[1])} color={C.goldSoft} r={190} />
      <Ability at={wf(2)} icon="LeeSin_R.png" champ="LEE SIN" name="Ejderhanın Gazabı" top={1040} team="BLG" />
      <Ability at={wf(6)} icon="Orianna_R.png" champ="ORIANNA" name="Komut: Şok Dalgası" top={1114} team="BLG" />
      <Stamp text="ACE" color={C.blg} at={wf(17)} size={90} rot={-6} solid style={{ left: 640, top: 1200 }} />
      <Flash at={wf(17)} max={0.3} />
    </MapScene>
  );
};
const S9: React.FC = () => {
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "BLG", w: 0, hi: C.blg }, { t: "ÜSSE YÜRÜYOR", w: 3 }]}>
      <PlaceLabel x={405} y={168} text="HLE NEXUS" color={C.blg} at={wf(9)} big />
      <Stamp text="BLG KAZANDI" color={C.blg} at={wf(9) + 3} size={84} rot={-5} solid style={{ left: 430, top: 1150 }} />
      <Flash at={wf(9)} max={0.35} />
    </MapScene>
  );
};

// 10 · series 2-0, HLE out (red cross on the logo, "ELENDİ" outside the logo, G36), quarterfinal vs DK + question
const S10: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const card = sp(f, 0);
  const qf = sp(f, wf(7) - 3);
  const q = sp(f, wf(11) - 3);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, width: 960, top: 470, height: 330, ...glass, display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "26px 60px", opacity: Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 60}px` }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <Tile t="BLG" size={190} shine={6} />
          <Pill bg={C.green} size={28}>ÇEYREK FİNALDE</Pill>
        </div>
        <div style={{ ...cond(120), marginTop: 40 }}>2-0</div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <Tile t="HLE" size={190} out={wf(6)} />
          {f >= wf(6) && <Pill bg={C.red} size={28} style={{ scale: `${sp(f, wf(6))}` }}>ELENDİ</Pill>}
        </div>
      </div>
      {f >= wf(7) - 3 && (
        <div style={{ position: "absolute", left: 140, width: 800, top: 830, height: 190, ...glass, display: "flex", alignItems: "center", justifyContent: "center", gap: 26, opacity: Math.min(1, qf * 1.5), translate: `0px ${(1 - qf) * 50}px` }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <div style={cond(36, C.navy)}>ÇEYREK FİNAL</div>
            <Pill bg={C.navy} color={C.goldSoft} size={26}>6 KASIM · 01:00</Pill>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <Tile t="BLG" size={120} />
            <div style={cond(28, C.blgDeep)}>BLG</div>
          </div>
          <div style={cond(56, C.navy)}>VS</div>
          {f >= wf(10) - 2 && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, scale: `${sp(f, wf(10) - 2)}` }}>
              <Tile t="DK" size={120} shine={wf(10)} />
              <div style={cond(28, C.dk)}>DPLUS KIA</div>
            </div>
          )}
        </div>
      )}
      <div style={{ position: "absolute", left: 60, right: 60, top: 1060, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: f >= wf(11) - 3 ? Math.min(1, q * 1.5) : 0, scale: `${interpolate(q, [0, 1], [0.85, 1])}` }}>
        <div style={{ ...cond(100, "#fff"), padding: "6px 30px", borderRadius: 20, background: C.navy, boxShadow: "0 18px 40px rgba(11,31,58,0.35)" }}>KİM KAZANIR?</div>
        {f >= wf(12) && <Pill bg={C.red} size={44} style={{ scale: `${sp(f, wf(12))}` }}>YORUMLARA YAZ</Pill>}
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
          <Pill bg={C.navy} color={C.goldSoft} size={30}>İSVİÇRE · 5. TUR · 1. OYUN · 41:51</Pill>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "0 20px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="BLG" size={150} />
            <Pill bg={C.green} size={26}>KAZANDI</Pill>
          </div>
          <div style={{ ...cond(120), marginTop: 20 }}>19-18</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="HLE" size={150} out={-20} />
            <Pill bg={C.red} size={26}>KAYBETTİ</Pill>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];
const BAR = ["BLG – HLE", "1. OYUN · BO3", "ERKEN OYUN", "16. DAKİKA", "EJDER YARIŞI", "RUH · BARON", "ÜS SAVAŞI", "EJDER RUHU", "SON KAVGA", "SONUÇ", "ÇEYREK FİNAL", "SERİ BLG 2-0"];
const ACCENT = [C.hle, C.navy, C.blg, C.hle, C.blg, C.hle, C.hle, C.blg, C.blg, C.blg, C.green, C.red];

// ---------- mascot: small, in the headline row, never on the map ----------
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string][] };
const MASCOT: MK[] = [
  { pose: "sc_duruyor", x: 890, y: 286, size: 160, react: [[11, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160 },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160 },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160, react: [[10, "sc_sasirma"]] },
  { pose: "sc_sasirma", x: 890, y: 286, size: 160 },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160, react: [[13, "sc_sasirma"]] },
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
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "rgba(255,255,255,0.9)", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>İSVİÇRE · 5. TUR</div>
        <div style={{ marginLeft: "auto", padding: "6px 20px", borderRadius: 12, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5, whiteSpace: "nowrap", opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * -20}px` }}>{BAR[i]}</div>
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(11,31,58,0.14)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${C.hle}, ${C.blg})` }} />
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
  out.push([absWord(0, 11), "vurgu", 0.45]);
  for (let i = 2; i <= 9; i++) {
    const cfg = CFG[i]!;
    const wf = (w: number) => absWord(i, w) - sceneStart(i);
    const ks = clockKeys(i, wf);
    const s0 = cfg.clock[0][1], s1 = cfg.clock[cfg.clock.length - 1][1];
    for (const [s] of [...DRAGONS, ...BARONS]) if (s > s0 && s <= s1) out.push([sceneStart(i) + frameOf(ks, s), "ding", 0.4]);
  }
  out.push([absWord(8, 17), "vurgu", 0.5], [absWord(9, 9), "vurgu", 0.5]);
  return out.map(([at, name, vol]) => [at, name, talkingAt(at) ? vol * 0.5 : vol]);
};
// ElevenLabs arena cheer on the ace (library effect, no new credits): 0.04 while talking, 0.06 in gaps
const ARENA_AT = () => absWord(8, 10);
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
