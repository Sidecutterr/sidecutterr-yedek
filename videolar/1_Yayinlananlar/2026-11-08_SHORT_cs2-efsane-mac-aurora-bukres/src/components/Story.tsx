import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { BRAND, HL, HS, INK, body, clamp, headline, pop } from "../theme";
import { Sfx } from "./Chat";
import { appear, popIn } from "./Scenes";

// Story scenes for 16:9 explainers (tech / AI news). `at` = frames from the start of the shot.
const O = BRAND.orange;
const Y = BRAND.yellow;
const GREEN = "#3ddc84";

// Scene area of a 16:9 frame, leaving the bottom-right corner to the avatar.
export const Stage16: React.FC<{ children: React.ReactNode; gap?: number; row?: boolean }> = ({ children, gap = 40, row }) => (
  <div style={{ position: "absolute", left: 80, top: 70, width: 1380, height: 800, display: "flex", flexDirection: row ? "row" : "column", alignItems: "center", justifyContent: "center", gap }}>
    {children}
  </div>
);

// Game "cartridge" card: a name plate with a small pictogram (no logos).
export const GameCard: React.FC<{ name: string; icon: "sword" | "block" | "bat" | "web" | "gun"; at: number; tilt?: number }> = ({ name, icon, at, tilt = 0 }) => {
  const f = useCurrentFrame();
  const sw = 8;
  return (
    <div style={{ width: 460, height: 300, borderRadius: 30, background: "linear-gradient(160deg, #1d1d1d, #0f0f0f)", border: `4px solid ${O}`, boxShadow: `0 0 50px ${O}44`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22, rotate: `${tilt}deg`, scale: popIn(f, at) }}>
      <Sfx name="pop" at={at} vol={0.45} />
      <svg width={120} height={120} viewBox="0 0 100 100" fill="none" stroke={Y} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        {icon === "sword" && <path d="M 78 10 L 90 10 L 90 22 L 40 72 L 28 60 Z M 22 54 L 46 78 M 30 70 L 14 86" />}
        {icon === "block" && <path d="M 50 10 L 88 30 L 88 72 L 50 92 L 12 72 L 12 30 Z M 12 30 L 50 50 L 88 30 M 50 50 L 50 92" />}
        {icon === "bat" && <path d="M 8 40 Q 22 36 26 26 Q 32 40 42 40 L 46 30 L 50 36 L 54 30 L 58 40 Q 68 40 74 26 Q 78 36 92 40 Q 80 52 82 66 Q 70 56 60 64 Q 54 58 50 68 Q 46 58 40 64 Q 30 56 18 66 Q 20 52 8 40 Z" />}
        {icon === "web" && <path d="M 50 50 L 50 6 M 50 50 L 90 30 M 50 50 L 90 72 M 50 50 L 50 94 M 50 50 L 10 72 M 50 50 L 10 30 M 50 22 L 74 38 L 74 62 L 50 76 L 26 62 L 26 38 Z" />}
        {icon === "gun" && <path d="M 8 40 H 80 V 52 H 50 L 44 76 H 30 L 34 52 H 8 Z M 80 44 H 94" />}
      </svg>
      <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (64) * HS, color: "#fff", letterSpacing: 3 }}>{name}</div>
    </div>
  );
};

// Two games merging: card A, a plus, card B, then an "AI" spark joining them.
export const Mashup: React.FC<{ a: string; aIcon: "sword" | "block" | "bat" | "web" | "gun"; b: string; bIcon: "sword" | "block" | "bat" | "web" | "gun"; aAt?: number; bAt?: number }> = ({ a, aIcon, b, bIcon, aAt = 0, bAt = 14 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
      <GameCard name={a} icon={aIcon} at={aAt} tilt={-4} />
      <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (160) * HS, color: O, scale: popIn(f, bAt - 4), textShadow: `0 0 40px ${O}` }}>+</div>
      <GameCard name={b} icon={bIcon} at={bAt} tilt={4} />
    </div>
  );
};

