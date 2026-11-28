import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { SHORT_FRAMES, lineStart } from "./data";
import { Bg, C, CINZEL, ChampCard, Chip, Header, RoleBadge, Row, SANS, SceneStart, Sfx, Stamp, clamp, fadeUp, useAt, useSp } from "./lol";

// Short · 26.21 düzenlenen şampiyonlar (Varus, Locke, Wukong, Taric, Twisted Fate). Numbers: Kanal/yama_26.21.md.
// Scenes start on metin.txt lines (public/timeline.json); a new voice only needs hizala.py + sessizlik.py.
// Düzenlenen = purple, buff = green, nerf = red. Nothing below y 1450 (YouTube text sits there).

const OVER = 8; // frames two scenes overlap while cross-fading

const Wrap: React.FC<{ len: number; first: boolean; children: React.ReactNode }> = ({ len, first, children }) => {
  const f = useCurrentFrame();
  const inT = first ? 1 : interpolate(f, [0, OVER + 4], [0, 1], clamp);
  const outT = interpolate(f, [len, len + OVER], [0, 1], clamp);
  return <AbsoluteFill style={{ opacity: inT * (1 - outT) }}>{children}</AbsoluteFill>;
};

const ALL: [string, string][] = [["Varus", "Varus"], ["Locke", "Locke"], ["MonkeyKing", "Wukong"], ["Taric", "Taric"], ["TwistedFate", "Twisted Fate"]];
const IDS = ALL.map(([id]) => id);

// ---- line 0: which patch (visible from the very first frame) + the five champions ----
const Title: React.FC = () => {
  const sp = useSp();
  const pop = sp(0, { damping: 12, stiffness: 170 });
  return (
    <AbsoluteFill>
      <Bg champs={IDS} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 230, padding: "34px 0 40px", borderRadius: 40, background: "rgba(255,255,255,0.92)", border: `5px solid ${C.gold}`, boxShadow: "0 30px 60px rgba(11,31,58,0.22)", textAlign: "center", scale: 0.9 + 0.1 * pop }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: "0.22em", color: C.muted }}>YAMA NOTLARI</div>
        <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 220, lineHeight: 1, color: C.gold, marginTop: 6 }}>26.21</div>
        <div style={{ display: "inline-flex", marginTop: 14, padding: "12px 34px", borderRadius: 999, background: C.purple, color: "#fff", fontFamily: SANS, fontWeight: 900, fontSize: 52, letterSpacing: "0.04em" }}>✦ DÜZENLENENLER</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 850, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 44, rowGap: 26 }}>
        {ALL.map(([id, name], i) => {
          const a = 10 + i * 5;
          const t = sp(a, { damping: 11, stiffness: 150 });
          return (
            <div key={id} style={{ width: 250, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: t, translate: `0px ${(1 - t) * -160}px` }}>
              <Sfx name="pop" at={a} vol={0.2} />
              <Img src={staticFile(`img/${id}.png`)} style={{ width: 190, height: 190, borderRadius: 30, border: `6px solid ${C.purple}`, boxShadow: "0 20px 44px rgba(11,31,58,0.3)" }} />
              <div style={{ padding: "4px 16px", borderRadius: 12, background: "rgba(255,255,255,0.92)", fontFamily: CINZEL, fontWeight: 900, fontSize: 38, color: C.navy, whiteSpace: "nowrap" }}>{name}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// little picture of the bug: the arrow pierces three targets and all three take full damage
const PierceBug: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [at + 4, at + 34], [-120, 1120], clamp);
  const t = interpolate(f, [at, at + 10], [0, 1], clamp);
  const targets = [330, 580, 830];
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top: 900, height: 520, borderRadius: 26, background: C.card, border: `2px solid ${C.line}`, overflow: "hidden", opacity: t, boxShadow: "0 18px 40px rgba(11,31,58,0.12)" }}>
      <div style={{ position: "absolute", left: 30, top: 24, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: C.muted }}>Q · Deşen Ok · arkadaki hedefler</div>
      {targets.map((tx, i) => {
        const hit = x > tx - 60;
        return (
          <div key={i} style={{ position: "absolute", left: tx - 60 - 60, top: 150, width: 120, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <div style={{ width: 110, height: 110, borderRadius: "50%", background: hit ? "#FDE3E4" : "#EEF2F8", border: `5px solid ${hit ? C.red : C.line}`, scale: hit ? 1 + Math.max(0, 0.18 - (x - tx + 60) / 900) : 1 }} />
            <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 46, color: C.red, opacity: hit ? 1 : 0 }}>%100</div>
            {hit && <Sfx name="tik" at={at + 4 + Math.round(((tx - 60 + 120) / 1240) * 30)} vol={0.25} />}
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 196, left: x - 260, width: 260, height: 14, borderRadius: 7, background: `linear-gradient(90deg, rgba(47,123,229,0), ${C.blue})` }} />
      <div style={{ position: "absolute", top: 184, left: x - 6, width: 0, height: 0, borderTop: "19px solid transparent", borderBottom: "19px solid transparent", borderLeft: `46px solid ${C.blue}` }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 30, display: "flex", justifyContent: "center" }}>
        <Stamp text="HATA: HEPSİNE TAM HASAR" at={at + 26} color={C.red} rot={-2} size={40} />
      </div>
    </div>
  );
};

