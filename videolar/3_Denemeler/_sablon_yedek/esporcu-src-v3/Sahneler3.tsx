// Bölüm 9–13: mobil, LoL/CS/dünya, yaş, toparlama, kapanış.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COND, SANS, clamp, fadeIn } from "./kit2";
import { Big, D, Glass, Head, Label, LogoPop, Masc, Photo, Pill, Quote, Road, useLocal } from "./ui";

type B = React.FC<{ s: number }>;

// 9 · Mobil: Calse'nin yolu
export const M1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const phone = fadeIn(f, r([129, "telefonla"]), 12);
  return (
    <AbsoluteFill>
      <Head size={92} y={90} words={[{ t: "MOBİL", a: r([128, "mobil"]), hi: D.green }, { t: "GÖZDEN KAÇAN YOL", a: r([128, "gözden"]) }]} />
      <div style={{ position: "absolute", left: 760, top: 300, width: 400, height: 680, borderRadius: 54, border: `10px solid ${D.text}`, background: "linear-gradient(160deg,#1a2a4a,#0b1222)", opacity: phone, scale: `${0.8 + phone * 0.2}`,
        display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
        <LogoPop id="g_pubgm" a={r([129, "telefonla"])} x={70} y={190} size={240} />
      </div>
      <Label text="Bilgisayardan önce telefon" a={r([129, "bilgisayardan"])} x={0} y={1012} w={1920} center size={42} color={D.text} weight={800} />
      <Masc pose="selam" a={r([128])} x={1400} y={560} size={420} />
    </AbsoluteFill>
  );
};

export const M2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="CALSE'NİN YOLU" a={r([130])} x={0} y={50} w={1920} center size={60} color={D.green} weight={900} />
      <Road x={200} y={160} gap={128} size={46} color={D.green} steps={[
        { t: "KÜÇÜK BİR KASABA", sub: "İstanbul'a 1.000 km · maddi zorluk", a: r([131, "kasabada"]) },
        { t: "BİLGİSAYAR YOK → İNTERNET KAFE", a: r([132, "internet"]) },
        { t: "ARKADAŞI PUBG MOBILE'I GÖSTERDİ", a: r([133, "PUBG"]) },
        { t: "SIRALAMADA PRO'LARLA AYNI MAÇLAR", a: r([134, "pro"]) },
        { t: "16 YAŞI BEKLEDİ, MAÇ İZLEDİ, ÇALIŞTI", a: r([135, "16"]) },
        { t: "ÇEVRESİNİ GENİŞLETTİ", sub: "“esporda en önemli şeylerden biri”", a: r([136, "çevresini"]) },
        { t: "S2G → 2022 DÜNYA ŞAMPİYONU", a: r([137, "S2G'ye"]) },
      ]} />
      <LogoPop id="s2g" a={r([137, "S2G'ye"])} x={1560} y={140} size={220} />
      <Photo src="img/5_internet_kafe.png" a={r([130])} x={1240} y={420} w={620} h={420} pos="40% 50%" accent={D.green} />
    </AbsoluteFill>
  );
};

