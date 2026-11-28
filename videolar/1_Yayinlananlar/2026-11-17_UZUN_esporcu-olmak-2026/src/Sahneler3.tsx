// Bölüm 9–13: mobil, LoL/CS/dünya, yaş, toparlama, kapanış.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COND, Icon, IconName, Logo, SANS, clamp, fadeIn, sp } from "./kit2";
import { Big, D, Glass, Head, Label, LogoPop, Masc, Photo, Pill, Pro, Quote, Road, useLocal } from "./ui";

type B = React.FC<{ s: number }>;

// 9 · Mobil: Calse'nin yolu
export const M1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const phone = fadeIn(f, r([137, "telefonla"]), 12);
  return (
    <AbsoluteFill>
      <Head size={92} y={90} words={[{ t: "MOBİL", a: r([136, "mobil"]), hi: D.green }, { t: "GÖZDEN KAÇAN YOL", a: r([136, "gözden"]) }]} />
      <div style={{ position: "absolute", left: 760, top: 300, width: 400, height: 680, borderRadius: 54, border: `10px solid ${D.text}`, background: "linear-gradient(160deg,#1a2a4a,#0b1222)", opacity: phone, scale: `${0.8 + phone * 0.2}`,
        display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
        <LogoPop id="g_pubgm" a={r([137, "telefonla"])} x={70} y={190} size={240} />
      </div>
      <Label text="Bilgisayardan önce telefon" a={r([137, "bilgisayardan"])} x={0} y={1012} w={1920} center size={42} color={D.text} weight={800} />
      <Masc pose="selam" a={r([136])} x={1400} y={560} size={420} />
    </AbsoluteFill>
  );
};

export const M2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="CALSE'NİN YOLU" a={r([138])} x={0} y={50} w={1920} center size={60} color={D.text} weight={900} />
      <Road x={200} y={160} gap={128} size={46} color={D.green} steps={[
        { t: "KÜÇÜK BİR KASABA", sub: "İstanbul'a 1.000 km · maddi zorluk", a: r([139, "kasabada"]) },
        { t: "BİLGİSAYAR YOK → İNTERNET KAFE", a: r([140, "internet"]) },
        { t: "ARKADAŞI PUBG MOBILE'I GÖSTERDİ", a: r([141, "PUBG"]) },
        { t: "SIRALAMADA PRO'LARLA AYNI MAÇLAR", a: r([142, "pro"]) },
        { t: "16 YAŞI BEKLEDİ, MAÇ İZLEDİ, ÇALIŞTI", a: r([143, "16"]) },
        { t: "ÇEVRESİNİ GENİŞLETTİ", sub: "“esporda en önemli şeylerden biri”", a: r([144, "çevresini"]) },
        { t: "S2G → 2022 DÜNYA ŞAMPİYONU", a: r([145, "S2G'ye"]) },
      ]} />
      <Pro id="calse" name="Calse" a={r([138])} x={1290} y={110} w={300} h={470} pos="50% 0%" accent={D.green} />
      <LogoPop id="s2g" a={r([145, "S2G'ye"])} x={1620} y={130} size={200} />
      <LogoPop id="g_pubgm" plate="dark" a={r([141, "PUBG"])} x={1050} y={404} size={170} h={96} />
      <Photo src="img/5_internet_kafe.png" a={r([140, "internet"])} x={1240} y={610} w={620} h={360} pos="40% 50%" accent={D.green} />
    </AbsoluteFill>
  );
};