// ---- lines 1-4: Varus: Q stronger, W weaker, the bug, the mid-patch fix ----
const Varus: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const qOut = interpolate(f, [at(2) - 4, at(2) + 4], [1, 0], clamp);
  const wOut = interpolate(f, [at(3) - 4, at(3) + 4], [1, 0], clamp);
  const bugOut = interpolate(f, [at(4) - 4, at(4) + 4], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <Bg champ="Varus" />
      <ChampCard champ="Varus" name="VARUS" title="İntikam Oku" at={0} top={220} h={560} pos="50% 6%" roles={["bottom", "top"]} />
      {f < at(2) + 4 && (
        <div style={{ opacity: qOut }}>
          <Row icon="VarusQ.png" k="Q" name="Deşen Ok" stat="Azami hasar · son seviye" from="360" to="391" dir="up" at={at(1, 0.5)} top={890} />
          <Row icon="VarusQ.png" k="Q" name="Deşen Ok" stat="Yoğunlaştırınca hasar artışı" from="%50" to="%70" dir="up" at={at(1, 0.75)} top={1120} />
        </div>
      )}
      {f >= at(2) - 4 && f < at(3) + 4 && (
        <div style={{ opacity: wOut }}>
          <Row icon="VarusW.png" k="W" name="Maraz Sadağı" stat="İsabet hasarı · son seviye" from="40" to="28" dir="down" at={at(2, 0.1)} top={832} compact />
          <Row icon="VarusW.png" k="W" name="Maraz Sadağı" stat="Yük başına hasar (azami can)" from="%3-5" to="%2,5-4,5" dir="down" at={at(2, 0.3)} top={990} compact />
          <Row icon="VarusW.png" k="W" name="Maraz Sadağı" stat="Aktif · eksik can hasarı" from="%6-14" to="%6-10" dir="down" at={at(2, 0.5)} top={1148} compact />
          <Row icon="VarusW.png" k="W" name="Maraz Sadağı" stat="Yük başına bekleme azalması" from="%13" to="%11" dir="down" at={at(2, 0.75)} top={1306} compact />
        </div>
      )}
      {f >= at(3) - 4 && f < at(4) + 4 && (
        <div style={{ opacity: bugOut }}>
          <PierceBug at={at(3)} />
        </div>
      )}
      {f >= at(4) - 4 && (
        <>
          <div style={{ position: "absolute", left: 60, top: 860 }}>
            <Stamp text="22 EKİM · ARA YAMA" at={at(4)} color={C.purple} rot={-3} size={40} />
          </div>
          <Row icon="VarusQ.png" k="Q" name="Deşen Ok" stat="Hata düzeltildi · asgari hasar" from="230" to="250" dir="up" at={at(4, 0.35)} top={990} />
          <Row icon="VarusPassive.png" k="P" name="Canlı İntikam" stat="Skor başına SG/YG · her %10 saldırı hızı için" from="1,1" to="1,4" dir="up" at={at(4, 0.65)} top={1210} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ---- lines 5-6: Locke: mana nerfs, then W and E buffs ----
const Locke: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const out = interpolate(f, [at(6) - 4, at(6) + 4], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <Bg champ="Locke" />
      <ChampCard champ="Locke" name="LOCKE" title="Kefaretin Külleri" at={0} top={220} h={560} pos="60% 12%" roles={["middle"]} />
      {f < at(6) + 4 && (
        <div style={{ opacity: out }}>
          <Row icon="Locke.png" k="—" name="Taban nitelik" stat="Seviye başına mana" from="70" to="60" dir="down" at={at(5, 0.12)} top={880} compact />
          <Row icon="LockeW.png" k="W" name="Ruh Yangını" stat="Mana bedeli · son seviye" from="70" to="80" dir="down" at={at(5, 0.38)} top={1052} compact />
          <Row icon="LockeW.png" k="W" name="Ruh Yangını" stat="Depoladığı gri can (seviyeye göre)" from="40-200" to="20-200" dir="down" at={at(5, 0.68)} top={1224} compact />
        </div>
      )}
      {f >= at(6) - 4 && (
        <>
          <Row icon="LockeW.png" k="W" name="Ruh Yangını" stat="Depoladığı mevcut can" from="450" to="500" dir="up" at={at(6, 0.12)} top={880} compact />
          <Row icon="LockeE.png" k="E" name="Külgezen" stat="Işınlanma hasarı · son seviye" from="80" to="100" dir="up" at={at(6, 0.4)} top={1052} compact />
          <Row icon="LockeQ.png" k="Q" name="Ayin Çivisi" stat="Kullanılmayan yük iadesi" from="%20-35" to="%10-40" dir="fix" at={at(6, 0.72)} top={1224} compact />
        </>
      )}
    </AbsoluteFill>
  );
};

// ---- lines 7-8: Wukong: weaker in the jungle, better in lane ----
const Wukong: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg champ="MonkeyKing" />
      <ChampCard champ="MonkeyKing" name="WUKONG" title="Maymun Kral" at={0} top={220} h={560} pos="60% 10%" roles={["jungle"]} />
      <div style={{ position: "absolute", left: 60, top: 840, ...fadeUp(f, at(7, 0.05)) }}>
        <RoleBadge role="jungle" size={52} />
      </div>
      <Row icon="WukongP.png" k="P" name="Taş Deri" stat="Yük başına zırh" from="6 - 10" to="4,5 - 10" dir="down" at={at(7, 0.35)} top={930} />
      {f >= at(8) - 2 && (
        <div style={{ position: "absolute", left: 60, top: 1150, ...fadeUp(f, at(8)) }}>
          <Chip text="KORİDOR" at={at(8)} color={C.navy} size={30} />
        </div>
      )}
      <Row icon="MonkeyKing.png" k="—" name="Taban nitelik" stat="Can yenilenmesi (5 sn)" from="3,5" to="5,5" dir="up" at={at(8, 0.3)} top={1230} />
    </AbsoluteFill>
  );
};