export const M3: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Glass x={160} y={90} w={1600} h={200} at={r([138])} accent={D.purple}>
        <LogoPop id="s2g" a={r([138])} x={40} y={20} size={160} />
        <Label text="S2G'nin sahibi: yayıncı Barış G" a={r([138, "Barış"])} x={240} y={60} w={1300} size={58} color={D.text} weight={900} />
      </Glass>
      <Glass x={160} y={340} w={760} h={360} at={r([139])} accent={D.gold}>
        <Label text="2022 DÜNYA ŞAMPİYONLUĞU" a={r([139])} x={0} y={40} w={760} center size={40} color={D.muted} weight={900} />
        <Big from={0} to={400} a={r([139, "400"])} x={0} y={130} w={760} size={170} fmt={(n) => `${n} BİN $`} />
      </Glass>
      <Glass x={1000} y={340} w={760} h={360} at={r([140])} accent={D.gold}>
        <Label text="AĞUSTOS 2026 · DÜNYA KUPASI" a={r([140])} x={0} y={40} w={760} center size={40} color={D.muted} weight={900} />
        <Big from={0} to={555} a={r([140, "555"])} x={0} y={130} w={760} size={170} fmt={(n) => `${n} BİN $`} />
      </Glass>
      <LogoPop id="g_pubgm" a={r([141])} x={160} y={745} size={100} />
      <Pill text="11–13 ARALIK · PUBG MOBILE DÜNYA FİNALİ İSTANBUL'DA · 6 TÜRK TAKIMI" a={r([141])} x={290} y={760} size={44} bg={D.red} />
      <LogoPop id="g_mlbb" a={r([142])} x={160} y={865} size={100} />
      <Pill text="OCAK 2027 · MOBILE LEGENDS DÜNYA ŞAMPİYONASI TÜRKİYE'DE" a={r([142])} x={290} y={880} size={44} bg={D.blue} />
    </AbsoluteFill>
  );
};

export const M4: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={86} y={120} words={[{ t: "MOBİLDE", a: r([143]) }, { t: "KAPI", a: r([143, "kapı"]) }, { t: "ESKİSİNDEN", a: r([143, "eskisinden"]) }, { t: "GENİŞ", a: r([143, "geniş"]), hi: D.green }]} />
      <Road x={420} y={330} gap={190} size={56} color={D.green} steps={[
        { t: "OYUN İÇİ TURNUVA SİSTEMİ (2026)", a: r([144]) + 10 },
        { t: "HER ÜLKEDEN KÜRESEL FİNALE", a: r([144, "küresel"]) },
        { t: "TÜRKİYE: AMATÖR TURNUVALARDAN DÜNYA FİNALİNE", a: r([145]) },
      ]} />
    </AbsoluteFill>
  );
};

// 10 · LoL, CS, dünya
export const W1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const stops = [{ t: "TÜRKİYE", a: r([146]) + 20, x: 400, y: 620 }, { t: "İTALYA", a: r([147, "İtalya"]), x: 800, y: 560 }, { t: "FRANSA", a: r([147, "Fransa"]), x: 1150, y: 380 }, { t: "NAVI · LEC", a: r([147, "NAVI'ye"]), x: 1500, y: 250 }];
  return (
    <AbsoluteFill>
      <Head size={76} y={60} words={[{ t: "LOL'DE YOL", a: r([146]) }, { t: "YURT DIŞINDAN", a: r([146, "yurt"]), hi: D.blue }]} />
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
      <LogoPop id="navi" a={r([147, "NAVI'ye"])} x={1700} y={170} size={150} />
      <LogoPop id="g_lol" a={r([146])} x={150} y={110} size={190} />
      <Glass x={160} y={720} w={1600} h={260} at={r([148])} accent={D.gold}>
        <Label text="Rhilech · LEC'de yılın çaylağı" a={r([147, "çaylağı"])} x={50} y={30} size={44} color={D.gold} weight={900} />
        <Label text="“LEC'i 3 yıl önce izleyici olarak izliyordum, şimdi buradayım.”" a={r([148, "LEC'i"])} x={50} y={110} w={1500} size={48} color={D.text} weight={800} />
      </Glass>
    </AbsoluteFill>
  );
};