export const M3: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Glass x={160} y={90} w={1600} h={200} at={r([146])} accent={D.purple}>
        <LogoPop id="s2g" a={r([146])} x={40} y={20} size={160} />
        <div style={{ position: "absolute", left: 240, top: 60, width: 1300, fontFamily: SANS, fontWeight: 900, fontSize: 58, color: D.text, lineHeight: 1.2, textShadow: "0 2px 12px rgba(0,0,0,0.95)" }}>
          <span style={{ opacity: fadeIn(f, r([146, "sahibi"]), 10) }}>S2G'nin sahibi: </span><span style={{ opacity: fadeIn(f, r([146, "Barış"]), 10) }}>yayıncı Barış G</span>
        </div>
      </Glass>
      <Glass x={160} y={340} w={760} h={360} at={r([147, "şampiyonluk"])} accent={D.gold}>
        <Label text="2022 DÜNYA ŞAMPİYONLUĞU" a={r([147, "şampiyonluk"])} x={0} y={40} w={760} center size={40} color={D.muted} weight={900} />
        <Big from={0} to={400} a={r([147, "400"])} x={0} y={130} w={760} size={170} fmt={(n) => `${n} BİN $`} />
      </Glass>
      <Glass x={1000} y={340} w={760} h={360} at={r([148, "Dünya"])} accent={D.gold}>
        <Label text="AĞUSTOS 2026 · DÜNYA KUPASI" a={r([148, "Dünya"])} x={0} y={40} w={760} center size={40} color={D.muted} weight={900} />
        <Big from={0} to={555} a={r([148, "Dünya"])} len={r([148, "555"]) - r([148, "Dünya"]) + 6} x={0} y={110} w={760} size={150} fmt={(n) => `${n} BİN $`} />
        <LogoPop id="g_pubgm" plate="dark" a={r([148, "PUBG"])} x={290} y={272} size={180} h={72} />
      </Glass>
      <LogoPop id="g_pubgm" a={r([149, "PUBG"])} x={140} y={712} size={130} h={110} />
      <Pill text="11–13 ARALIK · PUBG MOBILE DÜNYA FİNALİ İSTANBUL'DA · 6 TÜRK TAKIMI" a={r([149, "türk"])} x={290} y={740} size={44} bg={D.red} />
      <LogoPop id="g_mlbb" a={r([150, "Mobile"])} x={40} y={850} size={230} h={110} plate="dark" />
      <Pill text="OCAK 2027 · MOBILE LEGENDS DÜNYA ŞAMPİYONASI TÜRKİYE'DE" a={r([150, "Mobile"])} x={290} y={875} size={44} bg={D.blue} />
    </AbsoluteFill>
  );
};

export const M4: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={86} y={120} words={[{ t: "MOBİLDE", a: r([151]) }, { t: "KAPI", a: r([151, "kapı"]) }, { t: "ESKİSİNDEN", a: r([151, "eskisinden"]) }, { t: "GENİŞ", a: r([151, "geniş"]), hi: D.green }]} />
      <LogoPop id="g_pubgm" a={r([152, "PUBG"])} x={110} y={330} size={260} h={190} />
      <Road x={420} y={330} gap={190} size={56} color={D.green} steps={[
        { t: "OYUN İÇİ TURNUVA SİSTEMİ (2026)", a: r([152, "turnuva"]) },
        { t: "HER ÜLKEDEN KÜRESEL FİNALE", a: r([152, "küresel"]) },
        { t: "TÜRKİYE: AMATÖR TURNUVALARDAN DÜNYA FİNALİNE", a: r([153]) },
      ]} />
    </AbsoluteFill>
  );
};

