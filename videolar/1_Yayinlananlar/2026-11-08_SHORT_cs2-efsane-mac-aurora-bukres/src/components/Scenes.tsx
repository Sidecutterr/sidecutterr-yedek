import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND, HS, INK, body, clamp, headline, pop } from "../theme";
import { Sfx } from "./Chat";

// Reusable animated scenes for AI-story Shorts (orange/black brand, yellow for titles and pointed-out words).
// All `at` values are frames relative to the start of the shot the scene sits in.
const O = BRAND.orange;
const Y = BRAND.yellow;
const GREEN = "#3ddc84";
const GREY = "#8a8a8a";

export const appear = (f: number, at: number, dy = 40) => ({
  opacity: interpolate(f, [at, at + 8], [0, 1], clamp),
  translate: `0px ${interpolate(f, [at, at + 14], [dy, 0], { ...clamp, easing: pop })}px`,
});
export const popIn = (f: number, at: number) => interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: pop });

// Area above the captions in a 1080x1920 Short.
export const Stage: React.FC<{ children: React.ReactNode; top?: number; height?: number; gap?: number }> = ({ children, top = 150, height = 860, gap = 40 }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, height, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap }}>
    {children}
  </div>
);

// A word that slams onto the screen.
export const Slam: React.FC<{ text: string; at?: number; color?: string; size?: number; rot?: number; sfx?: string }> = ({ text, at = 0, color = INK, size = 200, rot = 0, sfx }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: headline,
        fontWeight: 700,
        fontSize: (size) * HS,
        lineHeight: 1,
        color,
        letterSpacing: 4,
        textTransform: "uppercase",
        textShadow: "var(--shadow, 0 10px 40px rgba(0,0,0,0.85))",
        rotate: `${rot}deg`,
        opacity: interpolate(f, [at, at + 3], [0, 1], clamp),
        scale: interpolate(f, [at, at + 7, at + 11], [2.2, 0.94, 1], clamp),
      }}
    >
      {sfx && <Sfx name={sfx} at={at} vol={0.5} />}
      {text}
    </div>
  );
};

// Mouse pointer.
export const Cursor: React.FC<{ x: number; y: number; press?: number; size?: number }> = ({ x, y, press = 1, size = 90 }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 90 110" style={{ position: "absolute", left: x, top: y, scale: press, pointerEvents: "none" }}>
    <path d="M 8 6 L 8 86 L 28 68 L 42 100 L 56 94 L 42 62 L 70 62 Z" fill="#fff" stroke="#000" strokeWidth={6} strokeLinejoin="round" />
  </svg>
);

// A button that a pointer flies to and clicks; after the click it switches to `done`.
export const ClickButton: React.FC<{ label: string; done: string; at?: number; clickAt: number; doneColor?: string; size?: number }> = ({
  label,
  done,
  at = 0,
  clickAt,
  doneColor = GREEN,
  size = 70,
}) => {
  const f = useCurrentFrame();
  const clicked = f >= clickAt;
  const press = interpolate(f, [clickAt - 2, clickAt, clickAt + 5], [1, 0.9, 1], clamp);
  const cx = interpolate(f, [at, clickAt - 3], [520, 230], { ...clamp, easing: pop });
  const cy = interpolate(f, [at, clickAt - 3], [260, 40], { ...clamp, easing: pop });
  return (
    <div style={{ position: "relative", ...appear(f, at) }}>
      <Sfx name="click" at={clickAt} vol={0.7} />
      {clicked && <Sfx name="ding" at={clickAt + 4} vol={0.4} />}
      <div
        style={{
          fontFamily: body,
          fontWeight: 900,
          fontSize: size,
          padding: `${size * 0.32}px ${size * 0.9}px`,
          borderRadius: 999,
          color: "#fff",
          background: clicked ? doneColor : O,
          boxShadow: `0 0 50px ${(clicked ? doneColor : O) + "aa"}`,
          scale: press,
          whiteSpace: "nowrap",
        }}
      >
        {clicked ? done : label}
      </div>
      <Cursor x={cx} y={cy} press={press} />
    </div>
  );
};

