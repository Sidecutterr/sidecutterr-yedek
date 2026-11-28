import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { QAProbe } from "./QAProbe";
import { SHORT_FRAMES, lineStart } from "./data";
import { C, SANS, SceneStart, Sfx, Stamp, fadeUp, useAt, useSp } from "./lol";
import { Bg, BoardUnit, COVER, COVER_FRAMES, Chip, Chrome, GOLD, Hex, ItemRow, OVER, Plate, Stars, Stat, Wrap, wordFrame } from "./tft";

// TFT 18.5 · fast single-comp Reel (user 2026-10-28: one comp, 15–30 s, units with items, top-4 rate, one tip).
// Stats: 18.5, Ranked Diamond+ (notlar/kaynaklar.md); no site names on screen. Names: Data Dragon 16.21.1 tr_TR.
// metin.txt lines 0..5. Nothing important below y 1450.

const BOARD = [
  { id: "ElderDragon", name: "Kadim Ejderha", cost: 5 },
  { id: "Brambleback", name: "Korkabuk", cost: 4, items: ["DA_EdgeOfNight", "DA_HandOfJustice", "DA_GuinsoosRageblade"] },
  { id: "Krug", name: "Kayacıl", cost: 3, items: ["DA_WarmogsArmor", "DA_SpiritVisage", "DA_GargoyleStoneplate"] },
  { id: "Gnar", name: "Gnar", cost: 5 },
  { id: "Taric", name: "Taric", cost: 5 },
  { id: "Sentinel", name: "Gözcü", cost: 4 },
  { id: "Murkwolf", name: "Alacakurt", cost: 2 },
  { id: "Pebbles", name: "Çakıl", cost: 1 },
];

const Asama: React.FC<{ stage: string; level: number; at: number; note?: string }> = ({ stage, level, at, note }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "22px 34px", borderRadius: 26, background: "rgba(11,31,58,0.92)", border: "4px solid #E9B949", boxShadow: "0 18px 40px rgba(11,31,58,0.35)", ...fadeUp(f, at, 40) }}>
      <Sfx name="pop" at={at} vol={0.2} />
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 84, color: "#FFE9A8" }}>{stage}</div>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 64, color: "#fff" }}>→</div>
      <div style={{ padding: "8px 26px", borderRadius: 18, background: GOLD, border: "3px solid #6E4A12", fontFamily: SANS, fontWeight: 900, fontSize: 60, color: "#2A1A05" }}>SEVİYE {level}</div>
      {note && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: "#FFE9A8" }}>{note}</div>}
    </div>
  );
};

const Unit: React.FC<{ id: string; name: string; cost: number; w: number; stars?: number; at?: number }> = ({ id, name, cost, w, stars, at = 0 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
    {stars ? <Stars n={stars} size={w * 0.18} at={at} /> : null}
    <Hex id={id} cost={cost} w={w} glow />
    <Plate text={name} w={w * 0.8} size={Math.max(30, w * 0.13)} cost={cost} />
  </div>
);

// ---- [0] hook: the best comp right now ----
const Hook: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <Bg ids={["Brambleback"]} tint="#B04BEA" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <Chip text="TFT · YAMA 18.5" size={40} at={0} />
        <Chrome text="KORKABUK" size={130} at={2} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center" }}>
        <Unit id="Brambleback" name="KORKABUK" cost={4} w={400} stars={2} at={6} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1230, display: "flex", justifyContent: "center" }}>
        <Stamp text="ŞU AN EN İYİ KOMP" at={at(0, 0.45)} color={C.red} rot={-4} size={60} />
      </div>
    </AbsoluteFill>
  );
};

