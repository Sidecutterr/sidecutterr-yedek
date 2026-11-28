// Bölüm 5–8: lig bugün, CS ve bahis, hype, Valorant.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COND, Flag, SANS, clamp, fadeIn } from "./kit2";
import { Bars, Big, D, Glass, Head, Label, LogoPop, Masc, Photo, Pill, Quote, Road, useLocal } from "./ui";

type B = React.FC<{ s: number }>;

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
      <Head size={86} y={60} words={[{ t: "2026", a: r([59, "2026'da"]), hi: D.red }, { t: "TÜRKİYE LİGİ", a: r([59, "Türkiye"]) }]} />
      <Label text="FUTBOL KULÜBÜ: 0" a={r([59, "kalmadı"])} x={0} y={180} w={1920} center size={52} color={D.gold} weight={900} />
      <LogoPop id="supermassive" plate a={r([60, "SuperMassive"])} x={160} y={300} size={220} cross={r([60, "girmedi"])} />
      <Label text="SUPERMASSIVE" a={r([60, "SuperMassive"])} x={140} y={530} w={260} center size={28} color={D.text} weight={900} />
      <Label text="ULF" a={r([60, "ULF"])} x={440} y={530} w={260} center size={28} color={D.text} weight={900} />
      <Label text="MISA" a={r([61, "Misa"])} x={740} y={530} w={260} center size={28} color={D.text} weight={900} />
      <LogoPop id="ulf" plate a={r([60, "ULF"])} x={460} y={300} size={220} cross={r([60, "girmedi"]) + 5} />
      <LogoPop id="misa" a={r([61, "Misa"])} x={760} y={300} size={220} cross={r([61, "kapattı"])} />
      <Label text="Misa: Bahar şampiyonu, 2 hafta sonra kapandı" a={r([61, "hafta"])} x={120} y={610} w={900} center size={36} color={D.text} weight={800} />
      <Glass x={1120} y={280} w={640} h={560} at={r([62])} accent={D.gold}>
        <LogoPop id="bushido" a={r([62, "Bushido"])} x={235} y={25} size={170} />
        <Label text="BUSHIDO WILDCATS" a={r([62, "Bushido"])} x={0} y={200} w={640} center size={42} color={D.text} weight={900} />
        <Label text="2026 YAZ ŞAMPİYONU" a={r([62, "Yaz"])} x={0} y={270} w={640} center size={50} color={D.gold} weight={900} />
        <Label text="İstanbul Wildcats + HolyPhoenix + Jahrein" a={r([63, "HolyPhoenix"])} x={30} y={350} w={580} center size={38} color={D.text} weight={800} />
        <Pill text="YAYINCI ORTAKLIĞI" a={r([64, "yayıncı"])} x={150} y={460} size={42} bg={D.purple} />
      </Glass>
    </AbsoluteFill>
  );
};

export const L2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="AYDA EN AZ 1.500 € ÖDEYEBİLEN TAKIM" a={r([65])} x={0} y={70} w={1920} center size={54} color={D.text} weight={900} />
      <Glass x={160} y={200} w={760} h={700} at={r([65, "Türkiye"])} accent={D.red}>
        <Label text="TÜRKİYE LİGİ" a={r([65, "Türkiye"])} x={0} y={40} w={760} center size={50} color={D.gold} weight={900} />
        <Label text="KIŞ 2026" a={r([65, "takım"])} x={60} y={600} w={300} center size={36} color={D.muted} weight={900} />
        <Big from={0} to={2} a={r([65, "takım"])} x={60} y={420} w={300} size={160} color={D.blue} />
        <Label text="YAZ 2026" a={r([66, "sıfıra"])} x={400} y={600} w={300} center size={36} color={D.muted} weight={900} />
        <Big from={2} to={0} a={r([66, "sıfıra"])} x={400} y={420} w={300} size={160} color={D.red} />
      </Glass>
      <Glass x={1000} y={200} w={760} h={700} at={r([68])} accent={D.blue}>
        <Label text="AVRUPA'NIN BÖLGESEL LİGLERİ" a={r([68])} x={0} y={40} w={760} center size={40} color={D.gold} weight={900} />
        <Bars x={80} y={200} w={600} h={330} max={65} items={[
          { label: "2023", v: 60, a: r([68, "60"]), txt: "~60", c: D.blue },
          { label: "2026", v: 18, a: r([68, "18'e"]), txt: "18", c: D.red },
        ]} />
      </Glass>
      <Label text="Avrupa espor basınının hesabı" a={r([65]) + 10} x={0} y={960} w={1920} center size={32} color={D.muted} />
    </AbsoluteFill>
  );
};

