import timeline from "../public/timeline.json";

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const LANG = "tr";

export type Word = { text: string; start: number; end: number };
export type Line = { part: number; text: string; start: number; end: number; words: Word[] };

export const lines = timeline.lines as Line[];
export const allLines = lines;
export const TOTAL_FRAMES = Math.ceil(timeline.total * FPS) + 3 * FPS;