// 10 · LoL, CS, dünya
export const W1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const stops = [{ t: "TÜRKİYE", a: r([154]) + 20, x: 400, y: 620 }, { t: "İTALYA", a: r([155, "İtalya"]), x: 800, y: 560 }, { t: "FRANSA", a: r([155, "Fransa"]), x: 1150, y: 380 }, { t: "NAVI · LEC", a: r([155, "NAVI'ye"]), x: 1500, y: 250 }];
  return (
    <AbsoluteFill>
      <Head size={76} y={60} words={[{ t: "LOL'DE YOL", a: r([154]) }, { t: "YURT DIŞINDAN", a: r([154, "yurt"]), hi: D.blue }]} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {stops.slice(1).map((st, i) => {
          const p = interpolate(f, [st.a - 10, st.a + 8], [0, 1], clamp);
          const a = stops[i];
          return <line key={i} x1={a.x} y1={a.y} x2={a.x + (st.x - a.x) * p} y2={a.y + (st.y - a.y) * p} stroke={D.gold} strokeWidth={8} strokeDasharray="18 12" />;
        })}
      </svg>
      {stops.map((st, i) => (
        <Pill key={st.t} text={st.t} a={st.a} x={st.x - 90} y={st.y - 40} size={44} bg={i === 3 ? D.gold : D.blue} color={i === 3 ? D.bg : "#fff"} />
      ))}
      <LogoPop id="navi" a={r([155, "NAVI'ye"])} x={1700} y={170} size={150} />
      <LogoPop id="g_lol" a={r([154])} x={150} y={110} size={190} plate="dark" />
      <Glass x={540} y={720} w={1220} h={260} at={r([156, "güzel"])} accent={D.gold}>
        <Label text="Rhilech · LEC'de yılın çaylağı" a={r([156, "güzel"])} x={50} y={30} size={44} color={D.gold} weight={900} />
        <Label text="“LEC'i 3 yıl önce izleyici olarak izliyordum, şimdi buradayım.”" a={r([156, "LEC'i"])} x={50} y={110} w={1120} size={44} color={D.text} weight={800} />
      </Glass>
      <Pro id="rhilech" name="Rhilech" a={r([155, "Rhilech"])} x={160} y={690} w={350} h={320} pos="50% 30%" />
    </AbsoluteFill>
  );
};

export const W2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={80} y={60} words={[{ t: "CS'DE", a: r([157, "CS'de"]) }, { t: "WICADIA", a: r([157, "Wicadia"]), hi: D.blue }]} />
      <LogoPop id="g_cs2" plate="dark" a={r([157, "CS'de"])} x={1480} y={70} size={260} h={100} />
      <Pro id="wicadia" name="Wicadia" a={r([157, "Wicadia"])} x={160} y={200} w={330} h={460} pos="50% 30%" accent={D.blue} />
      <Glass x={510} y={200} w={460} h={460} at={r([158])} accent={D.blue}>
        <Label text="2024 · 19 YAŞINDA" a={r([158])} x={0} y={40} w={460} center size={36} color={D.muted} weight={900} />
        <Big from={0} to={6000} a={r([158, "6.000'e"])} x={0} y={140} w={460} size={120} fmt={(n) => `~${n.toLocaleString("tr-TR")}`} />
        <Label text="FACEIT maçı" a={r([158, "FACEIT"])} x={0} y={330} w={460} center size={42} color={D.text} weight={800} />
      </Glass>
      <Glass x={1000} y={200} w={760} h={460} at={r([159])} accent={D.blue}>
        <Road x={50} y={60} gap={120} size={44} color={D.blue} steps={[
          { t: "EF AKADEMİ", a: r([159, "akademisinden"]) },
          { t: "EF ANA KADRO", a: r([159, "ana"]) },
          { t: "AURORA", a: r([159, "Aurora'ya"]) },
        ]} />
      </Glass>
      <LogoPop id="ef" a={r([159, "Eternal"])} x={1560} y={250} size={150} />
      <LogoPop id="aurora" a={r([159, "Aurora'ya"])} x={1560} y={470} size={150} />
      <Pill text="LİSEYİ BIRAKIP TUTTURMAK KURAL DEĞİL, İSTİSNA" a={r([160, "istisna"]) - 10} x={300} y={760} size={50} bg={D.red} rot={-2} />
    </AbsoluteFill>
  );
};