// Laptop running an agent, wired to a phone; pulses travel along the cable once `linkAt` is reached.
export const LaptopPhone: React.FC<{ agent?: string; linkAt?: number }> = ({ agent = "codex", linkAt = 30 }) => {
  const f = useCurrentFrame();
  const typedCmd = `> ${agent}`.slice(0, Math.max(0, Math.floor((f - 6) / 3)));
  const link = interpolate(f, [linkAt, linkAt + 14], [0, 1], clamp);
  return (
    <svg width={960} height={640} viewBox="0 0 960 640" style={{ overflow: "visible" }}>
      {/* laptop */}
      <g style={appear(f, 0)}>
        <rect x={40} y={150} width={480} height={310} rx={22} fill="#141414" stroke={O} strokeWidth={5} />
        <rect x={62} y={172} width={436} height={266} rx={10} fill="#050505" />
        <text x={86} y={222} fill={O} fontFamily="monospace" fontSize={34} fontWeight={700}>
          {typedCmd}
          {Math.floor(f / 8) % 2 === 0 ? "▌" : ""}
        </text>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={86} y={250 + i * 34} width={interpolate(f, [20 + i * 8, 40 + i * 8], [0, 300 - i * 70], clamp)} height={14} rx={7} fill="#2c2c2c" />
        ))}
        <path d="M 0 470 L 560 470 L 530 500 L 30 500 Z" fill="#1d1d1d" stroke={O} strokeWidth={4} strokeLinejoin="round" />
      </g>
      {/* cable */}
      <path id="cable" d="M 520 420 C 620 420, 640 540, 700 520" fill="none" stroke="#333" strokeWidth={10} strokeLinecap="round" />
      <path d="M 520 420 C 620 420, 640 540, 700 520" fill="none" stroke={O} strokeWidth={6} strokeLinecap="round" strokeDasharray="14 22" strokeDashoffset={-f * 3} opacity={link} />
      {/* phone */}
      <g style={appear(f, 8)}>
        <rect x={700} y={170} width={210} height={400} rx={34} fill="#0d0d0d" stroke={link > 0.5 ? O : "#444"} strokeWidth={6} />
        <rect x={718} y={200} width={174} height={340} rx={18} fill={link > 0.5 ? "#1a1006" : "#111"} />
        <rect x={775} y={182} width={60} height={8} rx={4} fill="#333" />
        {link > 0.5 && (
          <g opacity={link}>
            <circle cx={805} cy={340} r={40} fill="none" stroke={O} strokeWidth={6} strokeDasharray={`${link * 250} 300`} />
            <text x={805} y={420} fill={Y} fontFamily="sans-serif" fontSize={26} fontWeight={800} textAnchor="middle">
              BAĞLANDI
            </text>
          </g>
        )}
      </g>
      {link > 0 && <Sfx name="pop" at={linkAt} vol={0.5} />}
    </svg>
  );
};

