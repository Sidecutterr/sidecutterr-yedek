// Bölüm 1–4: kanca, pandemi, altın yıllar, kulüpler çekiliyor.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COND, Icon, SANS, clamp, fadeIn } from "./kit2";
import { Bars, Big, D, Glass, Head, Label, LogoPop, Masc, Photo, Pill, Pro, Quote, useLocal } from "./ui";

type B = React.FC<{ s: number }>;

// 1 · Dört kart: üç parlak tablo + kırmızı sıfır
export const K1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const LG = ["g_pubgm", "g_valorant", "g_cs2", "g_lol"];
  const cards: { t: string; sub: string; a: number; c: string; big: string }[] = [
    { t: "PUBG MOBILE", sub: "DÜNYA ŞAMPİYONU", a: r([0, "PUBG"]), c: D.gold, big: "" },
    { t: "VALORANT", sub: "AVRUPA'DA EN ÇOK OYUNCU", a: r([1, "Valorant"]), c: D.red, big: "1." },
    { t: "CS2 MAJOR", sub: "6 TÜRK OYUNCU", a: r([2, "Major"]), c: D.blue, big: "6" },
    { t: "LOL LİGİ", sub: "1.500 € ÖDEYEN TAKIM", a: r([3, "LoL"]), c: D.red, big: "0" },
  ];
  return (
    <AbsoluteFill>
      <Head size={92} y={70} words={[{ t: "2026", a: 0, hi: D.red }, { t: "TÜRKİYE", a: 4 }]} />
      {cards.map((k, i) => (
        <Glass key={i} x={70 + i * 455} y={270} w={420} h={560} at={k.a} accent={i === 3 ? D.red : k.c}>
          {i === 0 ? <div style={{ position: "absolute", top: 30, left: 130 }}><Icon n="trophy" size={160} color={D.gold} /></div> : <div style={{ position: "absolute", top: 20, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 180, color: i === 3 ? D.red : k.c, lineHeight: 1, opacity: i === 3 ? fadeIn(f, r([3, "kalmadı"])) : 1 }}>{k.big}</div>}
          <LogoPop id={LG[i]} a={k.a + 4} x={110} y={210} size={200} />
          <div style={{ position: "absolute", top: 420, left: 26, right: 26, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 30, color: D.muted, lineHeight: 1.2, opacity: i === 3 ? fadeIn(f, r([3, "kalmadı"])) : 1 }}>{k.sub}</div>
        </Glass>
      ))}
      <Pill text="KAFA KARIŞTIRIYOR" a={r([4, "kafa"])}x={720} y={880} size={58} rot={-3} />
    </AbsoluteFill>
  );
};

export const K2: B = ({ s }) => {
  const r = useLocal(s);
  const roads = ["PC", "MOBİL", "YAYIN"];
  return (
    <AbsoluteFill>
      <Head size={80} y={60} words={[{ t: "2026'DA", a: r([5, "2026'da"]), hi: D.red }, { t: "TÜRKİYE'DE", a: r([5, "Türkiye'de"]), c: D.gold }]} />
      <Head size={120} y={170} words={[{ t: "E-SPORCU", a: r([5, "e-sporcu"]) }, { t: "OLUNUR", a: r([5, "olunur"]) }, { t: "MU?", a: r([5, "mu"]), hi: D.red }]} />
      <Head size={64} y={360} words={[{ t: "ESKİDEN", a: r([6, "eskiden"]), c: D.muted }, { t: "→", a: r([6, "eskiden"]) + 6, c: D.gold }, { t: "BUGÜN", a: r([6, "bugün", 1]), c: D.text }, { t: "→", a: r([6, "bugün", 1]) + 6, c: D.gold }, { t: "YOLLAR", a: r([6, "yollar"]), hi: D.gold }]} />
      {roads.map((t, i) => (
        <Pill key={t} text={t} a={r([6, "yollar"]) + i * 4} x={560 + i * 300} y={520} bg={["#1f3d7a", "#7a1f2b", "#5b3a8a"][i]} size={56} />
      ))}
      <Masc pose="gosterme" a={r([5]) + 4} x={1460} y={560} size={460} />
    </AbsoluteFill>
  );
};

