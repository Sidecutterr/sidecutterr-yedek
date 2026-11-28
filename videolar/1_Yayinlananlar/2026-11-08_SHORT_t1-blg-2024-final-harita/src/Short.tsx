import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, lineStart, SHORT_FRAMES } from "./data";

// Sidecutterr · "harita simülasyonu": Worlds 2024 final (Bo5, London, 2 Nov 2024), T1 3-2 BLG. Lines 0-2 are fast esports-package
// scenes (BLG one game from the cup, series 1-2, game 4: Faker's Sylas steals Rakan's ult); lines 3-7 play game 5 (32:13) on Riot's
// Summoner's Rift (Data Dragon map11.png) with champion icons; EVERYTHING on the map runs on GAME TIME (gol.gg timeline 62820).
// Locations: gol.gg's minimap point (512x512, same orientation as map11) for every kill -> fights stand where gol.gg puts them
// (tokens spread a little so icons do not cover each other). Pits, towers and bases are fixed map places (tower spots approximate).
// No prediction for the 2026 semifinal. Nothing important below y 1450.

const HAS_COVER = true; // cover = first 4 frames (public/img/kapak.jpg), added in the final

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0B1F3A", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  t1: "#D9182E", t1Deep: "#9C0F20", blg: "#1E9BD7", blgDeep: "#0E5F8C", red: "#E0322B", green: "#1F9E55",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LOGO: Record<string, string> = { T1: "t1.svg", BLG: "blg.png" };

// ---------- timing ----------
const N = 10;
const SCENE_DELAY: Record<number, number> = {};
// a scene never starts before the previous line has ended (G37); wipe scenes add the 3-frame wipe lead (fast wipe: the new scene
// is on screen at the first word, full cover under 1 frame)
const WIPE_AT = [1, 2, 3, 8, 9];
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

// ---------- match data (gol.gg 62820 timeline; BLG = blue side, T1 = red side) ----------
type Team = "BLG" | "T1";
const CH: Record<string, { team: Team; player: string; name: string }> = {
  Jax: { team: "BLG", player: "Bin", name: "Jax" },
  JarvanIV: { team: "BLG", player: "XUN", name: "Jarvan IV" },
  Ahri: { team: "BLG", player: "Knight", name: "Ahri" },
  Kaisa: { team: "BLG", player: "Elk", name: "Kai'Sa" },
  Rell: { team: "BLG", player: "ON", name: "Rell" },
  Gragas: { team: "T1", player: "Zeus", name: "Gragas" },
  XinZhao: { team: "T1", player: "Oner", name: "Xin Zhao" },
  Galio: { team: "T1", player: "Faker", name: "Galio" },
  Xayah: { team: "T1", player: "Gumayusi", name: "Xayah" },
  Poppy: { team: "T1", player: "Keria", name: "Poppy" },
  // game 4 (package scene, gol.gg 62819)
  Sylas: { team: "T1", player: "Faker", name: "Sylas" },
  Rakan: { team: "BLG", player: "ON", name: "Rakan" },
  Smolder: { team: "BLG", player: "Knight", name: "Smolder" },
  Ziggs: { team: "BLG", player: "Elk", name: "Ziggs" },
};
// every kill: [game second, killer champ, victim champ] (gol.gg page-timeline, all 18: T1 12, BLG 6)
const KILLS: [number, string, string][] = [
  [211, "Ahri", "Galio"], [386, "Galio", "Rell"], [538, "Xayah", "Rell"], [623, "Ahri", "Poppy"], [629, "Ahri", "XinZhao"],
  [1569, "Xayah", "Rell"], [1730, "Kaisa", "Xayah"], [1732, "JarvanIV", "Poppy"], [1733, "XinZhao", "Rell"], [1742, "Galio", "Ahri"],
  [1747, "XinZhao", "JarvanIV"], [1752, "XinZhao", "Jax"], [1757, "XinZhao", "Kaisa"], [1872, "Galio", "Kaisa"], [1875, "JarvanIV", "Gragas"],
  [1881, "Galio", "Jax"], [1884, "XinZhao", "JarvanIV"], [1885, "Xayah", "Rell"],
];
// 9:25 Hextech (T1), 14:58 Cehennem (BLG), 20:28 + 26:27 Bulut (T1)
const DRAGONS: [number, Team][] = [[565, "T1"], [898, "BLG"], [1228, "T1"], [1587, "T1"]];
const BARONS: [number, Team][] = [[1800, "T1"]];
// team gold difference BLG − T1 per minute (gol.gg golddatas); index 33 = end of game 32:13
const GOLD = [0, 0, 77, -247, 460, -30, 157, -1207, -1284, -2138, -1913, -2041, -2068, -1805, -1999, -2961, -1420, -1994, -1307, -1657, -1584, -1194, -996, -683, -774, -592, -678, -895, -1388, -440, -4599, -5241, -6616, -7172];
// team total gold per minute (gol.gg page-timeline "golddatas", sum of the 5 players); BLG − T1 equals GOLD above
const TOTAL: Record<Team, number[]> = {
  BLG: [2500, 2500, 2944, 4399, 6345, 7641, 9342, 10194, 11563, 13291, 14890, 17319, 18955, 20460, 21841, 23407, 26097, 27917, 29982, 31537, 33158, 35349, 37152, 38828, 40647, 42390, 44011, 45624, 47762, 50675, 51572, 52888, 55155, 55308],
  T1: [2500, 2500, 2867, 4646, 5885, 7671, 9185, 11401, 12847, 15429, 16803, 19360, 21023, 22265, 23840, 26368, 27517, 29911, 31289, 33194, 34742, 36543, 38148, 39511, 41421, 42982, 44689, 46519, 49150, 51115, 56171, 58129, 61771, 62480],
};
const END = 1933;
// strip shows the gol.gg per-minute value (no interpolation: the number the narration says stays on screen)
const minIx = (sec: number) => (sec >= END ? 33 : Math.min(32, Math.floor(sec / 60)));
// smooth between gol.gg minute points (minute m at 60·m s, last point at END); exact gol.gg value on every full minute
const lerpMin = (arr: number[], sec: number) => {
  if (sec >= END) return arr[33];
  const m = minIx(sec), t1 = m + 1 <= 32 ? 60 * (m + 1) : END, j = m + 1 <= 32 ? m + 1 : 33;
  return Math.round(arr[m] + (arr[j] - arr[m]) * Math.max(0, Math.min(1, (sec - 60 * m) / (t1 - 60 * m))));
};
// the strip uses the whole second it shows: clock still -> gold still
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
const NEXUS_BLG: [number, number] = [80, 432];

