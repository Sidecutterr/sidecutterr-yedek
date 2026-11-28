// Bölüm 5–8: lig bugün, CS ve bahis, hype, Valorant.
import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COND, Flag, SANS, clamp, fadeIn, sp } from "./kit2";
import { Bars, Big, D, Glass, Head, Label, LogoPop, Masc, Photo, Pill, Pro, Quote, Road, useLocal } from "./ui";

import CLIPDIMS from "../public/clipdims.json";

type B = React.FC<{ s: number }>;
// G18: klip kendi oranında, kesilmeden (16:9 klip tam ekran = kesim yok)
const clipFit = (n: keyof typeof CLIPDIMS) => (Math.abs(CLIPDIMS[n][0] / CLIPDIMS[n][1] - 16 / 9) < 0.01 ? "cover" : "contain");

const Reddit: React.FC<{ text: string; a: number; x: number; y: number; w: number }> = ({ text, a, x, y, w }) => (
  <Glass x={x} y={y} w={w} h={0} at={a} accent="#FF4500" style={{ height: "auto", padding: "26px 40px" }}>
    <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 32, color: "#FF7A45" }}>REDDIT · BİR KULLANICI</div>
    <div style={{ marginTop: 10, fontFamily: SANS, fontWeight: 800, fontSize: 42, color: D.text, lineHeight: 1.25 }}>{text}</div>
  </Glass>
);

// 5 · Lig bugün
export const L1: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={86} y={60} words={[{ t: "2026", a: r([62, "2026'da"]), hi: D.red }, { t: "TÜRKİYE LİGİ", a: r([62, "Türkiye"]) }]} />
      <Label text="FUTBOL KULÜBÜ: 0" a={r([62, "kalmadı"])} x={0} y={180} w={1920} center size={52} color={D.gold} weight={900} />
      <LogoPop id="supermassive" plate a={r([63, "Papara"])} x={160} y={300} size={220} cross={r([63, "hiç"])} />
      <Label text="SUPERMASSIVE" a={r([63, "Papara"])} x={140} y={530} w={260} center size={28} color={D.text} weight={900} />
      <Label text="ULF" a={r([63, "ULF"])} x={440} y={530} w={260} center size={28} color={D.text} weight={900} />
      <Label text="MISA" a={r([64, "Misa"])} x={740} y={530} w={260} center size={28} color={D.text} weight={900} />
      <LogoPop id="ulf" plate a={r([63, "ULF"])} x={460} y={300} size={220} cross={r([63, "hiç"]) + 5} />
      <LogoPop id="misa" a={r([64, "Misa"])} x={760} y={300} size={220} cross={r([64, "kapattı"])} />
      <Label text="Misa: Bahar şampiyonu, 2 hafta sonra kapandı" a={r([64, "hafta"])} x={120} y={610} w={900} center size={36} color={D.text} weight={800} />
      <Glass x={1120} y={280} w={640} h={560} at={r([65])} accent={D.gold}>
        <LogoPop id="bushido" a={r([65, "Bushido"])} x={235} y={25} size={170} />
        <Label text="BUSHIDO WILDCATS" a={r([65, "Bushido"])} x={0} y={200} w={640} center size={42} color={D.text} weight={900} />
        <Label text="2026 YAZ ŞAMPİYONU" a={r([65, "Yaz"])} x={0} y={270} w={640} center size={50} color={D.gold} weight={900} />
        <Label text="İstanbul Wildcats + HolyPhoenix + Jahrein" a={r([66, "HolyPhoenix"])} x={30} y={350} w={580} center size={38} color={D.text} weight={800} />
        <Pill text="YAYINCI ORTAKLIĞI" a={r([67, "yayıncı"])} x={150} y={460} size={42} bg={D.purple} />
      </Glass>
    </AbsoluteFill>
  );
};

