import React, { useContext } from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "remotion";
import { QAProbe } from "./QAProbe";
import { FPS, SHORT_FRAMES, lineStart, lines } from "./data";
import { C, SANS, SceneStart, Sfx, Stamp, clamp, fadeUp, useAt, useSp } from "./lol";
import { Bg, BoardUnit, Chip, Chrome, GOLD, HEX, Hex, ItemRow, OVER, Plate, Stars, Wrap, wordFrame } from "./tft";

// TFT 18.6 · fast single-comp Reel (recete.tft_reels: one comp, 15–30 s, units with items, rates, one tip). Comp: Vanguard Morgana & Sentinel.
// Stats: 18.6, Ranked Diamond+, two sites (notlar/kaynaklar.md); no site names on screen. Names: Data Dragon 16.22.1 tr_TR.
// metin.txt lines 0..7. Safe area y 200–1450. Cover = first 4 frames (public/img/kapak.jpg), same method as the 2026-10-28 final.

const HAS_COVER = true;

// quiet music bed: kanal.json recete.muzik (0.06 under the voice, 0.11 in the gaps)
const MUSIC = { talk: 0.06, gap: 0.11, ramp: 0.35, fade: 1.2 };
const musicVol = (f: number) => {
  const t = f / FPS;
  const talking = Math.max(0, ...lines.map((L) => interpolate(t, [L.start - MUSIC.ramp, L.start, L.end, L.end + MUSIC.ramp], [0, 1, 1, 0], clamp)));
  const edge = interpolate(t, [0, MUSIC.fade, SHORT_FRAMES / FPS - MUSIC.fade, SHORT_FRAMES / FPS], [0, 1, 1, 0], clamp);
  return (MUSIC.gap - (MUSIC.gap - MUSIC.talk) * talking) * edge;
};

const MORGANA = { id: "Morgana", name: "MORGANA", cost: 4 };
const ALUNE = { id: "Alune", name: "ALUNE", cost: 5 };
const GOZCU = { id: "Sentinel", name: "GÖZCÜ", cost: 4 };

const MORGANA_ITEMS = [
  { icon: "DA_VoidStaff", name: "Hiçlik Değneği", word: "Hiçlik" },
  { icon: "DA_Morellonomicon", name: "Morellonomikon", word: "Morellonomikon" },
  { icon: "DA_HextechGunblade", name: "Hextech Silahkılıç", word: "Hextech" },
];
const ALUNE_ITEMS = [
  { icon: "DA_JeweledGauntlet", name: "Mücevherli Eldiven", word: "Mücevherli" },
  { icon: "DA_SpearOfShojin", name: "Shojin'in Mızrağı", word: "Shojin" },
  { icon: "DA_RabadonsDeathcap", name: "Rabadon'un Şapkası", word: "Rabadon" },
];
const GOZCU_ITEMS = [
  { icon: "DA_GargoyleStoneplate", name: "Gargoyl Taşzırhı", word: "Gargoyl" },
  { icon: "DA_ProtectorsVow", name: "Muhafızın Adağı", word: "Muhafızın" },
  { icon: "DA_WarmogsArmor", name: "Warmog'un Zırhı", word: "Warmog" },
];

const Unit: React.FC<{ id: string; name: string; cost: number; w: number; stars?: number; at?: number }> = ({ id, name, cost, w, stars, at = 0 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
    {stars ? <Stars n={stars} size={w * 0.18} at={at} /> : null}
    <Hex id={id} cost={cost} w={w} glow />
    <Plate text={name} w={w * 0.8} size={Math.max(30, w * 0.13)} cost={cost} navy />
  </div>
);

// frame of a spoken word, relative to the running scene
const useWord = () => {
  const s = useContext(SceneStart);
  return (line: number, word: string) => wordFrame(line, word) - s;
};

// small hex with its name, for scenes where the unit is only a reminder
const Mini: React.FC<{ id: string; name: string; cost: number; w: number }> = ({ id, name, cost, w }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
    <Stars n={2} size={w * 0.18} at={0} />
    <Hex id={id} cost={cost} w={w} />
    <Plate text={name} w={w * 0.7} size={36} navy />
  </div>
);

// ---- [0] hook: the comp ----
const Kanca: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <Bg ids={["Morgana", "Sentinel"]} tint="#B04BEA" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 215, display: "flex", justifyContent: "center" }}>
        <Chrome text="MORGANA & GÖZCÜ" size={90} at={2} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", gap: 36 }}>
        <Unit {...MORGANA} w={440} stars={2} at={6} />
        <Unit {...GOZCU} w={440} stars={2} at={10} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1160, display: "flex", justifyContent: "center" }}>
        <Stamp text="EN ÇOK BİRİNCİ BİTİRENLERDEN" at={at(0, 0.45)} color={C.red} rot={-3} size={48} sfxVol={0.07} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1310, display: "flex", justifyContent: "center" }}>
        <Chip text="TFT · YAMA 18.6" size={50} at={at(0, 0.45) + 6} />
      </div>
    </AbsoluteFill>
  );
};