export const W3: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={80} y={70} words={[{ t: "DÜNYADA DA", a: r([161]) }, { t: "AYNI", a: r([161, "aynı"]), hi: D.gold }]} />
      <Glass x={160} y={230} w={760} h={460} at={r([162])} accent={D.gold}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 280, height: 460 }}><Img src={staticFile("oyuncu/donk.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 15%", filter: "brightness(0.82) contrast(1.08)" }} />
          <div data-qa-ignore style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 160, background: "linear-gradient(180deg, rgba(12,20,40,0) 0%, rgba(12,20,40,0.95) 100%)" }} /></div>
        <LogoPop id="spirit" plate="dark" a={r([162, "Spirit'in"])} x={300} y={40} size={440} h={150} />
        <Label text="donk · CS2" a={r([162])} x={290} y={220} w={470} center size={52} color={D.text} weight={900} />
        <Label text="Spirit akademisi → 17 yaşında Major MVP" a={r([162, "17"])} x={310} y={320} w={430} center size={34} color={D.gold} weight={800} />
      </Glass>
      <Glass x={1000} y={230} w={760} h={460} at={r([163])} accent={D.purple}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 300, height: 460, overflow: "hidden", background: "#0b1222" }}><Img src={staticFile("oyuncu/peterbot.jpg")} style={{ position: "absolute", left: 0, top: 44, width: 300, height: 460, objectFit: "cover", objectPosition: "45% 0%" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 44, height: 50, background: "linear-gradient(180deg, #0b1222 0%, rgba(11,18,34,0) 100%)" }} /></div>
        <Label text="Peterbot" a={r([163])} x={300} y={40} w={460} center size={52} color={D.text} weight={900} />
        <Label text="Fortnite · 2020'de başladı" a={r([163, "2020'de"])} x={300} y={120} w={460} center size={30} color={D.muted} weight={800} />
        <Label text="17 yaşında" a={r([163, "17"])} x={300} y={180} w={460} center size={36} color={D.gold} weight={900} />
        <Label text="dünya şampiyonu" a={r([163, "dünya"])} x={300} y={226} w={460} center size={36} color={D.gold} weight={900} />
        <Label text="200 bin $" a={r([163, "200"])} x={300} y={272} w={460} center size={36} color={D.gold} weight={900} />
        <LogoPop id="g_fortnite" a={r([163])} x={470} y={330} size={110} />
      </Glass>
      <Label text="Sıralama · açık turnuva · akademi → hâlâ çalışıyor" a={r([164, "Sıralama"])} x={0} y={790} w={1920} center size={48} color={D.text} weight={900} />
    </AbsoluteFill>
  );
};

// 11 · Yaş
export const Y1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const x = interpolate(f, [r([167]), r([167]) + 14], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Head size={90} y={140} words={[{ t: "GEÇ Mİ", a: r([165, "geç"]) }, { t: "KALDIM?", a: r([165, "kaldım"]), hi: D.purple }]} />
      <Glass x={360} y={380} w={1200} h={260} at={r([166, "laf"])} accent={D.muted}>
        <Label text="“Espor gençlerin işi, 25'inden sonra bitersin.”" a={r([166, "espor"])} x={40} y={95} w={1120} center size={40} color={D.text} weight={900} />
        <div style={{ position: "absolute", left: 40, right: 40, top: 128, height: 10, background: D.red, borderRadius: 5, scale: `${x} 1`, transformOrigin: "left" }} />
      </Glass>
      <Pill text="ARTIK ESKİSİ KADAR DOĞRU DEĞİL" a={r([167])} x={500} y={720} size={52} bg={D.green} color={D.bg} />
    </AbsoluteFill>
  );
};