// 2 · Pandemi
// 1b · Teşekkür + "Ben Furkan" (kullanıcı 2026-11-18)
export const K3: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Head size={110} y={110} words={[{ t: "BAŞLAMADAN ÖNCE", a: r([7, "başlamadan"]), c: D.muted }, { t: "TEŞEKKÜRLER", a: r([7, "teşekkür"]), hi: D.gold }]} />
      <Glass x={220} y={330} w={680} h={300} at={r([8, "yorumlar"])} accent={D.gold}>
        <div style={{ position: "absolute", top: 40, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Icon n="chat" size={110} color={D.gold} /></div>
        <div style={{ position: "absolute", top: 180, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: D.text }}>YORUMLAR</div>
      </Glass>
      <Glass x={1020} y={330} w={680} h={300} at={r([8, "eleştiriler"])} accent={D.blue}>
        <div style={{ position: "absolute", top: 40, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Icon n="envelope" size={110} color={D.blue} /></div>
        <div style={{ position: "absolute", top: 180, left: 0, right: 0, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: D.text }}>ELEŞTİRİLER</div>
      </Glass>
      <Pill text="NOT ALINDI ✓" a={r([9, "not"])} x={1180} y={650} bg={D.green} size={46} rot={-3} />
      <Head size={84} y={770} words={[{ t: "BEN", a: r([10, "ben"]) }, { t: "FURKAN", a: r([10, "furkan"]), hi: D.red }, { t: "· KANALIMA HOŞ GELDİNİZ", a: r([10, "kanalıma"]) }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 940, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 46, color: D.muted, opacity: fadeIn(f, r([11, "başlayalım"])) }}>Hazırsak başlayalım…</div>
      <Masc pose="selam" a={r([7, "teşekkür"])} x={10} y={740} size={300} />
    </AbsoluteFill>
  );
};

export const P1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Head size={110} y={90} words={[{ t: "MART", a: r([12, "Mart"]) }, { t: "2020", a: r([12, "2020"]), hi: D.red }]} />
      <Photo src="img/1_pandemi.png" a={r([12]) + 6} x={120} y={260} w={1100} h={620} />
      {(["calendar", "people", "chat"] as const).map((n, i) => (
        <Glass key={n} x={1290} y={260 + i * 215} w={510} h={190} at={r([13]) + i * 8} from="right">
          <div style={{ position: "absolute", left: 24, top: 30 }}><Icon n={n} size={130} color={D.gold} /></div>
          <div style={{ position: "absolute", left: 165, top: 66, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 46, whiteSpace: "nowrap", color: D.text }}>{["OKULLAR KAPALI", "HERKES EVDE", "HERKES EKRANDA"][i]}</div>
        </Glass>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 940, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 44, color: D.text, textShadow: "0 2px 12px #000", opacity: fadeIn(f, r([13, "telefonun"])) }}>bilgisayar ya da telefon başında</div>
    </AbsoluteFill>
  );
};

export const P2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="twitch" a={0} x={300} y={50} size={120} />
      <Head size={80} y={70} words={[{ t: "TWITCH'TE", a: 2 }, { t: "İZLENEN", a: 6 }, { t: "SAAT", a: 10, hi: D.purple }]} />
      <Bars x={460} y={260} w={1000} h={520} max={2100} items={[
        { label: "OCAK 2020", v: 941, a: r([14, "941"]), txt: "941 MİLYON", c: "#6b5bd6" },
        { label: "OCAK 2021", v: 2000, a: r([15, "2"]), txt: "2 MİLYAR+", c: "#9B6CFF" },
      ]} />
      <Pill text="2 KATINDAN FAZLA" a={r([15, "katından"])} x={1300} y={300} bg={D.gold} color={D.bg} size={50} rot={4} />
    </AbsoluteFill>
  );
};