// Realistic phone running a chat app: frame with side buttons, camera island, status bar, app header,
// messages laid out bottom-up (newest at the bottom) and a message input bar.
// `draft` is the text currently being typed in the input bar; `status` is shown under the contact name.
export const Phone: React.FC<{ title?: string; status?: string; draft?: string; time?: string; w?: number; h?: number; children: React.ReactNode }> = ({
  title = "Codex",
  status = "çevrimiçi",
  draft = "",
  time = "13:14",
  w = 620,
  h = 880,
  children,
}) => {
  const f = useCurrentFrame();
  const caret = Math.floor(f / 8) % 2 === 0;
  const sideBtn = (side: "left" | "right", top: number, len: number) => (
    <div style={{ position: "absolute", [side]: -9, top, width: 8, height: len, borderRadius: 4, background: "linear-gradient(90deg, #3a3a3a, #1a1a1a)" }} />
  );
  return (
    <div
      style={{
        position: "relative",
        width: w,
        height: h,
        borderRadius: 86,
        padding: 14,
        background: "linear-gradient(145deg, #3b3b3b 0%, #121212 35%, #2a2a2a 70%, #0e0e0e 100%)",
        boxShadow: `0 0 0 3px ${O}aa, 0 0 70px ${O}55, 0 40px 90px rgba(0,0,0,0.8)`,
      }}
    >
      {sideBtn("left", 190, 70)}
      {sideBtn("left", 280, 110)}
      {sideBtn("right", 240, 140)}
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 72, overflow: "hidden", display: "flex", flexDirection: "column", background: "radial-gradient(ellipse at 50% 0%, #231307 0%, #0b0b0b 55%)" }}>
        {/* status bar + camera island */}
        <div style={{ height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 46px 0", fontFamily: body, fontWeight: 800, fontSize: 26, color: "#fff" }}>
          <span>{time}</span>
          <svg width={110} height={26} viewBox="0 0 110 26">
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={i * 9} y={18 - i * 5} width={6} height={8 + i * 5} rx={2} fill="#fff" />
            ))}
            <path d="M 48 12 Q 58 2 68 12 M 52 16 Q 58 10 64 16" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
            <circle cx={58} cy={20} r={2.5} fill="#fff" />
            <rect x={76} y={5} width={28} height={16} rx={4} fill="none" stroke="#fff" strokeWidth={2.5} />
            <rect x={79} y={8} width={18} height={10} rx={2} fill={O} />
            <rect x={105} y={10} width={3} height={6} rx={1} fill="#fff" />
          </svg>
        </div>
        <div style={{ position: "absolute", top: 18, left: "50%", translate: "-50% 0", width: 150, height: 40, borderRadius: 20, background: "#000" }} />
        {/* app header */}
        <div style={{ height: 96, display: "flex", alignItems: "center", gap: 18, padding: "0 30px", background: "rgba(255,255,255,0.04)", borderBottom: "1px solid #262626" }}>
          <svg width={26} height={40} viewBox="0 0 26 40">
            <path d="M 20 6 L 6 20 L 20 34" stroke={O} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, #ffb066, ${O} 60%, #a8420a)`, boxShadow: `0 0 20px ${O}88`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: headline, fontWeight: 700, fontSize: (34) * HS, color: "#000" }}>
            {title[0]}
          </div>
          <div style={{ fontFamily: body, color: "#fff" }}>
            <div style={{ fontWeight: 800, fontSize: 32 }}>{title}</div>
            <div style={{ fontWeight: 600, fontSize: 22, color: status === "çevrimiçi" ? "#3ddc84" : Y }}>{status}</div>
          </div>
        </div>
        {/* messages */}
        <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 16, padding: "16px 22px" }}>{children}</div>
        {/* input bar */}
        <div style={{ height: 104, display: "flex", alignItems: "center", gap: 14, padding: "0 20px 14px" }}>
          <div style={{ flex: 1, minHeight: 66, borderRadius: 33, background: "#1c1c1c", border: `2px solid ${draft ? O : "#2c2c2c"}`, display: "flex", alignItems: "center", padding: "0 26px", fontFamily: body, fontWeight: 600, fontSize: 26, color: draft ? "#fff" : "#777", whiteSpace: "nowrap", overflow: "hidden" }}>
            {draft || "Mesaj yaz…"}
            {draft && <span style={{ color: O, opacity: caret ? 1 : 0 }}>|</span>}
          </div>
          <div style={{ width: 66, height: 66, borderRadius: "50%", background: draft ? O : "#2a2a2a", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={30} height={30} viewBox="0 0 30 30">
              <path d="M 4 15 L 26 4 L 18 26 L 14 17 Z" fill="#fff" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

// A chat message inside Phone: pops in whole (like a sent / received message), with a timestamp.
export const Msg: React.FC<{ who: "user" | "ai"; text: string; at?: number; time?: string; size?: number }> = ({ who, text, at = 0, time = "13:14", size = 30 }) => {
  const f = useCurrentFrame();
  const user = who === "user";
  return (
    <div style={{ display: "flex", justifyContent: user ? "flex-end" : "flex-start" }}>
      <Sfx name="pop" at={at} vol={user ? 0.35 : 0.45} />
      <div
        style={{
          maxWidth: "82%",
          padding: "16px 22px 10px",
          borderRadius: 28,
          borderBottomRightRadius: user ? 8 : 28,
          borderBottomLeftRadius: user ? 28 : 8,
          background: user ? `linear-gradient(135deg, #ff8f3a, ${O} 55%, #d9580c)` : "#232323",
          border: user ? "none" : "1px solid #333",
          color: "#fff",
          fontFamily: body,
          fontWeight: 600,
          fontSize: size,
          lineHeight: 1.3,
          transformOrigin: user ? "100% 100%" : "0% 100%",
          scale: interpolate(f, [at, at + 9], [0.6, 1], { ...clamp, easing: pop }),
          opacity: interpolate(f, [at, at + 4], [0, 1], clamp),
          boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
        }}
      >
        {text}
        <div style={{ textAlign: "right", fontSize: 18, fontWeight: 700, opacity: 0.75, marginTop: 4 }}>
          {time}
          {user ? " ✓✓" : ""}
        </div>
      </div>
    </div>
  );
};

// "…" typing indicator bubble on the incoming side.
export const TypingDots: React.FC<{ at?: number }> = ({ at = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", ...appear(f, at, 20) }}>
      <div style={{ display: "flex", gap: 10, padding: "22px 28px", borderRadius: 28, borderBottomLeftRadius: 8, background: "#232323", border: "1px solid #333" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 14, height: 14, borderRadius: "50%", background: "#bbb", translate: `0px ${Math.sin((f - at) / 3 - i * 0.9) * -6}px` }} />
        ))}
      </div>
    </div>
  );
};