export const W2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={80} y={60} words={[{ t: "CS'DE", a: r([149, "CS'de"]) }, { t: "WICADIA", a: r([149, "Wicadia"]), hi: D.blue }]} />
      <Glass x={160} y={200} w={760} h={460} at={r([150])} accent={D.blue}>
        <Label text="2024 · 19 YAŞINDA" a={r([150])} x={0} y={40} w={760} center size={42} color={D.muted} weight={900} />
        <Big from={0} to={6000} a={r([150, "6.000'e"])} x={0} y={130} w={760} size={170} fmt={(n) => `~${n.toLocaleString("tr-TR")}`} />
        <Label text="FACEIT maçı" a={r([150, "FACEIT"])} x={0} y={330} w={760} center size={46} color={D.text} weight={800} />
      </Glass>
      <Glass x={1000} y={200} w={760} h={460} at={r([151])} accent={D.blue}>
        <Road x={50} y={60} gap={120} size={44} color={D.blue} steps={[
          { t: "EF AKADEMİ", a: r([151, "akademisinden"]) },
          { t: "EF ANA KADRO", a: r([151, "ana"]) },
          { t: "AURORA", a: r([151, "Aurora'ya"]) },
        ]} />
      </Glass>
      <LogoPop id="ef" a={r([151, "akademisinden"])} x={1560} y={250} size={150} />
      <LogoPop id="aurora" a={r([151, "Aurora'ya"])} x={1560} y={470} size={150} />
      <Pill text="LİSEYİ BIRAKIP TUTTURMAK KURAL DEĞİL, İSTİSNA" a={r([152, "istisna"]) - 10} x={300} y={760} size={50} bg={D.red} rot={-2} />
    </AbsoluteFill>
  );
};

export const W3: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={80} y={70} words={[{ t: "DÜNYADA DA", a: r([153]) }, { t: "AYNI", a: r([153, "aynı"]), hi: D.gold }]} />
      <Glass x={160} y={230} w={760} h={460} at={r([154])} accent={D.gold}>
        <LogoPop id="spirit" a={r([154, "Spirit'in"])} x={280} y={30} size={200} />
        <Label text="donk · CS2" a={r([154])} x={0} y={260} w={760} center size={56} color={D.text} weight={900} />
        <Label text="Spirit akademisi → 17 yaşında Major MVP" a={r([154, "17"])} x={30} y={350} w={700} center size={38} color={D.gold} weight={800} />
      </Glass>
      <Glass x={1000} y={230} w={760} h={460} at={r([155])} accent={D.purple}>
        <Label text="Peterbot · Fortnite" a={r([155])} x={0} y={60} w={760} center size={56} color={D.text} weight={900} />
        <Label text="2020'de başladı" a={r([155, "2020'de"])} x={0} y={170} w={760} center size={44} color={D.muted} weight={800} />
        <Label text="17 yaşında dünya şampiyonu · 200 bin $" a={r([155, "17"])} x={30} y={260} w={700} center size={44} color={D.gold} weight={900} />
        <LogoPop id="g_fortnite" a={r([155])} x={290} y={330} size={180} />
      </Glass>
      <Label text="Sıralama · açık turnuva · akademi → hâlâ çalışıyor" a={r([156, "Sıralama"])} x={0} y={790} w={1920} center size={48} color={D.text} weight={900} />
    </AbsoluteFill>
  );
};

// 11 · Yaş
export const Y1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const x = interpolate(f, [r([159]), r([159]) + 14], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Head size={90} y={140} words={[{ t: "GEÇ Mİ", a: r([157, "geç"]) }, { t: "KALDIM?", a: r([157, "kaldım"]), hi: D.purple }]} />
      <Glass x={360} y={380} w={1200} h={260} at={r([158, "laf"])} accent={D.muted}>
        <Label text="“Espor gençlerin işi, 25'inden sonra bitersin.”" a={r([158, "espor"])} x={40} y={95} w={1120} center size={40} color={D.text} weight={900} />
        <div style={{ position: "absolute", left: 40, right: 40, top: 128, height: 10, background: D.red, borderRadius: 5, scale: `${x} 1`, transformOrigin: "left" }} />
      </Glass>
      <Pill text="BENCE ARTIK ESKİSİ KADAR DOĞRU DEĞİL" a={r([159])} x={500} y={720} size={52} bg={D.green} color={D.bg} />
    </AbsoluteFill>
  );
};

