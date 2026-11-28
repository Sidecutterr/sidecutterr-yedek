// Kapaklar (2026-11-19): sahne chatgpt.com (Terra), yazı + gerçek Riot amblemleri burada. Font: Russo One (kanalda ilk).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/RussoOne";

const { fontFamily: RUSSO } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });

const Line: React.FC<{ t: string; size: number; color?: string; band?: string; style?: React.CSSProperties }> = ({ t, size, color = "#fff", band, style }) => (
  <div style={{ position: "relative", zIndex: 0, marginLeft: band ? -size * 0.18 : 0, alignSelf: "flex-start", fontFamily: RUSSO, fontSize: size, lineHeight: 1.0, color, padding: band ? `4px ${size * 0.18}px 10px` : 0,
    textShadow: band ? "none" : "0 8px 0 rgba(0,0,0,0.55), 0 0 40px rgba(0,0,0,0.6)", WebkitTextStroke: band ? undefined : "3px rgba(10,10,20,0.9)", paintOrder: "stroke fill", ...style }}>
    {band && <div style={{ position: "absolute", inset: 0, background: band, transform: "skewX(-8deg)", zIndex: -1, boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }} />}
    {t}
  </div>
);

const Emb: React.FC<{ id: string; w: number; style?: React.CSSProperties }> = ({ id, w, style }) => (
  <Img src={staticFile(`rank/${id}.png`)} style={{ width: w, objectFit: "contain", filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.7))", ...style }} />
);