// City skyline with a figure swinging on a web line.
export const SwingCity: React.FC<{ at?: number; label?: string }> = ({ at = 0, label }) => {
  const f = useCurrentFrame();
  const t = (f - at) / 30;
  const ang = Math.sin(t * 2.2) * 0.9;
  const ax = 690 + ((f - at) * 3) % 300;
  const len = 330;
  const px = ax + Math.sin(ang) * len;
  const py = 90 + Math.cos(ang) * len;
  const bld = [
    [40, 260, 160], [210, 180, 130], [350, 300, 150], [510, 140, 120], [640, 230, 170], [820, 120, 140], [970, 260, 150], [1130, 190, 140], [1280, 280, 100],
  ];
  return (
    <div style={{ position: "relative", width: 1380, height: 700, ...appear(f, at) }}>
      <svg width={1380} height={700} viewBox="0 0 1380 700">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a1405" />
            <stop offset="1" stopColor="#0b0b0b" />
          </linearGradient>
        </defs>
        <rect width={1380} height={700} rx={36} fill="url(#sky)" stroke={O} strokeWidth={4} />
        <circle cx={1120} cy={150} r={70} fill={O} opacity={0.25} />
        {bld.map(([x, top, w], i) => (
          <g key={i}>
            <rect x={x} y={top + 120} width={w} height={700 - top - 120} fill="#121212" stroke="#2a2a2a" strokeWidth={3} />
            {Array.from({ length: 6 }).map((_, k) => (
              <rect key={k} x={x + 18 + (k % 3) * (w / 3.4)} y={top + 150 + Math.floor(k / 3) * 60} width={14} height={22} fill={random(`w${i}${k}`) > 0.45 ? Y : "#2a2a2a"} opacity={0.8} />
            ))}
          </g>
        ))}
        <line x1={ax} y1={90} x2={px} y2={py} stroke="#fff" strokeWidth={4} />
        <circle cx={px} cy={py} r={26} fill={O} stroke="#fff" strokeWidth={5} />
      </svg>
      {label && <div style={{ position: "absolute", left: 40, top: 30, fontFamily: body, fontWeight: 900, fontSize: 40, color: "#000", background: Y, borderRadius: 999, padding: "8px 28px" }}>{label}</div>}
    </div>
  );
};

// A closed program file with a padlock that opens, code lines pouring out.
export const OpenFile: React.FC<{ name?: string; openAt?: number }> = ({ name = "oyun.exe", openAt = 20 }) => {
  const f = useCurrentFrame();
  const open = interpolate(f, [openAt, openAt + 10], [0, 1], clamp);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 70 }}>
      <Sfx name="click" at={openAt} vol={0.6} />
      <div style={{ position: "relative", width: 360, height: 440, ...appear(f, 0) }}>
        <svg width={360} height={440} viewBox="0 0 360 440">
          <path d="M 20 20 H 250 L 340 110 V 420 H 20 Z" fill="#161616" stroke={O} strokeWidth={6} strokeLinejoin="round" />
          <path d="M 250 20 V 110 H 340" fill="none" stroke={O} strokeWidth={6} strokeLinejoin="round" />
          <text x={180} y={390} textAnchor="middle" fill="#fff" fontFamily="monospace" fontSize={34} fontWeight={700}>
            {name}
          </text>
          <g transform={`translate(180 230)`}>
            <path d={`M -40 -20 V -50 A 40 40 0 0 1 40 -50 V ${-20 - open * 40}`} fill="none" stroke={Y} strokeWidth={14} strokeLinecap="round" transform={`rotate(${open * -28} -40 -20)`} />
            <rect x={-62} y={-24} width={124} height={100} rx={16} fill={Y} />
            <circle cx={0} cy={22} r={13} fill="#000" />
          </g>
        </svg>
      </div>
      <div style={{ width: 760, display: "flex", flexDirection: "column", gap: 14 }}>
        {[
          "void Oyuncu_Hareket(float dt) {",
          "  hiz += yercekimi * dt;",
          "  if (ziplama_tusu) atla();",
          "  kamera.takip(oyuncu);",
          "}",
          "int Can_Hesapla(int hasar) {",
          "  return max(0, can - hasar);",
        ].map((l, i) => (
          <div key={i} style={{ fontFamily: "monospace", fontSize: 36, fontWeight: 700, color: i % 5 === 0 ? HL : INK, whiteSpace: "pre", ...appear(f, openAt + 6 + i * 4, 20) }}>
            {l}
          </div>
        ))}
      </div>
    </div>
  );
};

