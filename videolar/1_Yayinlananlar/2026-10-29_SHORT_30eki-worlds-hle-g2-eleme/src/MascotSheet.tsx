import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Avatar, AvatarMood } from "./components/Avatar";
import { C, body } from "./theme";

// Preview of the avatar: every mood side by side, then talking and typing at the desk.
const MOODS: AvatarMood[] = ["normal", "happy", "surprised", "thinking", "sad"];

export const MascotSheet: React.FC = () => {
  const f = useCurrentFrame();
  const fakeTalk = Math.max(0, Math.sin(f / 2.3) * 0.5 + Math.sin(f / 5.1) * 0.5);
  const label: React.CSSProperties = { textAlign: "center", fontFamily: body, color: C.muted, fontSize: 26, fontWeight: 700 };
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2a0b0e 0%, #0a0a0a 100%)", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6 }}>
      {MOODS.map((m) => (
        <div key={m} style={label}>
          <Avatar size={300} mood={m} />
          {m}
        </div>
      ))}
      <div style={{ ...label, color: C.cape }}>
        <Avatar size={300} talk={fakeTalk} />
        talking
      </div>
      <div style={{ ...label, color: C.cape }}>
        <Avatar size={300} desk typing />
        desk
      </div>
    </AbsoluteFill>
  );
};