export const L2: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: interpolate(f, [r([68, "2026"]) - 12, r([68, "2026"])], [440, 50], clamp), textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.2, textShadow: "0 2px 12px rgba(0,0,0,0.95)",
        color: f < r([68, "2026"]) - 12 ? D.text : D.muted, scale: `${interpolate(f, [r([68, "2026"]) - 12, r([68, "2026"])], [2, 1], clamp)}`, opacity: fadeIn(f, r([68]) + 4, 10) }}>Avrupa espor basınının hesabı</div>
      <Head size={58} y={110} words={[{ t: "AYDA EN AZ", a: r([68, "ayda"]) }, { t: "1.500 €", a: r([68, "1.500"]), hi: D.red }, { t: "ÖDEYEBİLEN TAKIM", a: r([68, "ödeyebilen"]) }]} />
      <Glass x={160} y={220} w={760} h={500} at={r([68, "2026"])} accent={D.red}>
        <Label text="TÜRKİYE LİGİ" a={r([68, "Türkiye"])} x={0} y={40} w={760} center size={50} color={D.gold} weight={900} />
        <Label text="KIŞ 2026" a={r([68, "2026"])} x={60} y={130} w={300} center size={36} color={D.muted} weight={900} />
        <Big from={0} to={2} a={r([68, "takım"])} x={60} y={190} w={300} size={160} color={D.blue} />
        <Label text="YAZ 2026" a={r([69, "sıfıra"])} x={400} y={130} w={300} center size={36} color={D.muted} weight={900} />
        <Big from={2} to={0} a={r([69, "sıfıra"])} x={400} y={190} w={300} size={160} color={D.red} />
      </Glass>
      <Glass x={1000} y={220} w={760} h={680} at={r([71, "2023'te"])} accent={D.blue}>
        <Label text="AVRUPA'NIN BÖLGESEL LİGLERİ" a={r([71, "2023'te"])} x={0} y={40} w={760} center size={40} color={D.gold} weight={900} />
        <Bars x={80} y={200} w={600} h={330} max={65} items={[
          { label: "2023", v: 60, a: r([71, "60"]), txt: "~60", c: D.blue },
          { label: "2026", v: 18, a: r([71, "18'e"]), txt: "18", c: D.red },
        ]} />
      </Glass>
    </AbsoluteFill>
  );
};

export const L3: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Glass x={160} y={160} w={760} h={560} at={r([72])} accent={D.blue}>
        <LogoPop id="schalke" plate a={r([72, "Schalke"])} x={270} y={40} size={220} />
        <Label text="Futbol takımı küme düştü →" a={r([72, "küme"])} x={0} y={300} w={760} center size={40} color={D.text} weight={800} />
        <Big from={0} to={265} a={r([72, "26,5"])} x={0} y={370} w={760} size={130} fmt={(n) => `${(n / 10).toLocaleString("tr-TR")} M €`} />
      </Glass>
      <Glass x={1000} y={160} w={760} h={560} at={r([73])} accent={D.red}>
        <LogoPop id="barca" a={r([73, "Barcelona"])} x={270} y={40} size={220} cross={r([73, "çıktığını"])} />
        <Label text="Valorant'ta büyük lige seçilmedi" a={r([73, "Valorant'ta"])} x={0} y={300} w={760} center size={40} color={D.text} weight={800} />
        <Label text="20 EKİM 2026" a={r([73, "Ekim"])} x={0} y={380} w={760} center size={52} color={D.red} weight={900} />
        <Label text="LoL'DEN ÇIKTI" a={r([73, "LoL'den"])} x={0} y={450} w={760} center size={52} color={D.red} weight={900} />
      </Glass>
      <Head size={64} y={800} words={[{ t: "SAHNE", a: r([74, "sahne"]), hi: D.gold }, { t: "VE", a: r([74, "ve"]) }, { t: "GELİR", a: r([74, "gelir"]), hi: D.green }, { t: "VAR MI?", a: r([74, "var"]) }]} />
    </AbsoluteFill>
  );
};

// 6 · CS ve bahis
export const S1: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="g_cs2" a={r([75, "CS"])} x={1300} y={50} size={320} h={120} plate="dark" />
      <Head size={86} y={60} words={[{ t: "CS", a: r([75, "CS"]), hi: D.blue }, { t: "TARAFI", a: r([75, "tarafına"]) }]} />
      <Glass x={160} y={210} w={1600} h={330} at={r([76])} accent="#FF6A00">
        <LogoPop id="ef" a={r([76, "Eternal"])} x={50} y={50} size={230} />
        <Label text="ETERNAL FIRE · 2021" a={r([76, "2021'de"])} x={330} y={60} size={60} color={D.gold} weight={900} />
        <Label text="XANTARES ve woxic'li kadrosuyla Türk CS'nin en bilinen takımı" a={r([76, "XANTARES"])} x={330} y={160} w={1200} size={42} color={D.text} weight={800} />
      </Glass>
      <Quote text="Öncelik: iyi finanse edilmiş bir Türk ligi. Espor bir gün futbolu geçecek." who="Furkan Güven · Eternal Fire · 2024" a={r([77, "röportajında"])} x={160} y={600} w={1600} size={48} accent="#FF6A00" />
    </AbsoluteFill>
  );
};

