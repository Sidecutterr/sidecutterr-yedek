import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { QAProbe } from "./QAProbe";
import { FPS, SHORT_FRAMES, lineAt, lineStart, lines } from "./data";
import { C, SANS, SceneStart, Sfx, Stamp, clamp, fadeUp, useAt, useSp } from "./lol";

// Shared TFT pieces, taken from the TFT 18.5 best-comps Short (unit hexes, gold/yellow plates, item rows, stats, end card).
// KisaEski and COMPS stay only as a reference of how they were used.
// Rules: skill sidecutterr-lol 3e — no top strip, no source/site names on screen, TFT-style unit cards
// (hex portrait, cost-coloured frame, name right under it, stars), carry items under/next to the portrait.
// Data + sources: notlar/kaynaklar.md. Names: Data Dragon 16.21.1 tr_TR. Nothing important below y 1450.
// metin.txt: 0 hook, 1 intro, 2-5 comps, 6 question, 7 follow.

export const { fontFamily: ITALIC } = loadFont("italic", { weights: ["800", "900"], subsets: ["latin", "latin-ext"] });

export const COVER = "img/kapak.jpg"; // placeholder for the test; ChatGPT cover for the final
export const COVER_FRAMES = 4;
export const OVER = 8;
export const COST: Record<number, string> = { 1: "#9AA4B2", 2: "#22B35E", 3: "#2F86F0", 4: "#B04BEA", 5: "#F2B526" };
export const GOLD = "linear-gradient(180deg, #FFE9A8 0%, #E9B949 45%, #B7832A 100%)";

export type Item = { icon: string; name: string; word: string };
export type Unit = { id: string; name: string; cost: number; items?: string[] };
export type Comp = {
  rank: number; title: string; trait?: string; chip: string;
  carry: { id: string; name: string; cost: number; stars: number; items: Item[] };
  board: Unit[]; top4: number; win: number;
};

export const COMPS: Comp[] = [
  {
    rank: 1, title: "VADİ CANAVARI", trait: "Riftbeast", chip: "HIZLI 8 → 9",
    carry: { id: "Brambleback", name: "Korkabuk", cost: 4, stars: 2, items: [
      { icon: "DA_EdgeOfNight", name: "Gecenin Kıyısı", word: "Gecenin" },
      { icon: "DA_HandOfJustice", name: "Adaletin Eli", word: "Adaletin" },
      { icon: "DA_GuinsoosRageblade", name: "Guinsoo'nun Hiddeti", word: "Guinsoo" },
    ] },
    board: [
      { id: "Pebbles", name: "Çakıl", cost: 1 }, { id: "Cinderling", name: "Közcük", cost: 1 }, { id: "Murkwolf", name: "Alacakurt", cost: 2 },
      { id: "Krug", name: "Kayacıl", cost: 3, items: ["DA_WarmogsArmor", "DA_GargoyleStoneplate"] }, { id: "Scuttlecrab", name: "Yampiri Yengeç", cost: 2 },
      { id: "Sentinel", name: "Gözcü", cost: 4 }, { id: "Gnar", name: "Gnar", cost: 5 },
    ],
    top4: 59.6, win: 16.0,
  },
  {
    rank: 2, title: "KADİM ORMAN", trait: "Elderwood", chip: "HIZLI 8",
    carry: { id: "Ezreal", name: "Ezreal", cost: 4, stars: 2, items: [
      { icon: "DA_Deathblade", name: "Ölüm Kılıcı", word: "Ölüm" },
      { icon: "DA_InfinityEdge", name: "Ebedi Kılıç", word: "Ebedi" },
      { icon: "DA_LastWhisper", name: "Son Fısıltı", word: "Son" },
    ] },
    board: [
      { id: "Alistar", name: "Alistar", cost: 2 }, { id: "Amumu", name: "Amumu", cost: 4 }, { id: "Maokai", name: "Maokai", cost: 5 },
      { id: "Draven", name: "Draven", cost: 5 }, { id: "Ivern", name: "Ivern", cost: 5 }, { id: "Taric", name: "Taric", cost: 5 },
    ],
    top4: 52.3, win: 19.2,
  },
  {
    rank: 3, title: "ÇİÇEK", trait: "Blossom", chip: "SEVİYE 7 REROLL",
    carry: { id: "MasterYi", name: "Master Yi", cost: 3, stars: 3, items: [
      { icon: "DA_Quicksilver", name: "Cıva", word: "Cıva" },
      { icon: "DA_TitansResolve", name: "Titanın Azmi", word: "Titanın" },
      { icon: "DA_KrakensFury", name: "Kraken'in Öfkesi", word: "Kraken" },
    ] },
    board: [
      { id: "Yorick", name: "Yorick", cost: 1 }, { id: "Vi", name: "Vi", cost: 3 }, { id: "KogMaw", name: "Kog'Maw", cost: 3 }, { id: "Krug", name: "Kayacıl", cost: 3 },
      { id: "Rengar", name: "Rengar", cost: 3 }, { id: "Sett", name: "Sett", cost: 4 }, { id: "Nidalee", name: "Nidalee", cost: 4 },
    ],
    top4: 53.6, win: 12.2,
  },
  {
    rank: 4, title: "KARMA REROLL", chip: "SEVİYE 5 REROLL",
    carry: { id: "Karma", name: "Karma", cost: 1, stars: 3, items: [
      { icon: "DA_18_EmblemExecutioner", name: "İnfazcı Amblemi", word: "İnfazcı" },
      { icon: "DA_RabadonsDeathcap", name: "Rabadon'un Şapkası", word: "Rabadon" },
      { icon: "DA_BlueBuff", name: "Mavi Güçlendirme", word: "Mavi" },
    ] },
    board: [
      { id: "Leona", name: "Leona", cost: 1 }, { id: "Yorick", name: "Yorick", cost: 1 }, { id: "Kayle", name: "Kayle", cost: 2 },
      { id: "Sejuani", name: "Sejuani", cost: 2, items: ["DA_GargoyleStoneplate", "DA_SpiritVisage", "DA_Crownguard"] },
      { id: "Yunara", name: "Yunara", cost: 2 }, { id: "LeBlanc", name: "LeBlanc", cost: 2 }, { id: "Azir", name: "Azir", cost: 3 },
    ],
    top4: 53.0, win: 14.5,
  },
];