// ---------- per-scene game script ----------
// clock: [word index (or "end"), game second] keys; tokens: champ -> waypoints [game second, x, y] (map px)
// places: buildings lit in the destroying team's colour at that game second (tower spots approximate)
// hideAfter: champ -> game second after which its token leaves the map (dead earlier / scene jumps minutes ahead)
type Way = [number, number, number][];
type Place = { x: number; y: number; text: string; team: Team; sec: number; dy?: number };
type SceneCfg = { killFrom?: number; clock: [number | "end" | "start", number][]; tokens?: Record<string, Way>; places?: Place[]; nexus?: boolean; killTo?: number; hidePits?: boolean; hideAfter?: Record<string, number>; feedTo?: number; feedBack?: number; feedExtra?: number[]; noTrail?: boolean; noNames?: boolean };
// kills drawn in a scene (strike line, death cross, kill feed): inside the clock range and not after killTo
const killWin = (cfg: SceneCfg) => [cfg.killFrom ?? cfg.clock[0][1], Math.min(cfg.killTo ?? Infinity, cfg.clock[cfg.clock.length - 1][1])];
const T = (...w: Way) => w;
const CFG: (SceneCfg | null)[] = [
  null, null, null,
  // 3 · 3:31 Knight -> Faker, first blood (gol.gg 254,264); then minute 25: T1 only +592
  {
    clock: [[0, 200], [4, 211], [6, 214], [7, 1500], ["end", 1500]], killTo: 220, feedTo: 400,
    hideAfter: { Ahri: 400, Galio: 400 },
    tokens: {
      Ahri: T([200, 222, 296], [211, 240, 280]),
      Galio: T([200, 286, 236], [211, 258, 258]),
    },
  },
  // 4 · 28:50 Elk -> Gumayusi (361,318), 28:52 XUN -> Keria (323,322): BLG opens the fight
  {
    clock: [["start", 1500], [1, 1716], [3, 1724], [5, 1730], [7, 1732], ["end", 1732.4]], killFrom: 1716, killTo: 1732.2,
    hidePits: true, noNames: true,
    tokens: {
      Rell: T([1716, 240, 282], [1730, 262, 296]),
      JarvanIV: T([1716, 250, 250], [1728, 306, 296], [1732, 318, 306]),
      Kaisa: T([1716, 270, 246], [1730, 300, 272]),
      Ahri: T([1716, 200, 262], [1732, 220, 262]),
      Jax: T([1716, 236, 206], [1732, 250, 226]),
      Xayah: T([1716, 400, 296], [1730, 372, 300]),
      Poppy: T([1716, 360, 352], [1732, 340, 336]),
      XinZhao: T([1716, 300, 392], [1732, 282, 352]),
      Galio: T([1716, 392, 250], [1732, 360, 250]),
      Gragas: T([1716, 420, 352], [1732, 400, 340]),
    },
  },
  // 5 · 28:53 Oner -> ON (259,309), 29:02 Faker -> Knight (237,258), 29:07 Oner -> XUN (238,226), 29:12 Oner -> Bin (259,250),
  //     29:17 Oner -> Elk (326,302): all 5 of BLG in 24 s, Oner 4 of them (narrated "4 leş")
  {
    clock: [[0, 1732.5], [2, 1733], [4, 1742], [6, 1747], [8, 1752], [10, 1757], ["end", 1760]], noTrail: true, hidePits: true, noNames: true,
    hideAfter: { Xayah: 1732, Poppy: 1732 },
    tokens: {
      Rell: T([1732.5, 262, 296]),
      JarvanIV: T([1732.5, 318, 306], [1745, 282, 238], [1747, 276, 232]),
      Kaisa: T([1732.5, 300, 272], [1757, 334, 280]),
      Ahri: T([1732.5, 220, 262], [1742, 212, 262]),
      Jax: T([1732.5, 250, 226], [1752, 232, 206]),
      Xayah: T([1732.5, 372, 300]),
      Poppy: T([1732.5, 340, 336]),
      XinZhao: T([1732.5, 282, 352], [1733, 278, 334], [1747, 300, 262], [1752, 268, 236], [1757, 340, 318]),
      Galio: T([1732.5, 360, 250], [1742, 252, 284], [1760, 262, 312]),
      Gragas: T([1732.5, 400, 340], [1745, 380, 290], [1760, 380, 300]),
    },
  },
  // 6 · 30:00 Oner Baron; minute 30: T1 +4.599
  {
    clock: [[0, 1784], [1, 1800], ["end", 1800]],
    tokens: {
      XinZhao: T([1784, 236, 214], [1800, 186, 166]),
      Galio: T([1784, 262, 236], [1800, 208, 186]),
      Gragas: T([1784, 280, 206], [1800, 214, 142]),
      Xayah: T([1784, 296, 250], [1800, 232, 200]),
      Poppy: T([1784, 270, 268], [1800, 214, 214]),
    },
  },
  // 7 · 31:12 Faker -> Elk (130,25), 31:15 XUN -> Zeus (173,24), 31:21 Faker -> Bin (149,41), 31:24 Oner -> XUN (144,42),
  //     31:25 Gumayusi -> ON (87,34); 31:53 top T3, 31:56 top inhibitor (spots approximate), 32:13 nexus
  {
    clock: [[0, 1866], [2, 1872], [4, 1881], [6, 1885], [8, 1905], [11, END], ["end", END]], nexus: true, noTrail: true, hidePits: true, noNames: true,
    places: [
      { x: 36, y: 300, text: "KULE", team: "T1", sec: 1913 }, { x: 46, y: 350, text: "İNHİBİTÖR", team: "T1", sec: 1916, dy: 6 },
    ],
    tokens: {
      Galio: T([1866, 170, 140], [1872, 150, 120], [1881, 200, 130], [1900, 92, 220], [1933, 140, 392]),
      Gragas: T([1866, 214, 56], [1875, 200, 52]),
      XinZhao: T([1866, 110, 150], [1884, 100, 132], [1905, 70, 260], [1933, 100, 410]),
      Xayah: T([1866, 40, 172], [1885, 50, 164], [1910, 46, 280], [1933, 44, 404]),
      Kaisa: T([1866, 96, 52], [1872, 104, 48]),
      Jax: T([1866, 150, 40], [1881, 156, 44]),
      JarvanIV: T([1866, 178, 96], [1875, 188, 98], [1884, 140, 98]),
      Rell: T([1866, 48, 100], [1885, 58, 116]),
    },
  },
  null,
  null,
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
  if (!CFG[i]) return i < 3 ? 0 : END;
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

const glass: React.CSSProperties = { background: "rgba(255,255,255,0.9)", border: "3px solid rgba(255,255,255,0.98)", borderRadius: 28, boxShadow: "0 22px 50px rgba(11,31,58,0.24)" };
const cond = (size: number, color: string = C.navy, extra?: React.CSSProperties): React.CSSProperties => ({ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1, whiteSpace: "nowrap", ...extra });
const tcol = (t: Team) => (t === "BLG" ? C.blg : C.t1);
const tdeep = (t: Team) => (t === "BLG" ? C.blgDeep : C.t1Deep);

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
  const art = i === 2 ? "Sylas" : i >= 3 && i <= 7 ? "XinZhao" : "Galio";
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
      {nexusF > 0 && <Ring at={nexusF} x={sx(NEXUS_BLG[0])} y={sy(NEXUS_BLG[1])} color={C.t1} r={300} />}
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
      <PlaceLabel x={70} y={455} text="BLG ÜSSÜ" dy={-10} color={nexusF > 0 && f >= nexusF ? C.t1 : undefined} at={nexusF > 0 ? nexusF : -100} big={nexusF > 0 && f >= nexusF} />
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
const Who: React.FC<{ c: string; right?: boolean; small?: boolean }> = ({ c, right, small }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: right ? "flex-end" : "flex-start", lineHeight: 1 }}>
    <div style={cond(small ? 32 : 38, tdeep(CH[c].team))}>{CH[c].player.toUpperCase()}</div>
    {!small && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 23, color: C.navy, marginTop: 4, whiteSpace: "nowrap" }}>{CH[c].name}</div>}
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
    <div style={{ position: "absolute", left: 60, width: 810, top: 392, height: 84, background: "#fff", border: "3px solid #fff", boxShadow: "0 22px 50px rgba(11,31,58,0.24)", borderRadius: 20, display: "flex", alignItems: "center", gap: 12, padding: "0 14px", opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * -60}px 0px` }}>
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
  const enter = spring({ frame: f - sceneStart(3) + 6, fps: FPS, config: { damping: 14, stiffness: 140 } });
  // 25:00 gold card counts 0 -> 592 up to the word "600": the strip shows the same counted value meanwhile
  const s3Card = i === 3 && f >= absWord(3, 7) && f < absWord(3, 11);
  const g = s3Card ? -Math.round(interpolate(f, [absWord(3, 7), absWord(3, 11)], [0, 592], { ...clamp, easing: Easing.out(Easing.quad) })) : goldAt(sec);
  const lead = Math.abs(g);
  const side: Team = g > 0 ? "BLG" : "T1";
  const kd = killsAt("T1", sec), kt = killsAt("BLG", sec);
  const obj = (t: Team) => `EJDER ${count(DRAGONS, sec, (x) => x === t)} · BARON ${count(BARONS, sec, (x) => x === t)}`;
  if (i < 3 || i > 7) return null;
  const side3 = (t: Team, right?: boolean) => (
    <div style={{ position: "absolute", ...(right ? { right: 98 } : { left: 98 }), top: 4, width: 236, display: "flex", flexDirection: "column", alignItems: right ? "flex-end" : "flex-start", lineHeight: 1 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexDirection: right ? "row-reverse" : "row" }}>
        <div style={cond(46, tdeep(t))}>{t === "T1" ? kd : kt}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 22, color: C.navy }}>LEŞ</div>
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 22, color: C.navy, whiteSpace: "nowrap", marginTop: 4 }}>{obj(t)}</div>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 22, color: tdeep(t), whiteSpace: "nowrap", marginTop: 4, fontVariantNumeric: "tabular-nums" }}>{fmtBin(totalAt(t, sec))}</div>
    </div>
  );
  const w2 = Math.min(1, lead / 5000) * 130;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 1336, height: 114, ...glass, background: "#fff", borderRadius: 24, opacity: Math.min(1, enter * 1.4), translate: `0px ${(1 - enter) * 60}px` }}>
      <div style={{ position: "absolute", left: 10, top: 18 }}><Tile t="T1" size={78} /></div>
      {side3("T1")}
      {side3("BLG", true)}
      <div style={{ position: "absolute", right: 10, top: 18 }}><Tile t="BLG" size={78} /></div>
      {/* clock */}
      <div style={{ position: "absolute", left: 500 - 75, width: 150, top: 6, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "2px 16px", borderRadius: 10, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 34, letterSpacing: 1, fontVariantNumeric: "tabular-nums" }}>{fmtClock(sec)}</div>
      </div>
      {/* gold difference bar: grows toward the leading team's side */}
      <div data-qa-ignore style={{ position: "absolute", left: 500 - 130, width: 260, top: 56, height: 12, borderRadius: 6, background: "rgba(11,31,58,0.14)" }} />
      <div data-qa-ignore style={{ position: "absolute", top: 56, height: 12, borderRadius: 6, background: tcol(side), ...(side === "T1" ? { left: 500 - w2 } : { left: 500 }), width: w2 }} />
      <div data-qa-ignore style={{ position: "absolute", left: 498, top: 50, width: 4, height: 24, background: C.navy, borderRadius: 2 }} />
      <div style={{ position: "absolute", left: 340, width: 320, top: 76, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 23, color: tdeep(side), whiteSpace: "nowrap" }}>{lead < 50 && !s3Card ? "ALTIN EŞİT" : `${side} +${lead.toLocaleString("tr-TR")} ALTIN`}</div>
      </div>
    </div>
  );
};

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

// ---------- scenes (one per narration line, metin.txt order) ----------

// game slot: small win box (filled = game won)
const WinSlot: React.FC<{ at: number; team: Team; size: number; empty?: boolean; label: string; tint?: string }> = ({ at, team, size, empty, label, tint }) => {
  const f = useCurrentFrame();
  const s = empty ? 1 : sp(f, at, { damping: 11, stiffness: 230, mass: 0.6 });
  const on = !empty && f >= at;
  const blink = empty ? 0.55 + 0.45 * Math.abs(Math.sin(f / 7)) : 1;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ width: size, height: size, borderRadius: 22, background: on ? (tint ?? tcol(team)) : "rgba(255,255,255,0.08)", border: `5px ${empty ? "dashed" : "solid"} ${empty ? `rgba(255,255,255,${blink})` : "#fff"}`, display: "flex", alignItems: "center", justifyContent: "center", scale: `${on ? interpolate(s, [0, 1], [1.3, 1]) : 1}`, boxShadow: on ? `0 0 30px ${tint ?? tcol(team)}` : undefined }}>
        <div style={cond(size * 0.5, on ? "#fff" : `rgba(255,255,255,${blink})`)}>{empty ? "?" : on ? "✓" : ""}</div>
      </div>
      <div style={{ ...cond(30, C.goldSoft), letterSpacing: 1 }}>{label}</div>
    </div>
  );
};

// 0 · hook: BLG one game away from the cup (series 1-2 after game 3)
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const panel = 1; // fully on screen from frame 0 (first frame stops the scroll)
  const pTop = 430;
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "WORLDS 2024", at: -30, hi: C.goldDeep }, { t: "FİNALİ", at: -30 }]} />
      {(
        <div style={{ position: "absolute", left: 40, width: 1000, top: pTop, height: 620, borderRadius: 26, background: `linear-gradient(165deg, #10406A, ${C.navy})`, border: `4px solid ${C.gold}`, boxShadow: "0 24px 54px rgba(11,31,58,0.4)", opacity: Math.min(1, panel * 1.5), translate: `0px ${(1 - panel) * 70}px` }}>
          <div style={{ position: "absolute", left: 30, top: 32, display: "flex", alignItems: "center", gap: 22 }}>
            {f >= wf(5) - 2 ? <div style={{ scale: `${sp(f, wf(5) - 2, { damping: 11, stiffness: 220, mass: 0.6 })}` }}><Tile t="BLG" size={170} shine={wf(5)} /></div> : (
              <div style={{ width: 170, height: 170, borderRadius: 36, background: "rgba(255,241,204,0.12)", border: `4px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {/* drawn trophy (generic shape, no brand art) */}
                <svg width={120} height={120} viewBox="0 0 100 100">
                  <defs><linearGradient id="kupaG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE7A3" /><stop offset="1" stopColor={C.goldDeep} /></linearGradient></defs>
                  <path d="M28 12h44v18c0 14-9 25-22 27C37 55 28 44 28 30z" fill="url(#kupaG)" />
                  <path d="M28 18H14c0 14 7 22 18 24M72 18h14c0 14-7 22-18 24" stroke={C.gold} strokeWidth={6} fill="none" strokeLinecap="round" />
                  <rect x={44} y={56} width={12} height={16} fill={C.goldDeep} />
                  <rect x={32} y={72} width={36} height={8} rx={3} fill={C.gold} />
                  <rect x={26} y={80} width={48} height={10} rx={3} fill={C.goldDeep} />
                </svg>
              </div>
            )}
            <div>
              <div style={cond(78, "#fff")}>{f >= wf(5) - 2 ? "BLG" : "KUPA YOLU"}</div>
              <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, color: C.goldSoft, marginTop: 6 }}>3 galibiyet = kupa</div>
            </div>
          </div>
          <div style={{ position: "absolute", left: 50, right: 50, top: 240, display: "flex", justifyContent: "space-between" }}>
            <WinSlot at={-30} team="BLG" size={260} tint={f < wf(5) - 2 ? C.goldDeep : undefined} label="1. OYUN" />
            <WinSlot at={-30} team="BLG" size={260} tint={f < wf(5) - 2 ? C.goldDeep : undefined} label="3. OYUN" />
            <WinSlot at={0} team="BLG" size={260} tint={f < wf(5) - 2 ? C.goldDeep : undefined} empty label="KUPA OYUNU" />
          </div>
        </div>
      )}
      {f >= wf(8) && (
        <div style={{ position: "absolute", left: 0, right: 0, top: pTop + 680, display: "flex", justifyContent: "center", scale: `${sp(f, wf(8), { damping: 10, stiffness: 220, mass: 0.6 })}` }}>
          <div style={{ ...cond(104, "#fff"), padding: "8px 40px", borderRadius: 22, background: C.blg, boxShadow: `0 20px 44px ${C.blg}66` }}>KUPAYA 1 OYUN</div>
        </div>
      )}
      <Flash at={wf(8)} max={0.2} />
    </AbsoluteFill>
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
      <div style={{ padding: "2px 16px", borderRadius: 10, background: tcol(team), ...cond(28, "#fff") }}>{team} ALDI</div>
    </div>
  );
};

// 1 · London, 2 November 2024: BLG game 1, T1 game 2, BLG game 3 -> 1-2
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const hit = wf(0) + 4;
  const a = sp(f, hit - 6, { damping: 12, stiffness: 170, mass: 0.7 });
  const shake = useShake([hit], 12);
  const sc = sp(f, 0);
  const t1w = f >= wf(6) ? 1 : 0, blgw = (f >= wf(5) - 2 ? 1 : 0) + (f >= wf(7) - 2 ? 1 : 0);
  const lastHit = [wf(5) - 2, wf(6), wf(7) - 2].filter((a) => a <= f).pop() ?? -100;
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "LONDRA", w: 0, hi: C.navy }, { t: "2 KASIM 2024", w: 1, hi: C.goldDeep }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 410, height: 230, translate: shake }}>
        <div style={{ position: "absolute", left: 150, top: 0, translate: `${(1 - a) * -130}px 0px`, opacity: Math.min(1, a * 1.5) }}><Tile t="T1" size={220} shine={hit + 2} /></div>
        <div style={{ position: "absolute", right: 150, top: 0, translate: `${(1 - a) * 130}px 0px`, opacity: Math.min(1, a * 1.5) }}><Tile t="BLG" size={220} shine={hit + 4} /></div>
        <div style={{ position: "absolute", left: 540 - 70, top: 60, width: 140, height: 100, display: "flex", alignItems: "center", justifyContent: "center", ...cond(86, C.navy), textShadow: "0 3px 0 rgba(255,255,255,0.7)", scale: `${pulse(f, hit, 0.3)}`, opacity: a }}>VS</div>
      </div>
      <Ring at={hit} x={540} y={520} color="#fff" r={420} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 680, display: "flex", justifyContent: "space-between" }}>
        <GameChip n={1} team="BLG" at={wf(5) - 2} />
        <GameChip n={2} team="T1" at={wf(6)} />
        <GameChip n={3} team="BLG" at={wf(7) - 2} />
      </div>
      <div style={{ position: "absolute", left: 150, width: 780, top: 950, height: 300, ...glass, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, opacity: Math.min(1, sc * 1.6), scale: `${interpolate(sc, [0, 1], [0.9, 1])}` }}>
        <div style={{ ...cond(34, C.navy), letterSpacing: 1 }}>SERİ · 5 OYUN</div>
        <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
          <Tile t="T1" size={160} />
          <div style={{ ...cond(150), fontVariantNumeric: "tabular-nums", scale: `${pulse(f, lastHit, 0.14) * pulse(f, wf(12), 0.1)}` }}>{t1w}-{blgw}</div>
          <Tile t="BLG" size={160} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// spell / champion square with team frame
const Sq: React.FC<{ src: string; team: Team; size: number; style?: React.CSSProperties }> = ({ src, team, size, style }) => (
  <div style={{ position: "relative", width: size, height: size, flexShrink: 0, ...style }}>
    <div data-qa-ignore style={{ position: "absolute", inset: -5, borderRadius: 16, background: tcol(team) }} />
    <Img src={staticFile(`img/${src}.png`)} style={{ position: "absolute", inset: 0, width: size, height: size, borderRadius: 12 }} />
  </div>
);

// empty row with dashed "?" slots (the row's content comes on its word)
const Skel: React.FC<{ top: number; height: number; slots: number; size: number }> = ({ top, height, slots, size }) => {
  const f = useCurrentFrame();
  const blink = 0.45 + 0.35 * Math.abs(Math.sin(f / 8));
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top, height, ...glass, display: "flex", alignItems: "center", justifyContent: "space-around" }}>
      {Array.from({ length: slots }).map((_, k) => (
        <div key={k} style={{ width: size, height: size, borderRadius: 16, border: `4px dashed rgba(11,31,58,${blink})`, display: "flex", alignItems: "center", justifyContent: "center", ...cond(size * 0.5, `rgba(11,31,58,${blink})`) }}>?</div>
      ))}
    </div>
  );
};

// 2 · game 4: Faker's Sylas steals Rakan's ult (Data Dragon tr_TR: Gasp / Seri Cazibe), catches Elk + Knight, Baron, 2-2
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const card = sp(f, 2, { damping: 14, stiffness: 170, mass: 0.7 });
  const pick = sp(f, wf(3) - 2, { damping: 12, stiffness: 210, mass: 0.6 });
  const steal = wf(6);
  const fly = interpolate(f, [steal - 4, steal + 8], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const vic = sp(f, wf(7) - 2);
  const sc = sp(f, wf(14) - 2);
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "4. OYUN", w: 0, hi: C.navy }, { t: "20. DK", w: 2, c: C.t1Deep }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 414, height: 370, borderRadius: 26, overflow: "hidden", border: `5px solid ${C.gold}`, boxShadow: "0 24px 54px rgba(11,31,58,0.38)", translate: `${(1 - card) * -90}px 0px`, opacity: Math.min(1, card * 1.6) }}>
        <Img src={staticFile("img/Sylas_splash.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "62% 18%", scale: `${1.04 + 0.0012 * f}` }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 118, background: "linear-gradient(0deg, rgba(11,31,58,0.92), rgba(11,31,58,0.55))", display: "flex", alignItems: "center", gap: 20, padding: "0 22px", translate: `0px ${(1 - pick) * 118}px` }}>
          <Img src={staticFile("img/Sylas_ikon.png")} style={{ width: 90, height: 90, borderRadius: 14, border: "3px solid #fff" }} />
          <div>
            <div style={cond(60, "#fff")}>FAKER · SYLAS</div>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, color: C.goldSoft, marginTop: 4 }}>4. OYUN · 6 / 2 / 2</div>
          </div>
        </div>
      </div>
      {/* row skeletons from the scene start (dashed "?" slots), content arrives on its word */}
      {f < wf(4) - 2 && <Skel top={810} height={196} slots={2} size={96} />}
      {f < wf(7) - 2 && <Skel top={1030} height={170} slots={2} size={110} />}
      {/* ult steal: Rakan's ult icon flies into Sylas */}
      {f >= wf(4) - 2 && (
        <div style={{ position: "absolute", left: 60, width: 960, top: 810, height: 196, ...glass, opacity: Math.min(1, sp(f, wf(4) - 2) * 1.6) }}>
          <div style={{ position: "absolute", left: 24, top: 22, display: "flex", alignItems: "center", gap: 14 }}>
            <Sq src="Rakan_ikon" team="BLG" size={96} />
            <div style={{ lineHeight: 1 }}>
              <div style={cond(36, C.blgDeep)}>ON · RAKAN</div>
              <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 22, color: C.navy, marginTop: 6 }}>Ulti: Seri Cazibe</div>
            </div>
          </div>
          <div style={{ position: "absolute", right: 24, top: 22, display: "flex", alignItems: "center", gap: 14, flexDirection: "row-reverse" }}>
            <Sq src="Sylas_ikon" team="T1" size={96} />
            <div style={{ lineHeight: 1, textAlign: "right" }}>
              <div style={cond(36, C.t1Deep)}>FAKER · SYLAS</div>
              <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 22, color: C.navy, marginTop: 6 }}>Ulti: Gasp</div>
            </div>
          </div>
          {/* flying stolen ult */}
          <div style={{ position: "absolute", left: interpolate(fly, [0, 1], [150, 742]), top: 120 - Math.sin(fly * Math.PI) * 60, scale: `${1 + 0.25 * Math.sin(fly * Math.PI)}` }}>
            <Sq src="RakanR" team={fly >= 1 ? "T1" : "BLG"} size={56} />
          </div>
          {f >= steal + 8 && <Stamp text="ÇALDI" color={C.t1} at={steal + 8} size={50} rot={-6} solid style={{ left: 410, top: 26 }} />}
        </div>
      )}
      {/* the two carries he catches (kills 20:18 Keria -> Elk, 20:20 Faker -> Knight) */}
      {f >= wf(7) - 2 && (
        <div style={{ position: "absolute", left: 60, width: 960, top: 1030, height: 170, ...glass, display: "flex", alignItems: "center", justifyContent: "space-around", opacity: Math.min(1, vic * 1.6), translate: `0px ${(1 - vic) * 50}px` }}>
          {([["Ziggs", "ELK · ZIGGS"], ["Smolder", "KNIGHT · SMOLDER"]] as [string, string][]).map(([c, n], k) => (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ position: "relative", width: 110, height: 110 }}>
                <Sq src={`${c}_ikon`} team="BLG" size={110} style={{ filter: f >= wf(10) + k * 3 + 4 ? "grayscale(0.85) brightness(0.8)" : undefined }} />
                <BanX at={wf(10) + k * 3} size={110} />
              </div>
              <div style={cond(36, C.blgDeep)}>{n}</div>
            </div>
          ))}
        </div>
      )}
      <div style={{ position: "absolute", left: 60, right: 60, top: 1236, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ visibility: f >= wf(12) ? "visible" : "hidden", scale: `${sp(f, wf(12))}` }}><Pill bg={C.t1} size={50}>BARON T1</Pill></div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "8px 26px", ...glass, borderRadius: 22, scale: `${f >= wf(14) - 2 ? interpolate(sc, [0, 1], [0.9, 1]) : 1}` }}>
          <Tile t="T1" size={90} />
          <div style={{ ...cond(84), scale: `${pulse(f, wf(14), 0.14)}` }}>{f >= wf(14) ? "2-2" : "1-2"}</div>
          <Tile t="BLG" size={90} />
        </div>
      </div>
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

const S3: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const late = f >= wf(7);
  const c = sp(f, wf(7) - 2, { damping: 14, stiffness: 190, mass: 0.6 });
  const dim = interpolate(f - wf(7), [-2, 6], [0, 0.55], clamp);
  const n = Math.round(interpolate(f, [wf(7), wf(11)], [0, 592], { ...clamp, easing: Easing.out(Easing.quad) })); // stops on "600"
  return (
    <MapScene toks={late ? [{ t: "25. DK", at: wf(7), hi: C.navy }, { t: "FARK SADECE", at: wf(10) }] : [{ t: "5. OYUN", w: 0, hi: C.navy }, { t: "İLK KAN BLG", w: 2, c: C.blgDeep }]}>
      {/* minute 25 has no located event: the map steps back, the gold card takes the stage (gol.gg golddatas min 25) */}
      {late && <div data-qa-ignore style={{ position: "absolute", left: MX, top: MY, width: MS, height: MS, borderRadius: 16, background: `rgba(11,31,58,${dim})` }} />}
      {late && (
        <div style={{ position: "absolute", left: 150, width: 780, top: 640, height: 470, ...glass, background: "#fff", opacity: Math.min(1, c * 1.6), scale: `${interpolate(c, [0, 1], [0.85, 1])}` }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 26, display: "flex", justifyContent: "center" }}>
            <Pill bg={C.navy} color={C.goldSoft} size={34}>5. OYUN · 25:00 · ALTIN</Pill>
          </div>
          <div style={{ position: "absolute", left: 40, right: 40, top: 110, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <Tile t="T1" size={130} />
              <div style={cond(36, C.t1Deep)}>{fmtBin(TOTAL.T1[25])}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={{ ...cond(28, C.navy) }}>FARK</div>
              <div style={{ ...cond(96, C.t1), scale: `${pulse(f, wf(11), 0.16)}`, fontVariantNumeric: "tabular-nums" }}>+{n}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <Tile t="BLG" size={130} />
              <div style={cond(36, C.blgDeep)}>{fmtBin(TOTAL.BLG[25])}</div>
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", scale: `${pulse(f, wf(11), 0.12)}` }}>
            <Pill bg={C.t1} size={50}>T1 SADECE +{n.toLocaleString("tr-TR")} ALTIN</Pill>
          </div>
        </div>
      )}
    </MapScene>
  );
};
const S4: React.FC = () => {
  return (
    <MapScene toks={[{ t: "28. DK", w: 0, hi: C.navy }, { t: "BLG SALDIRIYOR", w: 2, c: C.blgDeep }]} />
  );
};
const S5: React.FC = () => {
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "AMA T1", at: -2, hi: C.t1 }, { t: "ÇEVİRİYOR", w: 2, c: C.t1Deep }]}>
      <ChampCard at={wf(5)} until={wf(10)} c="XinZhao" top={1236} left={500} title="ONER · 4 LEŞ" sub="Xin Zhao" />
      <Stamp text="24 SN" color={C.t1} at={wf(11)} size={60} rot={-3} solid style={{ left: 722, top: 1196 }} />
      <Stamp text="5 OYUNCU" color={C.t1} at={wf(14)} size={60} rot={-3} solid style={{ left: 430, top: 1196 }} />
    </MapScene>
  );
};
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <MapScene toks={[{ t: "BARON", w: 0, hi: C.t1 }, { t: "T1'İN", w: 1, c: C.t1Deep }]}>
      {f >= wf(4) && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1236, display: "flex", justifyContent: "center", scale: `${sp(f, wf(4))}` }}>
          <Pill bg={C.t1} size={50}>T1 +4.599 ALTIN</Pill>
        </div>
      )}
    </MapScene>
  );
};
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const late = f >= wf(12);
  return (
    <MapScene toks={late ? [{ t: "KUPA", at: wf(12), hi: C.goldDeep }, { t: "T1'İN", at: wf(13), c: C.t1Deep }] : [{ t: "SON KAVGA", w: 0, hi: C.navy }, { t: "FAKER", w: 2, c: C.t1Deep }]}>
      <ChampCard at={wf(3)} until={wf(9)} c="Galio" top={1236} left={500} title="FAKER · 2 LEŞ" sub="Galio" />
      <Stamp text="T1 KAZANDI · 32:13" color={C.t1} at={wf(11)} size={70} rot={-5} solid style={{ left: 300, top: 860 }} />
      <ChampCard at={wf(15)} c="Galio" top={1220} left={420} title="FİNAL MVP · FAKER" sub="5. oyun: Galio" />
      <Flash at={wf(11)} max={0.3} />
    </MapScene>
  );
};

// 8 · tonight's link: 2026 semifinal, 9 Nov 01:00 TR (no prediction) + question
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const card = sp(f, 0);
  const q = sp(f, wf(13) - 3);
  // until the question comes the match card + last-meeting strip sit centred lower; they slide up to make room for it
  const dy = f >= wf(13) - 3 ? interpolate(q, [0, 1], [110, 0]) : 110;
  return (
    <AbsoluteFill>
      <KHead top={300} toks={[{ t: "WORLDS 2026", at: -6, hi: C.goldDeep }, { t: "YARI FİNAL", w: 9, hi: C.navy }]} />
      <div style={{ position: "absolute", left: 50, width: 980, top: 414 + dy, height: f >= wf(3) - 2 ? interpolate(sp(f, wf(3) - 2, { damping: 14, stiffness: 200, mass: 0.6 }), [0, 1], [400, 600]) : 400, overflow: "hidden", ...glass, opacity: Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 60}px` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 34, display: "flex", alignItems: "center", justifyContent: "center", gap: 70 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <Tile t="T1" size={280} shine={6} />
            <div style={cond(46, C.t1Deep)}>T1</div>
          </div>
          <div style={cond(96, C.navy)}>VS</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <Tile t="BLG" size={280} shine={10} />
            <div style={cond(46, C.blgDeep)}>BLG</div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 416, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
          <div style={{ ...cond(92, "#fff"), padding: "6px 30px", borderRadius: 20, background: C.navy, opacity: f >= wf(3) - 2 ? 1 : 0, scale: `${f >= wf(3) - 2 ? sp(f, wf(3) - 2) : 1}` }}>9 KASIM</div>
          <div style={{ ...cond(92, C.goldSoft), padding: "6px 30px", borderRadius: 20, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, opacity: f >= wf(7) - 2 ? 1 : 0, scale: `${f >= wf(7) - 2 ? sp(f, wf(7) - 2) : 1}` }}>01:00</div>
          <div style={{ ...cond(40, C.navy), opacity: f >= wf(5) - 2 ? 1 : 0, scale: `${f >= wf(5) - 2 ? sp(f, wf(5) - 2) : 1}` }}>TÜRKİYE SAATİ</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, width: 840, top: (f >= wf(3) - 2 ? interpolate(sp(f, wf(3) - 2, { damping: 14, stiffness: 200, mass: 0.6 }), [0, 1], [840, 1040]) : 840) + dy, height: 120, ...glass, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 22, opacity: Math.min(1, card * 1.5) }}>
        <div style={{ lineHeight: 1 }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, color: C.navy }}>Son Worlds maçı</div>
          <div style={cond(42, C.navy)}>2024 FİNALİ</div>
        </div>
        <Tile t="T1" size={84} />
        <div style={cond(64)}>3-2</div>
        <Tile t="BLG" size={84} out={-20} />
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 1190, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: f >= wf(13) - 3 ? Math.min(1, q * 1.5) : 0, scale: `${interpolate(q, [0, 1], [0.85, 1])}` }}>
        <div style={{ ...cond(78, "#fff"), padding: "6px 26px", borderRadius: 20, background: C.blg, boxShadow: "0 18px 40px rgba(11,31,58,0.35)" }}>BLG RÖVANŞI ALIR MI?</div>
        {f >= wf(20) && <Pill bg={C.red} size={72} style={{ scale: `${sp(f, wf(20))}` }}>YORUMLARA YAZ</Pill>}
      </div>
    </AbsoluteFill>
  );
};