export const S2: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const move = interpolate(f, [r([79, "Aurora'ya"]), r([79, "Aurora'ya"]) + 30], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Label text="5 NİSAN 2025" a={r([79])} x={0} y={70} w={1920} center size={60} color={D.text} weight={900} />
      <LogoPop id="ef" a={r([79]) + 4} x={240} y={220} size={300} />
      <LogoPop id="aurora" a={r([79, "Aurora'ya"])} x={1400} y={190} size={260} />
      <Label text="AURORA" a={r([79, "Aurora'ya"])} x={1330} y={458} w={400} center size={48} color={D.text} weight={900} />
      <div style={{ position: "absolute", left: 600, top: 330, width: 680 * move, height: 14, background: D.gold, borderRadius: 7 }} />
      <svg width={60} height={60} style={{ position: "absolute", left: 1270, top: 307, opacity: move > 0.95 ? 1 : 0 }}><path d="M0 0 L56 30 L0 60 Z" fill={D.gold} /></svg>
      <Label text="BÜTÜN CS KADROSU + KOÇ" a={r([79, "kadrosu"])} x={600} y={260} w={720} center size={40} color={D.text} weight={900} />
      <Pill text="KULÜP KAPANMADI · GİDEN KADRO" a={r([80])} x={560} y={430} size={46} bg={D.blue} />
      <Pro id="woxic" name="woxic" a={r([81, "woxic"])} x={120} y={560} w={240} h={380} accent={D.red} />
      <Quote text="Türkiye'deki yetersiz CS sponsorluk koşulları." who="woxic" a={r([81, "nedenini"])} x={380} y={560} w={560} size={40} accent={D.red} />
      <Pro id="maj3r" name="MAJ3R" a={r([82])} x={980} y={560} w={240} h={380} accent={D.red} />
      <Quote text="Türkiye'de sponsor desteği bulmak giderek zorlaştı." who="MAJ3R" a={r([82])} x={1240} y={560} w={560} size={40} accent={D.red} />
    </AbsoluteFill>
  );
};

export const S3: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Glass x={160} y={110} w={1600} h={260} at={r([83, "konuşulan"])} accent={D.purple}>
        <Label text="ÇOK KONUŞULAN İDDİA" a={r([83, "konuşulan"])} x={50} y={30} size={40} color={D.muted} weight={900} />
        <Label text="“Bahis reklamı yasağı yüzünden sattılar”" a={r([83, "bahis"])} x={50} y={100} size={64} color={D.text} weight={900} />
      </Glass>
      <Pill text="KULÜP BUNU HİÇ SÖYLEMEDİ" a={r([84, "söylemedi"])} x={1060} y={395} size={46} bg={D.red} rot={-3} />
      <Reddit text="CS sponsorlarının çoğu bahis sitesi, ve Türkiye'de bunların reklamı yasak." a={r([86])} x={160} y={500} w={1600} />
      <Masc pose="sasirma" a={r([85])} x={1540} y={740} size={320} />
    </AbsoluteFill>
  );
};

export const S4: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const lit = (i: number) => f >= r([88, "12'sinin"]) + i * 2 && i < 12;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: interpolate(f, [r([88, "20"]) - 12, r([88, "20"])], [420, 60], clamp), textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 56, color: D.text, lineHeight: 1.2, textShadow: "0 2px 12px rgba(0,0,0,0.95)", WebkitTextStroke: "2px rgba(6,11,24,0.75)", paintOrder: "stroke fill",
        scale: `${interpolate(f, [r([88, "20"]) - 12, r([88, "20"])], [2, 1], clamp)}`, opacity: fadeIn(f, r([87]), 10) }}>BİLİNENLER</div>
      <Label text="Avrupa'nın en iyi 20 CS takımı" a={r([88, "20"])} x={120} y={160} w={900} size={42} color={D.text} weight={800} />
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 120 + (i % 5) * 170, top: 240 + Math.floor(i / 5) * 150, width: 140, height: 120, borderRadius: 14, opacity: fadeIn(f, r([88, "20"]) + i, 6),
          background: lit(i) ? D.red : "rgba(255,255,255,0.10)", border: `3px solid ${lit(i) ? "#ff8a8a" : "rgba(255,255,255,0.25)"}`, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: COND, fontWeight: 900, fontSize: 44, color: "#fff" }}>{lit(i) ? "$" : ""}</div>
      ))}
      <Big from={0} to={12} a={r([88, "12'sinin"])} x={1000} y={210} size={220} suffix=" / 20" color={D.red} />
      <Label text="göğsünde bahisle bağlantılı marka" a={r([88, "bahisle"])} x={1000} y={450} w={800} size={42} color={D.text} weight={800} />
      <Glass x={1000} y={560} w={800} h={340} at={r([89, "izinsiz"])} accent={D.red}>
        <Label text="TÜRKİYE'DE İZİNSİZ BAHİS REKLAMI" a={r([89, "izinsiz"])} x={30} y={26} w={740} size={36} color={D.muted} weight={900} />
        <Label text="SUÇ" a={r([89, "suç"])} x={30} y={90} size={66} color={D.red} weight={900} />
        <Label text="· 1–3 YIL HAPİS" a={r([89, "cezası"])} x={200} y={90} size={66} color={D.red} weight={900} />
        <Label text="Yasal bahis reklamı serbest; ama CS sponsorlarının çoğu Türkiye'de izinsiz" a={r([90])} x={30} y={200} w={740} size={34} color={D.text} weight={700} />
      </Glass>
    </AbsoluteFill>
  );
};

