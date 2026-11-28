import timeline from "../public/timeline.json";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export type Word = { text: string; start: number; end: number };
export type Line = { part: number; text: string; start: number; end: number; words: Word[] };

export const lines = timeline.lines as Line[];
export const VOICE_FRAMES = Math.round(timeline.total * FPS);
export const SHORT_FRAMES = VOICE_FRAMES + Math.round(0.8 * FPS); // end card stays a moment after the voice (recete.tft_reels: 30 s max)

// a scene starts a few frames before its first line is spoken
export const lineStart = (i: number) => (i === 0 ? 0 : Math.max(0, Math.round(lines[i].start * FPS) - 5));
// frame inside a line: frac 0 = line start, 1 = line end
export const lineAt = (i: number, frac = 0) => Math.round((lines[i].start + (lines[i].end - lines[i].start) * frac) * FPS);
