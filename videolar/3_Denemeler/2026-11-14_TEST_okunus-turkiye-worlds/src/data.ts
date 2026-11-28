import timeline from "../public/timeline.json";
import agiz from "../public/agiz.json";

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const LANG = "tr"; // CSS uppercase needs this for i -> İ

export type Word = { text: string; start: number; end: number };
export type Line = { part: number; text: string; start: number; end: number; words: Word[] };

export const lines = timeline.lines as Line[];
export const TOTAL_FRAMES = Math.ceil(timeline.total * FPS) + 3 * FPS;
export const SHORT_FRAMES = Math.ceil(timeline.total * FPS) + 24; // Shorts end right after the voice

// Frame where script line `i` starts / ends. `frac` places a cut part-way through the line.
export const L = (i: number, frac = 0) => {
  const l = lines[Math.min(i, lines.length - 1)];
  return Math.round((l.start + (l.end - l.start) * frac) * FPS);
};
export const LE = (i: number) => Math.round(lines[Math.min(i, lines.length - 1)].end * FPS);

export const allWords = (): Word[] => lines.flatMap((l) => l.words);

// Mouth opening per frame (0..1) from the narration loudness; render.py writes public/agiz.json.
export const MOUTH = agiz as number[];
export const mouthAt = (frame: number) => MOUTH[Math.max(0, Math.min(MOUTH.length - 1, frame))] ?? 0;

// Absolute frame where word k of script line i starts (for syncing animations to single words).
export const WF = (i: number, k: number) => Math.round((lines[i].words[Math.min(k, lines[i].words.length - 1)]?.start ?? lines[i].start) * FPS);