export const L3: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Glass x={160} y={160} w={760} h={560} at={r([69])} accent={D.blue}>
        <LogoPop id="schalke" plate a={r([69, "Schalke"])} x={270} y={40} size={220} />
        <Label text="Futbol takımı küme düştü →" a={r([69, "küme"])} x={0} y={300} w={760} center size={40} color={D.text} weight={800} />
        <Big from={0} to={265} a={r([69, "26,5"])} x={0} y={370} w={760} size={130} fmt={(n) => `${(n / 10).toLocaleString("tr-TR")} M €`} />
      </Glass>
      <Glass x={1000} y={160} w={760} h={560} at={r([70])} accent={D.red}>
        <LogoPop id="barca" a={r([70, "Barcelona"])} x={270} y={40} size={220} cross={r([70, "çıktığını"])} />
        <Label text="Valorant'ta büyük lige seçilmedi" a={r([70, "Valorant'ta"])} x={0} y={300} w={760} center size={40} color={D.text} weight={800} />
        <Label text="20 EKİM 2026 · LoL'DEN ÇIKTI" a={r([70, "Ekim"])} x={0} y={400} w={760} center size={52} color={D.red} weight={900} />
      </Glass>
      <Head size={64} y={800} words={[{ t: "SAHNE", a: r([71, "sahne"]), hi: D.gold }, { t: "VE", a: r([71, "ve"]) }, { t: "GELİR", a: r([71, "gelir"]), hi: D.green }, { t: "VAR MI?", a: r([71, "var"]) }]} />
    </AbsoluteFill>
  );
};

// 6 · CS ve bahis
export const S1: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="g_cs2" a={r([72, "CS"])} x={1360} y={40} size={170} />
      <Head size={86} y={60} words={[{ t: "CS", a: r([72, "CS"]), hi: D.blue }, { t: "TARAFI", a: r([72, "tarafına"]) }]} />
      <Glass x={160} y={210} w={1600} h={330} at={r([73])} accent="#FF6A00">
        <LogoPop id="ef" a={r([73, "Eternal"])} x={50} y={50} size={230} />
        <Label text="ETERNAL FIRE · 2021" a={r([73, "2021'de"])} x={330} y={60} size={60} color={D.gold} weight={900} />
        <Label text="XANTARES ve woxic'li kadrosuyla Türk CS'nin en bilinen takımı" a={r([73, "XANTARES"])} x={330} y={160} w={1200} size={42} color={D.text} weight={800} />
      </Glass>
      <Quote text="Öncelik: iyi finanse edilmiş bir Türk ligi. Espor bir gün futbolu geçecek." who="Furkan Güven · Eternal Fire · 2024" a={r([74, "röportajında"])} x={160} y={600} w={1600} size={48} accent="#FF6A00" />
    </AbsoluteFill>
  );
};

export const S2: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const move = interpolate(f, [r([76, "Aurora'ya"]), r([76, "Aurora'ya"]) + 30], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Label text="5 NİSAN 2025" a={r([76])} x={0} y={70} w={1920} center size={60} color={D.gold} weight={900} />
      <LogoPop id="ef" a={r([76]) + 4} x={240} y={220} size={300} />
      <LogoPop id="aurora" a={r([76, "Aurora'ya"])} x={1380} y={220} size={300} />
      <div style={{ position: "absolute", left: 600, top: 330, width: 680 * move, height: 14, background: D.gold, borderRadius: 7 }} />
      <svg width={60} height={60} style={{ position: "absolute", left: 1270, top: 307, opacity: move > 0.95 ? 1 : 0 }}><path d="M0 0 L56 30 L0 60 Z" fill={D.gold} /></svg>
      <Label text="BÜTÜN CS KADROSU + KOÇ" a={r([76, "kadrosu"])} x={600} y={260} w={720} center size={40} color={D.text} weight={900} />
      <Pill text="KULÜP KAPANMADI · GİDEN KADRO" a={r([77])} x={560} y={430} size={46} bg={D.blue} />
      <Quote text="Türkiye'deki yetersiz CS sponsorluk koşulları." who="woxic" a={r([78, "nedenini"])} x={160} y={580} w={780} size={46} accent={D.red} />
      <Quote text="Türkiye'de sponsor desteği bulmak giderek zorlaştı." who="MAJ3R" a={r([79])} x={980} y={580} w={780} size={46} accent={D.red} />
    </AbsoluteFill>
  );
};