// ---- [1] the rates ----
const Oran: React.FC<{ label: string; value: number; at: number; cardAt: number; hi?: boolean }> = ({ label, value, at, cardAt, hi }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const t = sp(cardAt);
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return (
    <div style={{ width: 860, height: 300, borderRadius: 36, background: hi ? "linear-gradient(180deg, #1F7A4A, #135A35)" : "rgba(11,31,58,0.94)", border: "6px solid #E9B949", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: t, scale: 0.8 + 0.2 * t, boxShadow: "0 18px 40px rgba(10,20,45,0.45)" }}>
      <Sfx name="pop" at={at} vol={0.22} />
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 56, color: "#FFE9A8", letterSpacing: "0.03em" }}>{label}</div>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 170, lineHeight: 1.05, color: "#fff" }}>{f < at ? "%?" : `%${Math.round(value * k)}`}</div>
    </div>
  );
};

const Oranlar: React.FC = () => {
  const word = useWord();
  return (
    <AbsoluteFill>
      <Bg ids={["Morgana"]} tint="#B04BEA" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 215, display: "flex", justifyContent: "center", gap: 40 }}>
        <Mini id="Morgana" name="MORGANA" cost={4} w={220} />
        <Mini id="Sentinel" name="GÖZCÜ" cost={4} w={220} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 610, display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
        <Oran label="İLK 4'E GİRME" value={53} at={word(1, "53") - 8} cardAt={2} />
        <Oran label="BİRİNCİLİK" value={17} at={word(1, "17") - 8} cardAt={5} hi />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, display: "flex", justifyContent: "center" }}>
        <Chip text="ELMAS VE ÜSTÜ · YAMA 18.6" size={46} at={word(1, "53") - 8} />
      </div>
    </AbsoluteFill>
  );
};

// ---- [2,3,4] one carry, its three items as they are named ----
const Esya: React.FC<{ line: number; u: { id: string; name: string; cost: number }; items: { icon: string; name: string; word: string }[]; children?: React.ReactNode }> = ({ line, u, items, children }) => {
  const word = useWord();
  return (
    <AbsoluteFill>
      <Bg ids={[u.id]} tint="#B04BEA" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 205, display: "flex", justifyContent: "center" }}>
        <Unit id={u.id} name={u.name} cost={u.cost} w={330} stars={2} at={2} />
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 815, display: "flex", flexDirection: "column", gap: 24 }}>
        {items.map((it) => (
          <ItemRow key={it.icon} it={it} at={word(line, it.word) - 2} />
        ))}
      </div>
      {children}
    </AbsoluteFill>
  );
};

// the 18.6 change on Sentinel: official patch note, shield HP ratio. On screen only, named clearly.
const Kalkan: React.FC = () => {
  const f = useCurrentFrame();
  const a = 4; // from the scene start: fills the wait before the first item, says what changed for this unit
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1340, display: "flex", justifyContent: "center", ...fadeUp(f, a, 30) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 30px", borderRadius: 22, background: "linear-gradient(180deg, #1F7A4A, #135A35)", border: "4px solid #E9B949", fontFamily: SANS, fontWeight: 900, fontSize: 38, color: "#fff", boxShadow: "0 12px 26px rgba(10,20,45,0.4)", whiteSpace: "nowrap" }}>
        <span style={{ color: "#FFE9A8" }}>18.6: GÖZCÜ KALKANI</span>
        <span>CANIN %10 ⇒ %12</span>
      </div>
    </div>
  );
};

