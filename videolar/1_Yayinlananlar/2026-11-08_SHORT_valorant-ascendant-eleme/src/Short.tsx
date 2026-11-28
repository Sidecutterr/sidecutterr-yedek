import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, SHORT_FRAMES } from "./data";

// Valorant · Türkiye Kickoff elemesi, oyuncuya dönük: "Yücelik yeter mi?" Espor yayın paketi (kalıp T1–BLG / HLE–G2):
// Ken Burns arka plan + renk örtüsü + çizgiler, kinetik başlıklar, sayaçlar, damgalar, silme geçişleri.
// Kurallar: orta ton (ne karanlık ne beyaz), y 1450 altı boş, kanal adı yok, site adı yok, takım adı geçmiyor (logo yok).
// Rütbe ikonu = Riot'un 5.0 yama notu görselinden Yücelik 1 (public/riot/yucelik1.png). Ajanlar playvalorant.com.

const HAS_COVER = true; // kapak finalde (public/img/kapak.jpg, ilk 4 kare)
const COVER_FILE = "img/kapak.jpg";

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0F1923", ink: "#1B2A38", muted: "#4E5D6C", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  val: "#FF4655", valDeep: "#BD3944", teal: "#16A39A", tealDeep: "#0E6E68", asc: "#1E9E5A", ascDeep: "#0F6B3B",
  tr: "#E30A17", red: "#E0322B",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------- timing helpers (everything follows public/timeline.json, so the final voice re-times itself) ----------
const N = 8;
// fast wipe (B-WIPE..B+WIPE, screen fully covered ~1 frame): starts after the previous line's last word, and the new
// scene is uncovered before the next line's first word (the voice has >= 0.3 s between lines, see DURUM)
const WIPE = 4;
const sceneStart = (i: number) => (i === 0 ? 0 : Math.ceil(lines[i - 1].end * FPS) + WIPE);
const sceneEnd = (i: number) => (i + 1 < N ? sceneStart(i + 1) : SHORT_FRAMES);
const absWord = (line: number, w: number) => {
  const L = lines[line];
  const word = L.words[Math.min(w, L.words.length - 1)];
  return Math.round(word.start * FPS);
};
const SceneIx = React.createContext(0);
const useWF = () => {
  const i = React.useContext(SceneIx);
  return (w: number) => absWord(i, w) - sceneStart(i);
};
const sp = (f: number, at: number, config = { damping: 13, stiffness: 170, mass: 0.7 }) => spring({ frame: f - at, fps: FPS, config });
const pulse = (f: number, at: number, amp = 0.14) => 1 + amp * interpolate(f - at, [0, 3, 12], [0, 1, 0], clamp);

// ---------- background music (kanal.json recete.muzik) ----------
const MUSIC = { talk: 0.06, gap: 0.11, ramp: 0.35, fade: 1.2 };
const MUSIC_LEN = 30; // public/muzik.mp3 = chatgpt_5 (30,0 sn)
const musicVol = (f: number) => {
  const t = f / FPS;
  const talking = Math.max(0, ...lines.map((L) => interpolate(t, [L.start - MUSIC.ramp, L.start, L.end, L.end + MUSIC.ramp], [0, 1, 1, 0], clamp)));
  const edge = interpolate(t, [0, MUSIC.fade, SHORT_FRAMES / FPS - MUSIC.fade, SHORT_FRAMES / FPS], [0, 1, 1, 0], clamp);
  // chatgpt_5 is 30 s and the video is longer: the track loops, with a soft dip around the loop point
  const lt = t % MUSIC_LEN;
  const dip = t < MUSIC_LEN - 0.6 ? 1 : lt > 1 ? interpolate(lt, [MUSIC_LEN - 0.6, MUSIC_LEN - 0.05], [1, 0], clamp) : interpolate(lt, [0, 0.6], [0, 1], clamp);
  return (MUSIC.gap - (MUSIC.gap - MUSIC.talk) * talking) * edge * dip;
};

// ---------- background: espor yayın paketi (Ken Burns Riot görseli + renk örtüsü + vurgu şeridi + çizgiler + ışık) ----------
const TINT: Record<string, { tint: [string, string]; accent: string }> = {
  red: { tint: ["rgba(255,82,96,0.84)", "rgba(189,57,68,0.76)"], accent: "#FFD9A0" },
  teal: { tint: ["rgba(40,176,166,0.84)", "rgba(14,110,104,0.76)"], accent: "#FFE6A8" },
  split: { tint: ["rgba(255,82,96,0.82)", "rgba(14,110,104,0.78)"], accent: "#E2B04A" },
};
const Bg: React.FC<{ art: string; mode: "red" | "teal" | "split"; ghost?: string; gTop?: number; gSize?: number; pos?: string }> = ({ art, mode, ghost, gTop = 1180, gSize = 210, pos = "50% 30%" }) => {
  const f = useCurrentFrame();
  const { tint, accent } = TINT[mode];
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#DCE4EF" }}>
      <Img
        data-qa-ignore
        src={staticFile(`riot/${art}.jpg`)}
        style={{
          position: "absolute", top: 0, left: -300, width: 1680, height: 1920, objectFit: "cover", objectPosition: pos,
          scale: interpolate(f, [0, 160], [1.08, 1.2], clamp),
          translate: `${interpolate(f, [0, 160], [30, -50], clamp)}px 0px`,
          filter: "blur(7px) brightness(1.35) saturate(1.15)",
        }}
      />
      <AbsoluteFill style={{ background: `linear-gradient(176deg, ${tint[0]} 0%, ${tint[0]} 34%, ${tint[1]} 72%, ${tint[1]} 100%)` }} />
      <div data-qa-ignore style={{ position: "absolute", left: -400, top: 1180, width: 2000, height: 520, rotate: "-9deg", background: `linear-gradient(90deg, ${accent}00, ${accent}33 40%, ${accent}55)`, translate: `${interpolate(f, [0, 160], [-60, 60])}px 0px` }} />
      <div data-qa-ignore style={{ position: "absolute", inset: -200, backgroundImage: "repeating-linear-gradient(115deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 3px, transparent 3px, transparent 54px)", translate: `${(f * 2.2) % 59}px 0px` }} />
      <div data-qa-ignore style={{ position: "absolute", width: 900, height: 900, borderRadius: 450, left: interpolate(f, [0, 160], [-380, -200]), top: -260, background: "radial-gradient(circle, rgba(255,214,150,0.55), rgba(255,214,150,0) 70%)", mixBlendMode: "screen" }} />
      {ghost && (
        <div data-qa-ignore style={{ position: "absolute", top: gTop, height: gSize * 1.1, left: 40, display: "flex", alignItems: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: gSize, lineHeight: 1, whiteSpace: "nowrap", color: "rgba(255,255,255,0.24)", WebkitTextStroke: `4px ${accent}CC`, rotate: "-6deg", translate: `${interpolate(f, [0, 160], [-40, 0], clamp)}px 0px`, opacity: interpolate(f, [0, 10], [0, 1], clamp) }}>{ghost}</div>
      )}
      <div data-qa-ignore style={{ position: "absolute", width: 700, height: 700, borderRadius: 350, left: interpolate(f, [0, 160], [700, 600]), top: 900, background: `radial-gradient(circle, ${accent}44, ${accent}00 70%)` }} />
    </AbsoluteFill>
  );
};