const Base: React.FC<{ src: string; shade?: number; children: React.ReactNode }> = ({ src, shade = 0.75, children }) => (
  <AbsoluteFill style={{ backgroundColor: "#060b18" }}>
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(4,8,20,${shade}) 0%, rgba(4,8,20,${shade * 0.75}) 38%, rgba(4,8,20,0) 62%)` }} />
    {children}
  </AbsoluteFill>
);

// A: rütbe merdiveninin dibinde gülen maskot
export const KapakA: React.FC = () => (
  <Base src="img/kapak_A.png">
    <div style={{ position: "absolute", left: 90, top: 250, display: "flex", flexDirection: "column", gap: 18 }}>
      <Line t="HERKES" size={190} />
      <Line t="DEMİR IV" size={190} band="#C8102E" />
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 14 }}>
        <Emb id="iron" w={210} />
        <Line t="OCAK 2027" size={90} color="#E2B44B" />
      </div>
    </div>
  </Base>
);

// B: yarısı paslı demire dönen taç
export const KapakB: React.FC = () => (
  <Base src="img/kapak_B.png" shade={0.7}>
    <div style={{ position: "absolute", left: 90, top: 230, display: "flex", flexDirection: "column", gap: 16 }}>
      <Line t="ŞAMPİYON" size={170} color="#E2B44B" />
      <Line t="BİLE" size={170} />
      <Line t="DEMİR IV" size={170} band="#C8102E" />
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 10 }}>
        <Emb id="challenger" w={190} />
        <svg width={120} height={60} viewBox="0 0 120 60"><path d="M6 30H96M74 8l26 22-26 22" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <Emb id="iron" w={190} />
      </div>
    </div>
  </Base>
);

// C: monitörde Demir IV, şok olmuş maskot
export const KapakC: React.FC = () => (
  <Base src="img/kapak_C.png" shade={0.6}>
    {/* monitör ekranı: 1672x941 kaynağında yaklaşık x 590–1170, y 150–520 → 1920x1080'de */}
    <div style={{ position: "absolute", left: 685, top: 175, width: 655, height: 415, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: "perspective(1400px) rotateY(-4deg)" }}>
      <Emb id="iron" w={430} />
      <div style={{ fontFamily: RUSSO, fontSize: 84, color: "#d9d9d9", textShadow: "0 0 20px rgba(255,255,255,0.25)", marginTop: 6 }}>DEMİR IV</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 300, display: "flex", flexDirection: "column", gap: 16 }}>
      <Line t="NE" size={170} />
      <Line t="OLDU" size={170} />
      <Line t="BANA?" size={170} band="#C8102E" />
    </div>
  </Base>
);

// ---- 2. set (kullanıcı 19 Kas: "aşırı yapay zekâ durmasın", gerçek LoL görseli hafif bulanık + maskot) ----
import { loadFont as loadTeko } from "@remotion/google-fonts/Teko";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";
const { fontFamily: TEKO } = loadTeko("normal", { weights: ["700"], subsets: ["latin", "latin-ext"] });
const { fontFamily: KANIT } = loadKanit("italic", { weights: ["900"], subsets: ["latin", "latin-ext"] });

const Splash: React.FC<{ src: string; blur?: number; bright?: number; pos?: string; children: React.ReactNode }> = ({ src, blur = 5, bright = 0.8, pos = "center", children }) => (
  <AbsoluteFill style={{ backgroundColor: "#060b18", overflow: "hidden" }}>
    <Img src={staticFile(src)} style={{ position: "absolute", inset: -40, width: "calc(100% + 80px)", height: "calc(100% + 80px)", objectFit: "cover", objectPosition: pos, filter: `blur(${blur}px) brightness(${bright}) saturate(1.1)` }} />
    {children}
  </AbsoluteFill>
);
const T: React.FC<{ t: string; size: number; font: string; color?: string; band?: string; style?: React.CSSProperties }> = ({ t, size, font, color = "#fff", band, style }) => (
  <div style={{ position: "relative", zIndex: 0, alignSelf: "flex-start", fontFamily: font, fontSize: size, lineHeight: 0.95, color, padding: band ? `${size * 0.06}px ${size * 0.16}px ${size * 0.02}px` : 0,
    textShadow: band ? "none" : "0 6px 0 rgba(0,0,0,0.6), 0 0 34px rgba(0,0,0,0.75)", ...style }}>
    {band && <div style={{ position: "absolute", inset: 0, background: band, transform: "skewX(-10deg)", zIndex: -1, boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }} />}
    {t}
  </div>
);

const LolLogo: React.FC<{ top?: number; left?: number; w?: number }> = ({ top = 70, left = 90, w = 330 }) => (
  <Img src={staticFile("logo/g_lol.png")} style={{ position: "absolute", top, left, width: w, filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.8))" }} />
);

// D: Orianna'nın Şanlı merdiveni (gerçek splash) — en alttaki Demir'den tepedeki Şampiyon'a tırmanış, maskot yukarıyı gösteriyor
export const KapakD: React.FC = () => (
  <Splash src="splash/Orianna_8.jpg" blur={2.5} bright={0.95} pos="30% 40%">
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(6,10,24,0.85) 0%, rgba(6,10,24,0.5) 38%, rgba(6,10,24,0) 62%)" }} />
    <LolLogo />
    <Emb id="challenger" w={250} style={{ position: "absolute", right: 520, top: 70, transform: "rotate(-4deg)" }} />
    <Emb id="iron" w={280} style={{ position: "absolute", right: 650, bottom: 110 }} />
    <svg style={{ position: "absolute", right: 560, top: 300 }} width={200} height={420} viewBox="0 0 200 420">
      <path d="M40 400 C 60 300, 150 260, 150 40" fill="none" stroke="#E2B44B" strokeWidth="14" strokeLinecap="round" strokeDasharray="2 30" />
      <path d="M118 70 L150 20 L182 70" fill="none" stroke="#E2B44B" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <Img src={staticFile("img/m_gosterme.png")} style={{ position: "absolute", right: -20, bottom: -30, width: 600, transform: "scaleX(-1)", filter: "drop-shadow(0 16px 30px rgba(0,0,0,0.7))" }} />
    <div style={{ position: "absolute", left: 90, top: 270, display: "flex", flexDirection: "column", gap: 4 }}>
      <T t="OCAK 2027" size={110} font={TEKO} color="#E2B44B" />
      <T t="HERKES" size={250} font={TEKO} />
      <T t="DEMİR IV'TEN" size={190} font={TEKO} band="#C8102E" />
    </div>
  </Splash>
);

// E: Şanlı Draven (gerçek splash) — "rozetin sıfırlanıyor": Şampiyon amblemi çarpılı, Demir IV'e iniyor, maskot şaşkın
export const KapakE: React.FC = () => (
  <Splash src="splash/Draven_68.jpg" blur={2.5} bright={0.95} pos="60% 20%">
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,6,4,0.88) 0%, rgba(10,6,4,0.55) 40%, rgba(10,6,4,0) 64%)" }} />
    <LolLogo top={60} />
    <Img src={staticFile("img/m_sasirma.png")} style={{ position: "absolute", right: 10, bottom: -40, width: 620, filter: "drop-shadow(0 16px 30px rgba(0,0,0,0.75))" }} />
    <div style={{ position: "absolute", left: 90, top: 230, display: "flex", flexDirection: "column", gap: 10 }}>
      <T t="ROZETİN" size={200} font={KANIT} />
      <T t="SIFIRLANIYOR" size={150} font={KANIT} band="#C8102E" />
      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 34 }}>
        <div style={{ position: "relative" }}>
          <Emb id="challenger" w={200} style={{ filter: "grayscale(0.4) brightness(0.8) drop-shadow(0 10px 18px rgba(0,0,0,0.7))" }} />
          <svg style={{ position: "absolute", inset: 0 }} width={200} height={200} viewBox="0 0 200 200"><path d="M30 40 L170 170 M170 40 L30 170" stroke="#FF3B3B" strokeWidth="18" strokeLinecap="round" /></svg>
        </div>
        <svg width={130} height={60} viewBox="0 0 130 60"><path d="M6 30H104M82 8l26 22-26 22" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <Emb id="iron" w={230} />
        <T t="DEMİR IV" size={96} font={KANIT} color="#d4d4d4" />
      </div>
    </div>
  </Splash>
);

// ---- Instagram hikâyesi (K-315): uzun videoyu duyurur, 1080x1920, yazılar y 260–1660 ----
const Hikaye: React.FC<{ img: string; ust: string; saat: string; baslik: string[]; lol?: boolean }> = ({ img, ust, saat, baslik, lol = true }) => (
  <AbsoluteFill style={{ backgroundColor: "#060b18", overflow: "hidden" }}>
    <Img src={staticFile(img)} style={{ position: "absolute", inset: -80, width: "calc(100% + 160px)", height: "calc(100% + 160px)", objectFit: "cover", filter: "blur(26px) brightness(0.55) saturate(1.2)" }} />
    <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      {lol && <Img src={staticFile("logo/g_lol.png")} style={{ width: 300, filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.8))" }} />}
      <T t={ust} size={120} font={TEKO} color="#E2B44B" style={{ alignSelf: "center" }} />
      <T t={saat} size={200} font={TEKO} band="#C8102E" style={{ alignSelf: "center" }} />
    </div>
    <div style={{ position: "absolute", top: 860, left: 60, right: 60, borderRadius: 28, overflow: "hidden", boxShadow: "0 30px 70px rgba(0,0,0,0.7)", border: "6px solid rgba(255,255,255,0.9)" }}>
      <Img src={staticFile(img)} style={{ width: "100%", display: "block" }} />
    </div>
    <div style={{ position: "absolute", top: 1430, left: 70, right: 70, textAlign: "center", fontFamily: TEKO, fontSize: 82, lineHeight: 1.0, color: "#fff", textShadow: "0 5px 0 rgba(0,0,0,0.6)" }}>
      {baslik.map((b, i) => <div key={i}>{b}</div>)}
    </div>
    <div style={{ position: "absolute", top: 1600, left: 0, right: 0, textAlign: "center", fontFamily: KANIT, fontSize: 52, color: "#E2B44B" }}>YOUTUBE · BAĞLANTI PROFİLDE</div>
  </AbsoluteFill>
);
export const HikayeEsporcu: React.FC = () => <Hikaye img="img/esporcu_kapak.jpg" ust="YENİ VİDEO BUGÜN" saat="20:00" baslik={["TÜRKİYE'DE E-SPORCU", "OLUNUR MU?"]} lol={false} />;
export const HikayeDemir: React.FC = () => <Hikaye img="img/demir_kapak.jpg" ust="YENİ VİDEO BUGÜN" saat="20:00" baslik={["LOL 2027'DE HERKES", "DEMİR IV'TEN BAŞLIYOR"]} />;
export const HikayePahali: React.FC = () => <Hikaye img="img/pahali_kapak.jpg" ust="YENİ VİDEO BUGÜN" saat="20:00" baslik={["OYUN PC'Sİ NEDEN", "BU KADAR PAHALI?"]} lol={false} />;