export const S5: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Glass x={160} y={120} w={760} h={420} at={r([91, "eternal"])} accent={D.blue}>
        <LogoPop id="ef" a={r([91, "eternal"])} x={30} y={20} size={170} h={100} />
        <Label text="EKİM 2024" a={r([91, "ekim"])} x={0} y={40} w={760} center size={48} color={D.gold} weight={900} />
        <div style={{ position: "absolute", left: 120, top: 140, display: "flex", alignItems: "center", gap: 40 }}>
          <div style={{ opacity: fadeIn(f, r([91, "merkezini"])) }}><Flag id="turkey" w={180} /></div>
          <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 90, color: D.gold, opacity: fadeIn(f, r([91, "merkezini"]) + 6) }}>→</div>
          <div style={{ width: 180, height: 120, borderRadius: 4, overflow: "hidden", boxShadow: "0 6px 14px rgba(0,0,0,0.3)", opacity: fadeIn(f, r([91, "Macaristan'a"])) }}>
            <div style={{ height: 40, background: "#CE2939" }} /><div style={{ height: 40, background: "#fff" }} /><div style={{ height: 40, background: "#477050" }} />
          </div>
        </div>
        <Label text="Merkez Macaristan'a taşındı" a={r([91, "Macaristan'a"])} x={0} y={320} w={760} center size={40} color={D.text} weight={800} />
      </Glass>
      <Glass x={1000} y={120} w={760} h={420} at={r([92, "açıklaması"])} accent={D.muted}>
        <Label text="KULÜP AÇIKLAMASI" a={r([92, "açıklaması"])} x={40} y={40} size={36} color={D.muted} weight={900} />
        <Label text="“Dünyayla eşit koşullarda rekabet”" a={r([92, "dünyayla"])} x={40} y={90} w={680} size={42} color={D.text} weight={800} />
        <Label text="BİR RUS ESPOR SİTESİ" a={r([92, "Rus"])} x={40} y={230} size={36} color={D.muted} weight={900} />
        <Label text="“Arkasında mali zorluklar var”" a={r([92, "mali"])} x={40} y={280} w={680} size={42} color={D.text} weight={800} />
      </Glass>
      <Glass x={160} y={600} w={1600} h={300} at={r([93])} accent={D.green}>
        <div style={{ position: "absolute", left: 0, top: 40, width: 1600, textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 48, color: D.green, lineHeight: 1.2, textShadow: "0 2px 12px rgba(0,0,0,0.95), 0 0 4px rgba(0,0,0,0.8)", WebkitTextStroke: "2px rgba(6,11,24,0.75)", paintOrder: "stroke fill" }}>
          <span style={{ opacity: fadeIn(f, r([93, "bugün"]), 10) }}>BUGÜN: </span>
          <span style={{ opacity: fadeIn(f, r([93, "kadroyla"]), 10) }}>YENİ KADRO, </span>
          <span style={{ opacity: fadeIn(f, r([93, "sponsorlarından"]), 10) }}>YENİ SPONSORLAR</span>
        </div>
        <Pill text="ARALARINDA YASAL BİR BAHİS MARKASI DA VAR" a={r([93, "yasal"])} x={330} y={150} size={52} bg={D.blue} />
      </Glass>
    </AbsoluteFill>
  );
};