export const S3: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Glass x={160} y={110} w={1600} h={260} at={r([80])} accent={D.purple}>
        <Label text="ÇOK KONUŞULAN İDDİA" a={r([80])} x={50} y={30} size={40} color={D.muted} weight={900} />
        <Label text="“Bahis reklamı yasağı yüzünden sattılar”" a={r([80, "bahis"])} x={50} y={100} size={64} color={D.text} weight={900} />
      </Glass>
      <Pill text="KULÜP BUNU HİÇ SÖYLEMEDİ" a={r([81, "söylemedi"])} x={1060} y={395} size={46} bg={D.red} rot={-3} />
      <Reddit text="CS sponsorlarının çoğu bahis sitesi, ve Türkiye'de bunların reklamı yasak." a={r([83])} x={160} y={500} w={1600} />
      <Masc pose="sasirma" a={r([82])} x={1540} y={740} size={320} />
    </AbsoluteFill>
  );
};

export const S4: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const lit = (i: number) => f >= r([85, "12'sinin"]) + i * 2 && i < 12;
  return (
    <AbsoluteFill>
      <Label text="BİLİNENLER" a={r([84])} x={0} y={60} w={1920} center size={56} color={D.gold} weight={900} />
      <Label text="Avrupa'nın en iyi 20 CS takımı" a={r([85, "20"])} x={120} y={160} w={900} size={42} color={D.text} weight={800} />
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 120 + (i % 5) * 170, top: 240 + Math.floor(i / 5) * 150, width: 140, height: 120, borderRadius: 14, opacity: fadeIn(f, r([84]) + 10 + i),
          background: lit(i) ? D.red : "rgba(255,255,255,0.10)", border: `3px solid ${lit(i) ? "#ff8a8a" : "rgba(255,255,255,0.25)"}`, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: COND, fontWeight: 900, fontSize: 44, color: "#fff" }}>{lit(i) ? "$" : ""}</div>
      ))}
      <Big from={0} to={12} a={r([85, "12'sinin"])} x={1000} y={210} size={220} suffix=" / 20" color={D.red} />
      <Label text="göğsünde bahisle bağlantılı marka" a={r([85, "bahisle"])} x={1000} y={450} w={800} size={42} color={D.text} weight={800} />
      <Glass x={1000} y={560} w={800} h={340} at={r([86])} accent={D.red}>
        <Label text="TÜRKİYE'DE İZİNSİZ BAHİS REKLAMI" a={r([86])} x={30} y={26} w={740} size={36} color={D.muted} weight={900} />
        <Label text="SUÇ · 1–3 YIL HAPİS" a={r([86, "cezası"])} x={30} y={90} w={740} size={66} color={D.red} weight={900} />
        <Label text="Yasal bahis reklamı serbest; ama CS sponsorlarının çoğu Türkiye'de izinsiz" a={r([87])} x={30} y={200} w={740} size={34} color={D.text} weight={700} />
      </Glass>
    </AbsoluteFill>
  );
};