// ---------- building blocks ----------
type Tok = { t?: string; w?: number; at?: number; c?: string; hi?: string; br?: boolean; size?: number };
const KHead: React.FC<{ toks: Tok[]; top: number; left?: number; size?: number; center?: boolean }> = ({ toks, top, left = 60, size = 108, center }) => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <div style={{ position: "absolute", left, right: 60, top, display: "flex", flexWrap: "wrap", justifyContent: center ? "center" : "flex-start", alignItems: "baseline", columnGap: size * 0.2, rowGap: 14, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1.02, color: "#fff", letterSpacing: 0.5 }}>
      {toks.map((k, j) => {
        if (k.br) return <div key={j} style={{ flexBasis: "100%", height: 0 }} />;
        const at = k.at ?? (k.w !== undefined ? wf(k.w) : 0);
        const s = sp(f, at - 2, { damping: 12, stiffness: 190, mass: 0.6 });
        const bar = interpolate(f - at, [0, 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <span key={j} style={{ position: "relative", display: "inline-block", fontSize: k.size ?? size, color: k.c ?? "#fff", padding: k.hi ? "0 16px" : 0, opacity: Math.min(1, s * 1.6), translate: `0px ${(1 - s) * 50}px`, scale: k.hi || k.c ? pulse(f, at + 2, 0.12) : undefined, textShadow: k.hi ? undefined : "0 4px 18px rgba(20,10,30,0.45)" }}>
            {k.hi && <span data-qa-ignore style={{ position: "absolute", left: 0, right: 0, top: "-9%", bottom: "-9%", background: k.hi, borderRadius: 10, transform: `skewX(-10deg) scaleX(${bar})`, transformOrigin: "left", boxShadow: "0 10px 24px rgba(11,31,58,0.3)" }} />}
            <span style={{ position: "relative" }}>{k.t}</span>
          </span>
        );
      })}
    </div>
  );
};