// Several AI agents working in parallel, each with a progress bar.
export const Agents: React.FC<{ n?: number; at?: number; dur?: number; label?: string }> = ({ n = 4, at = 0, dur = 90, label = "AJAN" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, width: 1200 }}>
      {Array.from({ length: n }).map((_, i) => {
        const p = interpolate(f, [at + i * 6, at + dur + i * 10], [0, 0.55 + random(`ag${i}`) * 0.45], clamp);
        return (
          <div key={i} style={{ background: "#141414", border: "3px solid #2a2a2a", borderRadius: 26, padding: "24px 30px", display: "flex", alignItems: "center", gap: 24, ...appear(f, at + i * 6) }}>
            <Sfx name="pop" at={at + i * 6} vol={0.35} />
            <svg width={80} height={80} viewBox="0 0 100 100">
              <rect x={18} y={28} width={64} height={52} rx={14} fill="none" stroke={O} strokeWidth={7} />
              <circle cx={38} cy={52} r={7} fill={Y} opacity={Math.floor((f + i * 7) / 20) % 4 === 0 ? 0.2 : 1} />
              <circle cx={62} cy={52} r={7} fill={Y} opacity={Math.floor((f + i * 7) / 20) % 4 === 0 ? 0.2 : 1} />
              <path d="M 50 28 V 12" stroke={O} strokeWidth={7} strokeLinecap="round" />
              <circle cx={50} cy={10} r={6} fill={O} />
            </svg>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: body, fontWeight: 800, fontSize: 34, color: "#fff", marginBottom: 12 }}>
                {label} {i + 1}
              </div>
              <div style={{ height: 16, borderRadius: 8, background: "#2a2a2a" }}>
                <div style={{ width: `${p * 100}%`, height: "100%", borderRadius: 8, background: O }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Big headline that reveals left to right with an arrow, e.g. PROGRAM -> KOD.
export const Reverse: React.FC<{ from: string; to: string; title: string; at?: number }> = ({ from, to, title, at = 0 }) => {
  const f = useCurrentFrame();
  const arrow = interpolate(f, [at + 10, at + 24], [0, 1], clamp);
  const box = (t: string, a: number, color: string) => (
    <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (90) * HS, color, border: `5px solid ${color}`, borderRadius: 26, padding: "16px 46px", background: "#121212", scale: popIn(f, a) }}>{t}</div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 60 }}>
      <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (130) * HS, color: HL, letterSpacing: 4, ...appear(f, at) }}>{title}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        {box(from, at + 4, "#fff")}
        <svg width={220} height={80} viewBox="0 0 220 80">
          <path d={`M 10 40 H ${10 + arrow * 180}`} stroke={O} strokeWidth={12} strokeLinecap="round" />
          {arrow > 0.95 && <path d="M 160 14 L 200 40 L 160 66" stroke={O} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        </svg>
        {box(to, at + 24, O)}
      </div>
    </div>
  );
};

