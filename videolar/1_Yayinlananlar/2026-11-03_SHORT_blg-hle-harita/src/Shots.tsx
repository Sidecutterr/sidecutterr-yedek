import React from "react";
import { L } from "./data";
import { C } from "./theme";
import { Card, EmphasisItem, Kicker, Stat, Title } from "./components/ui";
import { AvatarMood } from "./components/Avatar";
import { Dark } from "./kit";

// ---------- This file is the only one that changes per video ----------
// Footage helpers in kit.tsx: clip("name") -> public/clips, stock("name") -> public/stock, img("name") -> public/img,
// <Montage items={[["stock/a", 6], ["clips/b", 5]]} />, <Dark> for infographics.

// Backgrounds: one entry per cut, each lasts until the next one. at = [script line, fraction of that line]
export type Shot = { at: [number, number?]; el: React.ReactNode };

export const SHOTS: Shot[] = [
  {
    at: [0],
    el: (
      <Dark>
        <Title center text="Template" color={C.cape} />
      </Dark>
    ),
  },
  {
    at: [1],
    el: (
      <Dark>
        <Stat pos="br" value="42" label="example number" />
      </Dark>
    ),
  },
  {
    at: [1, 0.5],
    el: (
      <Dark>
        <Card pos="bl">
          <Kicker>Example</Kicker>
          Small corner card, hides by itself after ~3.5 s
        </Card>
      </Dark>
    ),
  },
];

// Narration lines shown on screen word by word; hl = key words drawn in colour.
export const EMPHASIS: EmphasisItem[] = [];

// Deep booms on big moments only (frame, volume).
export const SFX: { at: number; vol: number }[] = [{ at: L(0) + 2, vol: 0.4 }];

// Shorts only: show the avatar (false for Shorts cut from a long video), its mood from a script line onwards,
// and the words drawn orange in the captions.
export const AVATAR = true;
export const MOODS: [number, AvatarMood][] = [[0, "normal"]];
export const HL: string[] = [];