export const S5: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Glass x={160} y={120} w={760} h={420} at={r([88])} accent={D.blue}>
        <Label text="EKİM 2024" a={r([88])} x={0} y={40} w={760} center size={48} color={D.gold} weight={900} />
        <div style={{ position: "absolute", left: 120, top: 140, display: "flex", alignItems: "center", gap: 40, opacity: fadeIn(f, r([88, "Macaristan'a"])) }}>
          <Flag id="turkey" w={180} />
          <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 90, color: D.gold }}>→</div>
          <div style={{ width: 180, height: 120, borderRadius: 4, overflow: "hidden", boxShadow: "0 6px 14px rgba(0,0,0,0.3)" }}>
            <div style={{ height: 40, background: "#CE2939" }} /><div style={{ height: 40, background: "#fff" }} /><div style={{ height: 40, background: "#477050" }} />
          </div>
        </div>
        <Label text="Merkez Macaristan'a taşındı" a={r([88, "Macaristan'a"])} x={0} y={320} w={760} center size={40} color={D.text} weight={800} />
      </Glass>
      <Glass x={1000} y={120} w={760} h={420} at={r([89])} accent={D.muted}>
        <Label text="KULÜP" a={r([89])} x={40} y={40} size={36} color={D.muted} weight={900} />
        <Label text="“Dünyayla eşit koşullarda rekabet”" a={r([89, "eşit"])} x={40} y={90} w={680} size={42} color={D.text} weight={800} />
        <Label text="BİR RUS ESPOR SİTESİ" a={r([89, "Rus"])} x={40} y={230} size={36} color={D.muted} weight={900} />
        <Label text="“Arkasında mali zorluklar var”" a={r([89, "mali"])} x={40} y={280} w={680} size={42} color={D.text} weight={800} />
      </Glass>
      <Glass x={160} y={600} w={1600} h={300} at={r([90])} accent={D.green}>
        <Label text="BUGÜN: YENİ KADRO, YENİ SPONSORLAR" a={r([90])} x={0} y={40} w={1600} center size={48} color={D.green} weight={900} />
        <Pill text="2025 · sahibinden.com" a={r([90]) + 90} x={320} y={150} size={52} bg="#FFD200" color="#1b1b1b" />
        <Pill text="2026 · Nesine (yasal)" a={r([90]) + 190} x={900} y={150} size={52} bg={D.blue} />
      </Glass>
    </AbsoluteFill>
  );
};

export const S6: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={80} y={70} words={[{ t: "PEKİ YA", a: r([91]) }, { t: "GİDEN OYUNCULAR?", a: r([91, "giden"]), hi: D.blue }]} />
      <Glass x={160} y={230} w={1000} h={420} at={r([92])} accent={D.gold}>
        <Label text="woxic · Ağustos 2026" a={r([92])} x={50} y={36} size={40} color={D.gold} weight={900} />
        <Label text="Yıllarca Türkçe oynadıktan sonra İngilizceye geçmek zor" a={r([92]) + 20} x={50} y={110} w={900} size={46} color={D.text} weight={800} />
        <Label text="İlk günler pozisyonları hâlâ Türkçe söyledi · tam oturmak 1,5–2 ay sürdü" a={r([93])} x={50} y={260} w={900} size={36} color={D.muted} weight={700} />
      </Glass>
      <Photo src="img/4_forma.png" a={r([91])} x={1200} y={230} w={560} h={420} pos="30% 50%" />
      <Label text="“XANTARES, Wicadia ve ben hâlâ Türkiye'yi temsil ediyoruz.”" a={r([94, "temsil"]) - 20} x={0} y={740} w={1920} center size={50} color={D.text} weight={900} />
    </AbsoluteFill>
  );
};

// 7 · Hype
export const H1: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="KENDİ GÖZLEMİM" a={r([95])} x={0} y={80} w={1920} center size={50} color={D.gold} weight={900} />
      <Head size={92} y={170} words={[{ t: "TURNUVALAR", a: r([96, "turnuvalar"]) }, { t: "ESKİSİ KADAR", a: r([96, "eskisi"]) }, { t: "HEYECAN", a: r([96, "heyecan"]), hi: D.red }, { t: "VERMİYOR", a: r([96, "vermiyor"]) }]} />
      <Glass x={200} y={460} w={720} h={300} at={r([97])}>
        <Label text="WORLDS 2026 FİNALİ" a={r([97])} x={0} y={40} w={720} center size={46} color={D.gold} weight={900} />
        <Label text="eski final havası yok, sahne basit" a={r([97, "sahne"])} x={30} y={140} w={660} center size={44} color={D.text} weight={800} />
      </Glass>
      <Glass x={1000} y={460} w={720} h={300} at={r([98])}>
        <Label text="PUBG MOBILE · ŞAMPİYON TÜRK" a={r([98])} x={0} y={40} w={720} center size={36} color={D.gold} weight={900} />
        <Label text="ama o coşku ekrandan geçmedi" a={r([98, "coşkusu"])} x={30} y={140} w={660} center size={44} color={D.text} weight={800} />
      </Glass>
      <Label text="Belki sadece bana öyle geliyor… biraz baktım." a={r([99])} x={0} y={840} w={1920} center size={44} color={D.muted} weight={800} />
      <Pill text="TEK DEĞİLİM" a={r([100, "tek"])} x={820} y={930} size={50} bg={D.red} />
    </AbsoluteFill>
  );
};