export const S6: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Head size={80} y={70} words={[{ t: "PEKİ YA", a: r([94]) }, { t: "GİDEN OYUNCULAR?", a: r([94, "giden"]), hi: D.blue }]} />
      <Glass x={160} y={230} w={1000} h={450} at={r([95, "röportajında"])} accent={D.gold}>
        <Label text="woxic · Ağustos 2026" a={r([95, "röportajında"])} x={50} y={36} size={40} color={D.gold} weight={900} />
        <Label text="Yıllarca Türkçe oynadıktan sonra İngilizceye geçmek zor" a={r([95, "yıllarca"])} x={50} y={110} w={900} size={46} color={D.text} weight={800} />
        <div style={{ position: "absolute", left: 50, top: 262, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 60, color: D.gold, whiteSpace: "nowrap" }}>
          <span style={{ opacity: fadeIn(f, r([95, "Türkçe"])) }}>TÜRKÇE</span><span style={{ opacity: fadeIn(f, r([95, "İngilizceye"])) }}> → İNGİLİZCE</span>
        </div>
        <Label text="İlk günler pozisyonları hâlâ Türkçe söyledi · tam oturmak 1,5–2 ay sürdü" a={r([96])} x={50} y={352} w={900} size={34} color={D.muted} weight={700} />
      </Glass>
      <Pro id="woxic" name="woxic · Aurora" a={r([95])} x={1200} y={230} w={560} h={420} pos="50% 30%" />
      <Label text="“XANTARES, Wicadia ve ben hâlâ Türkiye'yi temsil ediyoruz.”" a={r([97, "temsil"]) - 20} x={0} y={740} w={1920} center size={50} color={D.text} weight={900} />
    </AbsoluteFill>
  );
};

// 7 · Hype (v4, kullanıcı 2026-11-18: kendi sözü + Worlds 2017 ejderha kesiti)
export const H1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const vin = interpolate(f, [r([99]) - 6, r([99]) + 8], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{ opacity: 1 - vin }}><Label text="KENDİ GÖZLEMİM" a={r([98])} x={0} y={420} w={1920} center size={70} color={D.gold} weight={900} /></div>
      {f >= r([99]) - 6 && (
        <AbsoluteFill style={{ opacity: vin }}>
          <OffthreadVideo src={staticFile("clips/ejderha2017.mp4")} muted startFrom={0} style={{ width: "100%", height: "100%", objectFit: clipFit("ejderha2017.mp4") }} />
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,11,24,0.55) 0%, rgba(6,11,24,0) 30%, rgba(6,11,24,0) 70%, rgba(6,11,24,0.75) 100%)" }} />
        </AbsoluteFill>
      )}
      <Head size={96} y={90} words={[{ t: "WORLDS", a: r([99, "worlds"]) }, { t: "2017", a: r([99, "2017"]), hi: D.red }]} />
      <Pill text="PEKİN · FİNAL AÇILIŞI" a={r([100, "pekin"])} x={720} y={240} size={44} bg={D.blue} />
      <Head size={84} y={860} words={[{ t: "FİNAL,", a: r([101, "final"]) }, { t: "GERÇEKTEN", a: r([101, "gerçekten"]) }, { t: "FİNAL GİBİYDİ", a: r([101, "gibiydi"]), hi: D.gold }]} />
    </AbsoluteFill>
  );
};

export const H2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={84} y={70} words={[{ t: "BUGÜN", a: r([102]) }, { t: "O HEYECAN", a: r([102]) + 6, hi: D.red }, { t: "YOK", a: r([102, "heyecan"]) }]} />
      <Glass x={140} y={240} w={800} h={560} at={r([103, "pubg"])} accent={D.gold}>
        <LogoPop id="g_pubgm" a={r([103, "pubg"])} x={210} y={36} size={150} />
        <LogoPop id="s2g" a={r([103, "türk"])} x={440} y={36} size={150} plate />
        <Label text="PARİS'TE DÜNYA ŞAMPİYONU" a={r([103, "paris'te"])} x={30} y={220} w={740} center size={42} color={D.gold} weight={900} />
        <Label text="Bizim için çok büyük bir olay" a={r([104])} x={0} y={310} w={800} center size={42} color={D.text} weight={800} />
        <Pill text="ORGANİZASYON ÇOK BASİT" a={r([106, "organizasyon"])} x={150} y={420} size={46} bg={D.red} rot={-2} />
      </Glass>
      <Glass x={980} y={240} w={800} h={560} at={r([107, "worlds"])} accent={D.red}>
        <LogoPop id="g_lol" a={r([107, "worlds"])} x={230} y={50} size={340} h={130} />
        <Label text="WORLDS 2026" a={r([107, "2026'da"])} x={0} y={220} w={800} center size={54} color={D.gold} weight={900} />
        {["eski finallerin tadı yok", "sahneler küçülmüş", "final bile normal bir maç gibi"].map((t, i) => (
          <Label key={t} text={`• ${t}`} a={r([108, ["tadı", "küçülmüş", "normal"][i]])} x={80} y={310 + i * 70} w={680} size={42} color={D.text} weight={800} />
        ))}
      </Glass>
      <Label text="Sahneye bakınca o heyecanı göremiyorsun." a={r([105])} x={0} y={880} w={1920} center size={46} color={D.muted} weight={800} />
    </AbsoluteFill>
  );
};