export const Y2: B = ({ s }) => {
  const r = useLocal(s);
  const ppl: { n: string; age: number; sub: string; a: number; c: string }[] = [
    { n: "FAKER", age: 30, sub: "2024 + 2025 Worlds · T1'de 2029'a kadar", a: r([160, "Faker"]), c: D.red },
    { n: "FALLEN", age: 35, sub: "FURIA lideri · IEM Köln finali", a: r([161, "FalleN"]), c: D.gold },
    { n: "XANTARES", age: 31, sub: "24 Kasım Major'ında sahnede", a: r([163, "XANTARES"]), c: D.blue },
    { n: "S1MPLE", age: 29, sub: "iniş çıkışlı ama hâlâ oynuyor", a: r([164, "s1mple"]), c: D.purple },
  ];
  return (
    <AbsoluteFill>
      {ppl.map((p, i) => (
        <Glass key={p.n} x={90 + i * 440} y={150} w={410} h={720} at={p.a} accent={p.c}>
          <Label text={p.n} a={p.a} x={0} y={50} w={410} center size={62} color={D.text} weight={900} />
          <Big from={18} to={p.age} a={p.a + 4} x={0} y={160} w={410} size={230} color={p.c} />
          <Label text="YAŞINDA" a={p.a + 8} x={0} y={420} w={410} center size={40} color={D.muted} weight={900} />
          <Label text={p.sub} a={p.a + 14} x={30} y={500} w={350} center size={32} color={D.text} weight={700} />
          {p.n === "FAKER" && <LogoPop id="t1" a={p.a + 10} x={150} y={600} size={110} />}
          {p.n === "FALLEN" && <Pill text="2026 SONUNDA BIRAKIYOR" a={r([162, "sonunda"])} x={22} y={620} size={30} bg={D.red} />}
        </Glass>
      ))}
    </AbsoluteFill>
  );
};

export const Y3: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={76} y={70} words={[{ t: "HER KARİYER", a: r([165]) }, { t: "DÜZ BİR ÇİZGİ DEĞİL", a: r([165, "düz"]), hi: D.gold }]} />
      <Glass x={160} y={230} w={760} h={360} at={r([166])} accent={D.muted}>
        <Label text="MAJ3R · Temmuz 2026" a={r([166])} x={40} y={40} size={46} color={D.gold} weight={900} />
        <Label text="Ailesine odaklanmak için ara verdi" a={r([166, "ailesine"])} x={40} y={140} w={680} size={48} color={D.text} weight={800} />
      </Glass>
      <Glass x={1000} y={230} w={760} h={360} at={r([167])} accent={D.muted}>
        <Label text="Stend · 25 yaşında" a={r([167])} x={40} y={40} size={46} color={D.gold} weight={900} />
        <Label text="Tükendiğini söyleyip bıraktı, okula dönüyor" a={r([167]) + 15} x={40} y={140} w={680} size={44} color={D.text} weight={800} />
      </Glass>
      <Label text="Bazıları sebebini açıklamadan bırakıyor · nedenini bilmiyoruz" a={r([168])} x={0} y={650} w={1920} center size={40} color={D.muted} weight={800} />
      <Head size={70} y={780} words={[{ t: "YAŞ DUVAR DEĞİL", a: r([169, "yaş"]) }, { t: "ODAK", a: r([170, "odağını"]), hi: D.red }, { t: "VE", a: r([170, "ve"]) }, { t: "PLAN", a: r([170, "planlamak"]), hi: D.blue }]} />
    </AbsoluteFill>
  );
};