const Pill: React.FC<{ children: React.ReactNode; bg: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, bg, color = "#fff", size = 34, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${size * 0.24}px ${size * 0.66}px`, borderRadius: 60, background: bg, color, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: size, letterSpacing: 1.5, whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(11,31,58,0.22)", ...style }}>{children}</div>
);

const Stamp: React.FC<{ text: string; color: string; at: number; rot?: number; size?: number; style?: React.CSSProperties; solid?: boolean }> = ({ text, color, at, rot = -5, size = 60, style, solid }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, { damping: 11, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: `${interpolate(s, [0, 1], [2.1, 1])}`, opacity: Math.min(1, s * 2.5), padding: `${size * 0.08}px ${size * 0.36}px`, border: `${Math.max(4, size * 0.09)}px solid ${solid ? "#fff" : color}`, borderRadius: size * 0.22, color: solid ? "#fff" : color, background: solid ? color : "rgba(255,255,255,0.95)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, letterSpacing: 2, lineHeight: 1.05, whiteSpace: "nowrap", boxShadow: `0 12px 30px rgba(11,31,58,0.35)`, ...style }}>{text}</div>
  );
};

const Flash: React.FC<{ at: number; max?: number; color?: string }> = ({ at, max = 0.4, color = "#fff" }) => {
  const f = useCurrentFrame();
  const o = interpolate(f - at, [0, 1, 9], [0, max, 0], clamp);
  return o > 0 ? <AbsoluteFill data-qa-ignore style={{ background: color, opacity: o }} /> : null;
};

const Ring: React.FC<{ at: number; x: number; y: number; color?: string; r?: number }> = ({ at, x, y, color = "#fff", r = 460 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - at, [0, 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (f <= at || p >= 1) return null;
  const R = r * p;
  return <div data-qa-ignore style={{ position: "absolute", left: x - R, top: y - R, width: R * 2, height: R * 2, borderRadius: R, border: `${14 * (1 - p) + 2}px solid ${color}`, opacity: 1 - p }} />;
};

const glass: React.CSSProperties = { background: "rgba(255,255,255,0.93)", border: "3px solid #fff", borderRadius: 32, boxShadow: "0 26px 56px rgba(11,31,58,0.3)" };

const useShake = (hits: number[], amp = 16) => {
  const f = useCurrentFrame();
  let x = 0, y = 0;
  for (const h of hits) {
    const t = f - h;
    if (t < 0 || t > 14) continue;
    const e = amp * Math.exp(-t / 3.5);
    x += e * Math.sin(t * 2.4);
    y += e * 0.6 * Math.cos(t * 3.1);
  }
  return `${x}px ${y}px`;
};

const condTxt = (size: number, color: string, extra?: React.CSSProperties): React.CSSProperties => ({ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1, ...extra });

const Cup: React.FC<{ size: number; color?: string }> = ({ size, color = C.gold }) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <path d="M18 14H8c0 11 4 17 12 18M46 14h10c0 11-4 17-12 18" fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" />
    <path d="M17 7h30v13c0 11-6 19-15 19S17 31 17 20V7z" fill={color} />
    <rect x={28} y={38} width={8} height={11} fill={color} />
    <rect x={19} y={48} width={26} height={8} rx={3} fill={color} />
  </svg>
);

// Riot's Yücelik 1 rank icon; pops in at `at`
const Rank: React.FC<{ size: number; at?: number; shine?: boolean }> = ({ size, at = -100, shine }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, { damping: 9, stiffness: 200, mass: 0.6 });
  const sh = interpolate(f - at - 4, [0, 18], [-0.6, 1.6], clamp);
  return (
    <div style={{ position: "relative", width: size, height: size * 1.04, opacity: f < at ? 0 : Math.min(1, s * 2), scale: `${interpolate(s, [0, 1], [0.3, 1])}` }}>
      <Img src={staticFile("riot/yucelik1.png")} style={{ width: size, height: size * 1.04, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(11,31,58,0.35))" }} />
      {shine && (
        <div data-qa-ignore style={{ position: "absolute", inset: 0, overflow: "hidden", clipPath: "polygon(25% 0, 75% 0, 100% 25%, 100% 75%, 75% 100%, 25% 100%, 0 75%, 0 25%)" }}>
          <div style={{ position: "absolute", top: -size * 0.3, height: size * 1.6, width: size * 0.25, left: `${sh * 100}%`, rotate: "22deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.65), rgba(255,255,255,0))" }} />
        </div>
      )}
    </div>
  );
};

// Turkish flag (official proportions, drawn)
const Flag: React.FC<{ w: number }> = ({ w }) => (
  <svg width={w} height={(w * 2) / 3} viewBox="0 0 1200 800" style={{ borderRadius: w * 0.04, boxShadow: "0 6px 14px rgba(11,31,58,0.25)", flexShrink: 0 }}>
    <rect width={1200} height={800} fill={C.tr} />
    <circle cx={444} cy={400} r={200} fill="#fff" />
    <circle cx={494} cy={400} r={160} fill={C.tr} />
    <path d="M583.334 400l180.901 58.779-111.804-153.885v190.212L763.335 341.22z" fill="#fff" />
  </svg>
);

// one player slot: head-and-shoulders mark + content under it
const Player: React.FC<{ w: number; h: number; at: number; fill?: string; dashed?: boolean; children?: React.ReactNode }> = ({ w, h, at, fill = C.ink, dashed, children }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, { damping: 11, stiffness: 210, mass: 0.6 });
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 22, background: dashed ? "rgba(255,255,255,0.55)" : "#fff", border: dashed ? "4px dashed rgba(15,25,35,0.35)" : "4px solid #fff", boxShadow: "0 12px 26px rgba(11,31,58,0.22)", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 14, gap: 8, opacity: f < at ? 0 : Math.min(1, s * 2), translate: `0px ${(1 - s) * 60}px` }}>
      <svg width={w * 0.56} height={w * 0.5} viewBox="0 0 100 90">
        <circle cx={50} cy={30} r={22} fill={fill} />
        <path d="M8 90c0-24 19-38 42-38s42 14 42 38z" fill={fill} />
      </svg>
      {children}
    </div>
  );
};

const Check: React.FC<{ at: number; size: number; color?: string }> = ({ at, size, color = C.asc }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, { damping: 10, stiffness: 240, mass: 0.5 });
  if (f < at) return <div style={{ width: size, height: size, flexShrink: 0 }} />;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ flexShrink: 0, scale: `${interpolate(s, [0, 1], [0.4, 1])}`, opacity: Math.min(1, s * 2) }}>
      <circle cx={50} cy={50} r={46} fill={color} />
      <path d="M28 52l15 15 30-32" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const count = (f: number, from: number, to: number, a: number, b: number) => Math.round(interpolate(f, [a, Math.max(a + 1, b)], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) }));

// ---------- scenes (one per narration line, metin.txt order) ----------

// 0 · hook: Valorant'ta rütben Yücelik mi? O zaman Türkiye elemesine sen de girebilirsin.
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const rk = wf(2), tr = wf(6), sen = wf(8);
  const shake = useShake([rk], 14);
  const card = sp(f, tr - 3, { damping: 13, stiffness: 150, mass: 0.7 });
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="jett" mode="teal" pos="40% 30%" ghost="ELEME" gTop={1200} />
      <Ring at={rk} x={540} y={555} r={520} />
      {/* Valorant's own logotype (Riot press kit) for the first word, rank icon from the first frame, punch on "Yücelik" */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 305, display: "flex", justifyContent: "center" }}>
        <Img src={staticFile("logo/valorant_logotype_beyaz.png")} style={{ height: 56, width: 389, objectFit: "contain", filter: "drop-shadow(0 4px 12px rgba(20,10,30,0.45))" }} />
      </div>
      <div style={{ position: "absolute", left: 540 - 160, top: 400, scale: `${interpolate(f, [0, 10], [0.85, 1], clamp) * pulse(f, rk, 0.16)}` }}>
        <Rank size={320} at={-8} shine />
      </div>
      <KHead top={760} size={100} center toks={[{ t: "RÜTBEN", w: 1 }, { t: "YÜCELİK", w: 2, hi: C.asc }, { t: "Mİ?", w: 3 }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 910, height: 250, ...glass, display: "flex", alignItems: "center", gap: 30, padding: "0 36px", opacity: f < tr - 3 ? 0 : Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 80}px` }}>
        <Flag w={210} />
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={condTxt(82, C.tr, { whiteSpace: "nowrap" })}>TÜRKİYE ELEMESİ</div>
          <div style={{ ...condTxt(64, C.navy, { whiteSpace: "nowrap" }), opacity: interpolate(f - sen, [-2, 3], [0, 1], clamp), scale: `${pulse(f, sen, 0.08)}`, transformOrigin: "left center" }}>SEN DE GİREBİLİRSİN</div>
        </div>
      </div>
      <Flash at={rk} max={0.28} />
    </AbsoluteFill>
  );
};

