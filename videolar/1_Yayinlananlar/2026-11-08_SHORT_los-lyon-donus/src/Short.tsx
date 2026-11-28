import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, SHORT_FRAMES } from "./data";

// Sidecutterr · "harita simülasyonu": Worlds 2026 Swiss stage round 5 elimination (Bo3), LYON 2-1 LOS. Lines 0-1 are esports-package
// scenes (gold-curve hook, series context); lines 2-5 play game 2 (47:06) on Riot's Summoner's Rift (Data Dragon map11.png) with champion
// icons; EVERYTHING on the map runs on GAME TIME (gol.gg timeline 83690). LOS = blue side, LYON = red side (map colours = side colours).
// Locations: gol.gg's minimap point (512x512, same orientation as map11) for every kill -> fights stand where gol.gg puts them.
// Pits, towers and bases are fixed map places (tower spots approximate); non-kill movement is approximate and never narrated as a place.
// Nothing important below y 1450.

const HAS_COVER = true; // cover = first 4 frames (public/img/kapak.jpg), added at the final

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0B1F3A", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  los: "#1D7FD6", losDeep: "#0F4C8C", lyon: "#D9182E", lyonDeep: "#9C0F20", red: "#E0322B", green: "#1F9E55",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LOGO: Record<string, string> = { LOS: "los.png", LYON: "lyon.png", GENG: "geng.svg" };

// ---------- timing ----------
const N = 9;
const SCENE_DELAY: Record<number, number> = {};
// whip wipes between package scenes, into the map and into the ending (map scenes flow into each other on game time)
const WIPE_AT = [1, 2, 6, 7, 8];
const WL = 3; // wipe lead: the band starts WL frames before the scene start
// G37 + K-292: a scene starts on its own line's first word, never before the previous line's last word ends
const sceneStart = (i: number) =>
  i === 0 ? 0 : Math.max(Math.round(lines[i].start * FPS), Math.ceil(lines[i - 1].end * FPS) + 1) + (WIPE_AT.includes(i) ? WL : 0) + (SCENE_DELAY[i] ?? 0);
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

// ---------- match data (gol.gg 83690 timeline; LOS = blue side, LYON = red side) ----------
type Team = "LOS" | "LYON";
const CH: Record<string, { team: Team; player: string; name: string }> = {
  Ambessa: { team: "LOS", player: "Zest", name: "Ambessa" },
  Qiyana: { team: "LOS", player: "Curse", name: "Qiyana" },
  Leblanc: { team: "LOS", player: "Feisty", name: "LeBlanc" },
  Caitlyn: { team: "LOS", player: "Duduhh", name: "Caitlyn" },
  Karma: { team: "LOS", player: "Ackerman", name: "Karma" },
  Gnar: { team: "LYON", player: "Dhokla", name: "Gnar" },
  LeeSin: { team: "LYON", player: "Inspired", name: "Lee Sin" },
  Orianna: { team: "LYON", player: "Saint", name: "Orianna" },
  Yunara: { team: "LYON", player: "Berserker", name: "Yunara" },
  Lulu: { team: "LYON", player: "Isles", name: "Lulu" },
};
// every kill: [game second, killer champ, victim champ] (gol.gg page-timeline, all 18: LOS 9, LYON 9)
const KILLS: [number, string, string][] = [
  [392, "LeeSin", "Qiyana"], [794, "Caitlyn", "Yunara"], [993, "Ambessa", "Gnar"], [1053, "Ambessa", "Orianna"], [1110, "Leblanc", "Gnar"],
  [1205, "Qiyana", "Yunara"], [2006, "Yunara", "Caitlyn"], [2063, "Leblanc", "Lulu"], [2070, "Yunara", "Qiyana"],
  [2414, "Yunara", "Qiyana"], [2416, "LeeSin", "Ambessa"], [2423, "Yunara", "Caitlyn"],
  [2561, "Gnar", "Leblanc"], [2575, "Caitlyn", "Orianna"], [2577, "Yunara", "Karma"], [2578, "Caitlyn", "Gnar"],
  [2801, "Yunara", "Ambessa"], [2818, "Caitlyn", "Orianna"],
];
// LYON 5:27 Hextech, 11:35 Kimya, 17:30 Dağ; LOS 22:48, 28:13, 34:05 Dağ; 40:33 LYON 4th = Dağ ruhu; 46:47 LOS Kadim Ejderha (gol.gg counts it: LOS 4)
const DRAGONS: [number, Team][] = [[327, "LYON"], [695, "LYON"], [1050, "LYON"], [1368, "LOS"], [1693, "LOS"], [2045, "LOS"], [2433, "LYON"], [2807, "LOS"]];
const SOUL = 2433, ELDER = 2807;
const BARONS: [number, Team][] = [[1615, "LOS"], [2171, "LOS"], [2753, "LYON"]];
// team gold difference LOS − LYON per minute (gol.gg golddatas); index 48 = end of game 47:06
const GOLD = [0, 25, 57, 396, 513, 359, 556, -52, 366, 26, 73, 253, 862, 522, 1326, 962, 1075, 1458, 2686, 4298, 4132, 4877, 5683, 5859, 5732, 5986, 5950, 5831, 5677, 6305, 7729, 7548, 7633, 7692, 7030, 7196, 6994, 7806, 7943, 8072, 7826, 4020, 2897, 2954, 4303, 4472, 3511, 3125, 3077];
// team total gold per minute (sum of the 5 players); LOS − LYON equals GOLD above
const TOTAL: Record<Team, number[]> = {
  LOS: [2500, 2525, 3994, 5840, 7416, 8798, 10083, 11642, 13359, 14866, 16522, 18083, 20393, 22372, 24468, 26106, 27907, 29936, 33038, 36181, 37770, 40467, 42652, 44731, 46226, 47937, 49489, 51646, 53258, 55520, 58164, 60231, 61878, 63587, 64867, 67025, 68418, 71037, 72993, 74593, 75543, 76257, 77516, 80092, 82513, 84056, 85752, 88182, 88244],
  LYON: [2500, 2500, 3937, 5444, 6903, 8439, 9527, 11694, 12993, 14840, 16449, 17830, 19531, 21850, 23142, 25144, 26832, 28478, 30352, 31883, 33638, 35590, 36969, 38872, 40494, 41951, 43539, 45815, 47581, 49215, 50435, 52683, 54245, 55895, 57837, 59829, 61424, 63231, 65050, 66521, 67717, 72237, 74619, 77138, 78210, 79584, 82241, 85057, 85167],
};
const END = 2826;
// strip shows the gol.gg per-minute value (no interpolation: the number the narration says stays on screen)
const minIx = (sec: number) => (sec >= END ? 48 : Math.min(47, Math.floor(sec / 60)));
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
const NEXUS_LOS: [number, number] = [80, 432];

