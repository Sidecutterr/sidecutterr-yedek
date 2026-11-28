import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";

// Instagram carousel (1080x1350): Worlds 2026 semifinals — "Worlds'te 4 takım kaldı" (7 slides).
// Facts: notlar/kaynaklar.md. Images: Riot Data Dragon splash art (public/riot) + Riot/LoL Esports Flickr arena photo (public/img/arena.jpg); list in 00_SONUC/kapak_kaynak.txt. Logos: Kanal/varliklar/takim_logolari.
// Worlds look: deep navy + LoL gold, one accent per team; titles in Barlow Condensed italic, body in Montserrat. Logos always on light plates (IG, KC, DK are black).
// Eliminated team = logo with a red cross, "ELENDİ" stays outside the logo (G36). @sidecutterrz only on the last slide. Mascot only on the last slide; never Motha's bulb.

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: HEAD } = loadBarlow("italic", { weights: ["800"], subsets: ["latin", "latin-ext"] });

const C = { bg: "#0A1322", navy: "#101D31", gold: "#C8AA6E", goldHi: "#F0D58C", white: "#F5F2EA", plate: "#F4F1EA", ink: "#0E1726", muted: "#9FB0C6", red: "#E5202E", t1: "#FF3B4E", ig: "#FF9D45", blg: "#3DD6E8" };
const N = 7;

const splash = (name: string) => staticFile(`riot/${name}_0.jpg`);

const Plate: React.FC<{ file: string; size: number; out?: boolean; radius?: number }> = ({ file, size, out, radius }) => (
  <div style={{ position: "relative", flexShrink: 0, width: size, height: size, borderRadius: radius ?? size * 0.17, background: C.plate, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 26px rgba(0,0,0,0.45)" }}>
    <Img src={staticFile(`logo/${file}`)} style={{ width: size * 0.78, height: size * 0.78, objectFit: "contain" }} />
    {out && (
      <svg viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, width: size, height: size }}>
        <line x1="14" y1="14" x2="86" y2="86" stroke={C.red} strokeWidth="6" strokeLinecap="round" />
        <line x1="86" y1="14" x2="14" y2="86" stroke={C.red} strokeWidth="6" strokeLinecap="round" />
      </svg>
    )}
  </div>
);

const PageNo: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ position: "absolute", left: 56, right: 56, bottom: 30, display: "flex", justifyContent: "space-between", fontFamily: SANS, fontWeight: 800, fontSize: 24, color: C.muted }}>
    <span style={{ letterSpacing: 1 }}>WORLDS 2026</span>
    <span>{n} / {N}</span>
  </div>
);

// score card: label, big score, optional eliminated team (logo with a cross + name, text beside the logo)
const Skor: React.FC<{ label: string; score: string; out?: [string, string]; accent: string; w?: number | string }> = ({ label, score, out, accent, w }) => (
  <div style={{ flex: w ? undefined : 1, width: w, boxSizing: "border-box", height: 180, padding: "14px 24px", borderRadius: 14, background: C.navy, borderTop: `6px solid ${accent}`, display: "flex", flexDirection: "column", justifyContent: "center" }}>
    <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: C.muted, whiteSpace: "nowrap" }}>{label}</div>
    <div style={{ marginTop: 4, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 104, lineHeight: 1, color: C.white }}>{score}</div>
      {out && (
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Plate file={out[0]} size={104} out />
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 24, lineHeight: 1.15, color: C.white }}>
            {out[1]}
            <div style={{ color: C.t1, fontSize: 21 }}>ELENDİ</div>
          </div>
        </div>
      )}
    </div>
  </div>
);