export const H3: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const z = r([111, "zirve"]);
  return (
    <AbsoluteFill>
      <Head size={76} y={60} words={[{ t: "BELKİ SADECE", a: r([109]) }, { t: "BANA ÖYLE?", a: r([109, "bana"]) }, { t: "TEK DEĞİLİM", a: r([110, "tek"]), hi: D.red }]} />
      <Glass x={160} y={220} w={680} h={540} at={r([111, "finali"])} accent={D.red}>
        <div style={{ position: "absolute", left: 30, top: 40, width: 620, textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 36, color: D.muted, lineHeight: 1.2, textShadow: "0 2px 12px rgba(0,0,0,0.95)" }}>
          <span style={{ opacity: fadeIn(f, r([111, "finali"]), 10) }}>WORLDS 2026 FİNALİ</span><span style={{ display: "block", opacity: fadeIn(f, z, 10) }}>ZİRVE İZLEYİCİ</span>
        </div>
        <Big from={0} to={41} a={r([111, "zirve"])} len={r([111, "41"]) - r([111, "zirve"]) + 6} x={0} y={130} w={680} size={210} fmt={(n) => `-%${n}`} color={D.red} />
        <Label text="2025'e göre · Çin hariç" a={r([111, "2025'e"])} x={0} y={370} w={680} center size={38} color={D.text} />
        <Pill text="FİNAL · 14 KASIM 2026" a={r([111, "14"])} x={interpolate(f, [z - 10, z], [80, 140], clamp)} y={interpolate(f, [z - 10, z], [210, 440], clamp)} size={interpolate(f, [z - 10, z], [56, 40], clamp)} bg={D.blue} />
      </Glass>
      <Reddit text="Son yılların en kötü Worlds prodüksiyonu." a={r([112, "başlığın"])} x={920} y={220} w={840} />
      <Quote text="Bütçeyle değil, farklı bir yaratıcı yaklaşımla ilgili." who="Riot tarafı" a={r([113])} x={920} y={520} w={840} size={44} accent={D.muted} />
    </AbsoluteFill>
  );
};

export const H4: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const flow = interpolate(f, [r([117, "CS'ye"]), r([117, "CS'ye"]) + 20], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Head size={80} y={50} words={[{ t: "AMA", a: r([114]) }, { t: "İLGİ BİTMİŞ", a: r([114, "ilgi"]) }, { t: "DEĞİL", a: r([114, "değil"]), hi: D.green }]} />
      <Glass x={160} y={200} w={760} h={300} at={r([115, "açılış"])} accent={D.green}>
        <Label text="WORLDS 2026 AÇILIŞ VİDEOSU" a={r([115, "açılış"])} x={0} y={30} w={760} center size={40} color={D.muted} weight={900} />
        <Big from={0} to={166} a={r([115, "açılış"])} len={Math.max(8, r([115, "1,66"]) - r([115, "açılış"]) - 4)} x={0} y={90} w={760} size={130} fmt={(n) => `${(n / 100).toLocaleString("tr-TR")} M`} color={D.green} />
        <Label text="2 günde · YouTube" a={r([115, "günde"])} x={0} y={240} w={760} center size={34} />
      </Glass>
      <Glass x={1000} y={200} w={760} h={300} at={r([116, "IEM"])} accent={D.blue}>
        <LogoPop id="g_cs2" plate="dark" a={r([116, "IEM"])} x={20} y={18} size={160} h={64} />
        <Label text="IEM KÖLN 2026 · CS" a={r([116, "IEM"])} x={190} y={30} w={550} center size={40} color={D.muted} weight={900} />
        <Big from={0} to={275} a={r([116, "IEM"])} len={r([116, "2,75"]) - r([116, "IEM"]) + 6} x={0} y={90} w={760} size={130} fmt={(n) => `${(n / 100).toLocaleString("tr-TR")} M+`} color={D.blue} />
        <Label text="tarihin en çok izlenen CS turnuvası" a={r([116, "tarihin"])} x={0} y={240} w={760} center size={32} />
      </Glass>
      <Glass x={160} y={560} w={640} h={340} at={r([117, "Batı'nın"])} accent={D.red}>
        <Label text="İLGİ AZALAN · BATI LİGLERİ" a={r([117, "Batı'nın"])} x={0} y={30} w={640} center size={40} color="#FF7A7A" weight={900} />
        <LogoPop id="g_lol" a={r([117, "LoL"])} x={40} y={150} size={320} h={120} plate="dark" />
        <LogoPop id="g_valorant" a={r([117, "Valorant"])} x={400} y={120} size={180} />
      </Glass>
      <svg width={300} height={120} style={{ position: "absolute", left: 810, top: 670, opacity: flow }}><path d={`M10 60 H${10 + 230 * flow}`} stroke={D.gold} strokeWidth={16} strokeLinecap="round" /><path d="M240 25 L290 60 L240 95 Z" fill={D.gold} opacity={flow > 0.9 ? 1 : 0} /></svg>
      <Glass x={1120} y={560} w={640} h={340} at={r([117, "CS'ye"])} accent={D.green}>
        <Label text="İLGİ ARTAN" a={r([117, "CS'ye"])} x={0} y={30} w={640} center size={42} color={D.green} weight={900} />
        <LogoPop id="g_cs2" a={r([117, "CS'ye"])} x={40} y={150} size={320} h={120} plate="dark" />
        <LogoPop id="g_pubgm" a={r([117, "mobile"])} x={400} y={120} size={180} />
      </Glass>
    </AbsoluteFill>
  );
};