// ---------- per-scene game script ----------
// clock: [word index (or "end"), game second] keys; tokens: champ -> waypoints [game second, x, y] (map px)
// places: buildings lit in the destroying team's colour at that game second (tower spots approximate)
// hideAfter: champ -> game second after which its token leaves the map (scene jumps minutes ahead)
type Way = [number, number, number][];
type Place = { x: number; y: number; text: string; team: Team; sec: number; dy?: number };
type SceneCfg = { feedMax?: number; noFeed?: boolean; trailFromWord?: number; trailTeam?: Team; clock: [number | "end", number][]; tokens?: Record<string, Way>; places?: Place[]; nexus?: boolean; killTo?: number; hidePits?: boolean; hideAfter?: Record<string, number>; feedTo?: number; feedBack?: number; feedExtra?: number[]; noTrail?: boolean };
// kills drawn in a scene (strike line, death cross, kill feed): inside the clock range and not after killTo
const killWin = (cfg: SceneCfg) => [cfg.clock[0][1], Math.min(cfg.killTo ?? Infinity, cfg.clock[cfg.clock.length - 1][1])];
const T = (...w: Way) => w;
const CFG: (SceneCfg | null)[] = [
  null, null,
  // 2 · 26:55 Curse Baron (LOS), 36:11 Curse second Baron (LOS); min 39 LOS +8.072. No kill data drawn here (clock runs 13 minutes in a few seconds).
  //     LOS positions around the Baron pit at the Baron seconds; everything else approximate (no location data outside kills)
  {
    clock: [[0, 1580], [2, 1600], [3, 1615], [4, 2165], [5, 2171], [6, 2300], [9, 2340], ["end", 2342]], killTo: 1700, noTrail: true,
    tokens: {
      Qiyana: T([1580, 244, 222], [1612, 212, 198], [1640, 226, 208], [2150, 226, 208], [2168, 212, 198], [2200, 236, 214], [2340, 300, 236]),
      Ambessa: T([1580, 130, 224], [1612, 110, 204], [2168, 110, 204], [2340, 238, 206]),
      Leblanc: T([1580, 262, 186], [1612, 240, 152], [2168, 240, 152], [2340, 278, 262]),
      Caitlyn: T([1580, 214, 262], [1612, 162, 210], [2168, 162, 210], [2340, 258, 292]),
      Karma: T([1580, 250, 140], [1612, 204, 112], [2168, 204, 112], [2340, 304, 270]),
      LeeSin: T([1580, 322, 146], [2340, 352, 166]),
      Orianna: T([1580, 352, 204], [2340, 372, 198]),
      Gnar: T([1580, 404, 118], [2340, 402, 148]),
      Yunara: T([1580, 382, 244], [2340, 398, 228]),
      Lulu: T([1580, 410, 262], [2340, 420, 250]),
    },
  },
  // 3 · 40:14 Berserker -> Curse (383,341), 40:16 Inspired -> Zest (319,360), 40:23 Berserker -> Duduhh (345,292): 3 of LOS in 9 s, LYON loses no one;
  //     40:33 Inspired 4th dragon = Dağ ruhu (LYON); min 41 LOS +4.020 (from +8.072 at min 39)
  {
    clock: [[0, 2398], [3, 2408], [5, 2412], [6, 2414], [7, 2416], [9, 2423], [11, 2428], [13, 2433], [15, 2440], [16, 2460], ["end", 2462]], noTrail: true, hidePits: true, feedMax: 3,
    hideAfter: { Qiyana: 2445, Ambessa: 2445, Caitlyn: 2445 },
    tokens: {
      Qiyana: T([2398, 330, 318], [2412, 374, 338], [2414, 383, 341]),
      Ambessa: T([2398, 284, 386], [2414, 312, 366], [2416, 319, 360]),
      Caitlyn: T([2398, 290, 276], [2420, 336, 288], [2423, 345, 292]),
      Leblanc: T([2398, 300, 332], [2420, 312, 322], [2440, 268, 300], [2462, 250, 300]),
      Karma: T([2398, 270, 306], [2423, 296, 300], [2440, 252, 284], [2462, 236, 278]),
      Yunara: T([2398, 424, 300], [2410, 404, 322], [2414, 410, 344], [2420, 376, 304], [2423, 372, 302], [2440, 352, 326]),
      LeeSin: T([2398, 326, 414], [2416, 340, 384], [2433, 345, 362], [2462, 338, 356]),
      Orianna: T([2398, 412, 372], [2423, 386, 366], [2462, 376, 352]),
      Gnar: T([2398, 384, 424], [2416, 356, 400], [2462, 360, 392]),
      Lulu: T([2398, 444, 334], [2414, 426, 334], [2462, 400, 334]),
    },
  },
  // 4 · 45:53 Inspired Baron (LYON); LOS's four go to the dragon pit; 46:41 Berserker -> Zest (53,345, Isles assist) by LOS's top inhibitor;
  //     46:45 Berserker LOS mid inhibitor. The two LYON players in the base = Yunara + Lulu (both in the 46:41 kill; sources: "two LYON players")
  {
    clock: [[0, 2746], [2, 2753], [7, 2770], [9, 2785], [12, 2795], [14, 2801], [15, 2805], ["end", 2806]], trailFromWord: 12, trailTeam: "LYON", noFeed: true, killTo: 2800,
    places: [{ x: 108, y: 398, text: "", team: "LYON", sec: 2805 }],
    tokens: {
      LeeSin: T([2740, 210, 188], [2753, 198, 182], [2785, 282, 300], [2806, 318, 338]),
      Orianna: T([2740, 236, 206], [2785, 300, 318], [2806, 334, 322]),
      Gnar: T([2740, 218, 120], [2785, 292, 278], [2806, 326, 300]),
      Yunara: T([2740, 118, 236], [2770, 96, 300], [2795, 104, 350], [2805, 120, 398], [2806, 120, 398]),
      Lulu: T([2740, 54, 196], [2770, 34, 262], [2795, 38, 318], [2806, 56, 340]),
      Qiyana: T([2740, 236, 352], [2785, 318, 376], [2806, 338, 386]),
      Leblanc: T([2740, 252, 384], [2785, 330, 398], [2806, 352, 398]),
      Caitlyn: T([2740, 226, 404], [2785, 306, 408], [2806, 326, 410]),
      Karma: T([2740, 262, 410], [2785, 346, 414], [2806, 368, 410]),
    },
  },
  // 5 · 46:47 Duduhh Kadim Ejderha (LOS); 46:55 + 46:56 Berserker nexus towers; 46:58 Duduhh -> Saint (385,341); 47:06 nexus (LYON)
  {
    clock: [[0, 2806], [1, 2807], [4, 2810], [7, 2815], [8, END], ["end", END]], nexus: true, noTrail: true, hidePits: false, noFeed: true,
    places: [{ x: 128, y: 400, text: "NEXUS KULELERİ", team: "LYON", sec: 2815 }],
    tokens: {
      Yunara: T([2806, 120, 398], [2815, 88, 436], [2826, 80, 446]),
      Lulu: T([2806, 56, 340], [2826, 40, 372]),
      Caitlyn: T([2806, 326, 410], [2816, 362, 368], [2826, 360, 362]),
      Orianna: T([2806, 352, 330], [2818, 385, 341]),
      Qiyana: T([2806, 338, 386], [2826, 346, 376]),
      Leblanc: T([2806, 352, 398], [2826, 336, 388]),
      Karma: T([2806, 368, 410], [2826, 372, 394]),
      LeeSin: T([2806, 318, 338], [2826, 326, 344]),
      Gnar: T([2806, 326, 300], [2826, 316, 316]),
    },
  },
  null, null, null,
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
    <div style={{ position: "absolute", left: 60, right, top, display: "flex", flexWrap: "wrap", justifyContent: center ? "center" : "flex-start", alignItems: "baseline", columnGap: size * 0.34, rowGap: 4, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1.02, color, letterSpacing: 0.5 }}>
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
const tcol = (t: Team) => (t === "LOS" ? C.los : C.lyon);
const tdeep = (t: Team) => (t === "LOS" ? C.losDeep : C.lyonDeep);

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
  const art = i < 3 ? "Qiyana" : i === 4 ? "LeeSin" : i === 5 ? "Caitlyn" : "Yunara";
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
    <div style={{ position: "absolute", left: sx(x) - 90, width: 180, top: above ? sy(y) - TS / 2 - 46 : sy(y) + TS / 2 + 6, display: "flex", justifyContent: "center", opacity: interpolate(f - enter, [2, 8, 34, 40], [0, 1, 1, 0], clamp) }}>
      <div style={{ padding: "1px 9px", borderRadius: 8, background: tdeep(team), color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 29, letterSpacing: 0.5, whiteSpace: "nowrap" }}>{CH[c].player}</div>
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
      <div style={{ padding: big ? "4px 16px" : "2px 12px", borderRadius: 10, background: lit ? color : "rgba(11,31,58,0.78)", border: "2px solid rgba(255,255,255,0.85)", color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: big ? 36 : 30, letterSpacing: 1.5, whiteSpace: "nowrap", boxShadow: lit ? `0 0 24px ${color}` : undefined }}>{text}</div>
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
  const curDrag = [...DRAGONS].reverse().find(([s]) => (s > ks[0][1] ? f >= frameOf(ks, s) : s <= ks[0][1]));
  const curBaron = [...BARONS].reverse().find(([s]) => (s > ks[0][1] ? f >= frameOf(ks, s) : s <= ks[0][1]));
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
      {!cfg?.noTrail && shownNames.filter((c) => !(cfg?.trailTeam === CH[c].team && cfg?.trailFromWord !== undefined && f < wf(cfg.trailFromWord))).map((c) => <Trail key={`tr${c}`} w={toks[c]} color={tcol(CH[c].team)} sec={sec} />)}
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
      {nexusF > 0 && <Ring at={nexusF} x={sx(NEXUS_LOS[0])} y={sy(NEXUS_LOS[1])} color={C.lyon} r={300} />}
      {(cfg?.places ?? []).map((p, j) => <Ring key={`pl${j}`} at={frameOf(ks, p.sec)} x={sx(p.x)} y={sy(p.y)} color={tcol(p.team)} r={120} />)}
      </MapClip>
      {/* tokens, then their names on top */}
      {shownNames.map((c, j) => {
        const [x, y] = posAt(toks[c], sec);
        return <Token key={c} c={c} x={x} y={y} deadAt={deathF(c)} enter={j - 10} hot={strikes.some(([s, k]) => k === c && Math.abs(frameOf(ks, s) - f) < 14)} />;
      })}
      {/* fixed places (map scenes only) */}
      {!bare && <>
      {!cfg?.hidePits && <PlaceLabel x={PIT.baron[0]} y={PIT.baron[1]} text="BARON" color={curBaron ? tcol(curBaron[1]) : undefined} at={curBaron && curBaron[0] > ks[0][1] ? frameOf(ks, curBaron[0]) : -100} />}
      {!cfg?.hidePits && <PlaceLabel x={PIT.dragon[0]} y={PIT.dragon[1]} text="EJDER" color={curDrag ? tcol(curDrag[1]) : undefined} at={curDrag && curDrag[0] > ks[0][1] ? frameOf(ks, curDrag[0]) : -100} />}
      {!cfg?.nexus && <PlaceLabel x={70} y={455} text="LOS ÜSSÜ" dy={-10} />}
      <PlaceLabel x={442} y={58} text="LYON ÜSSÜ" dy={-20} />
      {(cfg?.places ?? []).map((p, j) => {
        const at = frameOf(ks, p.sec);
        if (f < at - 2 || !p.text) return null;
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
const Who: React.FC<{ c: string; right?: boolean; small?: boolean; tiny?: boolean }> = ({ c, right, small, tiny }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: right ? "flex-end" : "flex-start", lineHeight: 1 }}>
    <div style={cond(tiny ? 23 : small ? 28 : 36, tdeep(CH[c].team))}>{CH[c].player.toUpperCase()}</div>
    {!tiny && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: small ? 22 : 24, color: C.navy, marginTop: 3, whiteSpace: "nowrap" }}>{CH[c].name}</div>}
  </div>
);
const KillFeed: React.FC = () => {
  const f = useCurrentFrame();
  const i = React.useContext(SceneIx);
  const wf = useWF();
  const cfg = CFG[i];
  if (!cfg || !cfg.tokens || cfg.noFeed) return null;
  const ks = clockKeys(i, wf);
  const feedSec = secAt(ks, f);
  if (cfg.feedTo !== undefined && feedSec > cfg.feedTo && feedSec < (cfg.feedBack ?? Infinity)) return null;
  const names = Object.keys(cfg.tokens);
  const evs = KILLS.filter(([s, k, v]) => (s >= killWin(cfg)[0] && s <= killWin(cfg)[1] && names.includes(k) && names.includes(v)) || (cfg.feedExtra ?? []).includes(s)).map(([s, k, v]) => ({ at: frameOf(ks, s), k, v }));
  const shown = evs.filter((e) => f >= e.at - 3).slice(-(cfg.feedMax ?? 2));
  if (!shown.length) return null;
  const s = sp(f, shown[0].at - 3, { damping: 13, stiffness: 220, mass: 0.6 });
  const two = shown.length >= 2;
  const three = shown.length >= 3;
  if (cfg.feedMax === 3) {
    // compact: up to three kills, each killer icon -> victim icon (red cross) + victim name; fixed equal slots, nothing overflows
    return (
      <div style={{ position: "absolute", left: 50, width: 980, top: 392, height: 84, ...glass, borderRadius: 20, display: "flex", alignItems: "center", padding: "0 10px", opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * -60}px 0px` }}>
        {[0, 1, 2].map((j) => {
          const e = shown[j];
          return (
            <div key={j} style={{ width: 320, height: 64, display: "flex", alignItems: "center", gap: 10, padding: "0 12px", borderLeft: j ? "3px solid rgba(11,31,58,0.18)" : undefined }}>
              {e && (() => {
                const pop = sp(f, e.at - 3, { damping: 12, stiffness: 220, mass: 0.6 });
                const col = tcol(CH[e.k].team);
                return (
                  <div style={{ display: "flex", alignItems: "center", gap: 10, opacity: Math.min(1, pop * 1.5), scale: `${interpolate(pop, [0, 1], [0.85, 1])}` }}>
                    <FeedIcon c={e.k} size={46} />
                    <svg width={22} height={30} viewBox="0 0 70 40" style={{ flexShrink: 0 }}>
                      <path d="M4 20H56" stroke={col} strokeWidth={9} strokeLinecap="round" />
                      <path d="M44 6L62 20L44 34" stroke={col} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                    <div style={{ position: "relative" }}>
                      <FeedIcon c={e.v} size={46} />
                      <div data-qa-ignore style={{ position: "absolute", inset: 0 }}><BanX at={e.at} size={46} /></div>
                    </div>
                    <div style={{ ...cond(28, tdeep(CH[e.v].team)), marginLeft: 4 }}>{CH[e.v].player.toUpperCase()}</div>
                  </div>
                );
              })()}
            </div>
          );
        })}
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", left: three ? 50 : 60, width: three ? 980 : 790, top: 392, height: 84, ...glass, borderRadius: 20, display: "flex", alignItems: "center", gap: three ? 6 : 12, padding: three ? "0 8px" : "0 14px", opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * -60}px 0px` }}>
      {shown.map((e, j) => {
        const pop = sp(f, e.at - 3, { damping: 12, stiffness: 220, mass: 0.6 });
        const col = tcol(CH[e.k].team);
        return (
          <React.Fragment key={j}>
            {j >= 1 && <div data-qa-ignore style={{ width: 3, height: 56, background: "rgba(11,31,58,0.18)", borderRadius: 2 }} />}
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: three ? 8 : two ? 12 : 16, opacity: Math.min(1, pop * 1.5), scale: `${interpolate(pop, [0, 1], [0.85, 1])}` }}>
              <FeedIcon c={e.k} size={three ? 36 : two ? 52 : 64} />
              <Who c={e.k} small={two} tiny={three} />
              <svg width={three ? 14 : two ? 30 : 70} height={40} viewBox="0 0 70 40" style={{ flexShrink: 0, margin: "0 auto" }}>
                <path d="M4 20H56" stroke={col} strokeWidth={8} strokeLinecap="round" />
                <path d="M44 6L62 20L44 34" stroke={col} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
              <Who c={e.v} right small={two} tiny={three} />
              <FeedIcon c={e.v} size={three ? 36 : two ? 52 : 64} />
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
  const w = Math.min(1, lead / 5000) * 160;
  const side: Team = g > 0 ? "LOS" : "LYON";
  const kd = killsAt("LOS", sec), kt = killsAt("LYON", sec);
  const obj = (t: Team) => `EJDER ${count(DRAGONS, sec, (x) => x === t)} · BARON ${count(BARONS, sec, (x) => x === t)}`;
  if (i < 2 || i > 5) return null;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 1338, height: 112, ...glass, borderRadius: 24, opacity: Math.min(1, enter * 1.4), translate: `0px ${(1 - enter) * 60}px` }}>
      <div style={{ position: "absolute", left: 14, top: 16 }}><Tile t="LOS" size={80} /></div>
      <div style={{ position: "absolute", left: 100, top: 2, width: 210, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={cond(46, C.losDeep)}>{kd}</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 18, color: C.navy, whiteSpace: "nowrap", marginTop: 2 }}>{obj("LOS")}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 20, color: C.losDeep, whiteSpace: "nowrap", marginTop: 2, fontVariantNumeric: "tabular-nums" }}>{fmtBin(totalAt("LOS", sec))}</div>
      </div>
      <div style={{ position: "absolute", right: 100, top: 2, width: 210, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={cond(46, C.lyonDeep)}>{kt}</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 18, color: C.navy, whiteSpace: "nowrap", marginTop: 2 }}>{obj("LYON")}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 20, color: C.lyonDeep, whiteSpace: "nowrap", marginTop: 2, fontVariantNumeric: "tabular-nums" }}>{fmtBin(totalAt("LYON", sec))}</div>
      </div>
      <div style={{ position: "absolute", right: 14, top: 16 }}><Tile t="LYON" size={80} /></div>
      {/* clock */}
      <div style={{ position: "absolute", left: 500 - 75, width: 150, top: 8, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "2px 16px", borderRadius: 10, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 34, letterSpacing: 1, fontVariantNumeric: "tabular-nums" }}>{fmtClock(sec)}</div>
      </div>
      {/* gold difference bar: grows toward the leading team's side */}
      <div data-qa-ignore style={{ position: "absolute", left: 500 - 170, width: 340, top: 56, height: 14, borderRadius: 7, background: "rgba(11,31,58,0.14)" }} />
      <div data-qa-ignore style={{ position: "absolute", top: 58, height: 14, borderRadius: 7, background: tcol(side), ...(side === "LOS" ? { left: 500 - w } : { left: 500 }), width: w }} />
      <div data-qa-ignore style={{ position: "absolute", left: 498, top: 52, width: 4, height: 26, background: C.navy, borderRadius: 2 }} />
      <div style={{ position: "absolute", left: 310, width: 380, top: 76, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 23, color: tdeep(side), whiteSpace: "nowrap" }}>{lead < 50 ? "ALTIN EŞİT" : `${side} +${lead.toLocaleString("tr-TR")} ALTIN`}</div>
      </div>
    </div>
  );
};