// team slide: hero photo on top fading into navy, team logo plate, title, score cards, one fact card, next match strip
const Takim: React.FC<{ n: number; id: string; pos: string; logo: string; accent: string; title: React.ReactNode; scores: React.ReactNode; fact: React.ReactNode; rakip: [string, string, string]; heroH?: number; top?: number }> = ({ n, id, pos, logo, accent, title, scores, fact, rakip, heroH = 740, top = 636 }) => (
  <AbsoluteFill style={{ background: C.bg, fontFamily: SANS }}>
    <Img src={splash(id)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: heroH, objectFit: "cover", objectPosition: pos }} />
    <div style={{ position: "absolute", left: 0, top: heroH - 340, width: 1080, height: 342, background: `linear-gradient(180deg, rgba(10,19,34,0) 0%, rgba(10,19,34,0.8) 62%, ${C.bg} 100%)` }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 12, background: accent }} />
    <div style={{ position: "absolute", left: 48, top: 48 }}><Plate file={logo} size={148} /></div>
    <div style={{ position: "absolute", left: 56, right: 56, top }}>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 106, lineHeight: 0.98, color: C.white, textShadow: "0 4px 22px rgba(0,0,0,0.75)" }}>{title}</div>
      <div style={{ marginTop: 22, display: "flex", gap: 18 }}>{scores}</div>
      <div style={{ marginTop: 18, padding: "20px 28px", borderRadius: 14, background: C.plate, borderLeft: `12px solid ${accent}`, fontWeight: 700, fontSize: 33, lineHeight: 1.26, color: C.ink }}>{fact}</div>
      <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 20, fontWeight: 800, fontSize: 30, color: C.white }}>
        <span style={{ letterSpacing: 1, color: accent, fontWeight: 900 }}>YARI FİNAL</span>
        <Plate file={rakip[0]} size={66} />
        <span>{rakip[1]}</span>
        <span style={{ marginLeft: "auto", fontWeight: 900 }}>{rakip[2]}</span>
      </div>
    </div>
    <PageNo n={n} />
  </AbsoluteFill>
);

// ---------- 1 · cover ----------
const PANEL = 300; const SLANT = 64; const STEP = 257;
const Panel: React.FC<{ i: number; id: string; pos: string; zoom: number; logo: string }> = ({ i, id, pos, zoom, logo }) => (
  <>
    <div style={{ position: "absolute", left: -30 + i * STEP, top: 470, width: PANEL + SLANT - 44, height: 580, clipPath: `polygon(${SLANT}px 0, 100% 0, calc(100% - ${SLANT}px) 100%, 0 100%)`, background: C.navy, overflow: "hidden" }}>
      <Img src={splash(id)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom})`, transformOrigin: pos }} />
      <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: 180, background: "linear-gradient(180deg, rgba(10,19,34,0), rgba(10,19,34,0.75))" }} />
    </div>
    <div style={{ position: "absolute", left: 20 + i * STEP + 28, top: 990 }}><Plate file={logo} size={140} /></div>
  </>
);

const S1: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, fontFamily: SANS }}>
    <Img src={staticFile("img/arena.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 720, objectFit: "cover", objectPosition: "50% 0%" }} />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(10,19,34,0.86) 0%, rgba(10,19,34,0.78) 36%, ${C.bg} 56%)` }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 48, textAlign: "center" }}>
      <div style={{ display: "inline-block", padding: "10px 24px", borderRadius: 6, background: C.gold, color: C.ink, fontWeight: 900, fontSize: 28, letterSpacing: 2 }}>LEAGUE OF LEGENDS · WORLDS 2026</div>
      <div style={{ marginTop: 22, fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 176, lineHeight: 0.96, color: "#fff", textShadow: "0 6px 28px rgba(0,0,0,0.7)" }}>
        WORLDS'TE<br /><span style={{ color: C.goldHi }}>4 TAKIM KALDI</span>
      </div>
    </div>
    <Panel i={0} id="Azir" pos="83% 20%" zoom={1.15} logo="geng.svg" />
    <Panel i={1} id="Jayce" pos="92% 40%" zoom={1.15} logo="ig.png" />
    <Panel i={2} id="Ahri" pos="62% 8%" zoom={1.2} logo="t1.svg" />
    <Panel i={3} id="Orianna" pos="83% 20%" zoom={1.15} logo="blg.png" />
    <div style={{ position: "absolute", left: 56, right: 56, top: 1150, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 86, lineHeight: 1, color: C.white }}>Kim kimle, ne zaman?</div>
    </div>
    <div style={{ position: "absolute", right: 56, bottom: 36, padding: "10px 24px", borderRadius: 6, background: C.gold, color: C.ink, fontWeight: 900, fontSize: 28 }}>KAYDIR →</div>
  </AbsoluteFill>
);