// comp title sizes measured on the render so each title fills the row without touching the edge (user 2026-10-25: VADİ CANAVARI was too small)
export const TITLE_SIZE: Record<number, number> = { 1: 93, 2: 100, 3: 112, 4: 94 };

// carry names in capitals, written by hand (lang="tr" upper-casing turns "Yi" into "Yİ", G8)
export const UPPER: Record<string, string> = { Korkabuk: "KORKABUK", Ezreal: "EZREAL", "Master Yi": "MASTER YI", Karma: "KARMA" };
export const fmt = (v: number) => v.toFixed(1).replace(".", ",");
export const norm = (s: string) => s.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]/gu, "");
// absolute frame where a word of a script line is spoken (falls back to the middle of the line)
export const wordFrame = (line: number, word: string) => {
  const w = lines[line].words.find((x) => norm(x.text).startsWith(norm(word)));
  return w ? Math.round(w.start * FPS) : lineAt(line, 0.5);
};

// ---------- background: the unit's art fills the frame, blurred, sliding; mid-tone veil (not dark, not white)
export const Art: React.FC<{ id: string; f: number; dir?: number }> = ({ id, f, dir = 1 }) => (
  <Img src={staticFile(`img/${id}.png`)} style={{ position: "absolute", top: 0, height: 1920, width: 3840, left: dir > 0 ? -900 - f * 1.1 : -1900 + f * 1.1, maxWidth: "none", objectFit: "cover", filter: "blur(9px) brightness(1.15) saturate(1.35)" }} />
);