// 1 · Riot şartları açıkladı. Takımdaki herkes son 6 ayda en az Yücelik rütbesine çıkmış olmalı.
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const team = wf(3), six = wf(6), yuc = wf(10);
  const months = count(f, 0, 6, six - 4, six + 6);
  const big = sp(f, wf(5) - 3);
  return (
    <AbsoluteFill>
      <Bg art="omen" mode="red" />
      {/* S1 elements are fully there from the scene's first frame: the wipe reveals them, nothing fades in behind it */}
      <div style={{ position: "absolute", left: 60, top: 300 }}>
        <Pill bg={C.valDeep} color="#fff" size={44} style={{ border: "3px solid #fff" }}>
          <Img src={staticFile("logo/riot_games_beyaz.png")} style={{ height: 36, width: 279, objectFit: "contain" }} />
          {/* 2026-11-08 göz #4: hap 'şartları' sözüne kadar sadece logo kadar; söz gelince yazıyla genişler (boş kapsül yok) */}
          <span style={{ display: "inline-block", whiteSpace: "nowrap", overflow: "hidden", verticalAlign: "middle", marginLeft: interpolate(f - wf(1), [-2, 3], [0, 8], clamp), maxWidth: interpolate(f - wf(1), [-2, 3], [0, 520], clamp), opacity: interpolate(f - wf(1), [-2, 2], [0, 1], clamp) }}>ŞARTLARI AÇIKLADI</span>
        </Pill>
      </div>
      <KHead top={390} size={96} toks={[{ t: "TAKIMDAKİ", w: 3 }, { t: "HERKES", w: 4, hi: C.navy }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 510, display: "flex", justifyContent: "space-between" }}>
        {[0, 1, 2, 3, 4].map((k) => f < team + k * 2 ? (
          <div key={k} style={{ width: 180, height: 300, borderRadius: 22, border: "4px dashed #fff", background: "rgba(255,255,255,0.62)", display: "flex", justifyContent: "center", paddingTop: 14 }}>
            <svg width={101} height={90} viewBox="0 0 100 90">
              <circle cx={50} cy={30} r={22} fill={C.ink} opacity={0.55} />
              <path d="M8 90c0-24 19-38 42-38s42 14 42 38z" fill={C.ink} opacity={0.55} />
            </svg>
          </div>
        ) : (
          <Player key={k} w={180} h={300} at={team + k * 2}>
            <div style={{ height: 150, display: "flex", alignItems: "center" }}>
              <Rank size={130} at={yuc + k * 2} />
            </div>
          </Player>
        ))}
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 900, display: "flex", justifyContent: "center", opacity: interpolate(f, [wf(5) - 6, wf(5) - 2], [1, 0], clamp), scale: `${pulse(f, wf(0), 0.06)}` }}>
        <Img src={staticFile("logo/riot_games_beyaz.png")} style={{ width: 760, height: 98, objectFit: "contain", filter: "drop-shadow(0 8px 18px rgba(20,10,30,0.45))" }} />
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 860, height: 300, ...glass, display: "flex", alignItems: "center", gap: 26, padding: "0 34px", opacity: f < wf(5) - 3 ? 0 : Math.min(1, big * 1.5), scale: `${interpolate(big, [0, 1], [0.88, 1])}` }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 300 }}>
          <div style={condTxt(44, C.muted, { fontWeight: 800 })}>SON</div>
          <div style={{ ...condTxt(170, C.valDeep), scale: `${pulse(f, six + 6, 0.12)}` }}>{months}</div>
          <div style={condTxt(48, C.muted, { fontWeight: 800 })}>AY İÇİNDE</div>
        </div>
        <div style={{ width: 4, height: 210, background: "rgba(15,25,35,0.15)", borderRadius: 2 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={condTxt(56, C.navy)}>EN AZ</div>
          <div style={{ ...condTxt(104, C.asc), opacity: interpolate(f - yuc, [-2, 3], [0, 1], clamp), scale: `${pulse(f, yuc, 0.12)}`, transformOrigin: "left center" }}>YÜCELİK</div>
          <div style={{ ...condTxt(44, C.muted, { fontWeight: 800 }), opacity: interpolate(f - wf(12), [-2, 3], [0, 1], clamp) }}>RÜTBESİNE ÇIKMIŞ</div>
        </div>
      </div>
      <Stamp text="YÜCELİK 1+" color={C.ascDeep} at={wf(12)} size={66} rot={-4} solid style={{ left: 60, top: 1220 }} />
    </AbsoluteFill>
  );
};