// ---------- scenes (one per narration line, metin.txt order) ----------

// 0 · hook: the real gold-difference curve (gol.gg golddatas). It climbs to +8.072 at minute 39, then the game ends
//     with LOS still +3.077 — and LOS lost. Loser logo gets the red cross, the words stay outside the logo (G36).
const CH_X0 = 70, CH_W = 860, CH_TOP = 120, CH_H = 330, G_MIN = -1000, G_MAX = 9000;
const gx = (i: number) => CH_X0 + (i / 48) * CH_W;
const gy = (v: number) => CH_TOP + CH_H - ((v - G_MIN) / (G_MAX - G_MIN)) * CH_H;
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const panel = sp(f, -14, { damping: 14, stiffness: 170, mass: 0.7 });
  const p1 = interpolate(f, [0, wf(6) + 4], [20, 39], { ...clamp, easing: Easing.out(Easing.quad) }); // opening frame already shows the climb
  const p = f < wf(8) ? p1 : interpolate(f, [wf(8), wf(9) + 6], [39, 48], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const k = Math.floor(p);
  const pts: [number, number][] = GOLD.slice(0, k + 1).map((v, i) => [gx(i), gy(v)]);
  if (k < 48) pts.push([gx(p), gy(GOLD[k] + (GOLD[k + 1] - GOLD[k]) * (p - k))]);
  const area = `${gx(0)},${gy(0)} ${pts.map(([x, y]) => `${x},${y}`).join(" ")} ${pts[pts.length - 1][0]},${gy(0)}`;
  const peak = f >= wf(6);
  const end = f >= wf(9) + 6;
  const lost = sp(f, wf(7) - 2, { damping: 12, stiffness: 190, mass: 0.7 });
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "LOS", at: -16, hi: C.los }, { t: "8 BİN ALTIN", w: 3, c: C.losDeep }, { t: "ÖNDE", w: 6 }]} />
      <div style={{ position: "absolute", left: 40, width: 1000, top: 414, height: 520, borderRadius: 26, background: `linear-gradient(165deg, #142C52, ${C.navy})`, border: `4px solid ${C.gold}`, boxShadow: "0 24px 54px rgba(11,31,58,0.4)", opacity: Math.min(1, panel * 1.5), translate: `0px ${(1 - panel) * 70}px` }}>
        <div style={{ position: "absolute", left: 24, top: 18, display: "flex", alignItems: "center", gap: 16 }}>
          <Tile t="LOS" size={72} />
          <div style={{ ...cond(46, C.goldSoft), letterSpacing: 1 }}>ALTIN FARKI</div>
        </div>
        <div style={{ position: "absolute", right: 26, top: 30, fontFamily: SANS, fontWeight: 800, fontSize: 24, color: "rgba(255,255,255,0.75)" }}>2. OYUN · DAKİKA DAKİKA</div>
        <svg data-qa-ignore width={1000} height={520} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <line x1={gx(0)} x2={gx(48)} y1={gy(0)} y2={gy(0)} stroke="rgba(255,255,255,0.45)" strokeWidth={3} strokeDasharray="10 8" />
          <polygon points={area} fill={C.los} opacity={0.28} />
          <polyline points={pts.map(([x, y]) => `${x},${y}`).join(" ")} fill="none" stroke={C.los} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
          {peak && <circle cx={gx(39)} cy={gy(8072)} r={14 * pulse(f, wf(6), 0.4)} fill="#fff" stroke={C.los} strokeWidth={6} />}
          {end && <circle cx={gx(48)} cy={gy(3077)} r={12} fill="#fff" stroke={C.red} strokeWidth={6} />}
        </svg>
        {peak && (
          <div style={{ position: "absolute", left: gx(39) - 150, width: 300, top: gy(8072) - 82, display: "flex", justifyContent: "center", scale: `${sp(f, wf(6))}` }}>
            <Pill bg={C.los} size={42}>+8.072 · 39. DK</Pill>
          </div>
        )}
        {end && (
          <div style={{ position: "absolute", left: gx(48) - 400, width: 450, top: gy(3077) + 22, display: "flex", justifyContent: "flex-end", scale: `${sp(f, wf(9) + 6)}` }}>
            <Pill bg={C.red} size={40}>47:06 · HÂLÂ +3.077</Pill>
          </div>
        )}
        <div style={{ position: "absolute", left: gx(0) - 20, top: CH_TOP + CH_H + 26, fontFamily: SANS, fontWeight: 800, fontSize: 22, color: "rgba(255,255,255,0.7)" }}>0. DK</div>
        <div style={{ position: "absolute", left: gx(48) - 60, top: CH_TOP + CH_H + 26, fontFamily: SANS, fontWeight: 800, fontSize: 22, color: "rgba(255,255,255,0.7)" }}>47. DK</div>
      </div>
      {f < wf(7) - 2 && (
        <div style={{ position: "absolute", left: 60, width: 960, top: 966, height: 230, ...glass, display: "flex", alignItems: "center", justifyContent: "space-around", opacity: Math.min(1, panel * 1.5) }}>
          {(["LOS", "LYON"] as Team[]).map((t) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <Tile t={t} size={140} />
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={cond(58, tdeep(t))}>{fmtBin(TOTAL[t][39]).replace(" ALTIN", "")}</div>
                <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 26, color: C.navy }}>39. dk · altın</div>
              </div>
            </div>
          ))}
        </div>
      )}
      {f >= wf(7) - 2 && (
        <div style={{ position: "absolute", left: 70, top: 966, display: "flex", alignItems: "center", gap: 34, translate: `${(1 - lost) * -160}px 0px`, opacity: Math.min(1, lost * 2) }}>
          <Tile t="LOS" size={230} out={wf(9)} />
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ ...cond(80, C.navy), textShadow: "0 3px 0 rgba(255,255,255,0.55)" }}>PEKİ NASIL</div>
            <div style={{ ...cond(96, "#fff"), padding: "6px 26px", borderRadius: 16, background: C.red, boxShadow: `0 16px 34px ${C.red}66`, scale: `${f >= wf(9) - 1 ? sp(f, wf(9) - 1) * pulse(f, wf(9) + 4, 0.1) : 0}`, transformOrigin: "left" }}>KAYBETTİ?</div>
          </div>
        </div>
      )}
      <Flash at={wf(9)} max={0.22} />
    </AbsoluteFill>
  );
};

