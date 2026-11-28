import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";

// Instagram carousel (1080x1350): Worlds 2026 final — "Worlds'te 4 takım kaldı" (6 slides).
// Facts: notlar/kaynaklar.md. Images: Riot Data Dragon splash art (public/riot) + Riot/LoL Esports Flickr arena photo (public/img/arena.jpg); list in 00_SONUC/kapak_kaynak.txt. Logos: Kanal/varliklar/takim_logolari.
// Worlds look: deep navy + LoL gold, one accent per team; titles in Barlow Condensed italic, body in Montserrat. Logos always on light plates (IG, KC, DK are black).
// Eliminated team = logo with a red cross, "ELENDİ" stays outside the logo (G36). @sidecutterrz only on the last slide. Mascot only on the last slide; never Motha's bulb.

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: HEAD } = loadBarlow("italic", { weights: ["800"], subsets: ["latin", "latin-ext"] });

const C = { bg: "#0A1322", navy: "#101D31", gold: "#C8AA6E", goldHi: "#F0D58C", white: "#F5F2EA", plate: "#F4F1EA", ink: "#0E1726", muted: "#9FB0C6", red: "#E5202E", t1: "#FF3B4E", ig: "#FF9D45", blg: "#3DD6E8" };
const N = 6;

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


const Bas: React.FC<{ etiket: string; children: React.ReactNode; top?: number }> = ({ etiket, children, top = 60 }) => (
  <div style={{ position: "absolute", left: 56, right: 56, top }}>
    <div style={{ display: "inline-block", padding: "10px 22px", borderRadius: 6, background: C.gold, color: C.ink, fontWeight: 900, fontSize: 26, letterSpacing: 1.5 }}>{etiket}</div>
    <div style={{ marginTop: 20, fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 124, lineHeight: 0.98, color: C.white, textShadow: "0 4px 22px rgba(0,0,0,0.7)" }}>{children}</div>
  </div>
);
const Ust: React.FC<{ h?: number }> = ({ h = 460 }) => (
  <>
    <Img src={staticFile("img/arena.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: h, objectFit: "cover", objectPosition: "50% 0%" }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: h + 2, background: `linear-gradient(180deg, rgba(10,19,34,0.6) 0%, rgba(10,19,34,0.78) 60%, ${C.bg} 100%)` }} />
  </>
);

const S1: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, fontFamily: SANS }}>
    <Img src={splash("Orianna")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1350, objectFit: "cover", objectPosition: "78% 30%" }} />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(10,19,34,0.9) 0%, rgba(10,19,34,0.55) 38%, rgba(10,19,34,0.35) 60%, rgba(10,19,34,0.95) 88%)` }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 12, background: C.blg }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 52, textAlign: "center" }}>
      <div style={{ display: "inline-block", padding: "10px 24px", borderRadius: 6, background: C.gold, color: C.ink, fontWeight: 900, fontSize: 28, letterSpacing: 2 }}>LEAGUE OF LEGENDS · WORLDS 2026</div>
      <div style={{ marginTop: 22, fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 172, lineHeight: 0.94, color: "#fff", textShadow: "0 6px 28px rgba(0,0,0,0.8)" }}>
        BLG DÜNYA<br /><span style={{ color: C.goldHi }}>ŞAMPİYONU</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 56, right: 56, bottom: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 34 }}>
      <Plate file="blg.png" size={190} />
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 150, lineHeight: 1, color: C.white, textShadow: "0 4px 22px rgba(0,0,0,0.8)" }}>3-1</div>
      <Plate file="geng.svg" size={190} out />
    </div>
    <div style={{ position: "absolute", right: 56, bottom: 36, padding: "10px 24px", borderRadius: 6, background: C.gold, color: C.ink, fontWeight: 900, fontSize: 28 }}>KAYDIR →</div>
  </AbsoluteFill>
);

const Oyun: React.FC<{ no: number; logo: string; ad: string; not?: string; blg: boolean }> = ({ no, logo, ad, not, blg }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 26, height: 150, boxSizing: "border-box", padding: "0 30px", marginBottom: 18, borderRadius: 14, background: C.navy, borderLeft: `10px solid ${blg ? C.blg : C.gold}` }}>
    <div style={{ width: 170, fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 60, color: C.muted }}>{no}. OYUN</div>
    <Plate file={logo} size={100} />
    <div style={{ fontWeight: 900, fontSize: 44, color: C.white }}>{ad}</div>
    {not && <div style={{ marginLeft: "auto", padding: "10px 18px", borderRadius: 8, background: C.plate, color: C.ink, fontWeight: 900, fontSize: 30 }}>{not}</div>}
  </div>
);
const S2: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, fontFamily: SANS }}>
    <Ust />
    <Bas etiket="14 KASIM · BARCLAYS CENTER, NEW YORK">FİNAL<br /><span style={{ color: C.goldHi }}>OYUN OYUN</span></Bas>
    <div style={{ position: "absolute", left: 56, right: 56, top: 470 }}>
      <Oyun no={1} logo="geng.svg" ad="Gen.G" blg={false} />
      <Oyun no={2} logo="blg.png" ad="BLG" not="53 DAKİKA" blg />
      <Oyun no={3} logo="blg.png" ad="BLG" blg />
      <Oyun no={4} logo="blg.png" ad="BLG" not="KUPA" blg />
      <div style={{ marginTop: 6, padding: "20px 28px", borderRadius: 14, background: C.plate, borderLeft: `12px solid ${C.blg}`, fontWeight: 700, fontSize: 33, lineHeight: 1.26, color: C.ink }}>
        İlk oyunu kaybetti, sonra üst üste üç oyun aldı. 2. oyun turnuvanın en uzun maçıydı.
      </div>
    </div>
    <PageNo n={2} />
  </AbsoluteFill>
);

const S3: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, fontFamily: SANS }}>
    <Img src={splash("Ahri")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 760, objectFit: "cover", objectPosition: "85% 20%" }} />
    <div style={{ position: "absolute", left: 0, top: 420, width: 1080, height: 342, background: `linear-gradient(180deg, rgba(10,19,34,0) 0%, rgba(10,19,34,0.8) 62%, ${C.bg} 100%)` }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 12, background: C.blg }} />
    <div style={{ position: "absolute", left: 48, top: 48 }}><Plate file="blg.png" size={148} /></div>
    <div style={{ position: "absolute", left: 56, right: 56, top: 640 }}>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 116, lineHeight: 0.98, color: C.white, textShadow: "0 4px 22px rgba(0,0,0,0.75)" }}>FİNALİN MVP'Sİ<br /><span style={{ color: C.blg }}>KNIGHT</span></div>
      <div style={{ marginTop: 26, display: "flex", gap: 18 }}>
        <Skor label="KORİDOR" score="ORTA" accent={C.blg} w={360} />
        <Skor label="2024 FİNALİ · T1'E KARŞI" score="2-3" accent={C.t1} />
      </div>
      <div style={{ marginTop: 20, padding: "20px 28px", borderRadius: 14, background: C.plate, borderLeft: `12px solid ${C.blg}`, fontWeight: 700, fontSize: 33, lineHeight: 1.26, color: C.ink }}>
        İki yıl önce finalde T1'e 3-2 kaybetmişti. Bu sefer kupayı o kaldırdı.
      </div>
    </div>
    <PageNo n={3} />
  </AbsoluteFill>
);

const Eleme: React.FC<{ asama: string; logo: string; ad: string; skor?: string }> = ({ asama, logo, ad, skor }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 26, height: 150, boxSizing: "border-box", padding: "0 30px", marginBottom: 18, borderRadius: 14, background: C.navy, borderLeft: `10px solid ${C.blg}` }}>
    <Plate file={logo} size={104} out />
    <div>
      <div style={{ fontWeight: 900, fontSize: 42, color: C.white }}>{ad}</div>
      <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: 1, color: C.muted }}>{asama}</div>
    </div>
    {skor && <div style={{ marginLeft: "auto", fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 92, color: C.white }}>{skor}</div>}
  </div>
);
const S4: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, fontFamily: SANS }}>
    <Ust />
    <Bas etiket="BLG'NİN YOLU">4 KORE TAKIMI,<br /><span style={{ color: C.blg }}>4'Ü DE ELENDİ</span></Bas>
    <div style={{ position: "absolute", left: 56, right: 56, top: 470 }}>
      <Eleme asama="İSVİÇRE AŞAMASI" logo="hle.svg" ad="Hanwha Life" />
      <Eleme asama="ÇEYREK FİNAL" logo="dk.svg" ad="Dplus KIA" skor="3-0" />
      <Eleme asama="YARI FİNAL" logo="t1.svg" ad="T1" skor="3-1" />
      <Eleme asama="FİNAL" logo="geng.svg" ad="Gen.G" skor="3-1" />
      <div style={{ marginTop: 6, padding: "20px 28px", borderRadius: 14, background: C.plate, borderLeft: `12px solid ${C.blg}`, fontWeight: 700, fontSize: 33, lineHeight: 1.26, color: C.ink }}>
        Karşısına çıkan her Kore takımını yendi.
      </div>
    </div>
    <PageNo n={4} />
  </AbsoluteFill>
);

const Bitti: React.FC<{ buyuk: string; yazi: React.ReactNode; renk: string }> = ({ buyuk, yazi, renk }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 30, padding: "26px 32px", marginBottom: 20, borderRadius: 14, background: C.navy, borderLeft: `10px solid ${renk}` }}>
    <div style={{ width: 230, flexShrink: 0, fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 96, lineHeight: 1, color: renk }}>{buyuk}</div>
    <div style={{ fontWeight: 700, fontSize: 36, lineHeight: 1.26, color: C.white }}>{yazi}</div>
  </div>
);
const S5: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, fontFamily: SANS }}>
    <Ust />
    <Bas etiket="BU KUPAYLA">BİTEN<br /><span style={{ color: C.goldHi }}>SERİLER</span></Bas>
    <div style={{ position: "absolute", left: 56, right: 56, top: 480 }}>
      <Bitti buyuk="4 YIL" renk={C.gold} yazi={<>Kore liginin şampiyonluk serisi bitti. Kupa 2022'den beri hep Kore'deydi.</>} />
      <Bitti buyuk="2021" renk={C.blg} yazi={<>Çin ligi LPL, 2021'den beri ilk kez dünya şampiyonu.</>} />
      <Bitti buyuk="T1" renk={C.t1} yazi={<>Üst üste 4. kupa hayali yarı finalde BLG'ye takıldı.</>} />
    </div>
    <PageNo n={5} />
  </AbsoluteFill>
);

const S6: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, fontFamily: SANS }}>
    <Img src={splash("Jinx")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1350, objectFit: "cover", objectPosition: "62% 50%" }} />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(10,19,34,0.88) 0%, rgba(10,19,34,0.72) 45%, rgba(10,19,34,0.92) 100%)` }} />
    <div style={{ position: "absolute", left: 56, right: 56, top: 70 }}>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontStyle: "italic", fontSize: 150, lineHeight: 0.96, color: "#fff", textShadow: "0 6px 28px rgba(0,0,0,0.7)" }}>BLG HAK ETTİ<br /><span style={{ color: C.goldHi }}>Mİ?</span></div>
      <div style={{ marginTop: 18, fontWeight: 800, fontSize: 44, color: C.white }}>Yorumlara yaz.</div>
      <div style={{ marginTop: 36, display: "grid", gridTemplateColumns: "250px 250px", gap: 24 }}>
        {(["blg.png", "geng.svg"] as string[]).map((f) => <Plate key={f} file={f} size={250} radius={22} />)}
      </div>
    </div>
    <div style={{ position: "absolute", left: 56, bottom: 92, padding: "18px 32px", borderRadius: 8, background: C.gold, color: C.ink, fontWeight: 900, fontSize: 38 }}>Takip et · @sidecutterrz</div>
    <Img src={staticFile("maskot/sc_gosterme.png")} style={{ position: "absolute", right: -50, bottom: 62, width: 560, height: 560, transform: "scaleX(-1)", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.55))" }} />
    <div style={{ position: "absolute", right: 56, bottom: 30, fontWeight: 800, fontSize: 24, color: C.muted }}>6 / {N}</div>
  </AbsoluteFill>
);

export const SLIDES = [S1, S2, S3, S4, S5, S6];