// 9 · ending: follow + 2024 final card (BLG lost: thin red cross over a clear logo, KAYBETTİ outside the logo, G36)
//     + tonight's question again, so the last scene is full
const S9: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const btnAt = wf(5) - 2; // "takip"
  const btn = sp(f, btnAt, { damping: 9, stiffness: 200, mass: 0.6 });
  const card = sp(f, -4);
  const q = sp(f, 4);
  const sh = interpolate(f, [btnAt + 10, btnAt + 32], [-300, 1300], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 140, width: 800, top: 330, height: 160, borderRadius: 80, overflow: "hidden", background: `linear-gradient(120deg, ${C.red}, #F25B3A)`, border: "6px solid #fff", boxShadow: "0 22px 46px rgba(224,50,43,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, opacity: f >= btnAt ? Math.min(1, btn * 2) : 0, scale: `${interpolate(btn, [0, 1], [0.4, 1]) * (1 + 0.03 * Math.sin(f / 4))}` }}>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 120, color: "#fff", lineHeight: 1, marginTop: -8 }}>+</div>
        <div style={cond(112, "#fff")}>TAKİP ET</div>
        <div data-qa-ignore style={{ position: "absolute", top: -60, height: 300, width: 120, left: sh, rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))" }} />
      </div>
      <div style={{ position: "absolute", left: 90, width: 900, top: 520, height: 330, ...glass, padding: "22px 40px", opacity: Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 40}px` }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
          <Pill bg={C.navy} color={C.goldSoft} size={30}>WORLDS 2024 FİNALİ · LONDRA</Pill>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "0 30px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="T1" size={160} />
            <Pill bg={C.green} size={26}>ŞAMPİYON</Pill>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 18, gap: 6 }}>
            <div style={cond(120)}>3-2</div>
            <div style={cond(44, C.navy)}>SERİ</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="BLG" size={160} out={-20} />
            <Pill bg={C.red} size={26}>KAYBETTİ</Pill>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 878, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: Math.min(1, q * 1.5), scale: `${interpolate(q, [0, 1], [0.85, 1])}` }}>
        <div style={{ ...cond(66, "#fff"), padding: "6px 24px", borderRadius: 18, background: C.blg, boxShadow: "0 18px 40px rgba(11,31,58,0.3)" }}>BLG RÖVANŞI ALIR MI?</div>
        <Pill bg={C.navy} color={C.goldSoft} size={34}>YARI FİNAL · 9 KASIM · 01:00 (TR)</Pill>
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9];
const ACCENT = [C.blg, C.navy, C.t1, C.blg, C.blg, C.t1, C.t1, C.t1, C.navy, C.red];
// series score in the top bar (T1-BLG): 1-2, 2-2, 3-2 (changes on the spoken word that ends the game)
const seriesAt = (f: number) => (f >= absWord(7, 11) ? "3-2" : f >= absWord(2, 14) ? "2-2" : "1-2");
const seriesChange = (f: number) => [absWord(2, 14), absWord(7, 11)].filter((a) => a <= f).pop() ?? -100;

// ---------- mascot: small, in the headline row, never on the map ----------
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string][] };
const MASCOT: MK[] = [
  { pose: "sc_duruyor", x: 906, y: 286, size: 122, react: [[8, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 906, y: 286, size: 122, flip: true },
  { pose: "sc_sasirma", x: 906, y: 286, size: 122, react: [[12, "sc_gosterme"]] },
  { pose: "sc_duruyor", x: 890, y: 286, size: 160 },
  { pose: "sc_sasirma", x: 890, y: 286, size: 160 },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true, react: [[13, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 890, y: 286, size: 160, flip: true },
  { pose: "sc_gulme", x: 890, y: 286, size: 160 },
  { pose: "sc_gosterme", x: 900, y: 284, size: 128, flip: true },
  { pose: "sc_selam", x: 380, y: 1090, size: 340 },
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
  const enter = (moved && i === 9) || i === 0 ? spring({ frame: local - (i === 0 ? -14 : 3), fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.7 } }) : 1;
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
  const change = seriesChange(f);
  const now = sceneAt(f) >= 8; // 2026 semifinal link + ending: no 2024 series chip
  // scene 1 counts the series 0-0 -> 1-2 in its middle card: the top chip waits (hidden) until that card reaches 1-2
  const s1Full = absWord(1, 7) - 2;
  const chipOp = sceneAt(f) === 1 ? interpolate(f, [s1Full, s1Full + 6], [0, 1], clamp) : 1;
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 60, top: 206, height: 58, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ padding: "6px 20px", borderRadius: 12, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 36, letterSpacing: 2 }}>{now ? "WORLDS 2026" : "WORLDS 2024"}</div>
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "rgba(255,255,255,0.9)", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>{now ? "YARI FİNAL" : "FİNAL"}</div>
        {!now && (
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, padding: "4px 14px", borderRadius: 12, background: C.navy, scale: `${pulse(f, change, 0.14)}`, opacity: chipOp }}>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 20, color: C.goldSoft, letterSpacing: 1 }}>SERİ</div>
            <Tile t="T1" size={46} />
            <div style={{ ...cond(42, C.goldSoft), fontVariantNumeric: "tabular-nums" }}>{seriesAt(f)}</div>
            <Tile t="BLG" size={46} />
          </div>
        )}
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(11,31,58,0.14)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${C.t1}, ${C.blg})` }} />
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