// ---------- 2 · Gen.G ----------
const S2: React.FC = () => (
  <Takim n={2} id="Azir" pos="80% 20%" logo="geng.svg" accent={C.gold} rakip={["ig.png", "IG", "8 KASIM · 01:00"]}
    title={<>GEN.G <span style={{ color: C.goldHi }}>HİÇ SERİ<br />KAYBETMEDİ</span></>}
    scores={<><Skor label="İSVİÇRE" score="3-0" accent={C.gold} w={320} /><Skor label="ÇEYREK FİNAL" score="3-0" accent={C.gold} out={["lyon.png", "LYON"]} /></>}
    fact={<>Gen.G 4'te 4 yaptı. Yarı finaldeki diğer 3 takım İsviçre'de en az bir seri kaybetti.</>} />
);

// ---------- 3 · IG ----------
const S3: React.FC = () => (
  <Takim n={3} id="Jayce" pos="90% 40%" logo="ig.png" accent={C.ig} rakip={["geng.svg", "Gen.G", "8 KASIM · 01:00"]}
    title={<>IG <span style={{ color: C.ig }}>2019'DAN BERİ<br />İLK YARI FİNALDE</span></>}
    scores={<><Skor label="İSVİÇRE" score="3-1" accent={C.ig} w={320} /><Skor label="ÇEYREK FİNAL" score="3-1" accent={C.ig} out={["tes.png", "TOP ESPORTS"]} /></>}
    fact={<>TheShy ve Rookie yine IG'de: 2018'de bu formayla dünya şampiyonu oldular.</>} />
);

// ---------- 4 · T1 ----------
const S4: React.FC = () => (
  <Takim n={4} id="Ahri" pos="90% 20%" logo="t1.svg" accent={C.t1} rakip={["blg.png", "BLG", "9 KASIM · 01:00"]}
    title={<>T1 <span style={{ color: C.t1 }}>ÜST ÜSTE 3 KUPA,<br />6 YILDIR YARI FİNAL</span></>}
    scores={<><Skor label="İSVİÇRE" score="3-1" accent={C.t1} w={320} /><Skor label="ÇEYREK FİNAL" score="3-1" accent={C.t1} out={["kc.svg", "KARMINE CORP"]} /></>}
    fact={<>2023, 2024 ve 2025'te şampiyon oldu. 2021'den beri her Worlds'te yarı finalde.</>} />
);

// ---------- 5 · BLG ----------
const S5: React.FC = () => (
  <Takim n={5} id="Orianna" pos="80% 20%" logo="blg.png" accent={C.blg} rakip={["t1.svg", "T1", "9 KASIM · 01:00"]}
    title={<>BLG <span style={{ color: C.blg }}>BU YIL T1'İ<br />2 KEZ YENDİ</span></>}
    scores={<><Skor label="İSVİÇRE" score="3-2" accent={C.blg} out={["hle.svg", "HLE"]} /><Skor label="ÇEYREK FİNAL" score="3-0" accent={C.blg} out={["dk.svg", "DK"]} /></>}
    fact={<>T1'i MSI'da 3-2 yendi, EWC'de bir kez daha geçti. Worlds'te önce HLE'yi, sonra DK'yı eledi.</>} />
);

// ---------- 6 · calendar ----------
const Mac: React.FC<{ a: string; b: string; tarih: string; saat: string; gece: string }> = ({ a, b, tarih, saat, gece }) => (
  <div style={{ display: "flex", alignItems: "center", height: 214, boxSizing: "border-box", padding: "0 30px", marginBottom: 20, borderRadius: 14, background: C.navy, borderLeft: `10px solid ${C.gold}` }}>
    <Plate file={a} size={124} />
    <div style={{ width: 74, textAlign: "center", fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 50, color: C.gold }}>VS</div>
    <Plate file={b} size={124} />
    <div style={{ marginLeft: "auto", textAlign: "right" }}>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 76, lineHeight: 1, color: C.white }}>{tarih} · {saat}</div>
      <div style={{ marginTop: 8, fontWeight: 700, fontSize: 25, color: C.muted }}>{gece}</div>
    </div>
  </div>
);

const S6: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, fontFamily: SANS }}>
    <Img src={staticFile("img/arena.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 460, objectFit: "cover", objectPosition: "50% 0%" }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 462, background: `linear-gradient(180deg, rgba(10,19,34,0.55) 0%, rgba(10,19,34,0.72) 60%, ${C.bg} 100%)` }} />
    <div style={{ position: "absolute", left: 56, right: 56, top: 60 }}>
      <div style={{ display: "inline-block", padding: "10px 22px", borderRadius: 6, background: C.gold, color: C.ink, fontWeight: 900, fontSize: 26, letterSpacing: 1.5 }}>TÜRKİYE SAATİ · HEPSİ Bo5</div>
      <div style={{ marginTop: 20, fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 128, lineHeight: 0.98, color: C.white, textShadow: "0 4px 22px rgba(0,0,0,0.7)" }}>KİM KİMLE,<br /><span style={{ color: C.goldHi }}>NE ZAMAN?</span></div>
    </div>
    <div style={{ position: "absolute", left: 56, right: 56, top: 424 }}>
      <Mac a="geng.svg" b="ig.png" tarih="8 KASIM" saat="01:00" gece="Cumartesiyi pazara bağlayan gece" />
      <Mac a="t1.svg" b="blg.png" tarih="9 KASIM" saat="01:00" gece="Pazarı pazartesiye bağlayan gece" />
      <div style={{ padding: "26px 32px", borderRadius: 14, background: `linear-gradient(100deg, ${C.gold}, ${C.goldHi})`, color: C.ink, marginBottom: 20 }}>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 100, lineHeight: 1 }}>FİNAL · 14 KASIM · 22:00</div>
        <div style={{ marginTop: 8, fontWeight: 800, fontSize: 31 }}>Barclays Center · Brooklyn, New York</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "20px 24px", borderRadius: 14, background: C.plate, color: C.ink }}>
        <Img src={staticFile("logo/geng.svg")} style={{ width: 66, height: 66, objectFit: "contain" }} />
        <Img src={staticFile("logo/t1.svg")} style={{ width: 88, height: 66, objectFit: "contain" }} />
        <div style={{ fontWeight: 800, fontSize: 32, lineHeight: 1.2 }}>Gen.G ve T1 ancak finalde karşılaşabilir.</div>
      </div>
    </div>
    <PageNo n={6} />
  </AbsoluteFill>
);

