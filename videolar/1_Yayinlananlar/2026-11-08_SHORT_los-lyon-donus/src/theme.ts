import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";
import { Easing } from "remotion";

// Channel fonts (chosen 2026-10-13): Montserrat for headlines, Nunito for text.
// latin-ext carries the Turkish letters (ğ, ş, ı, İ).
export const { fontFamily: headline } = loadMontserrat("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin", "latin-ext"],
});
export const { fontFamily: body } = loadNunito("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin", "latin-ext"],
});
// Montserrat is much wider than the condensed font the scene sizes were designed for: headline sizes are scaled by HS.
export const HS = 0.68;

export const C = {
  night: "#071423",
  ocean: "#123a5c",
  deep: "#0a2238",
  land: "#3a4d60",
  landEdge: "#7f99b3",
  border: "rgba(190,210,230,0.22)",
  route: "#3fd5ff",
  cape: "#ffae2b",
  danger: "#ff4d3a",
  text: "#f4f7fb",
  muted: "#a9bccf",
  sand: "#d8b77a",
  sandDark: "#b8945a",
  water: "#1f6f8f",
};

// Channel colours: orange accents; yellow for highlights on dark, dark ink on the cream background.
export const BRAND = { orange: "#ff7a1a", orangeDeep: "#8a3b0c", yellow: "#ffd23f", black: "#0b0b0b", ink: "#1d1408", cream: "#FFF4D6" };

// Text that sits directly on the background reads these CSS variables, set by the layout:
// long videos (cream): ink = dark brown, hl = orange · Shorts (dark): ink = white, hl = yellow.
export const INK = "var(--ink, #ffffff)";
export const HL = "var(--hl, #ffd23f)";
export const LIGHT_VARS = { "--ink": "#1d1408", "--hl": "#ee6a0e", "--shadow": "0 6px 0 rgba(255,255,255,0.55)" } as React.CSSProperties;
export const DARK_VARS = { "--ink": "#ffffff", "--hl": "#ffd23f" } as React.CSSProperties;

export const ease = Easing.bezier(0.45, 0, 0.2, 1);
export const pop = Easing.bezier(0.16, 1, 0.3, 1);
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