export const Bg: React.FC<{ ids: string[]; tint?: string }> = ({ ids, tint = "#7A5CFF" }) => {
  const f = useCurrentFrame();
  const step = 40;
  return (
    <AbsoluteFill style={{ background: "#5C6E8C", overflow: "hidden" }}>
      {ids.map((id, i) => {
        const a = i * step;
        const op = ids.length === 1 ? 1 : interpolate(f, [a - 10, a, a + step, a + step + 10], [0, 1, 1, i === ids.length - 1 ? 1 : 0], clamp);
        return op > 0 ? (
          <AbsoluteFill key={id + i} style={{ opacity: op }}>
            <Art id={id} f={f - a + 30} dir={i % 2 ? -1 : 1} />
          </AbsoluteFill>
        ) : null;
      })}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 38%, ${tint}33 0%, rgba(20,30,60,0.10) 55%, rgba(20,30,60,0.35) 100%)` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(210,222,240,0.18), rgba(210,222,240,0.05) 50%, rgba(210,222,240,0.22))" }} />
    </AbsoluteFill>
  );
};

// ---------- TFT unit card: gold ring + cost-colour hex frame + art; stars above, gold name plate + cost pip below
export const HEX = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";

export const Hex: React.FC<{ id: string; cost: number; w: number; glow?: boolean }> = ({ id, cost, w, glow }) => {
  const f = useCurrentFrame();
  const h = Math.round(w * 1.12);
  const ring = Math.max(5, Math.round(w * 0.035));
  const pulse = glow ? 0.6 + 0.4 * Math.sin(f / 9) : 0;
  return (
    <div style={{ position: "relative", width: w, height: h, filter: `drop-shadow(0 ${w * 0.05}px ${w * 0.08}px rgba(10,20,45,0.55)) drop-shadow(0 0 ${8 + 18 * pulse}px ${COST[cost]})` }}>
      <div style={{ position: "absolute", inset: 0, clipPath: HEX, background: GOLD }} />
      <div style={{ position: "absolute", inset: ring, clipPath: HEX, background: COST[cost] }} />
      <div style={{ position: "absolute", inset: ring * 2.2, clipPath: HEX, overflow: "hidden", background: "#1B2440" }}>
        <Img src={staticFile(`img/${id}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "58% 28%", filter: "brightness(1.18) saturate(1.15)" }} />
      </div>
    </div>
  );
};

export const Stars: React.FC<{ n: number; size: number; at?: number }> = ({ n, size, at = 0 }) => {
  const sp = useSp();
  return (
    <div style={{ display: "flex", gap: size * 0.05, height: size * 1.05, alignItems: "center" }}>
      {Array.from({ length: n }).map((_, i) => {
        const t = sp(at + i * 4, { damping: 9, stiffness: 180 });
        return <span key={i} style={{ fontSize: size, lineHeight: 1, color: "#FFD447", WebkitTextStroke: `${Math.max(2, size * 0.06)}px #7A4E00`, scale: t, opacity: Math.min(1, t * 1.5), textShadow: "0 4px 10px rgba(0,0,0,0.35)" }}>★</span>;
      })}
    </div>
  );
};

export const Plate: React.FC<{ text: string; w: number; size: number; cost?: number; navy?: boolean }> = ({ text, w, size, cost, navy }) /* navy = board-unit plate, now bright gold-yellow */ => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
    <div style={{ minWidth: w, maxWidth: w * 1.75, padding: `${size * 0.12}px ${size * 0.45}px`, borderRadius: size * 0.22, background: navy ? "linear-gradient(180deg, #FFDB4D 0%, #F5B800 100%)" : GOLD, border: navy ? "3px solid #5A3A00" : "3px solid #6E4A12", boxShadow: "0 6px 14px rgba(10,20,45,0.45)", fontFamily: SANS, fontWeight: 900, fontSize: size, lineHeight: 1.1, color: navy ? "#0B1F3A" : "#2A1A05", textAlign: "center", whiteSpace: "nowrap" }}>{text}</div>
    {cost !== undefined && (
      <div style={{ width: size * 1.05, height: size * 1.05, borderRadius: 999, background: COST[cost], border: "3px solid #FFE9A8", color: "#fff", fontFamily: SANS, fontWeight: 900, fontSize: size * 0.62, display: "flex", alignItems: "center", justifyContent: "center" }}>{cost}</div>
    )}
  </div>
);

export const ItemIcons: React.FC<{ icons: string[]; size: number; at: number }> = ({ icons, size, at }) => {
  const sp = useSp();
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {icons.map((ic, i) => {
        const t = sp(at + i * 3);
        return <Img key={ic + i} src={staticFile(`img/item/${ic}.png`)} style={{ width: size, height: size, borderRadius: 6, border: "2px solid #E9B949", opacity: t, scale: 0.5 + 0.5 * t }} />;
      })}
    </div>
  );
};

// a small unit on the board: hex, name plate, cost pip, optional item icons
export const BoardUnit: React.FC<{ u: Unit; at: number; w: number }> = ({ u, at, w }) => {
  const sp = useSp();
  const t = sp(at, { damping: 12, stiffness: 150 });
  return (
    <div style={{ width: w + 16, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: t, translate: `0px ${(1 - t) * -70}px` }}>
      <Hex id={u.id} cost={u.cost} w={w} />
      <Plate text={u.name} w={w * 0.8} size={u.name.length > 12 ? 25 : u.name.length > 8 ? 31 : 35} navy />
      {u.items && <ItemIcons icons={u.items} size={44} at={at + 10} />}
    </div>
  );
};