export const H2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Glass x={160} y={100} w={680} h={540} at={r([101])} accent={D.red}>
        <Label text="WORLDS 2026 FİNALİ · ZİRVE İZLEYİCİ" a={r([101])} x={30} y={40} w={620} center size={36} color={D.muted} weight={900} />
        <Big from={0} to={41} a={r([101, "41"])} x={0} y={130} w={680} size={210} fmt={(n) => `-%${n}`} color={D.red} />
        <Label text="2025'e göre · Çin hariç" a={r([101, "2025'e"])} x={0} y={370} w={680} center size={38} color={D.text} />
        <Pill text="FİNAL · 14 KASIM 2026" a={r([101, "14"])} x={140} y={440} size={40} bg={D.blue} />
      </Glass>
      <Reddit text="Son yılların en kötü Worlds prodüksiyonu." a={r([102, "başlığın"])} x={920} y={100} w={840} />
      <Glass x={920} y={360} w={840} h={300} at={r([103])} accent={D.purple}>
        {["Şarkılar playback", "Sahne boş görünüyordu", "İnen perde sahneyi kapattı"].map((t, i) => (
          <Label key={t} text={`• ${t}`} a={r([103, ["playback", "boş", "perde"][i]])} x={40} y={30 + i * 85} w={780} size={42} color={D.text} weight={800} />
        ))}
      </Glass>
      <Quote text="Bütçeyle değil, farklı bir yaratıcı yaklaşımla ilgili." who="Riot tarafı" a={r([104])} x={160} y={720} w={1600} size={44} accent={D.muted} />
    </AbsoluteFill>
  );
};

export const H3: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={80} y={60} words={[{ t: "MADALYONUN", a: r([105]) }, { t: "ÖBÜR YÜZÜ", a: r([105, "öbür"]), hi: D.green }]} />
      <Glass x={120} y={220} w={540} h={420} at={r([106])} accent={D.green}>
        <Label text="BİLETLER" a={r([106])} x={0} y={50} w={540} center size={46} color={D.muted} weight={900} />
        <Label text="ANINDA TÜKENDİ" a={r([106, "tükendi"])} x={0} y={160} w={540} center size={46} color={D.green} weight={900} />
        <Label text="genel satış · Worlds finali" a={r([106, "genel"])} x={0} y={300} w={540} center size={34} />
      </Glass>
      <Glass x={690} y={220} w={540} h={420} at={r([107])} accent={D.green}>
        <Label text="SEREMONİ VİDEOSU" a={r([107])} x={0} y={50} w={540} center size={42} color={D.muted} weight={900} />
        <Big from={0} to={166} a={r([107, "1,66"])} x={0} y={130} w={540} size={140} fmt={(n) => `${(n / 100).toLocaleString("tr-TR")} M`} color={D.green} />
        <Label text="2 günde, YouTube" a={r([107, "günde"])} x={0} y={300} w={540} center size={34} />
      </Glass>
      <Glass x={1260} y={220} w={540} h={420} at={r([108])} accent={D.blue}>
        <Label text="IEM KÖLN 2026 (CS)" a={r([108])} x={0} y={50} w={540} center size={42} color={D.muted} weight={900} />
        <Big from={0} to={275} a={r([108, "2,75"])} x={0} y={130} w={540} size={140} fmt={(n) => `${(n / 100).toLocaleString("tr-TR")} M+`} color={D.blue} />
        <Label text="tarihin en çok izlenen CS turnuvası" a={r([108, "tarihin"])} x={20} y={300} w={500} center size={32} />
      </Glass>
      <Reddit text="PUBG Mobile Dünya Kupası: son maçlar tırnak yediren cinstendi." a={r([109])} x={120} y={700} w={1680} />
      <Pill text="ŞİKÂYET: SALONDAKİ DAVUL VE TROMPET SESİ" a={r([110, "davul"])} x={420} y={920} size={42} bg={D.purple} />
    </AbsoluteFill>
  );
};