// 1 · context: Swiss stage last round, LOS took game 1 (35:06), one more win = quarterfinal
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const hit = wf(0) + 6;
  const a = sp(f, hit - 6, { damping: 12, stiffness: 170, mass: 0.7 });
  const shake = useShake([hit], 12);
  const one = sp(f, wf(9) - 3);
  return (
    <AbsoluteFill>
      <KHead top={300} size={70} toks={[{ t: "WORLDS", w: 0 }, { t: "İSVİÇRE", w: 1, hi: C.navy }, { t: "SON TUR", w: 3, hi: C.goldDeep }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 410, height: 240, translate: shake }}>
        <div style={{ position: "absolute", left: 150, top: 0, translate: `${(1 - a) * -130}px 0px`, opacity: Math.min(1, a * 1.5) }}><Tile t="LOS" size={230} shine={hit + 2} /></div>
        <div style={{ position: "absolute", right: 150, top: 0, translate: `${(1 - a) * 130}px 0px`, opacity: Math.min(1, a * 1.5) }}><Tile t="LYON" size={230} shine={hit + 4} /></div>
        <div style={{ position: "absolute", left: 540 - 70, top: 60, width: 140, height: 100, display: "flex", alignItems: "center", justifyContent: "center", ...cond(86, C.navy), textShadow: "0 3px 0 rgba(255,255,255,0.7)", scale: `${pulse(f, hit, 0.3)}`, opacity: a }}>VS</div>
      </div>
      <Ring at={hit} x={540} y={525} color="#fff" r={420} />
      {f >= wf(3) && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 672, display: "flex", justifyContent: "center", scale: `${sp(f, wf(3))}` }}>
          <Pill bg={C.navy} color={C.goldSoft} size={40}>5. TUR · 31 EKİM · BO3</Pill>
        </div>
      )}
      {f >= wf(6) && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 770, display: "flex", justifyContent: "center", scale: `${sp(f, wf(6))}` }}>
          <Pill bg={C.los} size={46}>1. OYUN · LOS · 35:06</Pill>
        </div>
      )}
      {f >= wf(9) - 3 && (
        <div style={{ position: "absolute", left: 60, width: 960, top: 900, height: 300, ...glass, display: "flex", alignItems: "center", justifyContent: "center", gap: 30, opacity: Math.min(1, one * 1.6), translate: `0px ${(1 - one) * 60}px` }}>
          <Tile t="LOS" size={170} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
            <div style={cond(64, C.losDeep)}>+1 GALİBİYET</div>
            {f >= wf(13) - 2 && <Pill bg={C.green} size={50} style={{ scale: `${sp(f, wf(13) - 2)}` }}>= ÇEYREK FİNAL</Pill>}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// red cross over an icon (no sound)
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
const PitPill: React.FC<{ at: number; until?: number; bg: string; children: React.ReactNode; dy?: number; dx?: number }> = ({ at, until, bg, children, dy = 130, dx = 0 }) => {
  const f = useCurrentFrame();
  if (f < at || (until !== undefined && f >= until)) return null;
  return (
    <div style={{ position: "absolute", left: sx(PIT.dragon[0]) - 360 + dx, width: 640, top: sy(PIT.dragon[1]) + dy, display: "flex", justifyContent: "center", scale: `${sp(f, at)}` }}>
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
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 30, color: C.navy, marginTop: 5, whiteSpace: "nowrap" }}>{sub}</div>
      </div>
    </div>
  );
};

