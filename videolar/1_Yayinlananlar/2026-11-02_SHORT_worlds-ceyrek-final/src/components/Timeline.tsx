import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND, HL, HS, INK, body, clamp, headline, pop } from "../theme";
import { Sfx } from "./Chat";
import { appear, popIn } from "./Scenes";

// Scenes for history / explainer videos: timeline stops, app tiles, cake-vs-recipe analogy,
// clean-room diagram, court card, comparison bars, law cards. `at` = frames from the shot start.
const O = BRAND.orange;
const Y = BRAND.yellow;
const GREEN = "#3ddc84";

// Horizontal timeline with the current stop highlighted, plus a big title.
export const TimelineStop: React.FC<{ stops: string[]; current: number; kicker: string; title: string }> = ({ stops, current, kicker, title }) => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [4, 22], [Math.max(0, current - 1) / (stops.length - 1), current / (stops.length - 1)], { ...clamp, easing: pop });
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 70 }}>
      <Sfx name="pop" at={20} vol={0.45} />
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: body, fontWeight: 900, fontSize: 44, letterSpacing: 10, color: O, ...appear(f, 0, 20) }}>{kicker}</div>
        <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (210) * HS, lineHeight: 1, color: INK, scale: interpolate(f, [2, 14], [1.4, 1], { ...clamp, easing: pop }), opacity: interpolate(f, [2, 6], [0, 1], clamp) }}>
          {title}
        </div>
      </div>
      <div style={{ position: "relative", width: 1200, height: 120 }}>
        <div style={{ position: "absolute", left: 30, right: 30, top: 28, height: 8, borderRadius: 4, background: "#2c2c2c" }} />
        <div style={{ position: "absolute", left: 30, top: 28, height: 8, borderRadius: 4, width: `${fill * 1140}px`, background: O, boxShadow: `0 0 20px ${O}` }} />
        {stops.map((s, i) => {
          const x = 30 + (i / (stops.length - 1)) * 1140;
          const on = i <= current;
          const now = i === current;
          return (
            <div key={i} style={{ position: "absolute", left: x - 60, top: 0, width: 120, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <div style={{ width: now ? 64 : 40, height: now ? 64 : 40, marginTop: now ? 0 : 12, borderRadius: "50%", background: on ? O : "#2c2c2c", border: `5px solid ${now ? Y : "#111"}`, boxShadow: now ? `0 0 ${20 + 10 * Math.sin(f / 6)}px ${O}` : "none" }} />
              <div style={{ fontFamily: body, fontWeight: 800, fontSize: 26, color: INK, opacity: now ? 1 : on ? 0.7 : 0.35, whiteSpace: "nowrap" }}>{s}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Grid of app tiles popping in, each "NewName" with "≈ Original" under it.
export const AppTiles: React.FC<{ items: { name: string; like: string; color: string }[]; at?: number; step?: number }> = ({ items, at = 0, step = 5 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 30, width: 1250 }}>
      {items.map((it, i) => (
        <div key={i} style={{ width: 270, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, scale: popIn(f, at + i * step) }}>
          <Sfx name="pop" at={at + i * step} vol={0.3} />
          <div style={{ width: 150, height: 150, borderRadius: 36, background: `linear-gradient(145deg, ${it.color}, #111)`, border: "3px solid #333", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: headline, fontWeight: 700, fontSize: (70) * HS, color: "#fff", boxShadow: `0 14px 40px ${it.color}55` }}>
            {it.name.slice(0, 2)}
          </div>
          <div style={{ fontFamily: body, fontWeight: 900, fontSize: 34, color: INK }}>{it.name}</div>
          <div style={{ fontFamily: body, fontWeight: 700, fontSize: 24, color: "#9a9a9a" }}>≈ {it.like}</div>
        </div>
      ))}
    </div>
  );
};

// A layered cake in a shop window.
export const Cake: React.FC<{ size?: number; glow?: boolean }> = ({ size = 420, glow }) => {
  const f = useCurrentFrame();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{ filter: glow ? `drop-shadow(0 0 30px ${O}88)` : undefined }}>
      <ellipse cx={200} cy={350} rx={170} ry={26} fill="#2a2a2a" />
      <rect x={70} y={210} width={260} height={130} rx={20} fill="#7a3b14" />
      <rect x={70} y={250} width={260} height={18} fill="#f4d8b0" />
      <rect x={95} y={120} width={210} height={100} rx={18} fill="#9a4c1a" />
      <rect x={95} y={155} width={210} height={14} fill="#f4d8b0" />
      <path d="M 95 132 Q 120 152 145 132 Q 170 152 195 132 Q 220 152 245 132 Q 270 152 305 132 L 305 120 L 95 120 Z" fill="#fff4e0" />
      {[150, 200, 250].map((x, i) => (
        <g key={x}>
          <rect x={x - 5} y={78} width={10} height={44} rx={4} fill={i === 1 ? Y : "#f0f0f0"} />
          <ellipse cx={x} cy={70 + Math.sin(f / 4 + i) * 2} rx={8} ry={13} fill={O} />
        </g>
      ))}
    </svg>
  );
};

// Recipe card: readable lines ("code") that can turn into 0/1 ("binary"), and can be locked away.
export const Recipe: React.FC<{ title?: string; lines: string[]; binaryAt?: number; lockAt?: number; writeAt?: number; w?: number }> = ({ title = "TARİF", lines, binaryAt, lockAt, writeAt, w = 560 }) => {
  const f = useCurrentFrame();
  const bin = binaryAt !== undefined && f >= binaryAt;
  const locked = lockAt !== undefined && f >= lockAt;
  const toBin = (s: string, i: number) => s.replace(/[^ ]/g, (_, k) => (((k * 7 + i * 3 + Math.floor(f / 3)) % 5) > 2 ? "1" : "0"));
  return (
    <div style={{ position: "relative", width: w, background: "#f7efe0", borderRadius: 20, padding: "28px 34px", boxShadow: "0 20px 50px rgba(0,0,0,0.6)", rotate: "2deg" }}>
      {binaryAt !== undefined && <Sfx name="typing" at={binaryAt} dur={24} vol={0.2} />}
      <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (52) * HS, color: "#3a1a06", marginBottom: 14 }}>{bin ? "PROGRAM" : title}</div>
      {lines.map((l, i) => {
        const shown = writeAt === undefined ? l : l.slice(0, Math.max(0, Math.floor((f - writeAt - i * 8) * 1.4)));
        return (
          <div key={i} style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 32, color: bin ? "#1d6b2a" : "#3a1a06", lineHeight: 1.5, whiteSpace: "pre" }}>
            {bin ? toBin(l, i) : shown}
          </div>
        );
      })}
      {locked && (
        <div style={{ position: "absolute", inset: 0, borderRadius: 20, background: "rgba(10,10,10,0.88)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, opacity: interpolate(f, [lockAt!, lockAt! + 6], [0, 1], clamp) }}>
          <Sfx name="click" at={lockAt!} vol={0.6} />
          <svg width={120} height={140} viewBox="0 0 100 120">
            <path d="M 25 50 V 32 A 25 25 0 0 1 75 32 V 50" fill="none" stroke={Y} strokeWidth={12} />
            <rect x={12} y={48} width={76} height={62} rx={12} fill={Y} />
          </svg>
          <div style={{ fontFamily: body, fontWeight: 900, fontSize: 36, color: Y, letterSpacing: 4 }}>GİZLİ</div>
        </div>
      )}
    </div>
  );
};

