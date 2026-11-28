import React from "react";
import { QAProbe } from "./QAProbe";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FPS, SHORT_FRAMES, lineStart, lines } from "./data";
import { Bg, C, CINZEL, ChampCard, Header, Role, Row, SANS, SceneStart, Sfx, Stamp, clamp, fadeUp, useAt, useSp } from "./lol";

// Patch-list Short (güçlenenler / zayıflayanlar ...): one script line per champion, the data does the rest.
// metin.txt: line 0 = intro, lines 1..N = the champions in this order, then the question, then "takip et".
// Nothing below y 1450 (YouTube text sits there).

export type Change = { icon: string; k: string; name: string; stat: string; from?: string; to?: string; note?: string; dir: "up" | "down" | "fix"; frac: number; part?: number };
// lines: how many metin.txt lines this champion takes (rows with part 1 show on the second line)
export type Champ = { id: string; name: string; title: string; pos?: string; roles?: Role[]; stamp?: string; lines?: number; rows: Change[] };
// ask: the two lines of the closing question (default: "Sizin şampiyonunuz / bu listede mi?"); ask2: the bubble's first line
// cover: picture shown full-screen for the first COVER_FRAMES (≈0.13 s) so it can be picked as the Shorts/Reels frame
// (user 2026-10-24: always put the ChatGPT cover at the very start). Put it at public/img/kapak.jpg.
// hook: single-champion Shorts are not patch notes (user 2026-10-24) — the intro shows these two lines instead of "YAMA NOTLARI"
export type Theme = { patch: string; label: string; color: string; ask?: [string, string]; ask2?: string; cover?: string; hook?: [string, string] };
const COVER_FRAMES = 4;

const OVER = 8;

const Wrap: React.FC<{ len: number; first: boolean; children: React.ReactNode }> = ({ len, first, children }) => {
  const f = useCurrentFrame();
  const inT = first ? 1 : interpolate(f, [0, OVER + 4], [0, 1], clamp);
  const outT = interpolate(f, [len, len + OVER], [0, 1], clamp);
  return <AbsoluteFill style={{ opacity: inT * (1 - outT) }}>{children}</AbsoluteFill>;
};

const Icons: React.FC<{ champs: Champ[]; color: string; size: number; start: number; names?: boolean; top: number }> = ({ champs, color, size, start, names, top }) => {
  const sp = useSp();
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 22, rowGap: names ? 16 : 22 }}>
      {champs.map((c, i) => {
        const a = start + i * 3;
        const t = sp(a, { damping: 11, stiffness: 150 });
        return (
          <div key={c.id} style={{ width: size + 34, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: t, translate: `0px ${(1 - t) * -120}px` }}>
            {i % 2 === 0 && <Sfx name="pop" at={a} vol={0.16} />}
            <Img src={staticFile(`img/${c.id}.png`)} style={{ width: size, height: size, borderRadius: size * 0.16, border: `5px solid ${color}`, boxShadow: "0 14px 30px rgba(11,31,58,0.3)" }} />
            {names && <div style={{ padding: "2px 10px", borderRadius: 10, background: "rgba(255,255,255,0.92)", fontFamily: CINZEL, fontWeight: 900, fontSize: c.name.length > 10 ? 17 : 24, color: C.navy, whiteSpace: "nowrap" }}>{c.name.toUpperCase()}</div>}
          </div>
        );
      })}
    </div>
  );
};

const Title: React.FC<{ theme: Theme; champs: Champ[] }> = ({ theme, champs }) => {
  const sp = useSp();
  const pop = sp(0, { damping: 12, stiffness: 170 });
  return (
    <AbsoluteFill>
      <Bg champs={champs.map((c) => c.id)} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 230, padding: "30px 0 36px", borderRadius: 40, background: "rgba(255,255,255,0.92)", border: `5px solid ${C.gold}`, boxShadow: "0 30px 60px rgba(11,31,58,0.22)", textAlign: "center", scale: 0.9 + 0.1 * pop }}>
        {theme.hook ? (
          <>
            <div style={{ display: "inline-flex", padding: "6px 22px", borderRadius: 12, background: C.navy, color: C.goldSoft, fontFamily: CINZEL, fontWeight: 900, fontSize: 38 }}>{theme.patch}</div>
            <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 92, lineHeight: 1.05, color: C.navy, marginTop: 14, padding: "0 30px" }}>
              {theme.hook[0]}
              <br />
              <span style={{ color: theme.color }}>{theme.hook[1]}</span>
            </div>
          </>
        ) : (
          <>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: "0.22em", color: C.muted }}>YAMA NOTLARI</div>
            <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 210, lineHeight: 1, color: C.gold, marginTop: 6 }}>{theme.patch}</div>
          </>
        )}
        <div style={{ display: "inline-flex", marginTop: 12, padding: "12px 34px", borderRadius: 999, background: theme.color, color: "#fff", fontFamily: SANS, fontWeight: 900, fontSize: 52, letterSpacing: "0.04em" }}>{theme.label}</div>
      </div>
      <Icons champs={champs} color={theme.color} size={champs.length === 1 ? 300 : champs.length > 8 ? 150 : 180} start={10} names top={820} />
    </AbsoluteFill>
  );
};