export const H5: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const st = sp(f, r([120]), 9, 260);
  return (
    <AbsoluteFill>
      <Label text="BİR ŞEY DAHA VAR" a={r([118])} x={0} y={90} w={1920} center size={56} color={D.gold} weight={900} />
      <Glass x={310} y={220} w={1300} h={460} at={r([119, "sahnesinde"])} accent={D.red}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 50, display: "flex", justifyContent: "center", opacity: fadeIn(f, r([119, "türk"])) }}><Flag id="turkey" w={260} wave /></div>
        <Label text="O sahnede bir Türk takımı olsaydı…" a={r([119, "türk"])} x={0} y={260} w={1300} center size={50} color={D.text} weight={900} />
        <Label text="o final bizim için bambaşka olurdu" a={r([119, "bambaşka"])} x={0} y={340} w={1300} center size={42} color={D.muted} weight={800} />
      </Glass>
      {f >= r([120]) && (
        <div style={{ position: "absolute", left: 690, top: 730, rotate: "-4deg", scale: `${interpolate(st, [0, 1], [2.2, 1])}`, opacity: Math.min(1, st * 2.5), padding: "10px 40px",
          border: `8px solid ${D.red}`, borderRadius: 14, color: D.red, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 80, background: "rgba(10,10,20,0.75)" }}>MAALESEF YOKUZ</div>
      )}
      <Label text="Hangi oyunu seçtiğin, hangi sahnede olacağını belirliyor." a={r([121, "hangi"])} x={0} y={920} w={1920} center size={46} color={D.gold} weight={900} />
    </AbsoluteFill>
  );
};

// 8 · Valorant
export const V1: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="g_valorant" a={r([122, "Valorant"])} x={560} y={80} size={130} plate="dark" />
      <Head size={100} y={60} words={[{ t: "VALORANT", a: r([122, "Valorant"]), hi: "#FF4655" }]} />
      <Glass x={160} y={220} w={760} h={420} at={r([123, "avrupa"])} accent="#FF4655">
        <Label text="AVRUPA VALORANT LİGİ · 2025" a={r([123, "avrupa"])} x={0} y={40} w={760} center size={38} color={D.muted} weight={900} />
        <Label text="NEREDEYSE" a={r([123, "neredeyse"])} x={0} y={110} w={760} center size={44} color={D.gold} weight={900} />
        <Label text="1/4'Ü TÜRK" a={r([123, "dörtte"])} x={0} y={170} w={760} center size={80} color={D.text} weight={900} />
        <Label text="Riot'un verileri" a={r([123, "avrupa"])} x={0} y={310} w={760} center size={34} />
      </Glass>
      <Glass x={1000} y={220} w={760} h={420} at={r([124, "ligin"])} accent="#FF4655">
        <Label text="2026 · 12 TAKIMLIK LİG" a={r([124, "ligin"])} x={0} y={40} w={760} center size={38} color={D.muted} weight={900} />
        <Label text="4 TÜRK TAKIMI" a={r([124, "4'ü"])} x={0} y={150} w={760} center size={80} color={D.text} weight={900} />
        <Label text="en çok oyuncusu olan ülke" a={r([124, "ülke"])} x={0} y={300} w={760} center size={38} color={D.gold} weight={800} />
      </Glass>
    </AbsoluteFill>
  );
};

