import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

// Instagram carousel (1080x1350): Valorant 13.09 (27 Oct 2026) — new Duelist Hush, Warden buff, other changes. Facts: official patch notes.
// Images: Riot's own site (playvalorant.com patch notes + Hush agent page). Turkish ability names: Riot's tr-TR text. Sidecutterr look with a Valorant red accent,
// blurred Riot art behind white cards. Our hooded mascot appears small on the inner slides; never Motha's bulb.

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = { navy: "#0B1F3A", muted: "#4A5A72", gold: "#C8A04A", goldSoft: "#F3E6C4", card: "#FFFFFF", line: "#D6E0EE" };
const N = 5;

const Bg: React.FC<{ art: string; pos?: string }> = ({ art, pos = "50% 30%" }) => (
  <AbsoluteFill style={{ background: "#E3EDF9" }}>
    <Img src={staticFile(`img/${art}.png`)} style={{ position: "absolute", inset: -40, width: 1160, height: 1430, objectFit: "cover", objectPosition: pos, filter: "blur(8px) brightness(1.08) saturate(1.1)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(247,250,255,0.80) 0%, rgba(235,242,252,0.72) 100%)" }} />
  </AbsoluteFill>
);

const Pill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: "inline-block", padding: "10px 22px", borderRadius: 40, background: C.navy, color: C.goldSoft, fontFamily: SANS, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>{children}</div>
);

const Footer: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ position: "absolute", left: 64, right: 64, bottom: 44, display: "flex", justifyContent: "space-between", fontFamily: SANS, fontWeight: 800, fontSize: 26, color: C.navy, opacity: 0.75 }}>
    <span>@sidecutterrz</span>
    <span>{n} / {N}</span>
  </div>
);

// y = top edge; without y the mascot stands on the bottom of its box
const Mascot: React.FC<{ pose: string; x: number; y?: number; size: number; flip?: boolean }> = ({ pose, x, y, size, flip }) => (
  <Img src={staticFile(`maskot/${pose}.png`)} style={{ position: "absolute", left: x, ...(y === undefined ? { bottom: -20 } : { top: y }), width: size, height: size, scale: flip ? "-1 1" : undefined, filter: "drop-shadow(0 18px 24px rgba(11,31,58,0.30))" }} />
);

const Page: React.FC<{ art: string; pos?: string; n: number; tag: string; title: React.ReactNode; children: React.ReactNode }> = ({ art, pos, n, tag, title, children }) => (
  <AbsoluteFill style={{ fontFamily: SANS }}>
    <Bg art={art} pos={pos} />
    <div style={{ position: "absolute", left: 64, right: 64, top: 70, bottom: 120, display: "flex", flexDirection: "column" }}>
      <div>
        <Pill>{tag}</Pill>
        <div style={{ marginTop: 22, fontWeight: 900, fontSize: 74, lineHeight: 1.06, color: C.navy, letterSpacing: -1 }}>{title}</div>
      </div>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", paddingTop: 20 }}>{children}</div>
    </div>
    <Footer n={n} />
  </AbsoluteFill>
);

// one rule card: coloured edge, name, what it does
const Card: React.FC<{ name: string; color: string; text: React.ReactNode; w?: number }> = ({ name, color, text, w = 952 }) => (
  <div style={{ width: w, boxSizing: "border-box", padding: "26px 32px 28px 36px", borderRadius: 26, background: C.card, borderLeft: `12px solid ${color}`, boxShadow: "0 14px 34px rgba(11,31,58,0.14)", marginBottom: 22 }}>
    <div style={{ fontWeight: 900, fontSize: 44, color, letterSpacing: 0.5 }}>{name}</div>
    <div style={{ marginTop: 8, fontWeight: 600, fontSize: 36, lineHeight: 1.28, color: C.navy }}>{text}</div>
  </div>
);


const RED = "#FF4655";

const Yetenek: React.FC<{ icon: string; tus: string; name: string; text: string }> = ({ icon, tus, name, text }) => (
  <div style={{ display: "flex", gap: 22, alignItems: "center", padding: "18px 24px", borderRadius: 24, background: C.card, boxShadow: "0 14px 34px rgba(11,31,58,0.14)", marginBottom: 16 }}>
    <div style={{ width: 92, height: 92, borderRadius: 18, background: "#0F1923", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <Img src={staticFile(`img/${icon}.png`)} style={{ width: 70, height: 70, objectFit: "contain" }} />
    </div>
    <div>
      <div style={{ fontWeight: 900, fontSize: 36, color: RED }}>{name} <span style={{ fontSize: 24, color: C.muted, fontWeight: 800 }}>{tus}</span></div>
      <div style={{ fontWeight: 600, fontSize: 29, lineHeight: 1.25, color: C.navy }}>{text}</div>
    </div>
  </div>
);

const S1: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SANS, background: "#0F1923" }}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 62%, rgba(255,70,85,0.35) 0%, rgba(15,25,35,0) 60%)" }} />
    <Img src={staticFile("img/riot_hush.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1350, objectFit: "cover", objectPosition: "50% 40%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(15,25,35,0.85) 0%, rgba(15,25,35,0.25) 35%, rgba(15,25,35,0) 60%, rgba(15,25,35,0.6) 100%)" }} />
    <div style={{ position: "absolute", left: 64, right: 64, top: 74, textAlign: "center" }}>
      <div style={{ display: "inline-block", padding: "10px 24px", borderRadius: 40, background: RED, color: "#fff", fontWeight: 900, fontSize: 28, letterSpacing: 2 }}>VALORANT · YAMA 13.09</div>
      <div style={{ marginTop: 24, fontWeight: 900, fontSize: 96, lineHeight: 1.02, color: "#fff", letterSpacing: -1, textShadow: "0 6px 26px rgba(0,0,0,0.6)" }}>
        YENİ DÜELLOCU <span style={{ color: RED }}>HUSH</span>
      </div>
      <div style={{ marginTop: 14, fontWeight: 700, fontSize: 36, color: "#F3E6C4" }}>27 Ekim'den beri oyunda</div>
    </div>
    <div style={{ position: "absolute", right: 56, bottom: 48, padding: "12px 26px", borderRadius: 40, background: "rgba(255,255,255,0.92)", color: C.navy, fontWeight: 900, fontSize: 28 }}>KAYDIR →</div>
    <div style={{ position: "absolute", left: 56, bottom: 58, color: "#fff", fontWeight: 800, fontSize: 26, opacity: 0.85 }}>@sidecutterrz</div>
  </AbsoluteFill>
);