// 2 · Yaş en az 17. Beş kişilik kadroda en az üç kişi Türkiye'de yaşamalı.
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const age = wf(3), five = wf(4), three = wf(9), turk = wf(11);
  const years = count(f, 0, 17, 2, age + 2);
  const shake = useShake([age + 2], 12);
  const top = sp(f, 1);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="sage" mode="teal" ghost="KADRO" gTop={1170} />
      <Ring at={age + 2} x={540} y={450} r={480} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 300, height: 290, ...glass, display: "flex", alignItems: "center", gap: 30, padding: "0 40px", opacity: Math.min(1, top * 1.5), translate: `0px ${(1 - top) * -60}px` }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={condTxt(70, C.navy)}>YAŞ</div>
          <div style={condTxt(60, C.muted, { fontWeight: 800 })}>EN AZ</div>
        </div>
        <div style={{ ...condTxt(230, C.tealDeep), marginLeft: "auto", scale: `${pulse(f, age + 2, 0.14)}` }}>{years}<span style={{ color: C.gold }}>+</span></div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 630, opacity: interpolate(f - five, [-3, 2], [0, 1], clamp) }}>
        <Pill bg={C.navy} color={C.goldSoft} size={44}>5 KİŞİLİK KADRO</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 720, display: "flex", justifyContent: "space-between" }}>
        {[0, 1, 2, 3, 4].map((k) => {
          const home = k < 3;
          const fl = three + k * 3;
          return (
            <Player key={k} w={180} h={270} at={five + k * 2} fill={home && f >= fl ? C.tr : C.ink} dashed={!home && f >= turk}>
              <div style={{ height: 130, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {home ? (
                  <div style={{ opacity: f < fl ? 0 : 1, scale: `${interpolate(sp(f, fl, { damping: 10, stiffness: 220, mass: 0.5 }), [0, 1], [0.3, 1])}` }}><Flag w={130} /></div>
                ) : (
                  <div style={{ ...condTxt(34, C.muted, { fontWeight: 800, textAlign: "center" }), opacity: f < turk ? 0 : 1 }}>SERBEST</div>
                )}
              </div>
            </Player>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 60, top: 1020, display: "flex", gap: 16, opacity: interpolate(f - turk, [-2, 4], [0, 1], clamp) }}>
        <Pill bg={C.tr} size={40}>EN AZ 3 TÜRKİYE İKAMETLİ</Pill>
        <Pill bg="#fff" color={C.navy} size={40}>EN FAZLA 2 YABANCI</Pill>
      </div>
    </AbsoluteFill>
  );
};

// 3 · Son 30 günde hesaba ceza gelmemiş olacak, Vanguard kontrolü de şart.
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const d30 = wf(1), ceza = wf(4), van = wf(7);
  const days = count(f, 0, 30, d30 - 6, d30 + 6);
  const top = sp(f, 1);
  const vs = sp(f, van - 3);
  const shake = useShake([wf(5)], 12);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="reyna" mode="red" ghost="HESAP" gTop={1215} gSize={190} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 300, height: 360, ...glass, padding: "0 40px", display: "flex", alignItems: "center", gap: 30, opacity: Math.min(1, top * 1.5), translate: `${(1 - top) * -200}px 0px` }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 280 }}>
          <div style={condTxt(46, C.muted, { fontWeight: 800 })}>SON</div>
          <div style={{ ...condTxt(190, C.valDeep), scale: `${pulse(f, d30 + 6, 0.1)}` }}>{days}</div>
          <div style={condTxt(52, C.muted, { fontWeight: 800 })}>GÜN</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ ...condTxt(64, C.navy, { whiteSpace: "nowrap" }), opacity: interpolate(f - wf(3), [-2, 3], [0, 1], clamp) }}>HESABA</div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ ...condTxt(108, C.val, { whiteSpace: "nowrap" }), opacity: interpolate(f - ceza, [-2, 3], [0, 1], clamp) }}>CEZA YOK</div>
            <Check at={wf(5)} size={96} />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 700, height: 330, ...glass, padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "center", gap: 34, opacity: f < van - 3 ? 0 : Math.min(1, vs * 1.5), translate: `${(1 - vs) * 200}px 0px` }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <div style={{ ...condTxt(130, C.navy), scale: `${pulse(f, van, 0.1)}` }}>VANGUARD</div>
          <div style={{ opacity: interpolate(f - wf(8), [-2, 3], [0, 1], clamp) }}><Pill bg={C.val} size={58}>KONTROLÜ ŞART</Pill></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 4 · Birinci elemenin kaydı kapandı, maçlar 10 Kasım'da. Kaçırdıysan ikinci eleme var, kayıt 11 ile 15 Kasım arasında.
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const closed = wf(3), mac = wf(5), kac = wf(7), e2 = wf(8), reg = wf(12);
  const a = sp(f, 1);
  const b = sp(f, e2 - 3);
  const shake = useShake([closed, reg + 4], 12);
  const row = (label: string, value: React.ReactNode, at: number, color = C.navy) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={condTxt(48, C.muted, { fontWeight: 800 })}>{label}</div>
      <div style={{ ...condTxt(76, color, { whiteSpace: "nowrap" }), opacity: interpolate(f - at, [-2, 3], [0, 1], clamp), scale: `${pulse(f, at, 0.1)}`, transformOrigin: "right center" }}>{value}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="phoenix" mode="split" />
      <div style={{ position: "absolute", left: 60, width: 960, top: 300, height: 380, ...glass, borderLeft: `16px solid ${C.muted}`, padding: "26px 40px", display: "flex", flexDirection: "column", gap: 20, opacity: Math.min(1, a * 1.5), translate: `${(1 - a) * -220}px 0px`, filter: f >= closed + 6 ? "saturate(0.7)" : undefined }}>
        <div style={condTxt(84, C.navy)}>1. ELEME</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={condTxt(48, C.muted, { fontWeight: 800 })}>KAYIT</div>
          <div style={{ ...condTxt(76, C.red, { whiteSpace: "nowrap" }), opacity: interpolate(f - closed, [-2, 3], [0, 1], clamp), scale: `${pulse(f, closed, 0.14)}`, transformOrigin: "right center" }}>KAPANDI ✕</div>
        </div>
        {row("MAÇLAR", "10–13 KASIM", mac)}
      </div>
      <div style={{ position: "absolute", left: 60, top: 712, opacity: interpolate(f - kac, [-3, 2], [0, 1], clamp) }}>
        <Pill bg={C.navy} color={C.goldSoft} size={44}>KAÇIRDIYSAN</Pill>
      </div>
      <Img src={staticFile("logo/vct_turkiye_kickoff.png")} style={{ position: "absolute", left: 1020 - 280, top: 704, width: 280, height: 76, objectFit: "contain", borderRadius: 8, boxShadow: "0 8px 20px rgba(11,31,58,0.3)", opacity: interpolate(f, [2, 8], [0, 1], clamp) }} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 800, height: 380, ...glass, borderLeft: `16px solid ${C.asc}`, padding: "26px 40px", display: "flex", flexDirection: "column", gap: 20, opacity: f < e2 - 3 ? 0 : Math.min(1, b * 1.5), translate: `${(1 - b) * 220}px 0px` }}>
        <div style={condTxt(84, C.navy)}>2. ELEME</div>
        {row("KAYIT", <span>11–15 KASIM</span>, reg, C.asc)}
        {row("MAÇLAR", "18–21 KASIM", reg + 10)}
      </div>
      <Stamp text="KAYIT AÇILIYOR" color={C.ascDeep} at={reg + 4} size={58} rot={-3} solid style={{ left: 60, top: 1235 }} />
      <Flash at={closed} max={0.2} />
    </AbsoluteFill>
  );
};