// Clean-room method: team A studies the original and writes a spec; the spec passes a wall; team B builds anew.
export const CleanRoom: React.FC<{ specAt?: number; passAt?: number; buildAt?: number }> = ({ specAt = 10, passAt = 40, buildAt = 70 }) => {
  const f = useCurrentFrame();
  const docX = interpolate(f, [passAt, passAt + 20], [0, 560], { ...clamp, easing: pop });
  const room = (x: number, label: string, sub: string, color: string) => (
    <div style={{ position: "absolute", left: x, top: 60, width: 560, height: 560, borderRadius: 30, background: "#121212", border: `4px solid ${color}`, padding: 26 }}>
      <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (60) * HS, color }}>{label}</div>
      <div style={{ fontFamily: body, fontWeight: 700, fontSize: 28, color: "#aaa" }}>{sub}</div>
    </div>
  );
  const chip = (x: number, y: number, label: string, color: string, show: number) => (
    <div style={{ position: "absolute", left: x, top: y, width: 200, height: 150, borderRadius: 18, background: "#1d1d1d", border: `5px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace", fontWeight: 700, fontSize: 34, color, scale: popIn(f, show) }}>
      {label}
    </div>
  );
  return (
    <div style={{ position: "relative", width: 1300, height: 680 }}>
      {room(0, "EKİP A", "orijinali inceler", "#9a9a9a")}
      {room(740, "EKİP B", "orijinali hiç görmez", O)}
      <div style={{ position: "absolute", left: 600, top: 40, width: 100, height: 600, background: "repeating-linear-gradient(45deg, #2a2a2a 0 14px, #1a1a1a 14px 28px)", borderRadius: 12 }} />
      <div style={{ position: "absolute", left: 600, top: 360, width: 100, height: 70, background: "#050505" }} />
      {chip(60, 220, "IBM BIOS", "#9a9a9a", 0)}
      {f >= specAt && (
        <div style={{ position: "absolute", left: 320 + docX, top: 330, width: 210, height: 130, borderRadius: 12, background: "#f7efe0", padding: 14, fontFamily: body, fontWeight: 900, fontSize: 24, color: "#3a1a06", boxShadow: "0 10px 30px rgba(0,0,0,0.6)", scale: popIn(f, specAt) }}>
          <Sfx name="pop" at={specAt} vol={0.45} />
          <Sfx name="gecis" at={passAt} vol={0.3} />
          NE YAPIYOR?
          <div style={{ fontWeight: 600, fontSize: 18, marginTop: 6 }}>• açılınca belleği test et{"\n"}• diski bul</div>
        </div>
      )}
      {f >= buildAt && chip(1000, 220, "YENİ BIOS", O, buildAt)}
      {f >= buildAt && <Sfx name="ding" at={buildAt} vol={0.4} />}
    </div>
  );
};

// Court ruling card with conditions that tick in.
export const CourtCard: React.FC<{ title: string; verdict: string; conditions?: { text: string; at: number }[]; verdictAt?: number }> = ({ title, verdict, conditions = [], verdictAt = 10 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 1100, background: "#121212", border: `4px solid ${O}`, borderRadius: 34, padding: "40px 56px", ...appear(f, 0) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <svg width={120} height={120} viewBox="0 0 100 100" style={{ rotate: `${interpolate(f, [verdictAt - 6, verdictAt], [-30, 0], clamp)}deg` }}>
          <rect x={30} y={14} width={40} height={24} rx={6} fill={Y} transform="rotate(-35 50 26)" />
          <rect x={46} y={30} width={10} height={50} rx={4} fill="#9a6a3a" transform="rotate(-35 50 26)" />
          <rect x={14} y={82} width={60} height={10} rx={4} fill="#9a6a3a" />
        </svg>
        <div>
          <div style={{ fontFamily: body, fontWeight: 900, fontSize: 38, color: "#aaa", letterSpacing: 3 }}>{title}</div>
          <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (84) * HS, color: Y, opacity: interpolate(f, [verdictAt, verdictAt + 6], [0, 1], clamp) }}>{verdict}</div>
        </div>
      </div>
      <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 16 }}>
        {conditions.map((c, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, fontFamily: body, fontWeight: 800, fontSize: 40, color: "#fff", ...appear(f, c.at, 20) }}>
            <Sfx name="pop" at={c.at} vol={0.4} />
            <span style={{ color: GREEN, fontSize: 48 }}>✓</span>
            {c.text}
          </div>
        ))}
      </div>
    </div>
  );
};

// Horizontal bars that grow to their values (e.g. days of work).
export const Bars: React.FC<{ rows: { label: string; value: number; unit: string; at: number; color?: string }[]; max: number }> = ({ rows, max }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 50, width: 1250 }}>
      {rows.map((r, i) => {
        const p = interpolate(f, [r.at, r.at + 30], [0, r.value], { ...clamp, easing: pop });
        return (
          <div key={i} style={{ ...appear(f, r.at, 20) }}>
            <Sfx name="pop" at={r.at} vol={0.4} />
            <div style={{ fontFamily: body, fontWeight: 900, fontSize: 40, color: INK, marginBottom: 14 }}>{r.label}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
              <div style={{ height: 70, width: `${(p / max) * 950}px`, minWidth: 8, borderRadius: 14, background: r.color ?? O, boxShadow: `0 0 30px ${(r.color ?? O) + "66"}` }} />
              <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (80) * HS, color: HL, whiteSpace: "nowrap" }}>
                {Math.round(p)} {r.unit}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Region cards for "is it legal?" (no flags, just labels).
export const LawCards: React.FC<{ items: { region: string; text: string; at: number }[] }> = ({ items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", gap: 30 }}>
      {items.map((it, i) => (
        <div key={i} style={{ width: 410, minHeight: 420, background: "#121212", border: `4px solid ${i === items.length - 1 ? Y : O}`, borderRadius: 30, padding: "34px 34px", ...appear(f, it.at) }}>
          <Sfx name="pop" at={it.at} vol={0.4} />
          <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (70) * HS, color: i === items.length - 1 ? Y : O }}>{it.region}</div>
          <div style={{ fontFamily: body, fontWeight: 700, fontSize: 34, color: "#eee", lineHeight: 1.35, marginTop: 20 }}>{it.text}</div>
        </div>
      ))}
    </div>
  );
};