// 12 · Toparlama: kontrol listesi
export const T1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const items: { t: string; sub: string; a: number }[] = [
    { t: "OYUNUNU SEÇ", sub: "Valorant: Premier · Mobil: oyun içi turnuva · CS: FACEIT · LoL: yurt dışı", a: r([173]) },
    { t: "DİL", sub: "yabancı dil artık yeteneğin parçası", a: r([175]) },
    { t: "ÇEVRE", sub: "doğru insanlarla tanışmak", a: r([176]) },
    { t: "YAYINCILIK", sub: "pro olmak tek kapı değil", a: r([177]) },
    { t: "OKUL = SİGORTA", sub: "B planı değil", a: r([180]) },
  ];
  return (
    <AbsoluteFill>
      <Head size={66} y={80} words={[{ t: "OLUNUR MU?", a: r([171, "olunur"]) }, { t: "BENCE OLUNUYOR", a: r([172, "olunuyor"]), hi: D.green }]} />
      <Label text="ama artık tek bir yoldan değil" a={r([172, "tek"])} x={0} y={160} w={1920} center size={42} color={D.muted} weight={800} />
      {items.map((it, i) => {
        const on = fadeIn(f, it.a, 10);
        const tick = interpolate(f, [it.a + 6, it.a + 16], [0, 1], clamp);
        return (
          <div key={it.t} style={{ position: "absolute", left: 220, top: 240 + i * 155, width: 1480, height: 136, opacity: on, translate: `${(1 - on) * 80}px 0px`, display: "flex", alignItems: "center", gap: 34,
            background: D.glass, border: `3px solid ${i === 4 ? D.red : D.edge}`, borderRadius: 20, padding: "0 30px" }}>
            <svg width={86} height={86} viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="16" fill="none" stroke={D.green} strokeWidth="8" />
              <path d="M24 52l18 18 36-40" fill="none" stroke={D.green} strokeWidth="11" strokeLinecap="round" strokeDasharray="90" strokeDashoffset={90 * (1 - tick)} /></svg>
            <div>
              <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 58, color: D.text, lineHeight: 1 }}>{it.t}</div>
              <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, color: D.muted, marginTop: 6 }}>{it.sub}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const T2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Photo src="img/6_kavsak.png" a={r([179]) - 10} x={0} y={0} w={1920} h={1080} accent="transparent" />
      <Quote text="Gençlere tavsiyem, öncelikleri okulları olmalı." who="XANTARES · 2019" a={r([179])} x={260} y={120} w={1400} size={60} accent={D.red} solid />
      <Head size={90} y={600} words={[{ t: "B PLANI DEĞİL,", a: r([180, "B"]) }, { t: "SİGORTA", a: r([180, "sigorta"]), hi: D.gold }]} />
      <Label text="En iyiler bile bir gün ara veriyor; o gün elinde bir şey olsun." a={r([181])} x={0} y={790} w={1920} center size={44} color={D.text} weight={800} />
    </AbsoluteFill>
  );
};

// 13 · Kapanış
export const Z1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Head size={96} y={150} words={[{ t: "SİZCE", a: r([183, "Sizce"]) }, { t: "OLUNUR MU?", a: r([183, "olunur"]), hi: D.red }]} />
      {["BİLGİSAYAR", "TELEFON"].map((t, i) => (
        <Pill key={t} text={t} a={r([184, i ? "telefonda" : "bilgisayarda"])} x={560 + i * 460} y={340} size={60} bg={i ? D.green : D.blue} />
      ))}
      <Label text="Hangi oyunda? Yorumlara yazın." a={r([184, "oyunda"])} x={0} y={500} w={1920} center size={56} color={D.text} weight={900} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 650, display: "flex", justifyContent: "center", gap: 40, opacity: fadeIn(f, r([186])) }}>
        {["👍 BEĞEN", "🔔 ABONE OL"].map((t) => (
          <div key={t} style={{ padding: "16px 40px", borderRadius: 16, background: t.includes("ABONE") ? D.red : D.blue, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 60, color: "#fff" }}>{t}</div>
        ))}
      </div>
      <Masc pose="selam" a={r([182])} x={1440} y={560} size={460} />
    </AbsoluteFill>
  );
};
