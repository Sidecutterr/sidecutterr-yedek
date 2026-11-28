// Uzun video YouTube kapağı (K-320: videoya girmez). Sahne Codex görsel aracı (chatgpt.com Terra bağlantısı açılmadı), yazı Claude.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { COND } from "./kit2";

export const Kapak: React.FC<{ bant: string; satirlar: string[]; vurgu: number; kay?: number; boyut?: number; base?: string; bantBoyut?: number }> = ({ bant, satirlar, vurgu, kay = 220, boyut = 176, base = "img/kapak_sahne.png", bantBoyut = 108 }) => (
  <AbsoluteFill style={{ backgroundColor: "#03100b", overflow: "hidden" }}>
    <Img src={staticFile(base)} style={{ position: "absolute", left: -200, top: -120, width: 2320, height: 1305, filter: "blur(28px) brightness(0.4)" }} />
    <Img src={staticFile(base)} style={{ position: "absolute", left: kay, top: 0, width: 1920, height: 1080,
      WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 22%)", maskImage: "linear-gradient(90deg, transparent 0%, #000 22%)" }} />
    <div style={{ position: "absolute", left: 60, top: 0, bottom: 0, width: 760, display: "flex", flexDirection: "column", justifyContent: "center", gap: 22 }}>
      <div style={{ alignSelf: "flex-start", padding: "6px 34px", background: "#D7263D", transform: "skewX(-10deg)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: bantBoyut, lineHeight: 1.05, color: "#fff", whiteSpace: "nowrap", boxShadow: "0 10px 30px rgba(0,0,0,0.6)" }}>{bant}</div>
      {satirlar.map((t, i) => (
        <div key={i} style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: boyut, lineHeight: 0.92, color: i >= vurgu ? "#FFC83D" : "#fff", textShadow: "0 12px 34px rgba(0,0,0,0.95), 0 0 2px #000" }}>{t}</div>
      ))}
    </div>
  </AbsoluteFill>
);
