import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

// Instagram carousel (1080x1350): ARAM: Şamata "Şöhrete Giden Yol" + the new True Damage skins, patch 26.21.
// Facts only from Riot's Turkish patch notes (notlar/kaynaklar.md). Sidecutterr look: light, LoL gold + navy,
// blurred Riot art behind white cards. Our hooded mascot appears small on the inner slides; never Motha's bulb.

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = { navy: "#0B1F3A", muted: "#4A5A72", gold: "#C8A04A", goldSoft: "#F3E6C4", card: "#FFFFFF", line: "#D6E0EE" };
const N = 6;

const Bg: React.FC<{ art: string; pos?: string }> = ({ art, pos = "50% 30%" }) => (
  <AbsoluteFill style={{ background: "#E3EDF9" }}>
    <Img src={staticFile(`img/${art}_splash.jpg`)} style={{ position: "absolute", inset: -40, width: 1160, height: 1430, objectFit: "cover", objectPosition: pos, filter: "blur(8px) brightness(1.08) saturate(1.1)" }} />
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

const S1: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SANS, background: "#120B1E" }}>
    <Img src={staticFile("kapak_ham.png")} style={{ position: "absolute", inset: 0, width: 1080, height: 1350, objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,6,20,0.80) 0%, rgba(10,6,20,0.35) 38%, rgba(10,6,20,0) 55%, rgba(10,6,20,0) 82%, rgba(10,6,20,0.55) 100%)" }} />
    <div style={{ position: "absolute", left: 64, right: 64, top: 74, textAlign: "center" }}>
      <div style={{ display: "inline-block", padding: "10px 24px", borderRadius: 40, background: C.gold, color: C.navy, fontWeight: 900, fontSize: 28, letterSpacing: 2 }}>26.21 · ARAM: ŞAMATA</div>
      <div style={{ marginTop: 24, fontWeight: 900, fontSize: 92, lineHeight: 1.02, color: "#fff", letterSpacing: -1, textShadow: "0 6px 26px rgba(0,0,0,0.6)" }}>
        ŞAMATA'DA HER OYUN <span style={{ color: "#FFD45A" }}>BİR KONSER</span>
      </div>
      <div style={{ marginTop: 18, fontWeight: 700, fontSize: 36, color: "#F3E6C4", textShadow: "0 4px 18px rgba(0,0,0,0.7)" }}>Şöhrete Giden Yol + yeni True Damage kostümleri</div>
    </div>
    <div style={{ position: "absolute", right: 56, bottom: 48, padding: "12px 26px", borderRadius: 40, background: "rgba(255,255,255,0.92)", color: C.navy, fontWeight: 900, fontSize: 28 }}>KAYDIR →</div>
    <div style={{ position: "absolute", left: 56, bottom: 58, color: "#fff", fontWeight: 800, fontSize: 26, opacity: 0.85 }}>@sidecutterrz</div>
  </AbsoluteFill>
);

const S2: React.FC = () => (
  <Page art="Akali_103" n={2} tag="ŞÖHRETE GİDEN YOL" title={<>Her oyuna bir <span style={{ color: C.gold }}>Assolist</span></>}>
    <div style={{ fontWeight: 600, fontSize: 33, lineHeight: 1.3, color: C.muted, marginBottom: 24, width: 940 }}>Her Şamata oyununda bir grup sahneye çıkıyor ve o oyunun kuralını değiştiriyor. Siz savaşırken grubun müziği çalıyor.</div>
    <Card name="K/DA" color="#C2408E" text="4 K/DA Kartı topla, fazladan bir eklenti kazan." />
    <Card name="TRUE DAMAGE" color="#B8862B" text="Rakip alt etmek ve kule yıkmak takıma nitelik örsü kazandırabilir." />
    <Card name="PENTAKILL" color="#3E4C63" text="Oyunun başında ve 18. seviyede bir yeteneğin güçlenir." />
    <Card name="HEARTSTEEL" color="#2F7BE5" text="Eklentiler onları daha güçlü yapan eşsiz etkilerle gelebilir." />
  </Page>
);