export const P3: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Head size={86} y={80} words={[{ t: "TÜRKİYE'DE", a: r([16, "Türkiye'de"]) }, { t: "YAYINLAR", a: r([16, "yayınlar"]) }, { t: "PATLADI", a: r([16, "patladı"]), hi: D.red }]} />
      <Glass x={240} y={280} w={680} h={440} at={r([17, "bahar"])}>
        <Label text="2020 BAHARI · TÜRK YAYINCILAR" a={r([17, "bahar"])} x={0} y={38} w={680} center size={32} color={D.gold} weight={900} />
        <Label text="SADECE FIFA YAYINLARI" a={r([17, "FIFA"])} x={0} y={96} w={680} center size={40} color={D.muted} weight={800} />
        <Big from={0} to={20} a={r([17, "20"])} x={0} y={160} w={680} size={180} suffix=" M+" />
        <Label text="saat izlendi" a={r([17, "saatten"])} x={0} y={360} w={680} center size={38} />
      </Glass>
      <Glass x={1000} y={280} w={680} h={420} at={r([19, "pro"])} accent={D.green}>
        <Label text="PRO OYUNCU / AY (2021)" a={r([19, "pro"])} x={0} y={50} w={680} center size={40} color={D.muted} weight={800} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 150, color: D.green, opacity: fadeIn(f, r([19, "4"])) }}>4–10 BİN ₺</div>
        <Label text="bir il temsilcisinin sözü" a={r([19, "kazandığını"])} x={0} y={330} w={680} center size={36} />
      </Glass>
      <Label text="“Bu insanlar oyun oynayarak para kazanıyor.”" a={r([18, "para"])} x={0} y={780} w={1920} center size={52} color={D.text} weight={800} />
    </AbsoluteFill>
  );
};

export const P4: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const flip = interpolate(f, [r([21, "200"]), r([21, "200"]) + 12], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Head size={90} y={90} words={[{ t: "CAZİP", a: r([20, "cazip"]), hi: D.gold }, { t: "BİR", a: r([20, "bir", 1]) }, { t: "HAYAL", a: r([20, "hayaldi"]) }]} />
      <Glass x={360} y={320} w={520} h={400} at={r([20])}>
        <Label text="2021" a={r([20])} x={0} y={40} w={520} center size={54} color={D.muted} weight={900} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 140, color: D.green }}>10.000 ₺</div>
        <Label text="ciddi bir maaş" a={r([20]) + 10} x={0} y={300} w={520} center size={40} />
      </Glass>
      <Glass x={1040} y={320} w={520} h={400} at={r([21, "Bugünün"])} accent={D.red}>
        <Label text="BUGÜNÜN KURUYLA" a={r([21, "Bugünün"])} x={0} y={40} w={520} center size={40} color={D.muted} weight={900} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 140, color: D.red, opacity: flip }}>&lt; 200 $</div>
        <Label text="17 Kasım 2026 · 1 $ ≈ 50,4 ₺" a={r([21, "dolar"])} x={0} y={300} w={520} center size={34} />
      </Glass>
    </AbsoluteFill>
  );
};

export const P5: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: interpolate(f, [r([22, "oyna"]) - 12, r([22, "oyna"])], [420, 90], clamp), textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 46, color: D.gold, lineHeight: 1.2, textShadow: "0 2px 12px rgba(0,0,0,0.95)",
        scale: `${interpolate(f, [r([22, "oyna"]) - 12, r([22, "oyna"])], [2.2, 1], clamp)}`, }}><span style={{ opacity: fadeIn(f, r([22, "gençlerin"]), 10) }}>GENÇLERİN </span><span style={{ opacity: fadeIn(f, r([22, "formül"]), 10) }}>FORMÜLÜ</span></div>
      <Head size={96} y={170} words={[{ t: "ÇOK OYNA", a: r([22, "oyna"]) }, { t: "→", a: r([22, "oyna"]) + 6, c: D.gold }, { t: "DERECELİYİ KAS", a: r([22, "dereceliyi"]) }, { t: "→", a: r([22, "kas"]) + 6, c: D.gold }, { t: "GÖRÜL", a: r([22, "görsün"]), hi: D.blue }]} />
      <Quote text="Gençlere tavsiyem, öncelikleri okulları olmalı." who="XANTARES · 2019" a={r([23, "XANTARES"])} x={160} y={520} w={1180} size={60} accent={D.red} />
      <Pro id="xantares" name="XANTARES" a={r([23, "XANTARES"])} x={1400} y={440} w={380} h={400} pos="45% 30%" accent={D.red} />
      <Pill text="BUNU AKLINDA TUT" a={r([24])} x={760} y={900} bg={D.gold} color={D.bg} size={48} rot={-2} />
    </AbsoluteFill>
  );
};