export const Y2: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const ppl: { n: string; age: number; sub: string; a: number; ageA: number; subA: number; logoA: number; c: string }[] = [
    { n: "FAKER", age: 30, sub: "2023 · 2024 · 2025 Worlds, üst üste üç", a: r([168, "Faker"]), ageA: r([168, "30"]), subA: r([168, "2023"]), logoA: r([169, "T1"]), c: D.red },
    { n: "FALLEN", age: 35, sub: "FURIA lideri · IEM Köln finali", a: r([170, "FalleN"]), ageA: r([170, "35"]), subA: r([170, "IEM"]), logoA: r([170, "FURIA'nın"]), c: D.gold },
    { n: "XANTARES", age: 31, sub: "24 Kasım Major'ında sahnede", a: r([172, "XANTARES"]), ageA: r([172, "31"]), subA: r([172, "24"]), logoA: 0, c: D.blue },
    { n: "S1MPLE", age: 29, sub: "iniş çıkışlı ama hâlâ oynuyor", a: r([173, "s1mple"]), ageA: r([173, "29"]), subA: r([173, "iniş"]), logoA: 0, c: D.purple },
  ];
  return (
    <AbsoluteFill>
      {ppl.map((p, i) => (
        <Glass key={p.n} x={90 + i * 440} y={150} w={410} h={720} at={p.a} accent={p.c}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 410, height: 270 }}><Img src={staticFile(`oyuncu/${p.n.toLowerCase()}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 80, background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(12,20,40,0.95) 100%)" }} /></div>
          <Label text={p.n} a={p.a} x={0} y={225} w={410} center size={52} color={D.text} weight={900} />
          <Big from={p.age} to={p.age} a={p.ageA} x={0} y={290} w={410} size={170} color={p.c} />
          <Label text="YAŞINDA" a={p.ageA + 4} x={0} y={480} w={410} center size={36} color={D.muted} weight={900} />
          <Label text={p.sub} a={p.subA} x={30} y={540} w={350} center size={30} color={D.text} weight={700} />
          {p.n === "FAKER" && <LogoPop id="t1" a={p.logoA} x={160} y={625} size={90} />}
          {p.n === "FALLEN" && <LogoPop id="furia" a={p.logoA} x={165} y={620} size={80} />}
        </Glass>
      ))}
      <div style={{ opacity: 1 - fadeIn(f, r([170, "FalleN"]) - 4, 8) }}>
        <Pill text="FAKER · GELMİŞ GEÇMİŞ EN İYİ LOL OYUNCUSU OLARAK ANILIYOR" a={r([169, "gelmiş"])} x={90} y={905} size={40} bg={D.red} />
      </div>
      <Pill text="2026 SONUNDA BIRAKIYOR" a={r([171, "sonunda"])} x={560} y={895} size={34} bg={D.red} />
    </AbsoluteFill>
  );
};

export const Y3: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={76} y={70} words={[{ t: "HER KARİYER", a: r([174]) }, { t: "DÜZ BİR ÇİZGİ DEĞİL", a: r([174, "düz"]), hi: D.gold }]} />
      <Glass x={160} y={230} w={760} h={360} at={r([175])} accent={D.muted}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 260, height: 360 }}><Img src={staticFile("oyuncu/maj3r.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }} /></div>
        <Label text="MAJ3R · Temmuz 2026" a={r([175])} x={290} y={40} w={450} size={36} color={D.gold} weight={900} />
        <Label text="Ailesine odaklanmak için ara verdi" a={r([175, "ailesine"])} x={290} y={130} w={440} size={44} color={D.text} weight={800} />
      </Glass>
      <Glass x={1000} y={230} w={760} h={360} at={r([176])} accent={D.muted}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 260, height: 360 }}><Img src={staticFile("oyuncu/stend.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }} /></div>
        <Label text="Stend · 25 yaşında" a={r([176])} x={290} y={40} w={450} size={36} color={D.gold} weight={900} />
        <Label text="Tükendiğini söyleyip bıraktı, okula dönüyor" a={r([176]) + 15} x={290} y={130} w={440} size={40} color={D.text} weight={800} />
      </Glass>
      <Label text="Bazıları sebebini açıklamadan bırakıyor · nedenini bilmiyoruz" a={r([177])} x={0} y={650} w={1920} center size={40} color={D.muted} weight={800} />
      <Head size={70} y={780} words={[{ t: "YAŞ DUVAR DEĞİL", a: r([178, "yaş"]) }, { t: "ODAK", a: r([179, "odağını"]), hi: D.red }, { t: "VE", a: r([179, "ve"]) }, { t: "PLAN", a: r([179, "planlamak"]), hi: D.blue }]} />
    </AbsoluteFill>
  );
};

// 12 · Toparlama: kontrol listesi
export const T1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const items: { t: string; sub: string; a: number; subA?: number; icon?: IconName; logos?: { id: string; a: number }[]; pros?: { id: string; name: string; a: number }[] }[] = [
    { t: "OYUNUNU SEÇ", sub: "Premier · oyun içi turnuva · FACEIT · yurt dışı", subA: r([183, "premier"]), a: r([182]),
      logos: [{ id: "g_valorant", a: r([183, "valorant'ta"]) }, { id: "g_pubgm", a: r([183, "mobilde"]) }, { id: "g_cs2", a: r([183, "cs'de"]) }, { id: "g_lol", a: r([183, "lol'de"]) }] },
    { t: "DİL", sub: "yabancı dil artık yeteneğin parçası", a: r([184]), icon: "chat",
      pros: [{ id: "comeback", name: "ComeBack", a: r([184, "ComeBack'in"]) }, { id: "woxic", name: "woxic", a: r([184, "woxic'in"]) }] },
    { t: "ÇEVRE", sub: "doğru insanlarla tanışmak", a: r([185]), icon: "people" },
    { t: "YAYINCILIK", sub: "pro olmak tek kapı değil", a: r([186]), icon: "eye",
      logos: [{ id: "bushido", a: r([187, "türkiye"]) }, { id: "s2g", a: r([187, "pubg"]) }] },
    { t: "OKUL = SİGORTA", sub: "B planı değil", a: r([188]), icon: "briefcase" },
  ];
  return (
    <AbsoluteFill>
      <Head size={66} y={80} words={[{ t: "OLUNUR MU?", a: r([180]) }, { t: "OLUNUYOR", a: r([181, "olunuyor"]), hi: D.green }]} />
      <Label text="ama artık tek bir yoldan değil" a={r([181, "tek"])} x={0} y={160} w={1920} center size={42} color={D.muted} weight={800} />
      {items.map((it, i) => {
        const on = fadeIn(f, it.a, 10);
        const tick = interpolate(f, [it.a + 6, it.a + 16], [0, 1], clamp);
        return (
          <div key={it.t} style={{ position: "absolute", left: 120, top: 240 + i * 155, width: 1680, height: 136, opacity: on, translate: `${(1 - on) * 80}px 0px`, display: "flex", alignItems: "center", gap: 34,
            background: D.glass, border: `3px solid ${i === 4 ? D.red : D.edge}`, borderRadius: 20, padding: "0 30px" }}>
            <svg width={86} height={86} viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="16" fill="none" stroke={D.green} strokeWidth="8" />
              <path d="M24 52l18 18 36-40" fill="none" stroke={D.green} strokeWidth="11" strokeLinecap="round" strokeDasharray="90" strokeDashoffset={90 * (1 - tick)} /></svg>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 58, color: D.text, lineHeight: 1 }}>{it.t}</div>
              <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, color: D.muted, marginTop: 6, opacity: it.subA ? fadeIn(f, it.subA) : 1 }}>{it.sub}</div>
            </div>
            {it.pros && (
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                {it.pros.map((p) => (
                  <div key={p.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, opacity: Math.min(1, sp(f, p.a) * 1.8), scale: `${0.5 + 0.5 * sp(f, p.a)}` }}>
                    <Img src={staticFile(`oyuncu/${p.id}.jpg`)} style={{ width: 86, height: 86, objectFit: "cover", objectPosition: "50% 25%", borderRadius: 14, border: `3px solid ${D.gold}`, boxSizing: "border-box" }} />
                    <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: D.text, lineHeight: 1, whiteSpace: "nowrap" }}>{p.name}</div>
                  </div>
                ))}
              </div>
            )}
            {it.logos && (
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                {it.logos.map((l) => {
                  // beyaz/koyu logolar koyu plakada, renkliler açık plakada; geniş logolara geniş kutu; takım logolarının altında ad
                  const dark = ["g_cs2", "g_lol", "g_pubgm"].includes(l.id);
                  const wide = ["g_cs2", "g_lol"].includes(l.id);
                  const cap = ({ bushido: "BUSHIDO WILDCATS", s2g: "S2G" } as Record<string, string>)[l.id];
                  const bw = wide ? 190 : 112;
                  const bh = cap ? 80 : 112;
                  return (
                    <div key={l.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, opacity: Math.min(1, sp(f, l.a) * 1.8), scale: `${0.5 + 0.5 * sp(f, l.a)}` }}>
                      <div style={{ width: bw, height: bh, background: dark ? "#1b2233" : "rgba(240,244,252,0.95)", border: dark ? "3px solid rgba(226,180,75,0.8)" : undefined, borderRadius: 16, padding: 8, boxSizing: "border-box" }}>
                        <Logo id={l.id} size={bw - 16} style={{ width: bw - 16, height: bh - 16 }} />
                      </div>
                      {cap && <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 36, color: D.text, lineHeight: 1, whiteSpace: "nowrap" }}>{cap}</div>}
                    </div>
                  );
                })}
              </div>
            )}
            {it.icon && <div style={{ opacity: fadeIn(f, it.a + 8), scale: `${0.6 + 0.4 * sp(f, it.a + 8)}` }}><Icon n={it.icon} size={92} color={D.gold} /></div>}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const T2: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo src="img/6_kavsak.png" a={r([188]) - 10} x={0} y={0} w={1920} h={1080} accent="transparent" />
      <Quote text="Gençlere tavsiyem, öncelikleri okulları olmalı." who="XANTARES · 2019" a={r([188])} x={260} y={120} w={1400} size={60} accent={D.red} solid />
      {/* yazı arkadaki kişinin kafasına binmesin: yarı saydam koyu bant */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 570, height: 310, background: "linear-gradient(180deg, rgba(6,11,24,0) 0%, rgba(6,11,24,0.82) 14%, rgba(6,11,24,0.82) 86%, rgba(6,11,24,0) 100%)", opacity: fadeIn(f, r([189, "B"]) - 4, 10) }} />
      <Head size={90} y={600} words={[{ t: "B PLANI DEĞİL,", a: r([189, "B"]) }, { t: "SİGORTA", a: r([189, "sigorta"]), hi: D.gold }]} />
      <Label text="En iyiler bile bir gün ara veriyor; o gün elinde bir şey olsun." a={r([190])} x={0} y={790} w={1920} center size={44} color={D.text} weight={800} />
    </AbsoluteFill>
  );
};

// 13 · Kapanış
export const Z1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Head size={96} y={150} words={[{ t: "SİZCE", a: r([192, "Sizce"]) }, { t: "OLUNUR MU?", a: r([192, "olunur"]), hi: D.red }]} />
      {["BİLGİSAYAR", "TELEFON"].map((t, i) => (
        <Pill key={t} text={t} a={r([193, i ? "telefonda" : "bilgisayarda"])} x={560 + i * 460} y={315} size={60} bg={i ? D.green : D.blue} />
      ))}
      <Label text="Hangi oyunda?" a={r([193, "oyunda"])} x={0} y={428} w={1920} center size={56} color={D.text} weight={900} />
      <div style={{ position: "absolute", left: 400, top: 525, width: 1100, height: 170, borderRadius: 22, background: "rgba(8,12,24,0.92)", border: "3px solid rgba(226,180,75,0.55)", opacity: fadeIn(f, r([193, "oyunda"])) }} />
      {([["g_valorant", 425, 140, 140], ["g_pubgm", 590, 140, 140], ["g_cs2", 755, 240, 110], ["g_lol", 1020, 210, 120], ["g_mlbb", 1255, 210, 120]] as const).map(([id, x, w, h], i) => (
        <LogoPop key={id} id={id} a={r([193, "oyunda"]) + 6 + i * 4} x={x} y={610 - h / 2} size={w} h={h} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", gap: 40, opacity: fadeIn(f, r([194])) }}>
        {["👍 BEĞEN", "🔔 ABONE OL"].map((t) => (
          <div key={t} style={{ padding: "16px 40px", borderRadius: 16, background: t.includes("ABONE") ? D.red : D.blue, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 60, color: "#fff" }}>{t}</div>
        ))}
      </div>
      <Masc pose="selam" a={r([191])} x={1500} y={600} size={420} />
    </AbsoluteFill>
  );
};