// 5 · Her elemeden ilk iki takım playoff'a çıkıyor, playoff şampiyonu da EMEA Kickoff'a gidiyor.
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const ilk = wf(2), po = wf(5), champ = wf(8), emea = wf(10);
  const shake = useShake([emea + 2], 14);
  const box = (label: string, x: number, at: number) => {
    const s = sp(f, at);
    return (
      <div style={{ position: "absolute", left: x, top: 300, width: 450, height: 200, ...glass, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * -60}px` }}>
        <div style={condTxt(64, C.navy)}>{label}</div>
        <div style={{ ...condTxt(52, C.asc, { whiteSpace: "nowrap" }), opacity: interpolate(f - ilk, [-2, 3], [0, 1], clamp), scale: `${pulse(f, ilk, 0.12)}` }}>İLK 2 TAKIM</div>
      </div>
    );
  };
  const arrow = (x: number, at: number) => (
    <svg width={80} height={110} viewBox="0 0 80 110" style={{ position: "absolute", left: x, top: 510, opacity: interpolate(f - at, [0, 5], [0, 1], clamp) }}>
      <path d="M40 6v80M14 62l26 30 26-30" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  const p = sp(f, po - 3);
  const ch = sp(f, champ - 2, { damping: 10, stiffness: 200, mass: 0.6 });
  const em = sp(f, emea - 2, { damping: 9, stiffness: 220, mass: 0.6 });
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="vct_sahne" mode="red" pos="50% 50%" />
      {box("1. ELEME", 60, 1)}
      {box("2. ELEME", 570, 4)}
      {arrow(245, ilk + 2)}
      {arrow(755, ilk + 4)}
      <div style={{ position: "absolute", left: 60, width: 960, top: 630, height: 250, ...glass, borderTop: `12px solid ${C.val}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", opacity: f < po - 3 ? 0 : Math.min(1, p * 1.5), scale: `${interpolate(p, [0, 1], [0.86, 1])}` }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ ...condTxt(110, C.valDeep), scale: `${pulse(f, po, 0.1)}`, transformOrigin: "left center" }}>PLAYOFF</div>
          <div style={condTxt(44, C.muted, { fontWeight: 800, whiteSpace: "nowrap" })}>8 TAKIM · 25 KASIM – 6 ARALIK</div>
        </div>
        <Pill bg={C.navy} color={C.goldSoft} size={40}>+4 DAVETLİ</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, width: 720, top: 920, height: 360, borderRadius: 32, background: `linear-gradient(130deg, ${C.navy}, #22364A)`, border: `5px solid ${C.gold}`, boxShadow: "0 26px 56px rgba(11,31,58,0.4)", display: "flex", alignItems: "center", gap: 24, padding: "0 44px", opacity: f < champ - 2 ? 0 : Math.min(1, ch * 2), scale: `${interpolate(ch, [0, 1], [0.6, 1])}` }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 96, height: 96, borderRadius: 48, background: "#fff", border: `5px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Cup size={66} /></div>
            <div style={condTxt(56, C.goldSoft, { whiteSpace: "nowrap" })}>ŞAMPİYON GİDİYOR</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, opacity: f < emea - 2 ? 0 : Math.min(1, em * 2), scale: `${interpolate(em, [0, 1], [1.4, 1])}`, transformOrigin: "left center" }}>
            <div style={condTxt(84, "#fff", { whiteSpace: "nowrap" })}>EMEA KICKOFF</div>
            <Img src={staticFile("logo/vct_berlin_kickoff.png")} style={{ width: 262, height: 75, objectFit: "contain", borderRadius: 6 }} />
          </div>
        </div>
      </div>
      <Flash at={emea + 2} max={0.3} />
    </AbsoluteFill>
  );
};

// 6 · Sizin ekipte kaç kişi Yücelik? Yorumlara yazın.
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const btn = sp(f, wf(5) - 2, { damping: 10, stiffness: 200, mass: 0.6 });
  return (
    <AbsoluteFill>
      <Bg art="raze" mode="split" ghost="YORUM" gTop={1130} />
      <KHead top={300} size={112} toks={[{ t: "SİZİN EKİPTE", at: 0 }, { br: true }, { t: "KAÇ KİŞİ", w: 2, hi: C.navy }, { t: "YÜCELİK?", w: 4, c: "#fff" }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 590, display: "flex", justifyContent: "space-between" }}>
        {[0, 1, 2, 3, 4].map((k) => (
          <Player key={k} w={180} h={290} at={3 + k * 2}>
            <div style={{ height: 150, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", width: 150 }}>
              <div style={{ opacity: f >= wf(4) + k * 2 ? 0.22 : 0 }}><Rank size={130} /></div>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...condTxt(110, C.valDeep), scale: `${1 + 0.06 * Math.sin((f + k * 7) / 5)}` }}>?</div>
            </div>
          </Player>
        ))}
      </div>
      <div style={{ position: "absolute", left: 200, width: 680, top: 940, height: 120, borderRadius: 60, background: `linear-gradient(120deg, ${C.navy}, #22364A)`, border: `4px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, opacity: f < wf(5) - 2 ? 0 : 1, scale: `${interpolate(btn, [0, 1], [0.4, 1]) * (1 + 0.03 * Math.sin((f - wf(5)) / 3))}`, boxShadow: "0 16px 34px rgba(11,31,58,0.35)" }}>
        <div style={{ position: "relative", width: 56, height: 46, borderRadius: 12, background: C.gold }}>
          <div style={{ position: "absolute", left: 10, bottom: -12, width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: `14px solid ${C.gold}` }} />
        </div>
        <div style={condTxt(64, C.goldSoft)}>YORUMLARA YAZ</div>
      </div>
    </AbsoluteFill>
  );
};

// 7 · Eleme sonuçlarını kaçırmamak için takip edin. (+ özet kart)
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const tk = wf(4); // "takip": the follow button comes with the word
  const btn = sp(f, tk - 2, { damping: 9, stiffness: 200, mass: 0.6 });
  const sh = interpolate(f - tk, [8, 30], [-300, 1300], clamp);
  const cardS = sp(f, 0);
  return (
    <AbsoluteFill>
      <Bg art="jett" mode="teal" pos="40% 30%" />
      <div style={{ position: "absolute", left: 60, width: 960, top: 300, height: 260, ...glass, display: "flex", alignItems: "center", gap: 26, padding: "0 32px", opacity: Math.min(1, cardS * 1.5), translate: `0px ${(1 - cardS) * -60}px` }}>
        <Rank size={170} />
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Flag w={78} />
            <div style={condTxt(60, C.navy, { whiteSpace: "nowrap" })}>TÜRKİYE ELEMESİ</div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Pill bg={C.asc} size={32}>YÜCELİK 1+</Pill>
            <Pill bg={C.tealDeep} size={32}>17+</Pill>
            <Pill bg={C.tr} size={32}>3 TÜRKİYE</Pill>
          </div>
          <div style={condTxt(40, C.muted, { fontWeight: 800, whiteSpace: "nowrap" })}>2. ELEME KAYDI 11–15 KASIM</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 140, width: 800, top: 610, height: 170, borderRadius: 85, overflow: "hidden", background: `linear-gradient(120deg, ${C.navy}, #22364A)`, border: "6px solid #fff", boxShadow: "0 22px 46px rgba(11,31,58,0.45)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, opacity: f < tk - 2 ? 0 : 1, scale: `${interpolate(btn, [0, 1], [0.3, 1]) * (1 + 0.03 * Math.sin(f / 4))}` }}>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 124, color: C.gold, lineHeight: 1, marginTop: -8 }}>+</div>
        <div style={condTxt(116, "#fff")}>TAKİP ET</div>
        <div data-qa-ignore style={{ position: "absolute", top: -60, height: 300, width: 120, left: sh, rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))" }} />
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7];
const ACCENT = [C.teal, C.gold, C.val, C.gold, C.teal, C.gold, C.teal, C.val]; // light/brand wipes, never the colour of the scene they open

// ---------- mascot: one character across the video, a pose per scene + reactions on spoken words ----------
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string][] };
const MASCOT: MK[] = [
  { pose: "sc_duruyor", x: 800, y: 1180, size: 250, flip: true, react: [[8, "sc_gosterme"]] },
  { pose: "sc_gosterme", x: 790, y: 1160, size: 250, flip: true },
  { pose: "sc_duruyor", x: 800, y: 1160, size: 250, flip: true, react: [[11, "sc_gosterme"]] },
  { pose: "sc_sasirma", x: 800, y: 1160, size: 250, flip: true, react: [[7, "sc_gosterme"]] },
  { pose: "sc_sasirma", x: 800, y: 1196, size: 250, flip: true, react: [[7, "sc_gulme"]] },
  { pose: "sc_gosterme", x: 790, y: 1100, size: 250, flip: true },
  { pose: "sc_gulme", x: 800, y: 1120, size: 250, flip: true },
  { pose: "sc_selam", x: 320, y: 820, size: 440 },
];