// ---------- big italic "chrome" title like TFT thumbnails
export const Chrome: React.FC<{ text: string; size: number; at?: number }> = ({ text, size, at = 0 }) => {
  const sp = useSp();
  const t = sp(at, { damping: 12, stiffness: 160 });
  return (
    <div style={{ fontFamily: ITALIC, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: "-0.01em", color: "#fff", WebkitTextStroke: `${size * 0.03}px #0B1F3A`, textShadow: `0 ${size * 0.06}px 0 #0B1F3A, 0 ${size * 0.1}px ${size * 0.2}px rgba(0,0,0,0.45)`, scale: 0.6 + 0.4 * t, opacity: Math.min(1, t * 1.6), whiteSpace: "nowrap", paddingTop: size * 0.18 }}>
      {text}
    </div>
  );
};

export const Chip: React.FC<{ text: string; color?: string; size?: number; at?: number }> = ({ text, color = C.navy, size = 34, at = 0 }) => {
  const sp = useSp();
  const t = sp(at);
  return (
    <div style={{ display: "inline-flex", padding: `${size * 0.25}px ${size * 0.7}px`, borderRadius: 999, background: color, border: "3px solid #E9B949", color: "#FFE9A8", fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: "0.03em", opacity: t, scale: 0.7 + 0.3 * t, boxShadow: "0 8px 20px rgba(10,20,45,0.35)", whiteSpace: "nowrap" }}>{text}</div>
  );
};

// ---------- scenes
export const Hook: React.FC<{ line: number }> = ({ line }) => {
  const at = useAt();
  const f = useCurrentFrame();
  const a = at(line, 0.08);
  const arrow = interpolate(f, [a + 14, a + 26], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Bg ids={["Brambleback"]} tint="#E0464C" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <Stars n={2} size={70} at={4} />
        <Hex id="Brambleback" cost={4} w={400} glow />
        <Plate text="KORKABUK" w={320} size={52} cost={4} />
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 1000, borderRadius: 24, background: "rgba(11,31,58,0.92)", border: "4px solid #E0464C", padding: "16px 28px", ...fadeUp(f, a, 50) }}>
        <Sfx name="pop" at={a} vol={0.22} />
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 30, color: "#FFB3B5", letterSpacing: "0.05em" }}>22 EKİM ARA YAMASI · ▼ ZAYIFLADI</div>
        <div style={{ display: "flex", gap: 18, alignItems: "baseline", fontFamily: SANS, fontWeight: 900, fontSize: 50, color: "#fff", marginTop: 4 }}>
          <span>İyileştirme</span>
          <span style={{ color: "#AEB8C8", textDecoration: arrow > 0.5 ? "line-through" : "none" }}>%5</span>
          <span style={{ color: "#FF6B70", opacity: arrow }}>⇒ %4</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1215, display: "flex", justifyContent: "center" }}>
        <Stamp text="AMA HÂLÂ ZİRVEDE" at={at(line, 0.6)} color={C.green} rot={-4} size={60} />
      </div>
    </AbsoluteFill>
  );
};

export const Intro: React.FC<{ line: number }> = ({ line }) => {
  const at = useAt();
  const sp = useSp();
  return (
    <AbsoluteFill>
      <Bg ids={COMPS.map((c) => c.carry.id)} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <Chip text="TFT · YAMA 18.5" size={40} at={0} />
        <Chrome text="EN İYİ 4 KOMP" size={128} at={3} />
      </div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 620, display: "flex", justifyContent: "center", gap: 10 }}>
        {COMPS.map((c, i) => {
          const t = sp(10 + i * 5, { damping: 11, stiffness: 150 });
          return (
            <div key={c.rank} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: t, translate: `0px ${(1 - t) * -120}px` }}>
              {i % 2 === 0 && <Sfx name="pop" at={10 + i * 5} vol={0.16} />}
              <Stars n={c.carry.stars} size={34} at={14 + i * 5} />
              <Hex id={c.carry.id} cost={c.carry.cost} w={235} />
              <Plate text={c.carry.name} w={180} size={c.carry.name.length > 8 ? 24 : 28} cost={c.carry.cost} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1130, display: "flex", justifyContent: "center" }}>
        <Chip text="+ EN İYİ EŞYALARI" color="#B7832A" size={46} at={at(line, 0.6)} />
      </div>
    </AbsoluteFill>
  );
};