// 2 · two LOS Barons (26:55, 36:11), min 39 +8.072
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "2. OYUN", at: -4, hi: C.navy, size: 70 }, { t: "LOS", w: 2, hi: C.los, size: 70 }, { t: "2 BARON", w: 4, c: C.losDeep, size: 70 }]}>
      {f >= wf(3) && (
        <div style={{ position: "absolute", left: 60, top: 392, display: "flex", gap: 14 }}>
          <Pill bg={C.los} size={36} style={{ scale: `${sp(f, wf(3))}` }}>BARON · 26:55</Pill>
          {f >= wf(5) - 2 && <Pill bg={C.losDeep} size={36} style={{ scale: `${sp(f, wf(5) - 2)}` }}>BARON · 36:11</Pill>}
        </div>
      )}
      {f >= wf(9) - 2 && <Stamp text="+8.072 ALTIN" color={C.los} at={wf(9) - 2} size={66} rot={-3} solid style={{ left: 540, top: 1226 }} />}
    </MapScene>
  );
};
// 3 · the break: Berserker's Yunara, 3 of LOS fall, LYON's Dağ ruhu, gold halves
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "KIRILMA", w: 0, hi: C.lyon }, { t: "40. DK", w: 1, c: C.lyonDeep }]}>
      <ChampCard at={wf(4)} until={wf(15)} c="Yunara" top={610} left={560} title="BERSERKER" sub="Yunara" />
      <Stamp text="3 OYUNCU · 9 SN" color={C.lyon} at={wf(7)} size={54} rot={-3} solid style={{ left: 150, top: 560 }} />
      {f >= wf(7) && (
        <div style={{ position: "absolute", left: 170, top: 650, display: "flex", gap: 14 }}>
          {([["Qiyana", 2414], ["Ambessa", 2416], ["Caitlyn", 2423]] as [string, number][]).map(([c], k) => (
            <div key={c} style={{ position: "relative", scale: `${sp(f, wf(7) + k * 3)}` }}>
              <FeedIcon c={c} size={70} />
              <div data-qa-ignore style={{ position: "absolute", inset: 0 }}><BanX at={wf(7) + k * 3 + 2} size={70} /></div>
            </div>
          ))}
        </div>
      )}
      <PitPill at={wf(12)} until={wf(15)} bg={C.lyon} dx={60}>4. EJDER · DAĞ RUHU LYON'UN</PitPill>
      {f >= wf(16) && <Stamp text="FARK YARIYA İNDİ" color={C.los} at={wf(16)} size={52} rot={-3} solid style={{ left: 340, top: 1236 }} />}
    </MapScene>
  );
};
// 4 · LYON Baron (45:53); LOS go for the Elder Dragon; two LYON players hit the LOS base
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const toks: Tok[] = f < wf(7) ? [{ t: "46. DK", w: 0, hi: C.navy }, { t: "LYON BARON", w: 2, hi: C.lyon }]
    : f < wf(11) ? [{ t: "LOS", at: wf(7), hi: C.los }, { t: "KADİM EJDERHA'YA", at: wf(8), c: C.losDeep, size: 70 }]
    : [{ t: "2 LYON OYUNCUSU", at: wf(11), hi: C.lyon, size: 70 }, { t: "ÜSSE", at: wf(14), c: C.lyonDeep, size: 70 }];
  return (
    <MapScene toks={toks}>
      <PitPill at={wf(8)} bg={C.los}>KADİM EJDERHA</PitPill>
    </MapScene>
  );
};
// 5 · LOS take the Elder, 19 s later the nexus falls; LYON win while 3.077 behind
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <MapScene toks={f < wf(4) ? [{ t: "LOS", at: 0, hi: C.los }, { t: "KADİM EJDERHA", w: 1, c: C.losDeep }] : [{ t: "19 SN SONRA", w: 4, hi: C.navy }, { t: "NEXUS", w: 7, hi: C.lyon }]}>
      <PitPill at={wf(1)} until={wf(7)} bg={C.los} dy={-150}>46:47 · KADİM EJDERHA LOS'UN</PitPill>
      {f >= wf(7) && <PlaceLabel x={150} y={488} text="LOS NEXUS" color={f >= wf(8) ? C.lyon : undefined} at={wf(8)} big />}
      <Stamp text="LYON KAZANDI" color={C.lyon} at={wf(14)} size={66} rot={-4} solid style={{ left: 440, top: 780 }} />
      <Stamp text="3.077 ALTIN GERİDEYKEN" color={C.lyon} at={wf(10)} size={46} rot={-3} style={{ left: 470, top: 1176 }} />
      <Flash at={wf(8)} max={0.3} />
    </MapScene>
  );
};