const S3: React.FC = () => (
  <Page art="Ekko_59" n={3} tag="ŞÖHRETE GİDEN YOL" title={<>Sahnede <span style={{ color: C.gold }}>kimler var?</span></>}>
    <Card name="UZAYIN RİTMİ" color="#8A4FD8" text="Disko topunun altında dans et, herkese altın kazandır." w={660} />
    <Card name="TATLI PASTANE" color="#E0648A" text="Can yadigârları özellikle güçleniyor." w={660} />
    <Card name="GRUP VIZVIZ" color="#D9A21B" text="Bal küplerini topla, haritada uçuşan arılardan kaç." w={660} />
    <Card name="KOMUT SATIRI" color="#21A866" text="Her seçimde bir eklentini bir üst aşamaya yenile." w={660} />
    <Mascot pose="sc_gosterme" x={636} size={400} flip />
  </Page>
);

const S4: React.FC = () => (
  <Page art="Qiyana_51" n={4} tag="YENİ EKLENTİLER" title={<><span style={{ color: C.gold }}>35</span> yeni eklenti geldi</>}>
    <Card name="JINX'LENDİN" color="#2F7BE5" text="Bir rokete atla, roketi rakiplerin üstüne sür." w={660} />
    <Card name="ÖLÜM DANSI" color="#3E4C63" text="5 saniye ölümsüz ol. Ama bu sürede kimseyi alt edemezsen yeraltı dünyasına sürüklenirsin." w={660} />
    <Card name="ZATTIRI ZORT" color="#B8862B" text="Rakipleri geri savuran, hasar veren bir boru saldırısı." w={660} />
    <Card name="ARILAR!!!" color="#D9A21B" text="Yeteneklerin ara sıra patlayıcı bir arı kovanı fırlatır." w={660} />
    <div style={{ marginTop: 6, fontWeight: 800, fontSize: 32, color: C.navy }}>13 eklenti de veda etti.</div>
    <Mascot pose="sc_gulme" x={636} size={400} />
  </Page>
);

const S5: React.FC = () => (
  <Page art="Senna_81" n={5} tag="ŞÖHRETE GİDEN YOL" title={<>Çaylaktan <span style={{ color: C.gold }}>süperstara</span></>}>
    <Card name="GÖREVLER" color="#C2408E" text="K/DA, Pentakill ve diğer grupların üyeleri sana görev veriyor." w={660} />
    <Card name="ÖDÜLLER" color="#B8862B" text="Eklenti, ifade, turuncu öz ve daha fazlası." w={660} />
    <Card name="SÜPERSTAR DERECESİ" color="#2F7BE5" text="Yükseldikçe yeni gruplar ve yeni görevler açılıyor." w={660} />
    <Card name="DİKKAT" color="#E0464C" text="Kasap Köprüsü ve Koeshin Geçidi bu yama Şamata'da yok. Sonraki yamada geri dönüyor." w={660} />
    <Mascot pose="sc_sasirma" x={636} size={400} />
  </Page>
);

const SKINS: [string, string][] = [
  ["Ekko_59", "Prestij Ekko"],
  ["Akali_103", "Akali"],
  ["Qiyana_51", "Qiyana"],
  ["Senna_81", "Senna"],
  ["Yasuo_97", "Yasuo"],
];

const S6: React.FC = () => (
  <Page art="Yasuo_97" n={6} tag="YENİ KOSTÜMLER" title={<>True Damage<br /><span style={{ color: C.gold }}>Know My Name</span></>}>
    <div style={{ fontWeight: 600, fontSize: 33, color: C.muted, marginBottom: 22 }}>21 Ekim'den beri mağazada.</div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 22, width: 952 }}>
      {SKINS.map(([img, name]) => (
        <div key={img} style={{ width: 296, borderRadius: 22, overflow: "hidden", background: C.card, boxShadow: "0 14px 34px rgba(11,31,58,0.16)" }}>
          <Img src={staticFile(`img/${img}_load.jpg`)} style={{ width: 296, height: 300, objectFit: "cover", objectPosition: "50% 18%", display: "block" }} />
          <div style={{ padding: "12px 0 14px", textAlign: "center", fontWeight: 900, fontSize: 32, color: C.navy }}>{name}</div>
        </div>
      ))}
      <div style={{ width: 296, height: 362, borderRadius: 22, background: C.navy, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", paddingBottom: 26, boxSizing: "border-box", position: "relative" }}>
        <Mascot pose="sc_selam" x={18} y={-10} size={260} />
        <div style={{ fontWeight: 900, fontSize: 30, color: C.goldSoft, textAlign: "center", lineHeight: 1.15 }}>Hangisini<br />alırsın?</div>
      </div>
    </div>
  </Page>
);

export const SLIDES = [S1, S2, S3, S4, S5, S6];