// Text typed into an input between two frames.
export const draftText = (text: string, f: number, from: number, to: number) =>
  f < from || f >= to ? "" : text.slice(0, Math.ceil(text.length * interpolate(f, [from, to - 4], [0, 1], clamp)));

// "Installing…" card with a progress bar that completes.
export const InstallCard: React.FC<{ at?: number; dur?: number; label?: string }> = ({ at = 0, dur = 70, label = "Uygulama kuruluyor" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at + 8, at + dur], [0, 1], clamp);
  const done = p >= 1;
  return (
    <div style={{ background: "#171717", border: `3px solid ${done ? GREEN : "#333"}`, borderRadius: 24, padding: "20px 24px", fontFamily: body, color: "#fff", ...appear(f, at) }}>
      {done && <Sfx name="ding" at={at + dur} vol={0.4} />}
      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 30, marginBottom: 14 }}>
        <span>{done ? "Kuruldu" : `${label}${".".repeat(1 + (Math.floor(f / 8) % 3))}`}</span>
        <span style={{ color: done ? GREEN : Y }}>{done ? "✓" : `${Math.round(p * 100)}%`}</span>
      </div>
      <div style={{ height: 18, borderRadius: 9, background: "#2a2a2a", overflow: "hidden" }}>
        <div style={{ width: `${p * 100}%`, height: "100%", background: done ? GREEN : O, borderRadius: 9 }} />
      </div>
    </div>
  );
};

// Generic bank card (no brand) that slides in, with a "paid" stamp.
export const CardPaid: React.FC<{ at?: number; paidAt?: number }> = ({ at = 0, paidAt = 20 }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [at, at + 16], [700, 0], { ...clamp, easing: pop });
  const rot = interpolate(f, [at, at + 16], [24, -6], { ...clamp, easing: pop });
  return (
    <div style={{ position: "relative", translate: `${x}px 0px`, rotate: `${rot}deg`, opacity: interpolate(f, [at, at + 4], [0, 1], clamp) }}>
      <Sfx name="gecis" at={at} vol={0.35} />
      <div
        style={{
          width: 560,
          height: 350,
          borderRadius: 34,
          background: `linear-gradient(135deg, ${O} 0%, #b8460a 60%, #3a1604 100%)`,
          boxShadow: "0 30px 80px rgba(0,0,0,0.7)",
          padding: 40,
          fontFamily: body,
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ width: 90, height: 66, borderRadius: 12, background: "linear-gradient(135deg, #ffe08a, #c9a23a)" }} />
        <div style={{ fontFamily: "monospace", fontSize: 40, letterSpacing: 4, fontWeight: 700, whiteSpace: "nowrap" }}>•••• •••• •••• ••••</div>
        <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: 4, opacity: 0.85 }}>KAYITLI KART</div>
      </div>
      {f >= paidAt && (
        <div
          style={{
            position: "absolute",
            right: -30,
            top: -40,
            fontFamily: headline,
            fontWeight: 700,
            fontSize: (80) * HS,
            color: GREEN,
            border: `8px solid ${GREEN}`,
            borderRadius: 16,
            padding: "0 26px",
            background: "rgba(0,0,0,0.75)",
            rotate: "10deg",
            scale: interpolate(f, [paidAt, paidAt + 8], [1.8, 1], { ...clamp, easing: pop }),
          }}
        >
          ÖDENDİ ✓
        </div>
      )}
    </div>
  );
};