const ChampScene: React.FC<{ c: Champ; line: number }> = ({ c, line }) => {
  const at = useAt();
  const f = useCurrentFrame();
  let part = 0;
  for (let k = 1; k < (c.lines ?? 1); k++) if (f >= at(line + k) - 4) part = k;
  const rows = c.rows.filter((r) => (r.part ?? 0) === part);
  return (
    <AbsoluteFill>
      <Bg champ={c.id} />
      <ChampCard champ={c.id} name={c.name.toUpperCase()} title={c.title} at={0} top={220} h={560} pos={c.pos} roles={c.roles} />
      {c.stamp && (
        <div style={{ position: "absolute", left: 60, top: 860 }}>
          <Stamp text={c.stamp} at={at(line, 0.1)} color={C.navy} rot={-3} size={36} />
        </div>
      )}
      {rows.map((r, i) => {
        const compact = rows.length > 2;
        const top0 = c.stamp ? 970 : 900;
        return <Row key={`${part}-${i}`} {...r} at={at(line + part, r.frac)} compact={compact} top={top0 + i * (compact ? 172 : 225)} />;
      })}
    </AbsoluteFill>
  );
};

const Question: React.FC<{ theme: Theme; champs: Champ[]; line: number }> = ({ theme, champs, line }) => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg champs={champs.map((c) => c.id)} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", ...fadeUp(f, 2) }}>
        <div style={{ padding: "26px 56px", borderRadius: 34, background: "rgba(255,255,255,0.93)", border: `4px solid ${C.gold}`, fontFamily: SANS, fontWeight: 900, fontSize: 68, color: C.navy, textAlign: "center", lineHeight: 1.12 }}>
          {(theme.ask ?? ["Sizin şampiyonunuz", "bu listede mi?"])[0]}
          <br />
          {(theme.ask ?? ["Sizin şampiyonunuz", "bu listede mi?"])[1]}
        </div>
      </div>
      <Icons champs={champs} color={theme.color} size={champs.length === 1 ? 260 : champs.length > 8 ? 130 : 160} start={6} top={600} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1060, display: "flex", justifyContent: "center", ...fadeUp(f, at(line, 0.45)) }}>
        <Sfx name="pop" at={at(line, 0.45)} vol={0.22} />
        <div style={{ padding: "22px 44px", borderRadius: 30, background: theme.color, color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 50, textAlign: "center", lineHeight: 1.25, boxShadow: "0 18px 40px rgba(11,31,58,0.25)" }}>
          💬 {theme.ask2 ?? "Değişikliği nasıl buldunuz?"}
          <br />
          Yorumlara yazın
        </div>
      </div>
    </AbsoluteFill>
  );
};

const End: React.FC<{ theme: Theme; champs: Champ[] }> = ({ theme, champs }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const CLICK = 30;
  const done = f >= CLICK;
  const b = sp(4);
  const press = done && f < CLICK + 8 ? 0.94 : 1;
  return (
    <AbsoluteFill>
      <Bg champs={champs.map((c) => c.id)} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", ...fadeUp(f, 0) }}>
        <div style={{ padding: "14px 40px", borderRadius: 24, background: "rgba(255,255,255,0.93)", border: `4px solid ${C.gold}`, textAlign: "center" }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: "0.2em", color: C.muted }}>{theme.hook ? "LEAGUE OF LEGENDS" : "YAMA NOTLARI"}</div>
          <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 120, lineHeight: 1, color: C.gold }}>{theme.patch}</div>
        </div>
      </div>
      <Sfx name="click" at={CLICK} vol={0.4} />
      <div style={{ position: "absolute", left: 220, width: 640, top: 940, height: 140, borderRadius: 999, background: done ? C.navy : C.red, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 56, opacity: b, scale: (0.8 + 0.2 * b) * press, boxShadow: "0 18px 40px rgba(11,31,58,0.25)" }}>
        {done ? "TAKİP EDİLDİ ✓" : "TAKİP ET"}
      </div>
    </AbsoluteFill>
  );
};

export const ListShort: React.FC<{ theme: Theme; champs: Champ[] }> = ({ theme, champs }) => {
  const first: number[] = [];
  champs.reduce((l, c) => (first.push(l), l + (c.lines ?? 1)), 1);
  const n = first.length ? first[first.length - 1] + (champs[champs.length - 1].lines ?? 1) - 1 : 0;
  const scenes: [number, React.ReactNode][] = [
    [0, <Title theme={theme} champs={champs} />],
    ...champs.map((c, i) => [first[i], <ChampScene c={c} line={first[i]} />] as [number, React.ReactNode]),
    [n + 1, <Question theme={theme} champs={champs} line={n + 1} />],
    [n + 2, <End theme={theme} champs={champs} />],
  ];
  // a scene never starts before the previous line's last word has ended (ElevenLabs shortens line gaps; K-292, Hata kataloğu R6)
  const starts = scenes.map(([l]) => (l === 0 ? lineStart(l) : Math.max(lineStart(l), Math.ceil(lines[l - 1].end * FPS) + 1)));
  return (
    <AbsoluteFill lang="tr" style={{ background: C.bgBottom }}>
      {scenes.map(([, node], i) => {
        const from = starts[i];
        const to = i + 1 < scenes.length ? starts[i + 1] : SHORT_FRAMES;
        return (
          <Sequence key={i} from={from} durationInFrames={to - from + OVER} name={`sahne ${i}`}>
            <SceneStart.Provider value={from}>
              <Wrap len={to - from} first={i === 0}>
                {node}
              </Wrap>
            </SceneStart.Provider>
          </Sequence>
        );
      })}
      <Header label={theme.label} color={theme.color} sub={theme.hook ? "LEAGUE OF LEGENDS" : "YAMA NOTLARI"} />
      {theme.cover && (
        <Sequence from={0} durationInFrames={COVER_FRAMES} name="kapak">
          <Img src={staticFile(theme.cover)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
      )}
      <Audio src={staticFile("voice.mp3")} />
      {starts.slice(1).map((s, i) => (
        <Sfx key={i} name="gecis" at={s} vol={0.14} />
      ))}
      <QAProbe />
    </AbsoluteFill>
  );
};