const Mascot: React.FC = () => {
  const f = useCurrentFrame();
  let i = 0;
  while (i + 1 < N && f >= sceneStart(i + 1)) i++;
  const m = MASCOT[i];
  const local = f - sceneStart(i);
  let pose = m.pose, since = -100;
  for (const [w, p] of m.react ?? []) {
    const at = absWord(i, w) - sceneStart(i);
    if (local >= at) { pose = p; since = at; }
  }
  const enter = spring({ frame: local - (i === 0 ? -14 : 3), fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.7 } });
  const pop = interpolate(local - since, [0, 3, 10], [0, 1, 0], clamp);
  const bob = Math.sin(f / 9) * 4;
  return (
    <Img
      data-qa-gorsel
      src={staticFile(`maskot/${pose}.png`)}
      style={{
        position: "absolute", left: m.x, top: m.y + (1 - enter) * 320 + bob, width: m.size, height: m.size,
        opacity: Math.min(1, enter * 2), transformOrigin: "50% 100%",
        scale: `${(m.flip ? -1 : 1) * (1 + 0.07 * pop)} ${1 - 0.05 * pop + 0.012 * Math.sin(f / 7)}`,
        rotate: i === N - 1 ? `${Math.sin(f / 5) * 2.5}deg` : undefined,
        filter: "drop-shadow(0 16px 20px rgba(11,31,58,0.38))",
      }}
    />
  );
};