// ---- line 9: Taric: no numbers, but Q, E, R now work on untargetable allies ----
const Taric: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const sp = useSp();
  const abil: [string, string, string][] = [["TaricQ.png", "Q", "Yıldız Işıltısı"], ["TaricE.png", "E", "Parıltı"], ["TaricR.png", "R", "Kozmik Titreşim"]];
  const box = sp(at(9, 0.3));
  const ok = interpolate(f, [at(9, 0.7), at(9, 0.82)], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Bg champ="Taric" />
      <ChampCard champ="Taric" name="TARIC" title="Valoran'ın Koruyucusu" at={0} top={220} h={560} pos="50% 0%" roles={["utility"]} />
      <div style={{ position: "absolute", left: 60, top: 860 }}>
        <Stamp text="SAYILAR AYNI" at={at(9, 0.1)} color={C.purple} rot={-3} size={40} />
      </div>
      <div style={{ position: "absolute", right: 60, top: 878 }}>
        <Chip text="E · AÇIKLAMA GÜNCELLENDİ" at={at(9, 0.8)} color={C.purple} size={26} />
      </div>
      {f >= at(9, 0.3) - 2 && (
        <div style={{ position: "absolute", left: 60, width: 960, top: 980, height: 440, borderRadius: 26, background: C.card, border: `2px solid ${C.line}`, borderLeft: `14px solid ${C.purple}`, boxShadow: "0 18px 40px rgba(11,31,58,0.12)", opacity: box, translate: `${(1 - box) * 120}px 0px` }}>
          <div style={{ position: "absolute", left: 34, top: 26, fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.muted }}>Hedef alınamayan takım arkadaşına</div>
          <div style={{ position: "absolute", left: 20, right: 20, top: 90, display: "flex", justifyContent: "space-around" }}>
            {abil.map(([icon, k, name], i) => {
              const a = at(9, 0.35) + i * 5;
              const t = sp(a, { damping: 11, stiffness: 150 });
              return (
                <div key={k} style={{ width: 280, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: t, scale: 0.7 + 0.3 * t }}>
                  <Sfx name="pop" at={a} vol={0.2} />
                  <div style={{ position: "relative" }}>
                    <Img src={staticFile(`img/${icon}`)} style={{ width: 130, height: 130, borderRadius: 18, border: `4px solid ${C.gold}` }} />
                    <div style={{ position: "absolute", right: -12, bottom: -12, width: 50, height: 50, borderRadius: 12, background: C.navy, color: C.goldSoft, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 26 }}>{k}</div>
                  </div>
                  <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 30, color: C.navy, textAlign: "center" }}>{name}</div>
                </div>
              );
            })}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 30, textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 50, color: C.purple, opacity: ok, scale: 0.85 + 0.15 * ok }}>
            ✓ ARTIK BOŞA GİTMİYOR
          </div>
          <Sfx name="ding" at={at(9, 0.7)} vol={0.2} />
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---- line 10: Twisted Fate: R now reveals untargetable units ----
const TwistedFate: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <Bg champ="TwistedFate" />
      <ChampCard champ="TwistedFate" name="TWISTED FATE" title="İskambil Ustası" at={0} top={220} h={560} pos="50% 8%" roles={["middle"]} />
      <Row icon="Destiny.png" k="R" name="Kader" stat="Açığa çıkarma" note="Hedef alınamayanları da gösteriyor" dir="fix" at={at(10, 0.35)} top={930} />
    </AbsoluteFill>
  );
};