export const ItemRow: React.FC<{ it: Item; at: number }> = ({ it, at }) => {
  const sp = useSp();
  const f = useCurrentFrame();
  const t = sp(at, { damping: 12, stiffness: 170 });
  const flash = interpolate(f, [at, at + 6, at + 20], [0, 1, 0], clamp);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, height: 96, padding: "0 24px 0 12px", borderRadius: 22, background: "rgba(11,31,58,0.9)", border: "4px solid #E9B949", boxShadow: `0 10px 24px rgba(10,20,45,0.4), 0 0 ${30 * flash}px #FFD447`, opacity: t, translate: `${(1 - t) * 140}px 0px` }}>
      <Sfx name="pop" at={at} vol={0.2} />
      <Img src={staticFile(`img/item/${it.icon}.png`)} style={{ width: 78, height: 78, borderRadius: 12, border: "3px solid #FFE9A8", flexShrink: 0 }} />
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: it.name.length > 15 ? 30 : 36, lineHeight: 1.1, color: "#FFF4D6" }}>{it.name}</div>
    </div>
  );
};

export const Stat: React.FC<{ label: string; value: number; at: number; hi?: boolean }> = ({ label, value, at, hi }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const t = sp(at);
  const k = interpolate(f, [at, at + 18], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return (
    <div style={{ width: 290, height: 100, borderRadius: 22, background: hi ? "linear-gradient(180deg, #1F7A4A, #135A35)" : "rgba(11,31,58,0.92)", border: "4px solid #E9B949", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: t, scale: 0.8 + 0.2 * t, boxShadow: "0 12px 26px rgba(10,20,45,0.4)" }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 22, color: "#FFE9A8", letterSpacing: "0.04em" }}>{label}</div>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 50, lineHeight: 1.05, color: "#fff" }}>%{fmt(value * k)}</div>
    </div>
  );
};

export const CompScene: React.FC<{ c: Comp; line: number }> = ({ c, line }) => {
  const at = useAt();
  const s = lineStart(line);
  return (
    <AbsoluteFill>
      <Bg ids={[c.carry.id]} tint={COST[c.carry.cost]} />
      {/* title */}
      <div style={{ position: "absolute", left: 50, right: 50, top: 205, display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 120, height: 134, flexShrink: 0, clipPath: HEX, background: GOLD, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 104, height: 116, clipPath: HEX, background: C.navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ITALIC, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: "#FFD447" }}>{c.rank}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
          <Chrome text={c.title} size={TITLE_SIZE[c.rank]} at={2} />
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {c.trait && <Img src={staticFile(`img/trait_${c.trait}.png`)} style={{ width: 44, height: 44, padding: 6, borderRadius: 999, background: C.navy, border: "3px solid #E9B949" }} />}
            <Chip text={c.chip} size={28} at={6} />
          </div>
        </div>
      </div>
      {/* carry + items */}
      <div style={{ position: "absolute", left: 50, width: 320, top: 392, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <Stars n={c.carry.stars} size={48} at={8} />
        <Hex id={c.carry.id} cost={c.carry.cost} w={270} glow />
        <Plate text={UPPER[c.carry.name] ?? c.carry.name} w={230} size={36} />
      </div>
      <div style={{ position: "absolute", left: 400, right: 40, top: 407, display: "flex", flexDirection: "column", gap: 12 }}>
        {c.carry.items.map((it) => (
          <ItemRow key={it.icon} it={it} at={wordFrame(line, it.word) - s - 2} />
        ))}
      </div>
      {/* the rest of the board */}
      {/* two rows of four, big enough to read on a phone (user 2026-10-25) */}
      <div style={{ position: "absolute", left: 50, right: 50, top: 852, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 16, rowGap: 2 }}>
        {c.board.map((u, i) => (
          <BoardUnit key={u.id + i} u={u} at={at(line, 0.05) + 6 + i * 3} w={190} />
        ))}
      </div>
      {/* stats under the items, no source on screen (skill 3e) */}
      <div style={{ position: "absolute", left: 400, right: 40, top: 744, display: "flex", justifyContent: "space-between" }}>
        <Stat label="İLK 4'E GİRME" value={c.top4} at={at(line, 0.72)} hi={c.rank === 1} />
        <Stat label="BİRİNCİLİK" value={c.win} at={at(line, 0.72) + 5} hi={c.rank === 2} />
      </div>
    </AbsoluteFill>
  );
};

export const Question: React.FC<{ line: number }> = ({ line }) => {
  const at = useAt();
  const f = useCurrentFrame();
  const sp = useSp();
  return (
    <AbsoluteFill>
      <Bg ids={COMPS.map((c) => c.carry.id)} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Chrome text="SİZ HANGİ" size={110} at={0} />
        <Chrome text="KOMPLA OYNUYORSUNUZ?" size={70} at={4} />
      </div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 620, display: "flex", justifyContent: "center", gap: 10 }}>
        {COMPS.map((c, i) => {
          const t = sp(6 + i * 3, { damping: 11, stiffness: 150 });
          return (
            <div key={c.rank} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: t, scale: 0.6 + 0.4 * t }}>
              <Hex id={c.carry.id} cost={c.carry.cost} w={210} />
              <Plate text={c.carry.name} w={160} size={c.carry.name.length > 8 ? 24 : 28} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1060, display: "flex", justifyContent: "center", ...fadeUp(f, at(line, 0.55)) }}>
        <Sfx name="pop" at={at(line, 0.55)} vol={0.22} />
        <div style={{ padding: "22px 48px", borderRadius: 30, background: GOLD, border: "4px solid #6E4A12", color: "#2A1A05", fontFamily: SANS, fontWeight: 900, fontSize: 54, boxShadow: "0 18px 40px rgba(11,31,58,0.3)" }}>💬 Yorumlara yazın</div>
      </div>
    </AbsoluteFill>
  );
};

