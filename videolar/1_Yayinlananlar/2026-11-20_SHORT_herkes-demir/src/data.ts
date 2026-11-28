import timeline from "../public/timeline.json";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const LANG = "tr";

export type Word = { text: string; start: number; end: number };
export type Line = { part: number; text: string; start: number; end: number; words: Word[] };

export const lines = timeline.lines as Line[];
export const VOICE_FRAMES = Math.round(timeline.total * FPS);
export const SHORT_FRAMES = VOICE_FRAMES + Math.round(1.5 * FPS); // end card stays a moment after the voice