// 3 · Altın yıllar
export const A1: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Label text="TÜRK ESPORUNUN EN PARLAK YILLARI" a={r([26])} x={0} y={230} w={1920} center size={48} color={D.gold} weight={900} />
      <Head size={100} y={80} words={[{ t: "FUTBOL", a: r([26, "futbol"]) }, { t: "KULÜPLERİ", a: r([26, "kulüplerinin"]) }, { t: "SAHNEDE", a: r([26, "sahneye"]), hi: D.gold }]} />
      <LogoPop id="besiktas" a={r([27, "Beşiktaş"])} x={280} y={330} size={300} />
      <LogoPop id="fenerbahce" a={r([29, "Fenerbahçe"])} x={810} y={330} size={300} />
      <LogoPop id="galatasaray" a={r([29, "Galatasaray"])} x={1340} y={330} size={300} />
      <Glass x={180} y={690} w={500} h={250} at={r([27, "2015'te"])}>
        <Label text="20 OCAK 2015" a={r([27, "2015'te"])} x={0} y={30} w={500} center size={48} color={D.gold} weight={900} />
        <Label text="Guinness: e-spor takımı alan DÜNYADAKİ İLK spor kulübü" a={r([28, "Guinness"])} x={30} y={110} w={440} center size={34} color={D.text} weight={800} />
      </Glass>
    </AbsoluteFill>
  );
};

export const A2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Glass x={120} y={140} w={820} h={760} at={r([30, "2017"])} accent="#F2C230">
        <LogoPop id="fenerbahce" a={r([30, "Fenerbahçe"])} x={60} y={50} size={200} />
        <Label text="2017 YAZ FİNALİ" a={r([30, "2017"])} x={300} y={70} size={56} color={D.gold} weight={900} />
        <Label text="Ülker Arena" a={r([30, "Ülker"])} x={300} y={150} size={46} color={D.text} weight={800} />
        <Big from={0} to={12000} a={r([30, "Ülker"]) + 10} x={60} y={300} size={170} fmt={(n) => `~${n.toLocaleString("tr-TR")}`} />
        <Label text="kişi salonda" a={r([30, "kişinin"])} x={60} y={490} size={44} />
        <LogoPop id="supermassive" plate a={r([30, "SuperMassive"])} x={650} y={520} size={140} />
        <Label text="SuperMassive" a={r([30, "SuperMassive"])} x={590} y={668} w={220} center size={28} color={D.text} weight={900} />
        <Pill text="3'E 0 · WORLDS BİLETİ" a={r([30, "Worlds"])} x={60} y={600} size={52} bg={D.gold} color={D.bg} />
      </Glass>
      <Glass x={1000} y={240} w={800} h={560} at={r([31])} accent={D.red}>
        <LogoPop id="galatasaray" a={r([31, "Galatasaray"])} x={60} y={50} size={200} />
        <Label text="2021" a={r([31, "2021'de"])} x={300} y={70} size={70} color={D.gold} weight={900} />
        <Label text="TÜRKİYE ŞAMPİYONU" a={r([31, "şampiyon"])} x={290} y={160} w={480} size={40} color={D.text} weight={800} />
        <Pill text="WORLDS'E GİTTİ" a={r([31, "Worlds'e"])} x={60} y={420} size={70} bg={D.red} />
      </Glass>
    </AbsoluteFill>
  );
};