// ---------- 7 · question ----------
const S7: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, fontFamily: SANS }}>
    <Img src={splash("Jinx")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1350, objectFit: "cover", objectPosition: "62% 50%" }} />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(10,19,34,0.88) 0%, rgba(10,19,34,0.72) 45%, rgba(10,19,34,0.92) 100%)` }} />
    <div style={{ position: "absolute", left: 56, right: 56, top: 70 }}>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 176, lineHeight: 0.96, color: "#fff", textShadow: "0 6px 28px rgba(0,0,0,0.7)" }}>KUPAYI<br /><span style={{ color: C.goldHi }}>KİM ALIR?</span></div>
      <div style={{ marginTop: 18, fontWeight: 800, fontSize: 44, color: C.white }}>Yorumlara yaz.</div>
      <div style={{ marginTop: 36, display: "grid", gridTemplateColumns: "250px 250px", gap: 24 }}>
        {(["geng.svg", "ig.png", "t1.svg", "blg.png"] as string[]).map((f) => <Plate key={f} file={f} size={250} radius={22} />)}
      </div>
    </div>
    <div style={{ position: "absolute", left: 56, bottom: 92, padding: "18px 32px", borderRadius: 8, background: C.gold, color: C.ink, fontWeight: 900, fontSize: 38 }}>Takip et · @sidecutterrz</div>
    <Img src={staticFile("maskot/sc_gosterme.png")} style={{ position: "absolute", right: -50, bottom: 62, width: 560, height: 560, transform: "scaleX(-1)", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.55))" }} />
    <div style={{ position: "absolute", right: 56, bottom: 30, fontWeight: 800, fontSize: 24, color: C.muted }}>7 / {N}</div>
  </AbsoluteFill>
);

export const SLIDES = [S1, S2, S3, S4, S5, S6, S7];