// Small line icons for checklists.
export const Icon: React.FC<{ kind: "card" | "tag" | "chat" | "gear" | "brain"; size?: number; color?: string }> = ({ kind, size = 90, color = O }) => {
  const f = useCurrentFrame();
  const sw = 7;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      {kind === "card" && (
        <>
          <rect x={10} y={24} width={80} height={54} rx={9} />
          <line x1={10} y1={42} x2={90} y2={42} />
          <line x1={22} y1={62} x2={44} y2={62} />
        </>
      )}
      {kind === "tag" && (
        <>
          <path d="M 50 12 L 88 12 L 88 50 L 48 90 L 10 52 Z" />
          <circle cx={72} cy={28} r={6} />
        </>
      )}
      {kind === "chat" && <path d="M 14 22 H 86 V 66 H 46 L 28 84 V 66 H 14 Z" />}
      {kind === "gear" && (
        <g transform={`rotate(${f * 4} 50 50)`}>
          <circle cx={50} cy={50} r={16} />
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1={50 + Math.cos((i * Math.PI) / 4) * 26} y1={50 + Math.sin((i * Math.PI) / 4) * 26} x2={50 + Math.cos((i * Math.PI) / 4) * 40} y2={50 + Math.sin((i * Math.PI) / 4) * 40} />
          ))}
        </g>
      )}
      {kind === "brain" && <path d="M 50 16 C 30 10, 14 26, 20 42 C 8 52, 16 72, 32 72 C 36 86, 56 88, 60 76 C 78 82, 92 64, 82 50 C 92 36, 80 18, 64 22 C 60 14, 54 14, 50 16 Z M 50 16 V 80" />}
    </svg>
  );
};

// Checklist rows that tick in one by one.
export const Checklist: React.FC<{ items: { icon: "card" | "tag" | "chat"; text: React.ReactNode; at: number }[] }> = ({ items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 34, width: 900 }}>
      {items.map((it, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 30, background: "#141414", border: "3px solid #2a2a2a", borderRadius: 28, padding: "24px 34px", ...appear(f, it.at) }}>
          <Sfx name="pop" at={it.at} vol={0.5} />
          <Icon kind={it.icon} />
          <div style={{ flex: 1, fontFamily: body, fontWeight: 800, fontSize: 52, color: "#fff" }}>{it.text}</div>
          <div style={{ fontSize: 64, color: GREEN, fontWeight: 900, scale: popIn(f, it.at + 8) }}>✓</div>
        </div>
      ))}
    </div>
  );
};

// Boxes joined by arrows, revealed one after another.
export const Chain: React.FC<{ steps: { label: string; text: string; at: number; color?: string }[] }> = ({ steps }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      {steps.map((s, i) => (
        <React.Fragment key={i}>
          {i > 0 && (
            <svg width={70} height={70} viewBox="0 0 70 70" style={{ opacity: interpolate(f, [s.at - 4, s.at + 2], [0, 1], clamp) }}>
              <path d="M 35 6 V 56 M 14 38 L 35 60 L 56 38" stroke={O} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          <div
            style={{
              minWidth: 620,
              textAlign: "center",
              background: "#141414",
              border: `4px solid ${s.color ?? O}`,
              borderRadius: 28,
              padding: "20px 40px",
              boxShadow: `0 0 40px ${(s.color ?? O) + "44"}`,
              scale: popIn(f, s.at),
            }}
          >
            <Sfx name="pop" at={s.at} vol={0.45} />
            <div style={{ fontFamily: body, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: "#9a9a9a" }}>{s.label}</div>
            <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (88) * HS, color: s.color ?? Y, lineHeight: 1.05 }}>{s.text}</div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

// What someone meant (thought cloud) vs what they said (speech bubble).
export const ThinkVsSay: React.FC<{ meant: string; said: string; meantAt: number; saidAt: number; neqAt: number }> = ({ meant, said, meantAt, saidAt, neqAt }) => {
  const f = useCurrentFrame();
  const col = (label: string, text: string, at: number, cloud: boolean) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, width: 420, ...appear(f, at) }}>
      <Sfx name="pop" at={at} vol={0.45} />
      <div style={{ fontFamily: body, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: "#9a9a9a" }}>{label}</div>
      <div
        style={{
          width: 400,
          minHeight: 240,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          background: cloud ? "#1e1e1e" : "#2a1605",
          border: `4px ${cloud ? "dashed" : "solid"} ${cloud ? "#777" : O}`,
          borderRadius: cloud ? 120 : 36,
          padding: 30,
          fontFamily: headline,
          fontWeight: 700,
          fontSize: (64) * HS,
          color: cloud ? "#ddd" : Y,
          lineHeight: 1.1,
        }}
      >
        {text}
      </div>
    </div>
  );
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {col("AKLINDAKİ", meant, meantAt, true)}
      <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (150) * HS, color: O, width: 150, textAlign: "center", scale: popIn(f, neqAt) }}>≠</div>
      {col("SÖYLEDİĞİ", said, saidAt, false)}
    </div>
  );
};