// ---- line 11: question for the comments: is your champion in the list? ----
const Question: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const sp = useSp();
  return (
    <AbsoluteFill>
      <Bg champs={IDS} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center", ...fadeUp(f, 2) }}>
        <div style={{ padding: "28px 56px", borderRadius: 34, background: "rgba(255,255,255,0.93)", border: `4px solid ${C.gold}`, fontFamily: SANS, fontWeight: 900, fontSize: 70, color: C.navy, textAlign: "center", lineHeight: 1.12 }}>
          Sizin şampiyonunuz
          <br />
          bu listede mi?
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 640, display: "flex", justifyContent: "center", gap: 20 }}>
        {ALL.map(([id], i) => {
          const a = 6 + i * 4;
          const t = sp(a, { damping: 11, stiffness: 150 });
          return <Img key={id} src={staticFile(`img/${id}.png`)} style={{ width: 172, height: 172, borderRadius: 26, border: `5px solid ${C.purple}`, boxShadow: "0 16px 34px rgba(11,31,58,0.28)", opacity: t, scale: 0.6 + 0.4 * t }} />;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 940, display: "flex", justifyContent: "center", ...fadeUp(f, at(11, 0.45)) }}>
        <Sfx name="pop" at={at(11, 0.45)} vol={0.22} />
        <div style={{ padding: "22px 44px", borderRadius: 30, background: C.purple, color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 50, textAlign: "center", lineHeight: 1.25, boxShadow: "0 18px 40px rgba(11,31,58,0.25)" }}>
          💬 Değişikliği nasıl buldunuz?
          <br />
          Yorumlara yazın
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---- line 12: follow button ----
const End: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const CLICK = 30;
  const done = f >= CLICK;
  const b = sp(4);
  const press = done && f < CLICK + 8 ? 0.94 : 1;
  return (
    <AbsoluteFill>
      <Bg champs={IDS} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", ...fadeUp(f, 0) }}>
        <div style={{ padding: "14px 40px", borderRadius: 24, background: "rgba(255,255,255,0.93)", border: `4px solid ${C.gold}`, textAlign: "center" }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: "0.2em", color: C.muted }}>YAMA NOTLARI</div>
          <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 120, lineHeight: 1, color: C.gold }}>26.21</div>
        </div>
      </div>
      <Sfx name="click" at={CLICK} vol={0.4} />
      <div style={{ position: "absolute", left: 220, width: 640, top: 940, height: 140, borderRadius: 999, background: done ? C.navy : C.red, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 56, opacity: b, scale: (0.8 + 0.2 * b) * press, boxShadow: "0 18px 40px rgba(11,31,58,0.25)" }}>
        {done ? "TAKİP EDİLDİ ✓" : "TAKİP ET"}
      </div>
    </AbsoluteFill>
  );
};

const SCENES: [number, React.FC][] = [
  [0, Title],
  [1, Varus],
  [5, Locke],
  [7, Wukong],
  [9, Taric],
  [10, TwistedFate],
  [11, Question],
  [12, End],
];

export const Kisa: React.FC = () => {
  const starts = SCENES.map(([l]) => lineStart(l));
  return (
    <AbsoluteFill lang="tr" style={{ background: C.bgBottom }}>
      {SCENES.map(([, Comp], i) => {
        const from = starts[i];
        const to = i + 1 < SCENES.length ? starts[i + 1] : SHORT_FRAMES;
        return (
          <Sequence key={i} from={from} durationInFrames={to - from + OVER} name={`sahne ${i}`}>
            <SceneStart.Provider value={from}>
              <Wrap len={to - from} first={i === 0}>
                <Comp />
              </Wrap>
            </SceneStart.Provider>
          </Sequence>
        );
      })}
      <Header />
      <Audio src={staticFile("voice.mp3")} />
      {starts.slice(1).map((s, i) => (
        <Sfx key={i} name="gecis" at={s} vol={0.14} />
      ))}
    </AbsoluteFill>
  );
};