export const A3: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Head size={110} y={120} words={[{ t: "DERBİ", a: r([32, "Derbi"]), hi: D.red }, { t: "GÜNLERİ", a: r([32, "günleri"]) }]} />
      <Photo src="img/2_derbi.png" a={r([32])} x={160} y={270} w={1600} h={480} pos="50% 35%" />
      <LogoPop id="fenerbahce" plate a={r([32]) + 4} x={200} y={300} size={200} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 150, color: D.gold, textShadow: "0 6px 24px #000", opacity: fadeIn(f, r([32]) + 10) }}>VS</div>
      <LogoPop id="galatasaray" plate="dark" a={r([32]) + 8} x={1520} y={300} size={200} />
      <Label text="LoL'ü bilmeyen futbol taraftarı bile yayını açıyordu" a={r([33, "futbol"])} x={0} y={790} w={1920} center size={46} color={D.text} weight={800} />
    </AbsoluteFill>
  );
};

export const A4: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={90} y={90} words={[{ t: "BİR", a: r([34, "söylenti"]) }, { t: "SÖYLENTİ", a: r([34, "söylenti"]) + 4, hi: D.purple }]} />
      <Glass x={360} y={290} w={1200} h={440} at={r([34, "Fenerbahçe'nin"])} accent={D.purple}>
        <LogoPop id="fenerbahce" a={r([34, "Fenerbahçe'nin"])} x={60} y={60} size={150} plate />
        <Label text="Worlds maçlarını izleyen" a={r([34, "worlds"])} x={240} y={90} w={900} size={46} />
        <Big from={0} to={700} a={r([34, "700"])} x={0} y={190} w={1200} size={200} fmt={(n) => `${n} BİN`} color={D.text} />
      </Glass>
      <Pill text="“SÖYLENİYOR”" a={r([34, "söyleniyor"])} x={760} y={770} bg={D.purple} size={52} rot={-3} />
      <Label text="o günlerin havasıyla… imkânsız değil" a={r([35, "imkânsız"])} x={0} y={930} w={1920} center size={46} color={D.text} weight={800} />
      <Masc pose="gulme" a={r([35])} x={1580} y={720} size={340} />
    </AbsoluteFill>
  );
};

export const C1: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const turn = interpolate(f, [r([39, "ertesi"]), r([39, "ertesi"]) + 16], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Glass x={330} y={180} w={560} h={640} at={r([36, "18"])} accent={D.red}>
        <Label text="KASIM 2022" a={r([36, "18"])} x={0} y={40} w={560} center size={46} color={D.muted} weight={900} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 280, color: D.text, lineHeight: 1 }}>18</div>
        <LogoPop id="riot" plate="dark" a={r([37, "Riot"])} x={20} y={400} size={300} h={74} />
        <LogoPop id="g_lol" plate="dark" a={r([37, "Riot"]) + 4} x={334} y={400} size={206} h={74} />
        <Label text="Riot: Türkiye ligi artık MSI ve Worlds'e doğrudan takım göndermeyecek" a={r([37, "Riot"])} x={30} y={490} w={500} center size={32} color={D.text} weight={800} />
      </Glass>
      <Glass x={1030} y={180} w={560} h={640} at={r([39, "ertesi"])} accent={D.gold} style={{ rotate: `${(1 - turn) * 8}deg` }}>
        <Label text="KASIM 2022" a={r([39, "ertesi"])} x={0} y={40} w={560} center size={46} color={D.muted} weight={900} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 280, color: D.gold, lineHeight: 1 }}>+1</div>
        <Label text="ERTESİ GÜN" a={r([39, "ertesi"])} x={0} y={440} w={560} center size={56} color={D.gold} weight={900} />
      </Glass>
      <Label text="“Türkiye neden Worlds'e gidemiyor” videomuzda anlatmıştık" a={r([38])} x={0} y={860} w={1920} center size={38} color={D.muted} />
    </AbsoluteFill>
  );
};