// ---------- whip wipes between scenes ----------
const Wipes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: N - 1 }, (_, k) => {
        const B = sceneStart(k + 1);
        if (f < B - WIPE || f > B + WIPE) return null;
        // band 1700 px wide, skewed: fully covers the 1080 px screen only while x is in [-345, -275] (1-2 frames)
        const x = interpolate(f, [B - WIPE, B + WIPE], [-2000, 1380], clamp);
        const col = ACCENT[k + 1];
        return (
          <div key={k} data-qa-ignore style={{ position: "absolute", inset: 0, overflow: "hidden", scale: k % 2 ? "-1 1" : undefined }}>
            <div style={{ position: "absolute", top: 0, height: 1920, left: x, width: 1700, transform: "skewX(-16deg)", background: col }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x + 1700, width: 70, transform: "skewX(-16deg)", background: "#fff" }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x - 90, width: 40, transform: "skewX(-16deg)", background: k % 2 ? C.val : C.teal, opacity: 0.9 }} />
          </div>
        );
      })}
    </>
  );
};

// ---------- persistent broadcast bar (top, inside the safe area) ----------
const BAR: [number, string][] = [[0, "AÇIK ELEME"], [1, "RÜTBE"], [2, "YAŞ · KADRO"], [3, "HESAP"], [4, "TAKVİM"], [5, "YOL HARİTASI"], [6, "SIRA SENDE"]];
const TopBar: React.FC = () => {
  const f = useCurrentFrame();
  let i = 0;
  while (i + 1 < N && f >= sceneStart(i + 1)) i++;
  let k = 0;
  while (k + 1 < BAR.length && i >= BAR[k + 1][0]) k++;
  const changeAt = k === 0 ? -12 : sceneStart(BAR[k][0]);
  const s = spring({ frame: f - changeAt, fps: FPS, config: { damping: 14, stiffness: 160 } });
  const prog = f / SHORT_FRAMES;
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 60, top: 206, height: 58, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ height: 52, padding: "0 18px", borderRadius: 12, background: `linear-gradient(120deg, ${C.val}, ${C.valDeep})`, border: "2px solid #fff", display: "flex", alignItems: "center" }}>
          <Img src={staticFile("logo/valorant_logotype_beyaz.png")} style={{ height: 25, width: 174, objectFit: "contain" }} />
        </div>
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "#fff", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>VCT 2027 · TÜRKİYE</div>
        <div style={{ marginLeft: "auto", padding: "6px 20px", borderRadius: 12, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5, opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * -20}px` }}>{BAR[k][1]}</div>
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(255,255,255,0.4)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: "#fff" }} />
      </div>
    </>
  );
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg data-qa-ignore width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.08, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 9} stitchTiles="stitch" /></filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  );
};

// ---------- sound effects (public/sfx, quiet under the voice) ----------
const SFX_GAIN = 0.7;
// kanal.json recete.sfx: short effects over the voice x0.5 (effects never cover the narration)
const TALK_MUL = 0.5;
const talkingAt = (frame: number) => lines.some((L) => frame / FPS >= L.start - 0.05 && frame / FPS <= L.end);
const sfxList = (): [number, string, number][] => {
  const out: [number, string, number][] = [];
  for (let i = 1; i < N; i++) out.push([sceneStart(i) - WIPE, "gecis", 0.14]);
  out.push([absWord(0, 2), "vurgu", 0.2], [absWord(0, 6), "pop", 0.25]);
  out.push([absWord(1, 3), "pop", 0.25], [absWord(1, 10), "ding", 0.3]);
  out.push([absWord(2, 3) + 2, "vurgu", 0.2], [absWord(2, 9), "pop", 0.25]);
  out.push([absWord(3, 5), "ding", 0.25], [absWord(3, 10), "pop", 0.25]);
  out.push([absWord(4, 3), "vurgu", 0.2], [absWord(4, 12) + 4, "ding", 0.3]);
  out.push([absWord(5, 5), "pop", 0.25], [absWord(5, 8), "pop", 0.25], [absWord(5, 10) + 2, "vurgu", 0.25]);
  out.push([absWord(6, 5) - 2, "click", 0.4]);
  out.push([absWord(7, 4) - 2, "pop", 0.4]); // with the follow button ("takip")
  return out.map(([at, n, v]) => [at, n, talkingAt(at) ? v * TALK_MUL : v]);
};

export const Short: React.FC = () => (
  <AbsoluteFill style={{ background: C.valDeep, fontFamily: SANS }}>
    {SCENES.map((Scene, i) => (
      <Sequence key={i} name={`S${i}`} from={sceneStart(i)} durationInFrames={Math.max(1, sceneEnd(i) - sceneStart(i))}>
        <SceneIx.Provider value={i}>
          <Scene />
        </SceneIx.Provider>
      </Sequence>
    ))}
    <Mascot />
    <Wipes />
    <TopBar />
    <Grain />
    {HAS_COVER && (
      <Sequence from={0} durationInFrames={4}>
        <Img src={staticFile(COVER_FILE)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      </Sequence>
    )}
    <Audio src={staticFile("voice.mp3")} />
    <Audio src={staticFile("muzik.mp3")} volume={musicVol} loop />
    {sfxList().map(([at, name, vol], k) => (
      <Sequence key={`sfx${k}`} from={Math.max(0, at)} durationInFrames={45} layout="none">
        <Audio src={staticFile(`sfx/${name}.mp3`)} volume={vol * SFX_GAIN} />
      </Sequence>
    ))}
    <QAProbe />
  </AbsoluteFill>
);

export const SCENE_COUNT = SCENES.length;
export const LINE_COUNT = lines.length;