export const V2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="VALORANT'TA YOL" a={r([125])} x={0} y={60} w={1920} center size={56} color={D.text} weight={900} />
      <Road x={260} y={180} gap={180} size={60} color="#FF4655" steps={[
        { t: "DERECELİ", a: r([125, "dereceli"]) },
        { t: "PREMIER", sub: "oyun içi turnuvalar", a: r([125, "Premier"]) },
        { t: "CHALLENGERS TÜRKİYE", sub: "yerel lig", a: r([125, "Challengers"]) },
        { t: "17 YAŞ + YÜCELİK", sub: "resmî elemeler", a: r([126, "17"]) },
      ]} />
      <Glass x={1180} y={300} w={560} h={420} at={r([127, "elemesine"])} accent={D.gold}>
        <Label text="KASIM 2026 · İLK TÜRKİYE ELEMESİ" a={r([127, "elemesine"])} x={20} y={40} w={520} center size={34} color={D.muted} weight={900} />
        <Big from={0} to={256} a={r([127, "elemesine"])} len={r([127, "256"]) - r([127, "elemesine"]) + 6} x={0} y={120} w={560} size={200} />
        <Label text="takım katıldı" a={r([127, "takım"])} x={0} y={340} w={560} center size={40} />
      </Glass>
    </AbsoluteFill>
  );
};

export const V3: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Glass x={160} y={90} w={1040} h={220} at={r([128])} accent="#FF4655">
        <Label text="Wo0t" a={r([128])} x={50} y={30} size={70} color={D.text} weight={900} />
        <div style={{ position: "absolute", left: 50, top: 140, fontFamily: SANS, fontWeight: 800, fontSize: 34, color: D.gold, whiteSpace: "nowrap", textShadow: "0 2px 12px rgba(0,0,0,0.95)" }}>
          <span style={{ opacity: fadeIn(f, r([128, "Challengers"])) }}>Challengers Türkiye</span><span style={{ opacity: fadeIn(f, r([128, "17"])) }}> → 17 yaşında</span><span style={{ opacity: fadeIn(f, r([128, "Heretics'e"])) }}> Heretics</span>
        </div>
      </Glass>
      <Photo src="oyuncu/wo0t.jpg" a={r([128]) + 8} x={1230} y={70} w={330} h={260} pos="45% 40%" accent="#FF4655" />
      <LogoPop id="heretics" a={r([128, "Heretics'e"])} x={1590} y={110} size={170} />
      <Quote text="Sadece dereceli oynuyorum." who="Wo0t" a={r([129, "sadece"])} x={160} y={360} w={760} size={56} accent="#FF4655" />
      <Quote text="Üst seviyede birçok oyuncu silinip gidiyor. Bunun bana olmasına izin vermem." who="Wo0t" a={r([130, "silinip"]) - 12} x={1000} y={360} w={760} size={42} accent="#FF4655" />
      <Quote text="Bazı Türk oyuncularda ego sorunu var. Alçakgönüllü olun, yaptığınızı yapmaya devam edin." who="Alfajer (özetle)" a={r([132, "ego"])} x={160} y={720} w={1220} size={42} accent={D.gold} />
      <Pro id="alfajer" name="Alfajer" a={r([131, "Alfajer'in"])} x={1420} y={730} w={340} h={310} accent={D.gold} />
    </AbsoluteFill>
  );
};

export const V4: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Head size={86} y={80} words={[{ t: "ComeBack", a: r([133, "ComeBack'in"]) }, { t: "BAŞKA BİR DERS", a: r([133, "ders"]), hi: D.gold }]} />
      <Road x={330} y={280} gap={190} size={58} color={D.gold} steps={[
        { t: "BBL İLE NEREDEYSE HER TURNUVA", sub: "2025", a: r([134, "BBL"]) },
        { t: "TEAM HERETICS'E TRANSFER", a: r([134, "Heretics'e"]) },
        { t: "NİSAN 2026: YEDEĞE ALINDI", a: r([135, "yedeğe"]) },
      ]} />
      <Pro id="comeback" name="ComeBack" a={r([133, "ComeBack'in"])} x={1260} y={210} w={500} h={340} pos="50% 35%" />
      <LogoPop id="bbl" a={r([134, "BBL"])} x={1290} y={570} size={120} />
      <LogoPop id="heretics" a={r([134, "Heretics'e"])} x={1460} y={570} size={120} />
      <div style={{ position: "absolute", left: 1220, top: 730, rotate: "-6deg", padding: "14px 34px", border: `8px solid ${D.red}`, borderRadius: 14, color: D.red, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, opacity: fadeIn(f, r([135, "dil"])) }}>SEBEP: DİL ENGELİ</div>
      <Label text="yetenek değil" a={r([135, "yetenek"])} x={1240} y={880} size={44} color={D.text} weight={800} />
    </AbsoluteFill>
  );
};