export const C2: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={92} y={70} words={[{ t: "19 KASIM", a: r([40]) }, { t: "AYNI GÜN", a: r([40, "aynı"]), hi: D.red }, { t: "ÇEKİLDİLER", a: r([40, "çekildiklerini"]) }]} />
      <LogoPop id="fenerbahce" a={r([40, "Fenerbahçe"])} x={160} y={250} size={230} cross={r([40, "çekildiklerini"])} />
      <LogoPop id="galatasaray" a={r([40, "Galatasaray"])} x={160} y={560} size={230} cross={r([40, "çekildiklerini"]) + 6} />
      <Quote text="Dünyanın en iyileriyle yarışma imkânı bulamayacağımız bir platformda olmamızın… yakışmadığına inanıyoruz." who="Fenerbahçe Espor açıklaması" a={r([42])} x={480} y={230} w={1300} size={44} accent="#F2C230" />
      <Quote text="…yerel rakipleriyle birlikte üst seviyede rekabete katılmayacak olan… takımımızı çekme kararı aldık." who="Galatasaray açıklaması" a={r([43])} x={480} y={600} w={1300} size={42} accent={D.red} />
    </AbsoluteFill>
  );
};

export const C3: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Glass x={280} y={200} w={1360} h={300} at={r([44, "yöneticisi"])} accent={D.blue}>
        <Label text="BİR KULÜP YÖNETİCİSİ" a={r([44, "yöneticisi"])} x={50} y={36} size={40} color={D.muted} weight={900} />
        <div style={{ position: "absolute", left: 50, top: 100, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 84, color: D.text, opacity: fadeIn(f, r([44, "Moğolistan"])) }}>“MOĞOLİSTAN İLE İYİ EĞLENCELER”</div>
      </Glass>
      <Head size={80} y={560} words={[{ t: "NEDEN", a: r([45, "Neden"]) }, { t: "MOĞOLİSTAN?", a: r([45, "Moğolistan"]), hi: D.blue }]} />
      <Label text="Yeni yapıda lige Moğolistan'dan ve Türk cumhuriyetlerinden takımlar da katılacaktı" a={r([46])} x={160} y={720} w={1600} center size={44} color={D.text} weight={800} />
      <div style={{ position: "absolute", left: 810, top: 860, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: fadeIn(f, r([46, "Moğolistan'dan"])), scale: `${0.7 + 0.3 * fadeIn(f, r([46, "Moğolistan'dan"]))}` }}>
        <Img src={staticFile("bayrak/mongolia.png")} style={{ width: 300, height: 150, objectFit: "cover", borderRadius: 6, boxShadow: "0 8px 20px rgba(0,0,0,0.5)" }} />
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: D.text, textShadow: "0 2px 10px #000" }}>MOĞOLİSTAN</div>
      </div>
    </AbsoluteFill>
  );
};

export const C4: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <LogoPop id="besiktas" a={r([47])} x={140} y={200} size={330} cross={r([48, "çekildi"])} />
      <Label text="6 OCAK 2026" a={r([48])} x={60} y={580} w={500} center size={56} color={D.gold} weight={900} />
      <Label text="SON FUTBOL KULÜBÜ" a={r([48, "son"])} x={60} y={660} w={500} center size={36} color={D.text} weight={900} />
      <Label text="DE ÇEKİLDİ" a={r([48, "çekildi"])} x={60} y={706} w={500} center size={36} color={D.text} weight={900} />
      <Quote text="Bu tam anlamıyla bir veda değil." who="Beşiktaş Esports" a={r([49, "veda"]) - 10} x={620} y={150} w={1180} size={64} accent={D.text} />
      <Quote text="O zamana kadar bu platformda olmamız ne yazık ki sürdürülebilir değil." who="Beşiktaş Esports" a={r([51, "zamana"])} x={620} y={590} w={1180} size={50} accent={D.red} />
      <Label text="Sahne hedefleriyle eşleşirse dönmek istiyorlar" a={r([50])} x={620} y={500} w={1180} center size={34} color={D.muted} />
    </AbsoluteFill>
  );
};