const S2: React.FC = () => (
  <Page art="riot_hush" pos="50% 30%" n={2} tag="HUSH · YETENEKLER" title={<>Etrafındaki her şeyi <span style={{ color: RED }}>havaya kaldırıyor</span></>}>
    <Yetenek icon="hush_passive" tus="PASİF" name="Telekinezi" text="Silahları ve Spike'ı uzaktan alır, şalterlerle uzaktan etkileşir." />
    <Yetenek icon="hush_ability2" tus="" name="Yerinden Et" text="Patlayınca oyuncuları merkeze çeker; bir yüzeye ya da oyuncuya çarpanı sersemletir. İki leşte bir yenilenir." />
    <Yetenek icon="hush_ability1" tus="" name="Flaş Parıltısı" text="Patlayınca ona bakanların gözünü alır." />
    <Yetenek icon="hush_grenade" tus="" name="Uçuş" text="Anında bir dayanak noktası kurar; havadaysan kısa süre asılı kalıp oraya fırlarsın." />
    <Yetenek icon="hush_ultimate" tus="ULTİ" name="Asılı Kal" text="Nişangâhla yönlendirilir, patlayınca alandaki herkesi havaya kaldırır." />
  </Page>
);

const S3: React.FC = () => (
  <Page art="riot_hush" pos="50% 40%" n={3} tag="SİLAH · WARDEN" title={<>Warden <span style={{ color: RED }}>güçlendi</span></>}>
    <Img src={staticFile("img/riot_warden.jpg")} style={{ width: 952, height: 520, objectFit: "cover", objectPosition: "50% 50%", borderRadius: 26, boxShadow: "0 18px 40px rgba(11,31,58,0.3)", marginBottom: 22 }} />
    <Card name="MERMİ SAPMASI" color={RED} text="2. mermi 0,25 → 0,2 · 3. mermi 0,6 → 0,5" />
    <Card name="GERİ TEPME" color="#3E4C63" text="İlk birkaç merminin dikey geri tepmesi daha yumuşak." />
  </Page>
);

const S4: React.FC = () => (
  <Page art="riot_hush" pos="40% 50%" n={4} tag="DİĞER DEĞİŞİKLİKLER" title={<>Clove biraz <span style={{ color: RED }}>yavaşladı</span></>}>
    <Card name="CLOVE · DİNÇLEŞTİRİCİ ÖZÜT" color="#8A4FD8" text="Verdiği ek hareket hızı %15 → %10." />
    <Card name="CLOVE · DAHA ÖLMEDİK" color="#8A4FD8" text="Ultiden sonra Clove'u öldüren, ulti puanı ve imza yetenek yenilemesi kazanır." />
    <Card name="JETT" color="#2E7BD6" text="Pasifi satın alma menüsünden kaldırıldı." />
    <Card name="REKABETÇİ" color="#B8862B" text="İlk Kan ödülünü almak zorlaştı. Hush yeni olduğu için performans puanı birkaç gün dalgalanabilir." />
  </Page>
);

const S5: React.FC = () => (
  <Page art="riot_hush" n={5} tag="SIRA SİZDE" title={<>Hush'ı <span style={{ color: RED }}>deneyecek misin?</span></>}>
    <Img src={staticFile("img/riot_hush.png")} style={{ position: "absolute", left: 0, top: 20, width: 952, height: 535, objectFit: "cover", borderRadius: 28, boxShadow: "0 18px 40px rgba(11,31,58,0.3)" }} />
    <div style={{ position: "absolute", left: 0, bottom: 40, display: "inline-block", padding: "18px 34px", borderRadius: 30, background: C.navy, color: C.goldSoft, fontWeight: 900, fontSize: 40 }}>💬 Yorumlara yaz</div>
    <Mascot pose="sc_gosterme" x={640} size={400} />
  </Page>
);

export const SLIDES = [S1, S2, S3, S4, S5];
