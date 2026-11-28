import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

// Instagram carousel (1080x1350): Valorant "Tek bilet" — VCT 2027 Türkiye Kickoff qualifier is the only door to EMEA for non-partner Turkish teams.
// Facts: _sistem/bilgi/Konular/Valorant 2026.md (Riot valorantesports.com + VLR). Images: cover scene = ChatGPT (chatgpt.com), agents = playvalorant.com agent pages,
// team logos = Liquipedia commons (Kanal/varliklar/takim_logolari/KAYNAK.md). Dark Valorant look: navy + red, crisp official agent art on the right, off-white cards.
// Our hooded mascot only on the cover scene and the last slide; never Motha's bulb. No source/site names on the slides.

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = { bg: "#1C252E", navy: "#0F1923", red: "#FF4655", white: "#ECE8E1", muted: "#5B6573", card: "#F4F1EC", gold: "#E9C46A", green: "#2BB673" };
const N = 7;

const Footer: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ position: "absolute", left: 64, right: 64, bottom: 44, display: "flex", justifyContent: "space-between", fontFamily: SANS, fontWeight: 800, fontSize: 26, color: C.white, opacity: 0.8 }}>
    <span>@sidecutterrz</span>
    <span>{n} / {N}</span>
  </div>
);

const Pill: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg = C.red }) => (
  <div style={{ display: "inline-block", padding: "10px 22px", borderRadius: 6, background: bg, color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>{children}</div>
);

// navy page with a crisp official agent portrait on the right, fading into the navy on the left
const Page: React.FC<{ agent: string; n: number; tag: string; title: React.ReactNode; agentX?: number; children: React.ReactNode }> = ({ agent, n, tag, title, agentX = 300, children }) => (
  <AbsoluteFill style={{ fontFamily: SANS, background: C.bg }}>
    <Img src={staticFile(`riot/${agent}.jpg`)} style={{ position: "absolute", left: agentX, top: 0, width: 1524, height: 1350, objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(28,37,46,1) 0%, rgba(28,37,46,0.92) 45%, rgba(28,37,46,0.35) 75%, rgba(28,37,46,0.1) 100%)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(15,25,35,0.55) 0%, rgba(15,25,35,0) 30%, rgba(15,25,35,0) 75%, rgba(15,25,35,0.7) 100%)" }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 14, height: 1350, background: C.red }} />
    <div style={{ position: "absolute", left: 64, right: 64, top: 70, bottom: 120, display: "flex", flexDirection: "column" }}>
      <div>
        <Pill>{tag}</Pill>
        <div style={{ marginTop: 24, fontWeight: 900, fontSize: 70, lineHeight: 1.08, color: C.white, letterSpacing: -1, textShadow: "0 4px 18px rgba(0,0,0,0.45)" }}>{title}</div>
      </div>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", paddingTop: 16 }}>{children}</div>
    </div>
    <Footer n={n} />
  </AbsoluteFill>
);

const Card: React.FC<{ name: React.ReactNode; color?: string; text: React.ReactNode; w?: number; mb?: number }> = ({ name, color = C.red, text, w = 760, mb = 20 }) => (
  <div style={{ width: w, boxSizing: "border-box", padding: "24px 30px 26px 32px", borderRadius: 10, background: C.card, borderLeft: `12px solid ${color}`, boxShadow: "0 14px 34px rgba(0,0,0,0.35)", marginBottom: mb }}>
    <div style={{ fontWeight: 900, fontSize: 36, color, letterSpacing: 0.5 }}>{name}</div>
    <div style={{ marginTop: 6, fontWeight: 600, fontSize: 32, lineHeight: 1.28, color: C.navy }}>{text}</div>
  </div>
);

const Logo: React.FC<{ file: string; size: number; h?: number }> = ({ file, size, h }) => (
  <Img src={staticFile(`logo/${file}`)} style={{ width: size, height: h ?? size, objectFit: "contain" }} />
);

// ---------- 1 · cover ----------
const S1: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SANS, background: C.navy }}>
    <Img src={staticFile("img/kapak_sahne.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1350, objectFit: "cover", objectPosition: "50% 50%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(15,25,35,0.88) 0%, rgba(15,25,35,0.45) 26%, rgba(15,25,35,0) 45%, rgba(15,25,35,0) 68%, rgba(15,25,35,0.85) 100%)" }} />
    <div style={{ position: "absolute", left: 64, right: 64, top: 70, textAlign: "center" }}>
      <Pill>VALORANT · VCT 2027</Pill>
      <div style={{ marginTop: 40, fontWeight: 900, fontSize: 132, lineHeight: 1, color: "#fff", letterSpacing: -3, textShadow: "0 6px 26px rgba(0,0,0,0.6)" }}>
        TEK <span style={{ color: C.red }}>BİLET</span>
      </div>
      <div style={{ marginTop: 14, fontWeight: 800, fontSize: 36, lineHeight: 1.2, color: C.white, textShadow: "0 3px 14px rgba(0,0,0,0.7)" }}>
        Türk takımları için EMEA'ya tek kapı kaldı
      </div>
    </div>
    <div style={{ position: "absolute", left: 56, width: 720, boxSizing: "border-box", bottom: 118, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 26px", borderRadius: 12, background: "rgba(15,25,35,0.8)", border: "2px solid rgba(255,70,85,0.6)" }}>
      <span style={{ fontWeight: 900, fontSize: 26, lineHeight: 1.1, color: C.white, letterSpacing: 1 }}>KİM<br />ALACAK?</span>
      <Logo file="ef.png" size={120} h={72} />
      <Logo file="fireflux.png" size={120} h={72} />
      <Logo file="misa.png" size={80} h={72} />
      <Logo file="reborn_koyu.png" size={80} h={72} />
    </div>
    <div style={{ position: "absolute", right: 56, bottom: 40, padding: "10px 24px", borderRadius: 6, background: C.red, color: "#fff", fontWeight: 900, fontSize: 28 }}>KAYDIR →</div>
    <div style={{ position: "absolute", left: 56, bottom: 50, color: "#fff", fontWeight: 800, fontSize: 26, opacity: 0.85 }}>@sidecutterrz</div>
  </AbsoluteFill>
);

// ---------- 2 · what changed ----------
const S2: React.FC = () => (
  <Page agent="omen" n={2} tag="NE DEĞİŞTİ?" title={<>Challengers'tan<br />yükselme <span style={{ color: C.red }}>bitti</span></>}>
    <Card name="ESKİ YOL" color={C.muted} text="Challengers'ta kazan, Ascension'dan yüksel. Böylece EMEA'ya 2 takım çıkıyordu." />
    <Card name="2027'DE" text="Partner olmayan bir takım için tek yol var: Kickoff elemeleri." />
    <Card name="TÜRKİYE'NİN PAYI" color={C.gold} text={<>EMEA Kickoff'ta 12 takım: 8 partner, 2 Avrupa, 1 MENA ve <b style={{ color: C.red }}>1 Türkiye</b>.</>} />
  </Page>
);

// ---------- 3 · FUT & BBL direct ----------
const Garanti: React.FC<{ file: string; name: string; w: number; h: number }> = ({ file, name, w, h }) => (
  <div style={{ width: 360, height: 300, boxSizing: "border-box", borderRadius: 10, background: C.card, boxShadow: "0 14px 34px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, borderTop: `10px solid ${C.green}` }}>
    <Logo file={file} size={w} h={h} />
    <div style={{ fontWeight: 900, fontSize: 32, color: C.navy }}>{name}</div>
  </div>
);

const Kucuk: React.FC<{ file: string; ok: boolean }> = ({ file, ok }) => (
  <div style={{ position: "relative", width: 170, height: 120, borderRadius: 10, background: "rgba(15,25,35,0.85)", border: `2px solid ${ok ? C.green : C.red}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Logo file={file} size={120} h={76} />
    <div style={{ position: "absolute", right: -12, top: -14, width: 40, height: 40, borderRadius: 20, background: ok ? C.green : C.red, color: "#fff", fontWeight: 900, fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center" }}>{ok ? "✓" : "?"}</div>
  </div>
);

const S3: React.FC = () => (
  <Page agent="phoenix" n={3} tag="PARTNER TAKIMLAR" title={<>FUT ve BBL<br /><span style={{ color: C.red }}>elemeye girmiyor</span></>}>
    <div style={{ display: "flex", gap: 32, marginBottom: 26 }}>
      <Garanti file="fut.png" name="FUT Esports" w={150} h={170} />
      <Garanti file="bbl.png" name="BBL Esports" w={200} h={170} />
    </div>
    <Card name="DOĞRUDAN KICKOFF" color={C.green} text="İkisi de 2027'nin partner takımı. Kickoff'a elemesiz giriyorlar." />
    <div style={{ marginTop: 6, fontWeight: 700, fontSize: 30, color: C.white, lineHeight: 1.3 }}>2026'da VCT EMEA'da en az 4 Türk takımı vardı:</div>
    <div style={{ display: "flex", gap: 26, marginTop: 22 }}>
      <Kucuk file="fut_koyu.png" ok />
      <Kucuk file="bbl_koyu.png" ok />
      <Kucuk file="ef.png" ok={false} />
      <Kucuk file="fireflux.png" ok={false} />
    </div>
  </Page>
);

// ---------- 4 · calendar ----------
const Adim: React.FC<{ date: React.ReactNode; head: string; text: string; color?: string; big?: boolean }> = ({ date, head, text, color = C.red, big }) => (
  <div style={{ display: "flex", width: 820, marginBottom: 16, borderRadius: 10, overflow: "hidden", boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }}>
    <div style={{ width: 210, flexShrink: 0, background: color, color: "#fff", fontWeight: 900, fontSize: big ? 30 : 28, lineHeight: 1.15, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "14px 10px" }}>{date}</div>
    <div style={{ flex: 1, background: C.card, padding: "16px 24px" }}>
      <div style={{ fontWeight: 900, fontSize: 30, color: C.navy }}>{head}</div>
      <div style={{ marginTop: 4, fontWeight: 600, fontSize: 27, lineHeight: 1.25, color: C.navy }}>{text}</div>
    </div>
  </div>
);

const S4: React.FC = () => (
  <Page agent="sage" n={4} tag="TAKVİM" title={<>Bilete giden <span style={{ color: C.red }}>yol</span></>}>
    <Adim date="10–13 KASIM" head="Eleme 1" text="Bo3, kaybeden elenir. İlk 2 takım playoff'a." />
    <Adim date="18–21 KASIM" head="Eleme 2" text="Aynı düzen. İlk 2 takım daha playoff'a." />
    <Adim date="+4 DAVETLİ" color={C.muted} head="Davetli takımlar" text="2026 performansına göre seçilecek, isimler açıklanmadı." />
    <Adim date={<>25 KASIM –<br />6 ARALIK</>} color={C.navy} head="8 takımlık playoff" text="Büyük final Bo5." />
    <Adim date="ŞAMPİYON" color={C.gold} big head="Sadece 1 takım" text="EMEA Kickoff'a gider, 100 bin $ destek alır." />
  </Page>
);

// ---------- 5 · likely teams ----------
const Aday: React.FC<{ file: string; name: string; text: string; lw: number; lh: number }> = ({ file, name, text, lw, lh }) => (
  <div style={{ width: 460, height: 340, boxSizing: "border-box", padding: "22px 24px", borderRadius: 10, background: C.card, boxShadow: "0 14px 34px rgba(0,0,0,0.35)", borderTop: `10px solid ${C.red}`, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
    <div style={{ height: 120, display: "flex", alignItems: "center" }}><Logo file={file} size={lw} h={lh} /></div>
    <div style={{ marginTop: 10, fontWeight: 900, fontSize: 34, color: C.navy }}>{name}</div>
    <div style={{ marginTop: 6, fontWeight: 600, fontSize: 26, lineHeight: 1.25, color: C.navy }}>{text}</div>
  </div>
);

const S5: React.FC = () => (
  <Page agent="jett" n={5} tag="MUHTEMEL ADAYLAR" title={<>Kimler <span style={{ color: C.red }}>kapışabilir?</span></>}>
    <div style={{ display: "grid", gridTemplateColumns: "460px 460px", gap: 26 }}>
      <Aday file="ef.png" name="Eternal Fire" text="Partnerlik başvurusu reddedildi. Kadroda 2 aktif oyuncu kaldı." lw={200} lh={110} />
      <Aday file="fireflux.png" name="Fire Flux" text="2026'da VCT EMEA'daydı. Kadroda 2 aktif oyuncu kaldı." lw={220} lh={100} />
      <Aday file="misa.png" name="Misa Esports" text="2026 Challengers Türkiye Kickoff şampiyonu." lw={120} lh={115} />
      <Aday file="reborn.png" name="REBORN" text="2026 Challengers Türkiye Stage 2 şampiyonu." lw={115} lh={115} />
    </div>
    <div style={{ marginTop: 26, padding: "16px 22px", borderRadius: 10, background: "rgba(255,70,85,0.16)", border: `2px solid ${C.red}`, fontWeight: 700, fontSize: 28, lineHeight: 1.3, color: C.white, width: 946, boxSizing: "border-box" }}>
      Katılımlar henüz resmî değil. Eleme 1 kaydı 7 Kasım'da kapanıyor.
    </div>
  </Page>
);

// ---------- 6 · "2 players left" ----------
const Kadro: React.FC<{ file: string; name: string; players: string[]; lw: number; lh: number }> = ({ file, name, players, lw, lh }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 26, width: 820, boxSizing: "border-box", padding: "22px 28px", borderRadius: 10, background: C.card, boxShadow: "0 14px 34px rgba(0,0,0,0.35)", marginBottom: 20 }}>
    <div style={{ width: 180, display: "flex", justifyContent: "center" }}><Logo file={file} size={lw} h={lh} /></div>
    <div style={{ flex: 1 }}>
      <div style={{ fontWeight: 900, fontSize: 34, color: C.navy }}>{name}</div>
      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} style={{ flex: i < players.length ? 1.6 : 1, height: 58, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 21, background: i < players.length ? C.navy : "transparent", color: i < players.length ? "#fff" : C.red, border: i < players.length ? "none" : `3px dashed ${C.red}` }}>
            {i < players.length ? players[i] : "?"}
          </div>
        ))}
      </div>
    </div>
  </div>
);

const S6: React.FC = () => (
  <Page agent="omen" agentX={340} n={6} tag="KADRO YARIŞI" title={<>5 kişilik kadroda<br /><span style={{ color: C.red }}>2 oyuncu kaldı</span></>}>
    <Kadro file="ef.png" name="Eternal Fire" players={["Favian", "echo"]} lw={170} lh={95} />
    <Kadro file="fireflux.png" name="Fire Flux" players={["hezacoil", "Kachoww"]} lw={175} lh={80} />
    <Card w={820} name="KURAL" color={C.gold} text="5 kişilik ana kadroda en az 3 oyuncu Türkiye'de yaşamalı." />
    <Card w={820} name="İLK MAÇLAR" text="Eleme 1, 10 Kasım'da başlıyor. Kadroyu kim önce kuracak?" mb={0} />
  </Page>
);

// ---------- 7 · question ----------
const S7: React.FC = () => (
  <Page agent="reyna" agentX={240} n={7} tag="SIRA SİZDE" title={<>Sizce bileti<br /><span style={{ color: C.red }}>kim alır?</span></>}>
    <div style={{ display: "grid", gridTemplateColumns: "300px 300px", gap: 22, marginTop: -40 }}>
      {[["ef.png", 190, 95, "Eternal Fire"], ["fireflux.png", 200, 80, "Fire Flux"], ["misa.png", 110, 95, "Misa Esports"], ["reborn_koyu.png", 100, 95, "REBORN"]].map(([f, w, h, name]) => (
        <div key={f as string} style={{ height: 190, borderRadius: 10, background: "rgba(15,25,35,0.85)", border: `2px solid rgba(236,232,225,0.25)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
          <div style={{ height: 100, display: "flex", alignItems: "center" }}><Logo file={f as string} size={w as number} h={h as number} /></div>
          <div style={{ fontWeight: 800, fontSize: 24, color: C.white }}>{name}</div>
        </div>
      ))}
    </div>
    <div style={{ marginTop: 30, fontWeight: 700, fontSize: 32, color: C.white, lineHeight: 1.3, width: 640 }}>Başka bir takım mı?<br />Yorumlara yaz.</div>
    <div style={{ marginTop: 26, display: "inline-block", alignSelf: "flex-start", padding: "16px 30px", borderRadius: 8, background: C.red, color: "#fff", fontWeight: 900, fontSize: 34 }}>Takip et · @sidecutterrz</div>
    <Img src={staticFile("maskot/sc_gosterme.png")} style={{ position: "absolute", right: -60, bottom: -40, width: 420, height: 420, scale: "-1 1", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.5))" }} />
  </Page>
);

export const SLIDES = [S1, S2, S3, S4, S5, S6, S7];
