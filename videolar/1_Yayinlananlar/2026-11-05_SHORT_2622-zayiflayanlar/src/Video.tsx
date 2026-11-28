import React from "react";
import { QAProbe } from "./QAProbe";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { L, LANG, TOTAL_FRAMES, lines, mouthAt } from "./data";
import { Emphasis } from "./components/ui";
import { Avatar, AvatarMood } from "./components/Avatar";
import { LightBackground } from "./BgPreview";
import { Sfx } from "./components/Chat";
import { LIGHT_VARS, clamp, pop } from "./theme";
import { EMPHASIS, MOODS, SFX, SHOTS } from "./Shots";

// 16:9 long video: animated brand background, scenes from SHOTS, emphasis lines bottom-left,
// talking avatar in the bottom-right corner.
const OVERLAP = 6;

// Every scene slides in a little and keeps drifting slowly (slight zoom + float) so nothing sits still.
const FadeIn: React.FC<{ children: React.ReactNode; len: number; i: number }> = ({ children, len, i }) => {
  const f = useCurrentFrame();
  const dir = i % 2 ? 1 : -1;
  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(f, [0, OVERLAP + 4], [0, 1], clamp),
        translate: `${interpolate(f, [0, 16], [dir * 60, 0], { ...clamp, easing: pop })}px ${Math.sin(f / 45 + i) * 6}px`,
        scale: interpolate(f, [0, 16, Math.max(17, len)], [0.96, 1, 1.035], clamp),
        transformOrigin: "40% 45%",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// First cut starts at frame 0 so the lead-in already has a picture.
const starts = SHOTS.map((s, i) => (i === 0 ? 0 : L(s.at[0], s.at[1] ?? 0)));

const moodAt = (frame: number): AvatarMood => {
  let m: AvatarMood = "normal";
  for (const [line, mood] of MOODS) if (frame >= L(line)) m = mood;
  return m;
};

// `voice` lets the same edit render with a dubbed narration (e.g. voice_en.mp3) for an extra audio track.
export const MainVideo: React.FC<{ voice?: string }> = ({ voice = "voice.mp3" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill lang={LANG} style={{ backgroundColor: "#FFF4D6", ...LIGHT_VARS }}>
      <LightBackground variant="krem" />
      {SHOTS.map((s, i) => {
        const from = starts[i];
        const to = i < SHOTS.length - 1 ? starts[i + 1] : TOTAL_FRAMES;
        return (
          <Sequence key={i} name={`shot ${i} · line ${s.at[0]}`} from={from} durationInFrames={Math.max(1, to - from + OVERLAP)}>
            <FadeIn len={to - from} i={i}>{s.el}</FadeIn>
            {i > 0 && <Sfx name="gecis" vol={0.28} />}
          </Sequence>
        );
      })}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, right: 420 }}>
        <Emphasis lines={lines} items={EMPHASIS} />
      </div>
      <div style={{ position: "absolute", right: 10, bottom: -70 }}>
        <Avatar size={430} talk={mouthAt(f)} mood={moodAt(f)} />
      </div>
      <AbsoluteFill style={{ background: "#000", opacity: interpolate(f, [TOTAL_FRAMES - 40, TOTAL_FRAMES - 5], [0, 1], clamp) }} />
      <Audio src={staticFile(voice)} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={s.at} durationInFrames={110}>
          <Audio src={staticFile("sfx/boom.mp3")} volume={(t) => interpolate(t, [0, 4, 98, 110], [0, s.vol, s.vol, 0], clamp)} />
        </Sequence>
      ))}
      <QAProbe />
    </AbsoluteFill>
  );
};