export const H4: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const flow = interpolate(f, [r([112, "kayıyor"]), r([112, "kayıyor"]) + 30], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Label text="BENCE DURUM ŞU" a={r([111])} x={0} y={200} w={1920} center size={46} color={D.gold} weight={900} />
      <Head size={76} y={70} words={[{ t: "MAÇLAR", a: r([111, "maçlar"]) }, { t: "HEYECANLI", a: r([111, "heyecanlı"]), hi: D.green }, { t: "ŞOV", a: r([111, "şov"]) }, { t: "SÖNÜK", a: r([111, "büyük"]), hi: D.red }]} />
      <Glass x={160} y={300} w={640} h={420} at={r([112])} accent={D.red}>
        <Label text="İLGİ AZALAN" a={r([112])} x={0} y={40} w={640} center size={44} color={D.red} weight={900} />
        <Label text="Batı'nın LoL ligleri" a={r([112, "LoL"])} x={0} y={160} w={640} center size={48} color={D.text} weight={800} />
        <Label text="Batı'nın Valorant ligleri" a={r([112, "Valorant"])} x={0} y={250} w={640} center size={48} color={D.text} weight={800} />
      </Glass>
      <svg width={300} height={120} style={{ position: "absolute", left: 810, top: 450, opacity: flow }}><path d={`M10 60 H${10 + 230 * flow}`} stroke={D.gold} strokeWidth={16} strokeLinecap="round" /><path d="M240 25 L290 60 L240 95 Z" fill={D.gold} opacity={flow > 0.9 ? 1 : 0} /></svg>
      <Glass x={1120} y={300} w={640} h={420} at={r([112, "kayıyor"])} accent={D.green}>
        <Label text="İLGİ ARTAN" a={r([112, "kayıyor"])} x={0} y={40} w={640} center size={44} color={D.green} weight={900} />
        <Label text="CS" a={r([112, "CS'ye"])} x={0} y={160} w={640} center size={70} color={D.text} weight={900} />
        <Label text="MOBİL" a={r([112, "mobile"])} x={0} y={250} w={640} center size={70} color={D.text} weight={900} />
      </Glass>
      <Label text="Hangi oyunu seçtiğin, hangi sahnede olacağını belirliyor." a={r([113])} x={0} y={800} w={1920} center size={46} color={D.gold} weight={900} />
    </AbsoluteFill>
  );
};

// 8 · Valorant
export const V1: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="g_valorant" a={r([114, "Valorant"])} x={520} y={70} size={150} />
      <Head size={100} y={60} words={[{ t: "VALORANT", a: r([114, "Valorant"]), hi: "#FF4655" }]} />
      <Glass x={160} y={220} w={760} h={420} at={r([115])} accent="#FF4655">
        <Label text="AVRUPA VALORANT LİGİ · 2025" a={r([115])} x={0} y={40} w={760} center size={38} color={D.muted} weight={900} />
        <Label text="NEREDEYSE 1/4'Ü TÜRK" a={r([115, "dörtte"])} x={0} y={150} w={760} center size={52} color={D.text} weight={900} />
        <Label text="Riot'un verileri" a={r([115, "Riot'un"])} x={0} y={300} w={760} center size={34} />
      </Glass>
      <Glass x={1000} y={220} w={760} h={420} at={r([116])} accent="#FF4655">
        <Label text="2026 · 12 TAKIMLIK LİG" a={r([116])} x={0} y={40} w={760} center size={38} color={D.muted} weight={900} />
        <Label text="4 TÜRK TAKIMI" a={r([116, "4'ü"])} x={0} y={150} w={760} center size={80} color={D.text} weight={900} />
        <Label text="en çok oyuncusu olan ülke" a={r([116, "ülke"])} x={0} y={300} w={760} center size={38} color={D.gold} weight={800} />
      </Glass>
    </AbsoluteFill>
  );
};