// ---- [5] the whole board: carries stay with items, the others land as they are named ----
const Tahta: React.FC = () => {
  const word = useWord();
  const w = 232;
  const cell = (u: { id: string; name: string; cost: number; items?: string[] }, at: number, label?: string, stars?: number) => (
    <BoardUnit key={u.id} u={u} at={at} w={w} itemSize={68} label={label} stars={stars} />
  );
  const said = (x: string) => word(5, x) - 2;
  return (
    <AbsoluteFill>
      <Bg ids={["Rakan"]} tint="#B04BEA" />
      <div style={{ position: "absolute", left: 40, right: 40, top: 200, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 44, rowGap: 14 }}>
        {cell({ id: "Morgana", name: "Morgana", cost: 4, items: MORGANA_ITEMS.map((i) => i.icon) }, 0, undefined, 2)}
        {cell({ id: "Alune", name: "Alune", cost: 5, items: ALUNE_ITEMS.map((i) => i.icon) }, 2, undefined, 2)}
        {cell({ id: "Sentinel", name: "Gözcü", cost: 4, items: GOZCU_ITEMS.map((i) => i.icon) }, 4, undefined, 2)}
        {cell({ id: "Rakan", name: "Rakan", cost: 1 }, said("Rakan"))}
        {cell({ id: "Diana", name: "Diana", cost: 3 }, said("Diana"))}
        {cell({ id: "Lillia", name: "Lillia", cost: 4 }, said("Lillia"))}
        {cell({ id: "Fiddlesticks", name: "Fiddlesticks", cost: 3 }, said("Fiddlesticks"))}
        {cell({ id: "Taric", name: "Taric", cost: 5 }, said("Taric"))}
        {cell({ id: "Ivern", name: "Ivern", cost: 5 }, said("9"), "9. SEVİYE")}
      </div>
    </AbsoluteFill>
  );
};

// a stack of gold coins, drawn in code
const Altin: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    {[66, 46, 26].map((cy) => (
      <g key={cy}>
        <ellipse cx="50" cy={cy + 8} rx="40" ry="19" fill="#8A5A12" />
        <ellipse cx="50" cy={cy} rx="40" ry="19" fill="#FFD447" stroke="#6E4A12" strokeWidth="4" />
        <ellipse cx="50" cy={cy} rx="26" ry="11" fill="none" stroke="#B7832A" strokeWidth="4" />
      </g>
    ))}
  </svg>
);

const Ok: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 100 70">
    <path d="M4 35 H70 M50 8 L90 35 L50 62" fill="none" stroke="#fff" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ---- [6] the one tip: gold into levels, fast 9 ----
const Ipucu: React.FC = () => {
  const f = useCurrentFrame();
  const word = useWord();
  const sp = useSp();
  const a = word(6, "Altını");
  const b = word(6, "hedef") - 2;
  const c = word(6, "hızlı") - 2;
  const t = sp(c, { damping: 14, stiffness: 170 });
  const bandTop = interpolate(f, [b - 6, b + 4], [760, 230], clamp);
  const bandScale = interpolate(f, [b - 6, b + 4], [1.1, 1], clamp);
  return (
    <AbsoluteFill>
      <Bg ids={["Morgana"]} tint="#E9B949" />
      <div style={{ position: "absolute", left: 0, right: 0, top: bandTop, scale: bandScale, display: "flex", justifyContent: "center", ...fadeUp(f, a, 40) }}>
        <Sfx name="pop" at={a} vol={0.2} />
        <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "24px 36px", borderRadius: 30, background: "rgba(11,31,58,0.94)", border: "5px solid #E9B949", boxShadow: "0 18px 40px rgba(11,31,58,0.4)", whiteSpace: "nowrap" }}>
          <Altin size={110} />
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 76, color: "#FFE9A8" }}>ALTIN</div>
          <Ok size={90} />
          <div style={{ padding: "8px 26px", borderRadius: 18, background: GOLD, border: "3px solid #6E4A12", fontFamily: SANS, fontWeight: 900, fontSize: 68, color: "#2A1A05" }}>SEVİYE</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 480, display: "flex", flexDirection: "column", alignItems: "center", gap: 50 }}>
        <Sfx name="ding" at={b} vol={0.14} />
        <Chrome text="HEDEF HIZLI" size={120} at={b} />
        <div style={{ position: "relative", width: 620, height: 695, opacity: Math.min(1, t * 1.6), scale: 0.75 + 0.25 * t, filter: "drop-shadow(0 22px 34px rgba(10,20,45,0.55))" }}>
          <div style={{ position: "absolute", inset: 0, clipPath: HEX, background: GOLD }} />
          <div style={{ position: "absolute", inset: 26, clipPath: HEX, background: C.navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 420, lineHeight: 1, color: "#FFD447" }}>9</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---- [7] question + follow: the button stays a call to action, nobody has followed yet ----
