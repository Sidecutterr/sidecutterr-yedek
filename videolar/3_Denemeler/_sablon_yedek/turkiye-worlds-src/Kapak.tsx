import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, COND } from "./kit2";

// Long-video thumbnail: ChatGPT scene (chatgpt.com, 2026-11-14) + text and the real Turkish flag by Claude.
export const KapakVideo: React.FC = () => (
  <AbsoluteFill lang="tr" style={{ backgroundColor: "#050814" }}>
    <Img src={staticFile("img/kapak_sahne.png")} style={{ position: "absolute", inset: 0, width: 1920, height: 1080, objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(3,6,18,0.92) 0%, rgba(3,6,18,0.7) 38%, rgba(3,6,18,0) 62%)" }} />
    {/* real flag on the blank polaroid of the clipboard */}
    <div style={{ position: "absolute", left: 1468, top: 852, width: 150, height: 104, rotate: "-7deg", boxShadow: "0 6px 14px rgba(0,0,0,0.5)", border: "6px solid #f2efe6", borderBottomWidth: 18 }}>
      <Img src={staticFile("bayrak/turkey.svg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", left: 90, top: 150, display: "flex", flexDirection: "column", gap: 0 }}>
      <div style={{ alignSelf: "flex-start", padding: "6px 26px", background: C.gold, color: "#10131d", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, letterSpacing: 2, transform: "skewX(-8deg)" }}>WORLDS 2026</div>
      <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 250, lineHeight: 0.95, color: "#fff", marginTop: 26, textShadow: "0 10px 30px rgba(0,0,0,0.7)" }}>TÜRKİYE</div>
      <div style={{ alignSelf: "flex-start", marginTop: 14, padding: "0 30px", background: C.red, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 170, lineHeight: 1.08, transform: "skewX(-8deg)", boxShadow: "0 12px 30px rgba(0,0,0,0.5)" }}>NEDEN YOKTU?</div>
    </div>
  </AbsoluteFill>
);