// Quote card.
export const QuoteCard: React.FC<{ text: string; who: string; at?: number; size?: number; w?: number }> = ({ text, who, at = 0, size = 120, w = 880 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: w, background: "#141414", borderLeft: `14px solid ${O}`, borderRadius: 24, padding: "40px 50px", ...appear(f, at) }}>
      <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (size) * HS, color: Y, lineHeight: 1.1 }}>“{text}”</div>
      <div style={{ fontFamily: body, fontWeight: 700, fontSize: 34, color: "#aaa", marginTop: 20 }}>{who}</div>
    </div>
  );
};

// Two options: the first is what happens (lit), the second is crossed out.
export const DoesVsNot: React.FC<{ yes: string; no: string; yesAt: number; noAt: number }> = ({ yes, no, yesAt, noAt }) => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [noAt + 6, noAt + 16], [0, 100], clamp);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 40, alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 30, background: "#13210f", border: `5px solid ${GREEN}`, borderRadius: 30, padding: "26px 50px", ...appear(f, yesAt) }}>
        <Sfx name="ding" at={yesAt} vol={0.35} />
        <span style={{ fontFamily: headline, fontWeight: 700, fontSize: (100) * HS, color: "#fff" }}>{yes}</span>
        <span style={{ fontSize: 90, color: GREEN, fontWeight: 900 }}>✓</span>
      </div>
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 30, background: "#1a1a1a", border: `5px solid ${GREY}`, borderRadius: 30, padding: "26px 50px", ...appear(f, noAt) }}>
        <span style={{ fontFamily: headline, fontWeight: 700, fontSize: (100) * HS, color: GREY }}>{no}</span>
        <span style={{ fontSize: 90, color: GREY, fontWeight: 900 }}>✗</span>
        <div style={{ position: "absolute", left: 30, top: "50%", height: 10, width: `${strike * 0.85}%`, background: O, borderRadius: 5 }} />
      </div>
    </div>
  );
};

// A settings screen where a pointer selects one option.
export const SettingsPick: React.FC<{ title: string; options: string[]; pick: number; clickAt: number }> = ({ title, options, pick, clickAt }) => {
  const f = useCurrentFrame();
  const picked = f >= clickAt;
  const rowY = (i: number) => 150 + i * 130;
  const cy = interpolate(f, [8, clickAt - 3], [600, rowY(pick) + 20], { ...clamp, easing: pop });
  const cx = interpolate(f, [8, clickAt - 3], [780, 120], { ...clamp, easing: pop });
  const press = interpolate(f, [clickAt - 2, clickAt, clickAt + 5], [1, 0.88, 1], clamp);
  return (
    <div style={{ position: "relative", width: 880, background: "#121212", border: "3px solid #2a2a2a", borderRadius: 36, padding: "36px 40px", ...appear(f, 0) }}>
      <Sfx name="click" at={clickAt} vol={0.7} />
      <div style={{ fontFamily: body, fontWeight: 900, fontSize: 50, color: Y, marginBottom: 30 }}>{title}</div>
      {options.map((o, i) => {
        const on = picked && i === pick;
        return (
          <div key={i} style={{ height: 110, marginBottom: 20, display: "flex", alignItems: "center", gap: 30, padding: "0 30px", borderRadius: 22, background: on ? "#2a1605" : "#1a1a1a", border: `3px solid ${on ? O : "#2a2a2a"}` }}>
            <div style={{ width: 54, height: 54, borderRadius: "50%", border: `6px solid ${on ? O : "#666"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {on && <div style={{ width: 26, height: 26, borderRadius: "50%", background: O, scale: popIn(f, clickAt) }} />}
            </div>
            <div style={{ fontFamily: body, fontWeight: 800, fontSize: 46, color: on ? "#fff" : "#aaa" }}>{o}</div>
          </div>
        );
      })}
      <Cursor x={cx} y={cy} press={press} />
    </div>
  );
};