export const End: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const CLICK = 24;
  const done = f >= CLICK;
  const b = sp(2);
  const press = done && f < CLICK + 8 ? 0.94 : 1;
  return (
    <AbsoluteFill>
      <Bg ids={["Brambleback", "Ezreal"]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center" }}>
        <Chrome text="TFT 18.5" size={140} at={0} />
      </div>
      <Sfx name="click" at={CLICK} vol={0.4} />
      <div data-qa-target="takip" style={{ position: "absolute", left: 220, width: 640, top: 900, height: 140, borderRadius: 999, background: done ? C.navy : C.red, border: "4px solid #E9B949", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 56, opacity: b, scale: (0.8 + 0.2 * b) * press, boxShadow: "0 18px 40px rgba(11,31,58,0.3)" }}>
        {done ? "TAKİP EDİLDİ ✓" : "TAKİP ET"}
      </div>
    </AbsoluteFill>
  );
};

export const Wrap: React.FC<{ len: number; first: boolean; children: React.ReactNode }> = ({ len, first, children }) => {
  const f = useCurrentFrame();
  const inT = first ? 1 : interpolate(f, [0, OVER + 4], [0, 1], clamp);
  const outT = interpolate(f, [len, len + OVER], [0, 1], clamp);
  return <AbsoluteFill style={{ opacity: inT * (1 - outT) }}>{children}</AbsoluteFill>;
};

export const KisaEski: React.FC = () => {
  const scenes: [number, React.ReactNode][] = [
    [0, <Hook line={0} />],
    [1, <Intro line={1} />],
    ...COMPS.map((c, i) => [2 + i, <CompScene c={c} line={2 + i} />] as [number, React.ReactNode]),
    [6, <Question line={6} />],
    [7, <End />],
  ];
  const starts = scenes.map(([l]) => lineStart(l));
  return (
    <AbsoluteFill lang="tr" style={{ background: "#5C6E8C" }}>
      {scenes.map(([l, node], i) => {
        const from = starts[i];
        const to = i + 1 < scenes.length ? starts[i + 1] : SHORT_FRAMES;
        return (
          <Sequence key={i} from={from} durationInFrames={to - from + OVER} name={`sahne ${l}`}>
            <SceneStart.Provider value={from}>
              <Wrap len={to - from} first={i === 0}>
                {node}
              </Wrap>
            </SceneStart.Provider>
          </Sequence>
        );
      })}
      <Sequence from={0} durationInFrames={COVER_FRAMES} name="kapak">
        <Img src={staticFile(COVER)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      </Sequence>
      <Audio src={staticFile("voice.mp3")} />
      {starts.slice(1).map((s, i) => (
        <Sfx key={i} name="gecis" at={s} vol={0.14} />
      ))}
      <QAProbe />
    </AbsoluteFill>
  );
};