const Reddit: React.FC<{ text: string; a: number; x: number; y: number; w: number }> = ({ text, a, x, y, w }) => (
  <Glass x={x} y={y} w={w} h={0} at={a} accent="#FF4500" style={{ height: "auto", padding: "26px 40px" }}>
    <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 32, color: "#FF7A45" }}>REDDIT · BİR KULLANICI</div>
    <div style={{ marginTop: 10, fontFamily: SANS, fontWeight: 800, fontSize: 42, color: D.text, lineHeight: 1.25 }}>{text}</div>
  </Glass>
);

export const C5: B = ({ s }) => {
  const r = useLocal(s);
  return (
    <AbsoluteFill>
      <Head size={86} y={60} words={[{ t: "İZLEYİCİLER", a: r([52, "izleyiciler"]) }, { t: "NE DEDİ?", a: r([52, "düşündü"]), hi: "#FF4500" }]} />
      <Reddit text="Artık Worlds'e takım göndermeyen bir lig, bu beklenen bir şeydi." a={r([53]) + 8} x={120} y={230} w={1380} />
      <LogoPop id="fenerbahce" a={r([53])} x={1570} y={250} size={200} />
      <LogoPop id="galatasaray" a={r([53]) + 6} x={1570} y={520} size={200} />
      <Reddit text="Kulüplerin sponsor bulması daha da zorlaşacak." a={r([54])} x={120} y={470} w={1380} />
      <Reddit text="Bizi asıl enflasyon bitirdi. (2026)" a={r([55, "enflasyon"]) - 8} x={120} y={710} w={1380} />
    </AbsoluteFill>
  );
};

export const C6: B = ({ s }) => {
  const r = useLocal(s);
  const f = useCurrentFrame();
  const crack = interpolate(f, [r([59, "görünmüyorsa"]), r([59, "görünmüyorsa"]) + 14], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Glass x={160} y={150} w={740} h={260} at={r([56])} accent={D.gold}>
        <Label text="KULÜPLER" a={r([56])} x={40} y={30} size={40} color={D.muted} weight={900} />
        <Label text="“Worlds yolu kapandı”" a={r([56, "Worlds"])} x={40} y={100} size={60} color={D.text} weight={900} />
      </Glass>
      <Glass x={1020} y={150} w={740} h={260} at={r([56, "izleyicilerin"])} accent={D.green}>
        <Label text="İZLEYİCİLER" a={r([56, "izleyicilerin"])} x={40} y={30} size={40} color={D.muted} weight={900} />
        <Label text="“Asıl mesele para”" a={r([56, "paraya"])} x={40} y={100} size={60} color={D.text} weight={900} />
      </Glass>
      <Pill text="AYNI HİKÂYENİN İKİ YÜZÜ" a={r([57, "aynı"])} x={520} y={450} size={50} bg={D.red} rot={-2} />
      {/* vitrin */}
      <div style={{ position: "absolute", left: 660, top: 580, width: 600, height: 380, border: `8px solid ${D.gold}`, borderRadius: 10, background: "rgba(16,30,60,1)", overflow: "hidden", opacity: fadeIn(f, r([58, "vitrindir"])) }}>
        <Img src={staticFile("img/4_forma.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "30% 50%", filter: `grayscale(${crack * 0.6}) brightness(${1 - crack * 0.25})` }} />
        <svg width={600} height={380} viewBox="0 0 600 380" style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M330 0 L300 90 L350 150 L280 230 L320 300 L270 380 M300 90 L220 120 M350 150 L450 170 M280 230 L170 260" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - crack)} style={{ filter: "drop-shadow(0 0 4px rgba(0,0,0,0.9))" }} />
        </svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: 14, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: D.text, textShadow: "0 4px 16px #000" }}>VİTRİN</div>
      </div>
      <Label text="Gelir yoksa yatırım da yok." a={r([60])} x={0} y={990} w={1920} center size={44} color={D.gold} weight={900} />
    </AbsoluteFill>
  );
};