// Number that counts up, with a ring (percent) or plain.
export const Counter: React.FC<{ to: number; suffix?: string; prefix?: string; label: string; at?: number; dur?: number; ring?: boolean }> = ({ to, suffix = "", prefix = "", label, at = 0, dur = 40, ring }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [at, at + dur], [0, to], { ...clamp, easing: pop });
  const r = 190;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 60, ...appear(f, at) }}>
      {f >= at + dur && <Sfx name="ding" at={at + dur} vol={0.4} />}
      <div style={{ position: "relative", minWidth: 440, height: 440, display: "flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap" }}>
        {ring && (
          <svg width={440} height={440} viewBox="0 0 440 440" style={{ position: "absolute" }}>
            <circle cx={220} cy={220} r={r} fill="none" stroke="#2a2a2a" strokeWidth={26} />
            <circle cx={220} cy={220} r={r} fill="none" stroke={O} strokeWidth={26} strokeLinecap="round" strokeDasharray={`${(v / 100) * c} ${c}`} transform="rotate(-90 220 220)" />
          </svg>
        )}
        <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (ring ? 150 : 220) * HS, color: HL }}>
          {prefix}
          {Math.round(v)}
          {suffix}
        </div>
      </div>
      <div style={{ fontFamily: body, fontWeight: 800, fontSize: 56, color: INK, maxWidth: 620, lineHeight: 1.2 }}>{label}</div>
    </div>
  );
};

// A video player that gets taken down by a copyright notice.
export const Takedown: React.FC<{ who: string; at?: number; downAt?: number }> = ({ who, at = 0, downAt = 30 }) => {
  const f = useCurrentFrame();
  const down = f >= downAt;
  return (
    <div style={{ width: 1100, ...appear(f, at) }}>
      <Sfx name="click" at={downAt} vol={0.5} />
      <div style={{ position: "relative", height: 560, borderRadius: 30, overflow: "hidden", background: down ? "#161616" : "linear-gradient(135deg, #3a2a10, #121212)", border: "3px solid #333" }}>
        {!down && (
          <svg width={140} height={140} viewBox="0 0 100 100" style={{ position: "absolute", left: 480, top: 210 }}>
            <circle cx={50} cy={50} r={46} fill="rgba(0,0,0,0.6)" />
            <path d="M 40 30 L 72 50 L 40 70 Z" fill="#fff" />
          </svg>
        )}
        {down && (
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, opacity: interpolate(f, [downAt, downAt + 6], [0, 1], clamp) }}>
            <svg width={120} height={120} viewBox="0 0 100 100">
              <circle cx={50} cy={50} r={42} fill="none" stroke="#9a9a9a" strokeWidth={8} />
              <path d="M 22 78 L 78 22" stroke="#9a9a9a" strokeWidth={8} strokeLinecap="round" />
            </svg>
            <div style={{ fontFamily: body, fontWeight: 800, fontSize: 44, color: "#ddd", textAlign: "center", maxWidth: 860 }}>Bu video, telif hakkı sahibinin bildirimi üzerine kaldırıldı.</div>
          </div>
        )}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 10, background: "#333" }}>
          <div style={{ width: down ? "100%" : `${interpolate(f, [at, downAt], [0, 40], clamp)}%`, height: "100%", background: down ? "#555" : O }} />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20, fontFamily: body, fontWeight: 800, fontSize: 38, color: INK }}>
        <span>{who}</span>
        <span style={{ color: down ? "#ff6a6a" : GREEN }}>{down ? "KALDIRILDI" : "YAYINDA"}</span>
      </div>
    </div>
  );
};

// Big open questions.
export const Questions: React.FC<{ items: { text: string; at: number }[] }> = ({ items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 40, alignItems: "center" }}>
      {items.map((q, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 30, ...appear(f, q.at) }}>
          <Sfx name="pop" at={q.at} vol={0.45} />
          <div style={{ width: 110, height: 110, borderRadius: "50%", background: O, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: headline, fontWeight: 700, fontSize: (80) * HS, color: "#000", boxShadow: `0 0 40px ${O}88` }}>?</div>
          <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (96) * HS, color: i === 0 ? HL : INK, whiteSpace: "nowrap" }}>{q.text}</div>
        </div>
      ))}
    </div>
  );
};