// ---------- sound effects: pops, ding for the Baron, quiet under the voice ----------
// kanal.json recete.sfx (kullanıcı 2026-11-03): effects never bury the voice; no marker/"kalem" sound in map videos
const SFX_GAIN = 0.45;
const talkingAt = (f: number) => lines.some((L) => f / FPS >= L.start - 0.1 && f / FPS <= L.end + 0.1);
const sfxList = (): [number, string, number][] => {
  const out: [number, string, number][] = [];
  for (const k of WIPE_AT) out.push([sceneStart(k) - 3, "gecis", 0.45]);
  out.push([absWord(9, 5), "pop", 0.4]);
  const w = absWord;
  out.push([w(0, 5) - 3, "pop", 0.4], [w(0, 6) - 1, "pop", 0.4], [w(0, 6) + 5, "pop", 0.4], [w(0, 8), "vurgu", 0.45]);
  out.push([w(1, 5) - 1, "pop", 0.4], [w(1, 6) + 1, "pop", 0.4], [w(1, 7) - 1, "pop", 0.4], [w(1, 12) - 2, "vurgu", 0.45]);
  out.push([w(2, 6) + 8, "vurgu", 0.45], [w(2, 12), "ding", 0.4], [w(2, 14), "vurgu", 0.45]);
  // map: ding on the Baron only (dragons fly past during the fast-forward)
  {
    const i = 6;
    const wf = (x: number) => absWord(i, x) - sceneStart(i);
    out.push([sceneStart(i) + frameOf(clockKeys(i, wf), BARONS[0][0]), "ding", 0.4]);
  }
  out.push([w(5, 16), "vurgu", 0.5], [w(7, 11), "vurgu", 0.5]);
  return out.map(([at, name, vol]) => [at, name, talkingAt(at) ? vol * 0.5 : vol]);
};
// ElevenLabs arena cheer on the nexus (library effect, no new credits): 0.04 while talking, 0.06 in gaps
const ARENA_AT = () => absWord(7, 11);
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