// ---- [1] the board + its numbers ----
const Tahta: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <Bg ids={["Krug", "ElderDragon"]} tint="#B04BEA" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center", gap: 24 }}>
        <Stat label="İLK 4'E GİRME" value={57.5} at={at(1, 0.05)} hi />
        <Stat label="BİRİNCİLİK" value={14.8} at={at(1, 0.3)} />
      </div>
      <div style={{ position: "absolute", left: 50, right: 50, top: 420, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 16, rowGap: 4 }}>
        {BOARD.map((u, i) => (
          <BoardUnit key={u.id} u={u} at={at(1, 0.4) + i * 3} w={190} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Esya: React.FC<{ line: number; u: { id: string; name: string; cost: number }; items: { icon: string; name: string; word: string }[] }> = ({ line, u, items }) => {
  const s = lineStart(line);
  return (
    <AbsoluteFill>
      <Bg ids={[u.id]} tint="#B04BEA" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center" }}>
        <Unit id={u.id} name={u.name} cost={u.cost} w={330} />
      </div>
      <div style={{ position: "absolute", left: 90, right: 90, top: 760, display: "flex", flexDirection: "column", gap: 18 }}>
        {items.map((it) => (
          <ItemRow key={it.icon} it={it} at={wordFrame(line, it.word) - s - 2} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---- [4] the one tip: levels ----
const Seviye: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <Bg ids={["Sentinel"]} tint="#E9B949" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 50 }}>
        <Asama stage="3-2" level={6} note="5 Vadi Canavarı" at={at(4, 0.05)} />
        <Asama stage="4-2" level={8} note="reroll" at={at(4, 0.55)} />
      </div>
    </AbsoluteFill>
  );
};

// ---- [5] question + follow ----
const Son: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const sp = useSp();
  const click = wordFrame(5, "takip") - lineStart(5) + 10;
  const done = f >= click;
  const b = sp(at(5, 0.45));
  return (
    <AbsoluteFill>
      <Bg ids={["Brambleback", "Krug"]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Chrome text="SİZ BU KOMPU" size={96} at={0} />
        <Chrome text="DENEDİNİZ Mİ?" size={96} at={4} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", ...fadeUp(f, at(5, 0.2)) }}>
        <div style={{ padding: "22px 48px", borderRadius: 30, background: GOLD, border: "4px solid #6E4A12", color: "#2A1A05", fontFamily: SANS, fontWeight: 900, fontSize: 54 }}>💬 Yorumlara yazın</div>
      </div>
      <Sfx name="click" at={click} vol={0.4} />
      <div data-qa-target="takip" style={{ position: "absolute", left: 220, width: 640, top: 900, height: 140, borderRadius: 999, background: done ? C.navy : C.red, border: "4px solid #E9B949", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 56, opacity: f >= at(5, 0.45) ? b : 0, scale: (0.8 + 0.2 * b) * (done && f < click + 8 ? 0.94 : 1), boxShadow: "0 18px 40px rgba(11,31,58,0.3)" }}>
        {done ? "TAKİP EDİLDİ ✓" : "TAKİP ET"}
      </div>
    </AbsoluteFill>
  );
};

export const Kisa: React.FC = () => {
  const scenes: [number, React.ReactNode][] = [
    [0, <Hook />],
    [1, <Tahta />],
    [2, <Esya line={2} u={{ id: "Brambleback", name: "KORKABUK", cost: 4 }} items={[
      { icon: "DA_EdgeOfNight", name: "Gecenin Kıyısı", word: "Gecenin" },
      { icon: "DA_HandOfJustice", name: "Adaletin Eli", word: "Adaletin" },
      { icon: "DA_GuinsoosRageblade", name: "Guinsoo'nun Hiddeti", word: "Guinsoo" },
    ]} />],
    [3, <Esya line={3} u={{ id: "Krug", name: "KAYACIL", cost: 3 }} items={[
      { icon: "DA_WarmogsArmor", name: "Warmog'un Zırhı", word: "Warmog" },
      { icon: "DA_SpiritVisage", name: "Ruh Gömleği", word: "Ruh" },
      { icon: "DA_GargoyleStoneplate", name: "Gargoyl Taşzırhı", word: "Gargoyl" },
    ]} />],
    [4, <Seviye />],
    [5, <Son />],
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