// 6 · biggest comeback of the Swiss stage (50 games scanned on gol.gg); LYON 2-1, LOS out; quarterfinal Gen.G 3-0 LYON
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const c0 = sp(f, -6); // card frames arrive with the wipe, their content with the words
  const c1 = sp(f, wf(1) - 2);
  const c2 = sp(f, wf(9) - 3);
  const c3 = sp(f, wf(15) - 3);
  return (
    <AbsoluteFill>
      <KHead top={300} size={52} toks={[{ t: "BU", w: 0 }, { t: "WORLDS'ÜN", w: 1 }, { t: "İSVİÇRE AŞAMASI", w: 2, c: C.goldDeep }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 414, height: 200, ...glass, display: "flex", alignItems: "center", gap: 30, padding: "0 36px", opacity: Math.min(1, c0 * 1.5), translate: `0px ${(1 - c0) * 60}px` }}>
        {f >= wf(1) - 2 && <div style={{ display: "flex", alignItems: "center", gap: 30, opacity: Math.min(1, c1 * 1.5) }}>
        {f < wf(4) - 2 ? (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={cond(78, C.navy)}>WORLDS 2026</div>
              {f >= wf(2) - 1 && <div style={{ ...cond(52, C.goldDeep), scale: `${sp(f, wf(2) - 1)}`, transformOrigin: "left" }}>İSVİÇRE AŞAMASI · 50 OYUN</div>}
            </div>
          </>
        ) : (
          <>
            <Tile t="LYON" size={150} shine={wf(4) + 2} />
            <div style={{ display: "flex", flexDirection: "column", gap: 8, scale: `${interpolate(sp(f, wf(4) - 2), [0, 1], [0.9, 1])}` }}>
              <div style={cond(74, C.lyonDeep)}>8.072 ALTIN GERİDEN</div>
              <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, color: C.navy }}>İsviçre aşaması · 50 oyunun rekoru</div>
            </div>
          </>
        )}
        </div>}
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 640, height: 300, ...glass, padding: "20px 70px", opacity: Math.min(1, c0 * 1.5), translate: `0px ${(1 - c0) * 50}px` }}>
        {f >= wf(9) - 3 && <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", opacity: Math.min(1, c2 * 1.5), translate: `0px ${(1 - c2) * 30}px` }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="LOS" size={170} out={wf(11) + 4} />
            {f >= wf(11) + 6 && <Pill bg={C.red} size={26} style={{ scale: `${sp(f, wf(11) + 6)}` }}>ELENDİ</Pill>}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 30 }}>
            <div style={cond(40, C.navy)}>SERİ</div>
            <div style={{ ...cond(120), scale: `${pulse(f, wf(11), 0.14)}` }}>1-2</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="LYON" size={170} />
            <Pill bg={C.green} size={26}>ÇEYREK FİNAL</Pill>
          </div>
        </div>}
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 966, height: 300, ...glass, padding: "20px 70px", opacity: Math.min(1, c0 * 1.5), translate: `0px ${(1 - c0) * 50}px` }}>
        {f >= wf(15) - 3 && <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", opacity: Math.min(1, c3 * 1.5), translate: `0px ${(1 - c3) * 30}px` }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="GENG" size={170} shine={wf(15) + 2} />
            <Pill bg={C.navy} color={C.goldSoft} size={26}>GEN.G</Pill>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 30 }}>
            <div style={cond(40, C.navy)}>ÇEYREK FİNAL</div>
            <div style={{ ...cond(120), scale: `${pulse(f, wf(16), 0.14)}` }}>3-0</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="LYON" size={170} out={wf(17)} />
            {f >= wf(17) + 2 && <Pill bg={C.red} size={26} style={{ scale: `${sp(f, wf(17) + 2)}` }}>ELENDİ</Pill>}
          </div>
        </div>}
      </div>
    </AbsoluteFill>
  );
};