const Balon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
    <path d="M12 16 H88 Q94 16 94 22 V66 Q94 72 88 72 H44 L24 92 V72 H12 Q6 72 6 66 V22 Q6 16 12 16 Z" fill="#0B1F3A" />
  </svg>
);

const Son: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const sp = useSp();
  const word = useWord();
  const call = word(7, "takip");
  const b = sp(call - 4);
  const beat = f >= call ? 1 + 0.05 * Math.max(0, Math.sin(((f - call) / 30) * Math.PI * 2)) : 1;
  return (
    <AbsoluteFill>
      <Bg ids={["Sentinel", "Morgana"]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 215, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Chrome text="SİZ BU KOMPU" size={108} at={0} />
        <Chrome text="DENEDİNİZ Mİ?" size={108} at={4} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 570, display: "flex", justifyContent: "center", gap: 20 }}>
        <Mini id="Morgana" name="MORGANA" cost={4} w={280} />
        <Mini id="Alune" name="ALUNE" cost={5} w={280} />
        <Mini id="Sentinel" name="GÖZCÜ" cost={4} w={280} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1045, display: "flex", justifyContent: "center", ...fadeUp(f, at(7, 0.15)) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "20px 44px", borderRadius: 30, background: GOLD, border: "4px solid #6E4A12", color: "#2A1A05", fontFamily: SANS, fontWeight: 900, fontSize: 58 }}>
          <Balon size={64} />
          Yorumlara yazın
        </div>
      </div>
      <div data-qa-target="takip" style={{ position: "absolute", left: 190, width: 700, top: 1235, height: 170, borderRadius: 999, background: C.red, border: "4px solid #E9B949", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 66, opacity: f >= call - 4 ? b : 0, scale: (0.8 + 0.2 * b) * beat, boxShadow: "0 18px 40px rgba(11,31,58,0.3)" }}>
        TAKİP ET
      </div>
    </AbsoluteFill>
  );
};

export const Kisa: React.FC = () => {
  const scenes: [number, React.ReactNode][] = [
    [0, <Kanca />],
    [1, <Oranlar />],
    [2, <Esya line={2} u={MORGANA} items={MORGANA_ITEMS} />],
    [3, <Esya line={3} u={ALUNE} items={ALUNE_ITEMS} />],
    [4, <Esya line={4} u={GOZCU} items={GOZCU_ITEMS}><Kalkan /></Esya>],
    [5, <Tahta />],
    [6, <Ipucu />],
    [7, <Son />],
  ];
  // scenes 6 and 7 wait for the last word before them ("Ivern", "9"): the voice runs straight on, the fade must not eat it
  const starts = scenes.map(([l]) => Math.max(lineStart(l) + (l === 6 ? 6 : l === 7 ? 8 : 0), l === 0 ? 0 : Math.ceil(lines[l - 1].end * FPS) + 1));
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
      {HAS_COVER && (
        <Sequence from={0} durationInFrames={4} name="kapak">
          <Img src={staticFile("img/kapak.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
      )}
      <Audio src={staticFile("voice.mp3")} />
      <Audio src={staticFile("muzik.mp3")} volume={musicVol} />
      {starts.slice(1).map((s, i) => (
        <Sfx key={i} name="gecis" at={s} vol={0.14} />
      ))}
      <QAProbe />
    </AbsoluteFill>
  );
};