export const V2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="VALORANT'TA YOL" a={r([117])} x={0} y={60} w={1920} center size={56} color="#FF4655" weight={900} />
      <Road x={260} y={180} gap={180} size={60} color="#FF4655" steps={[
        { t: "DERECELİ", a: r([117, "dereceli"]) },
        { t: "PREMIER", sub: "oyun içi turnuvalar", a: r([117, "Premier"]) },
        { t: "CHALLENGERS TÜRKİYE", sub: "yerel lig", a: r([117, "Challengers"]) },
        { t: "17 YAŞ + YÜCELİK", sub: "resmî elemeler", a: r([118, "17"]) },
      ]} />
      <Glass x={1180} y={300} w={560} h={420} at={r([119])} accent={D.gold}>
        <Label text="KASIM 2026 · İLK TÜRKİYE ELEMESİ" a={r([119])} x={20} y={40} w={520} center size={34} color={D.muted} weight={900} />
        <Big from={0} to={256} a={r([119]) + 30} x={0} y={120} w={560} size={200} />
        <Label text="takım katıldı" a={r([119, "takım"])} x={0} y={340} w={560} center size={40} />
      </Glass>
    </AbsoluteFill>
  );
};

export const V3: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Glass x={160} y={90} w={1600} h={220} at={r([120])} accent="#FF4655">
        <Label text="Wo0t" a={r([120])} x={50} y={30} size={70} color={D.text} weight={900} />
        <LogoPop id="heretics" a={r([120, "Heretics'e"])} x={1400} y={20} size={170} />
        <Label text="Challengers Türkiye → 17 yaşında Team Heretics" a={r([120, "Heretics'e"])} x={50} y={130} w={1500} size={44} color={D.gold} weight={800} />
      </Glass>
      <Quote text="Sadece dereceli oynuyorum." who="Wo0t" a={r([121, "sadece"])} x={160} y={360} w={760} size={56} accent="#FF4655" />
      <Quote text="Üst seviyede birçok oyuncu silinip gidiyor. Bunun bana olmasına izin vermem." who="Wo0t" a={r([122, "silinip"]) - 12} x={1000} y={360} w={760} size={42} accent="#FF4655" />
      <Quote text="Bazı Türk oyuncularda ego sorunu var. Alçakgönüllü olun, yaptığınızı yapmaya devam edin." who="Alfajer · Fnatic (özetle)" a={r([124, "ego"])} x={160} y={720} w={1600} size={44} accent={D.gold} />
    </AbsoluteFill>
  );
};

export const V4: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Head size={86} y={80} words={[{ t: "ComeBack", a: r([125, "ComeBack'in"]) }, { t: "BAŞKA BİR DERS", a: r([125, "ders"]), hi: D.gold }]} />
      <Road x={330} y={280} gap={190} size={58} color={D.gold} steps={[
        { t: "BBL İLE NEREDEYSE HER TURNUVA", sub: "2025", a: r([126, "BBL"]) },
        { t: "TEAM HERETICS'E TRANSFER", a: r([126, "Heretics'e"]) },
        { t: "NİSAN 2026: YEDEĞE ALINDI", a: r([127, "yedeğe"]) },
      ]} />
      <LogoPop id="bbl" a={r([125]) + 20} x={1300} y={230} size={190} />
      <LogoPop id="heretics" a={r([126, "Heretics'e"])} x={1560} y={230} size={190} />
      <div style={{ position: "absolute", left: 1220, top: 640, rotate: "-6deg", padding: "14px 34px", border: `8px solid ${D.red}`, borderRadius: 14, color: D.red, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, opacity: fadeIn(f, r([127, "dil"])) }}>SEBEP: DİL ENGELİ</div>
      <Label text="yetenek değil" a={r([127, "yetenek"])} x={1240} y={800} size={44} color={D.text} weight={800} />
    </AbsoluteFill>
  );
};