// 7 · question back to the viewer: where did LOS let it go? (the three moments narrated above)
const MOMENTS: [string, string, string, Team][] = [["Yunara", "40:33", "DAĞ RUHU", "LYON"], ["LeeSin", "45:53", "BARON", "LYON"], ["Caitlyn", "46:47", "KADİM EJDERHA", "LOS"]];
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "SİZCE", w: 0 }, { t: "NEREDE BIRAKTI?", w: 4, hi: C.los }]} />
      <div style={{ position: "absolute", left: 90, width: 900, top: 430, display: "flex", flexDirection: "column", gap: 30 }}>
        {MOMENTS.map(([c, t, txt, team], k) => {
          const at = -8 + k * 3;
          const s = sp(f, at);
          return (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: 26, padding: "18px 28px", ...glass, borderRadius: 22, opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * -80}px 0px` }}>
              <FeedIcon c={c} size={112} />
              <div style={{ ...cond(72, C.navy), fontVariantNumeric: "tabular-nums" }}>{t}</div>
              <div style={{ marginLeft: "auto" }}><Pill bg={tcol(team)} size={40}>{txt} · {team}</Pill></div>
            </div>
          );
        })}
      </div>
      {f >= wf(6) && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1060, display: "flex", justifyContent: "center", scale: `${sp(f, wf(6))}` }}>
          <Pill bg={C.red} size={56}>YORUMLARA YAZ</Pill>
        </div>
      )}
    </AbsoluteFill>
  );
};

// 8 · follow + result card
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const tk = wf(5) - 2; // "takip"
  const btn = sp(f, tk, { damping: 9, stiffness: 200, mass: 0.6 });
  const card = sp(f, -4);
  const sh = interpolate(f, [tk + 10, tk + 32], [-300, 1300], clamp);
  return (
    <AbsoluteFill>
      {f >= tk && <div style={{ position: "absolute", left: 140, width: 800, top: 420, height: 170, borderRadius: 85, overflow: "hidden", background: `linear-gradient(120deg, ${C.red}, #F25B3A)`, border: "6px solid #fff", boxShadow: "0 22px 46px rgba(224,50,43,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, scale: `${interpolate(btn, [0, 1], [0.3, 1]) * (1 + 0.03 * Math.sin(f / 4))}` }}>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 130, color: "#fff", lineHeight: 1, marginTop: -8 }}>+</div>
        <div style={cond(120, "#fff")}>TAKİP ET</div>
        <div data-qa-ignore style={{ position: "absolute", top: -60, height: 300, width: 120, left: sh, rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))" }} />
      </div>}
      <div style={{ position: "absolute", left: 120, width: 840, top: 640, height: 330, ...glass, padding: "22px 40px", opacity: Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 60}px` }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
          <Pill bg={C.navy} color={C.goldSoft} size={30}>İSVİÇRE 5. TUR · 2. OYUN · 47:06</Pill>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "0 20px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="LYON" size={150} />
            <Pill bg={C.green} size={26}>KAZANDI</Pill>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 14, gap: 6 }}>
            <div style={cond(120)}>9-9</div>
            <div style={cond(44, C.navy)}>LEŞ</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="LOS" size={150} out={-20} />
            <Pill bg={C.red} size={26}>KAYBETTİ</Pill>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8];
const ACCENT = [C.los, C.navy, C.los, C.lyon, C.lyon, C.lyon, C.lyon, C.los, C.red];
// series score in the top bar (LOS–LYON): 1-0 after game 1, 1-1 when the nexus falls, 1-2 on "2-1"
const seriesAt = (f: number) => (f >= absWord(6, 11) ? "1-2" : f >= absWord(5, 8) ? "1-1" : "1-0");
const seriesChange = (f: number) => [absWord(5, 8), absWord(6, 11)].filter((a) => a <= f).pop() ?? -100;

// ---------- mascot: small, in the headline row, never on the map ----------
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string][] };
const MASCOT: MK[] = [
  { pose: "sc_sasirma", x: 906, y: 286, size: 122, react: [[9, "sc_gosterme"]] },
  { pose: "sc_gosterme", x: 906, y: 286, size: 122, flip: true },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160 },
  { pose: "sc_duruyor", x: 920, y: 262, size: 122, react: [[9, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true },
  { pose: "sc_sasirma", x: 890, y: 286, size: 160 },
  { pose: "sc_gulme", x: 906, y: 286, size: 122 },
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
  const enter = (moved || i === 0) && i !== 6 ? spring({ frame: local - (i === 0 ? -14 : 3), fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.7 } }) : 1;
  const pp = interpolate(local - since, [0, 3, 10], [0, 1, 0], clamp);
  const bob = Math.sin(f / 9) * 4;
  return (
    <Img
      data-qa-gorsel
      src={staticFile(`maskot/${pose}.png`)}
      style={{
        position: "absolute", left: m.x, top: m.y + bob, width: m.size, height: m.size,
        opacity: Math.min(1, enter * 2), transformOrigin: "50% 100%", translate: `0px 0px`,
        scale: `${(m.flip ? -1 : 1) * (1 + 0.07 * pp) * (0.7 + 0.3 * Math.min(1, enter))} ${(1 - 0.05 * pp + 0.012 * Math.sin(f / 7)) * (0.7 + 0.3 * Math.min(1, enter))}`,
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
        // narrow sweep band (never covers the whole screen: no solid-colour frame, the next line's first word is never on a blank screen)
        if (f < B - WL || f > B + 9) return null;
        const x = interpolate(f, [B - WL, B + 9], [-700, 1600], clamp);
        const col = ACCENT[k];
        return (
          <div key={k} data-qa-ignore style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, height: 1920, left: x, width: 300, transform: "skewX(-16deg)", background: `linear-gradient(90deg, ${col}00, ${col} 35%, ${col} 80%, ${C.gold})`, opacity: 0.92 }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x + 300, width: 46, transform: "skewX(-16deg)", background: "#fff", opacity: 0.9 }} />
          </div>
        );
      })}
    </>
  );
};

// espor package: big outlined frame text in the lower empty area of the card scenes (above y 1450)
const BigFrame: React.FC = () => {
  const f = useCurrentFrame();
  const i = sceneAt(f);
  if (![0, 1, 6, 7].includes(i)) return null;
  const local = f - sceneStart(i);
  const o = interpolate(local, [-2, 8], [0, 1], clamp);
  return (
    <div data-qa-ignore style={{ position: "absolute", left: 0, right: 0, top: 1278, display: "flex", justifyContent: "center", opacity: 0.55 * o, translate: `${-((f * 1.2) % 120)}px 0px` }}>
      <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 170, lineHeight: 1, color: "transparent", WebkitTextStroke: "3px rgba(255,255,255,0.95)", whiteSpace: "nowrap", letterSpacing: 6 }}>LOS · LYON · LOS · LYON</div>
    </div>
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
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "rgba(255,255,255,0.9)", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>İSVİÇRE · 5. TUR</div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, padding: "4px 14px", borderRadius: 12, background: C.navy, scale: `${pulse(f, change, 0.14)}` }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 20, color: C.goldSoft, letterSpacing: 1 }}>SERİ</div>
          <Tile t="LOS" size={46} />
          <div style={{ ...cond(42, C.goldSoft), fontVariantNumeric: "tabular-nums" }}>{seriesAt(f)}</div>
          <Tile t="LYON" size={46} />
        </div>
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(11,31,58,0.14)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${C.los}, ${C.lyon})` }} />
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
  out.push([sceneStart(8) + 2, "pop", 0.4]);
  out.push([absWord(0, 9), "vurgu", 0.45]);
  // only the narrated objectives ding (Barons, soul, Elder); the fast clock in scene 2 skips the other dragons
  for (let i = 2; i <= 5; i++) {
    const cfg = CFG[i]!;
    const wf = (w: number) => absWord(i, w) - sceneStart(i);
    const ks = clockKeys(i, wf);
    const s0 = cfg.clock[0][1], s1 = cfg.clock[cfg.clock.length - 1][1];
    for (const s of [...BARONS.map((b) => b[0]), SOUL, ELDER]) if (s > s0 && s <= s1) out.push([sceneStart(i) + frameOf(ks, s), "ding", 0.4]);
  }
  out.push([absWord(3, 13), "vurgu", 0.5], [absWord(5, 8), "vurgu", 0.5]);
  return out.map(([at, name, vol]) => [at, name, talkingAt(at) ? vol * 0.5 : vol]);
};
// ElevenLabs arena cheer on the nexus (library effect, no new credits): 0.04 while talking, 0.06 in gaps
const ARENA_AT = () => absWord(5, 8);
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
    <BigFrame />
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
