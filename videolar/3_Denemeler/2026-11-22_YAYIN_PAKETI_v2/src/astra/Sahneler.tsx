import React, {useLayoutEffect, useRef} from "react";
import {
  AbsoluteFill, Composition, Img, cancelRender, continueRender, delayRender,
  staticFile, useCurrentFrame,
} from "remotion";
import {loadFont} from "@remotion/google-fonts/Montserrat";

const {fontFamily, waitUntilDone} = loadFont("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin", "latin-ext"],
});

type SetAdi = "kilicli" | "kilicsiz";
type SetProps = {set?: SetAdi};
type Poz = "duruyor" | "selam" | "gosterme" | "gulme" | "sasirma" | "sirt";
type UyariProps = SetProps & {etiket?: string; isim?: string; poz?: string; kare?: number};
type Bbox = readonly [number, number, number, number];
const KIRMIZI = "#E3101A";
const ZEMIN = "#0B0B0E";
const PERIYOT = 300;
const TAU = 2 * Math.PI;

// MASKOTLAR.md. Beklenen iki PNG için bütün tuval güvenli sınırdır.
const sinirlar: Record<SetAdi, Record<Poz, Bbox>> = {
  kilicsiz: {
    duruyor: [206, 2, 1056, 1253], gosterme: [100, 5, 1175, 1254],
    gulme: [171, 9, 1083, 1244], selam: [207, 8, 1046, 1253],
    sasirma: [0, 0, 1254, 1254], sirt: [0, 0, 1254, 1254],
  },
  kilicli: {
    duruyor: [176, 1, 1079, 1238], gosterme: [13, 10, 1242, 1237],
    gulme: [119, 10, 1162, 1240], selam: [90, 7, 1071, 1236],
    sasirma: [121, 1, 1112, 1247], sirt: [222, 9, 882, 1245],
  },
};

const kutu = (left: number, top: number, width: number, height: number): React.CSSProperties =>
  ({position: "absolute", left, top, width, height, boxSizing: "border-box"});

const ilerle = (f: number, bas: number, son: number) => {
  const t = Math.max(0, Math.min(1, (f - bas) / (son - bas)));
  return t * t * (3 - 2 * t);
};

// Görünür kutuyu yatayda ortalar, ayakları tabana sabitler. Ölçek daima <= 1.
const Maskot: React.FC<{
  set: SetAdi; poz: Poz; x: number; taban: number; en: number; boy: number; nefes?: number;
}> = ({set, poz, x, taban, en, boy, nefes = 1}) => {
  const [l, t, r, b] = sinirlar[set][poz];
  const s = Math.min(1, en / (r - l), boy / (b - t)) * nefes;
  return <Img src={staticFile(`${set === "kilicli" ? "k1" : "k0"}_${poz}.png`)}
    style={{...kutu(x + en / 2 - s * (r + l) / 2, taban - s * b, 1254 * s, 1254 * s),
      clipPath: `inset(${t * s}px ${(1254 - r) * s}px ${(1254 - b) * s}px ${l * s}px)`}}/>;
};

// Kanal imzası: iki kesikle bölünmüş, tek şeritten oluşan S.
const Imza: React.FC<{boy?: number}> = ({boy = 40}) => (
  <svg width={boy * 1.22} height={boy} viewBox="0 0 50 41" aria-hidden="true">
    <path fill={KIRMIZI} d="M13 1h35L35 12H12l-9 8zM12 15h21l9 8-10 6H19L8 20z"/>
    <path fill="white" d="M13 29h20l11-7-11 17H0z"/>
  </svg>
);

const Marka: React.FC<{x: number; y: number; buyuk?: boolean}> = ({x, y, buyuk}) => (
  <div style={{position: "absolute", left: x, top: y, display: "flex", alignItems: "center",
    gap: buyuk ? 24 : 14, color: "white", fontWeight: 900,
    fontSize: buyuk ? 65 : 26, letterSpacing: buyuk ? -3 : -0.8}}>
    <Imza boy={buyuk ? 73 : 35}/>SIDECUTTERR
  </div>
);

export const Stinger: React.FC<SetProps> = ({set = "kilicli"}) => {
  const f = useCurrentFrame();
  if (f <= 0 || f >= 44) return null;
  const kapali = ilerle(f, 8, 20) * (1 - ilerle(f, 24, 41));
  const sol = -1370 * (1 - kapali);
  const sag = 1370 * (1 - kapali);
  const giris = ilerle(f, 0, 14);
  const cikis = ilerle(f, 25, 44);
  const vur = ilerle(f, 7, 16) * (1 - ilerle(f, 24, 36));
  return <AbsoluteFill style={{overflow: "hidden", fontFamily}}>
    <svg width="1920" height="1080" style={{position: "absolute"}}>
      <defs>
        <linearGradient id="sc-sol" x2="0.95" y2="0.3">
          <stop stopColor="#09090B"/><stop offset=".72" stopColor="#202023"/><stop offset="1" stopColor="#39393C"/>
        </linearGradient>
        <linearGradient id="sc-sag" x2=".92" y2=".32">
          <stop stopColor="#E3101A"/><stop offset=".26" stopColor="#860C13"/><stop offset="1" stopColor="#24090B"/>
        </linearGradient>
      </defs>
      {/* İki opak yüzey kapandığında birleşim yerinde 8 px bindirme vardır. */}
      <g transform={`translate(${sol} 0)`}>
        <path fill="url(#sc-sol)" d="M-6 -6H1312L656 1086H-6Z"/>
        <path fill="#FFFFFF" opacity=".035" d="M720 -6h260L324 1086H64Z"/>
        <path fill="#0C0C0E" d="M1204 -6h108L656 1086H548Z"/>
        <path fill={KIRMIZI} d="M1298 -6h14L656 1086h-14Z"/>
      </g>
      <g transform={`translate(${sag} 0)`}>
        <path fill="url(#sc-sag)" d="M1304 -6H1926V1086H648Z"/>
        <path fill="#08080B" opacity=".38" d="M1724 -6h206v1092h-862Z"/>
        <path fill="white" d="M1304 -6h3L651 1086h-3Z"/>
      </g>
    </svg>
    <div style={{position: "absolute", left: sol, top: 0, opacity: kapali}}>
      <Marka x={155} y={491} buyuk/>
    </div>
    <Maskot set={set} poz="gosterme" x={-880 + 1730 * giris + 1340 * cikis}
      taban={1050 - 42 * giris + 80 * cikis} en={831} boy={940}/>
    <svg width="1920" height="1080" style={{position: "absolute", opacity: vur}}>
      <g transform={`translate(${(1 - giris) * -380 + 690 * cikis} 0)`}>
        <path fill={KIRMIZI} d="M419 956L1422 206l-511 404Z"/>
        <path fill="white" d="M520 879l902-673-630 481Z"/>
      </g>
    </svg>
  </AbsoluteFill>;
};

export const UYARILAR = [
  {id: "TakipUyari", etiket: "YENİ TAKİPÇİ", poz: "selam", kare: 150},
  {id: "AboneUyari", etiket: "YENİ ABONE", poz: "gulme", kare: 240},
  {id: "HediyeAboneUyari", etiket: "HEDİYE ABONELİK", poz: "gosterme", kare: 240},
  {id: "BitUyari", etiket: "BİT GELDİ", poz: "sasirma", kare: 150},
  {id: "BagisUyari", etiket: "BAĞIŞ", poz: "duruyor", kare: 150},
  {id: "RaidUyari", etiket: "RAID · HOST", poz: "selam", kare: 150},
];

// Ölçüm font yüklendikten sonra yapılır. render kapısı ilk karede de doğru boyutu korur.
const Isim: React.FC<{isim: string}> = ({isim}) => {
  const alan = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    let bekliyor = true;
    const handle = delayRender("Uyarı adının Montserrat ile ölçülmesi");
    const bitir = () => {
      if (!bekliyor) return;
      bekliyor = false;
      continueRender(handle);
    };
    waitUntilDone().then(() => {
      if (!bekliyor || !alan.current) return;
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx) throw new Error("İsim genişliği ölçülemedi.");
      ctx.font = `800 58px "${fontFamily}"`;
      const olcu = ctx.measureText(isim);
      const en = Math.max(olcu.width, olcu.actualBoundingBoxLeft + olcu.actualBoundingBoxRight);
      alan.current.style.fontSize = `${58 * Math.min(1, 606 / Math.max(en, 1))}px`;
      bitir();
    }).catch((error: Error) => {if (bekliyor) cancelRender(error);});
    return bitir;
  }, [isim]);
  return <div ref={alan} style={{...kutu(471, 240, 610, 76), display: "flex", alignItems: "center",
    whiteSpace: "pre", overflow: "hidden", color: "white", fontSize: 58,
    lineHeight: 1, fontWeight: 800}}>{isim}</div>;
};

export const Uyari: React.FC<UyariProps> = ({
  etiket = "YENİ TAKİPÇİ", isim = "kullanici_adi", set = "kilicli", poz = "selam", kare = 150,
}) => {
  const f = useCurrentFrame();
  if (f <= 0 || f >= kare - 1) return null;
  const hiz = Math.min(1, (kare - 1) / 50);
  const kalan = kare - 1 - f;
  const acik = ilerle(f / hiz, 4, 20) * ilerle(kalan / hiz, 0, 15);
  const giris = ilerle(f / hiz, 0, 16);
  const cikis = 1 - ilerle(kalan / hiz, 0, 14);
  const seciliPoz = Object.prototype.hasOwnProperty.call(sinirlar[set], poz) ? poz as Poz : "selam";
  return <AbsoluteFill style={{overflow: "hidden", fontFamily}}>
    {/* Kesik sadece kartı açar; yazı ve OBS alanı sabit koordinattadır. */}
    <AbsoluteFill style={{clipPath: `polygon(0 0, ${320 + 970 * acik}px 0,
      ${160 + 970 * acik}px 500px, 0 500px)`}}>
      <svg width="1200" height="500" style={{position: "absolute"}}>
        <defs><linearGradient id="sc-kart" x2=".94" y2=".4">
          <stop stopColor="#303034"/><stop offset=".52" stopColor="#151518"/><stop offset="1" stopColor="#0B0B0E"/>
        </linearGradient></defs>
        <path fill="#760B10" d="M426 161h711v160l-33 34H382v-92Z"/>
        <path fill="url(#sc-kart)" stroke="#454549" d="M429 153h706v164l-32 32H395V240Z"/>
        <path fill={KIRMIZI} d="M429 153h12l-46 114v-27Z"/>
        <path fill="white" opacity=".78" d="M431 153h139l-16 2H430Z"/>
        <path fill="#363639" d="M471 230h603l-2 1H471Z"/>
        <path fill={KIRMIZI} d="M471 229h42l-3 3h-39Z"/>
        <path fill="#5A5A5C" d="M1074 337l14-16h4l-14 16zm9 0 14-16h4l-14 16z"/>
      </svg>
      <div style={{...kutu(471, 173, 610, 48), display: "flex", alignItems: "center",
        color: "white", fontSize: 23, letterSpacing: 2.8, fontWeight: 800}}>{etiket}</div>
      {isim !== "" && <Isim isim={isim}/>}
    </AbsoluteFill>
    <Maskot set={set} poz={seciliPoz} x={51 - 470 * (1 - giris) - 470 * cikis}
      taban={477 + 18 * (1 - giris)} en={385} boy={450}/>
  </AbsoluteFill>;
};

type Sahne = "basliyor" | "mola" | "bitti" | "sohbet";
const metinler = {
  basliyor: {ust: "YAYIN", alt: "BAŞLIYOR", aciklama: "Birazdan buradayız, yerini al.", poz: "duruyor"},
  mola: {ust: "KISA BİR", alt: "MOLA", aciklama: "Hemen dönüyorum, bir yere gitme.", poz: "sirt"},
  bitti: {ust: "YAYIN", alt: "BİTTİ", aciklama: "İzlediğin için sağ ol, bir sonrakinde görüşürüz.", poz: "selam"},
} as const;

const Atmosfer: React.FC<{t: number; sohbet: boolean}> = ({t, sohbet}) => {
  const dalga = Math.sin(TAU * t);
  return <svg width="1920" height="1080" style={{position: "absolute"}}>
    <defs>
      <linearGradient id="sc-celik" x1="0" y1="0" x2=".9" y2="1">
        <stop stopColor="#38383C"/><stop offset=".43" stopColor="#202024"/>
        <stop offset=".78" stopColor="#101013"/><stop offset="1" stopColor="#252528"/>
      </linearGradient>
      <linearGradient id="sc-lake" x2=".95" y2=".45">
        <stop stopColor="#330B0E"/><stop offset=".68" stopColor="#A60E17"/>
        <stop offset=".96" stopColor="#E3101A"/><stop offset="1" stopColor="#5B080D"/>
      </linearGradient>
      <radialGradient id="sc-sis">
        <stop stopColor="#B73137" stopOpacity=".29"/><stop offset="1" stopColor="#A51C23" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id="sc-golge">
        <stop stopColor="#030304" stopOpacity=".95"/><stop offset="1" stopColor="#030304" stopOpacity="0"/>
      </radialGradient>
      <pattern id="sc-firca" patternUnits="userSpaceOnUse" width="4" height="4">
        <path d="M0 1h4" stroke="white" strokeOpacity=".035"/>
      </pattern>
    </defs>
    <path fill="#101013" d="M0 0h1120L0 1030Z"/>
    <path fill="#131316" d="M0 0h619L0 539Z"/>
    <g opacity={sohbet ? .46 : 1}>
      {/* Kat kat kesilmiş metalin dış yüzü, kırmızı iç yüzü ve ince ağız parlaması. */}
      <path fill="url(#sc-celik)" d="M1091 112h253L944 841H674Z"/>
      <path fill="url(#sc-firca)" d="M1091 112h253L944 841H674Z"/>
      <path fill="url(#sc-lake)" d="M1160 112h86L838 841h-92Z"/>
      <path fill="#5A1218" d="M1128 112h9L733 841h-11Z"/>
      <path fill="#4B4B4F" d="M1091 112h2L676 841h-2Z"/>
      <g transform={`translate(${-114 * dalga} ${201 * dalga})`}>
        <path fill="#FFB1B4" d="M1052 306l-1 10-100 170Z"/>
        <path fill="white" d="M1041 331l-47 88 1-7Z"/>
      </g>
      <ellipse cx={986 + 19 * dalga} cy="551" rx="330" ry="372" fill="url(#sc-sis)"/>
      <ellipse cx="966" cy="843" rx="233" ry="26" fill="url(#sc-golge)"/>
      <path d="M665 848l460-9-88 5Z" fill="#747477" opacity=".36"/>
      {Array.from({length: 22}, (_, i) => {
        const p = (t + (i * 37 % 101) / 101) % 1;
        const x = 719 + (i * 103 % 385) + 64 * p + 8 * Math.sin(TAU * p);
        const y = 825 - (i * 47 % 303) - 225 * p;
        return <path key={i} d={`M${x} ${y}l${2 + i % 3} -5 -.75 4Z`}
          fill={i % 5 === 0 ? "#F1D6D7" : KIRMIZI} opacity={.68 * Math.sin(Math.PI * p) ** 2}/>;
      })}
    </g>
  </svg>;
};

// Işık yalnız kenarda gezinir. OBS kaynağının iç alanı sabit ve boştur.
const KaynakCerçevesi: React.FC<{
  x: number; y: number; en: number; boy: number; t: number; sohbet?: boolean;
}> = ({x, y, en, boy, t, sohbet}) => (
  <>
    {sohbet && <div style={{position: "absolute", left: x, top: y - 38, display: "flex",
      alignItems: "center", gap: 13, color: "white", fontSize: 16, fontWeight: 800, letterSpacing: 3}}>
      <span style={{display: "block", width: 20, height: 7, background: KIRMIZI, transform: "skewX(-32deg)"}}/>
      SOHBET
    </div>}
    <div style={{...kutu(x, y, en, boy), background: "#0D0D10", border: "1px solid #3B3B3F"}}/>
    <svg style={{...kutu(x, y, en, boy), overflow: "visible"}} width={en} height={boy}>
      <path d={`M0 46V0h${sohbet ? 92 : 144}`} fill="none" stroke="#EEEEEF" strokeWidth="2"/>
      <path d={`M${en - 74} ${boy}h74v-46`} fill="none" stroke={KIRMIZI} strokeWidth="3"/>
      <path d={`M${en - 32} ${boy + 6}h35l4-4v-28`} fill="none" stroke="#5C171B"/>
      <path d={`M${en * (.48 + .28 * Math.sin(t * TAU))} 0h52`} stroke="#BC3339" strokeWidth="2"/>
    </svg>
  </>
);

const SosyalIkon: React.FC<{ag: string}> = ({ag}) => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {ag === "YOUTUBE" ? <>
      <path d="M22.5 7.2a3 3 0 0 0-2.1-2.1C18.9 4.7 15.6 4.5 12 4.5s-6.9.2-8.4.6a3 3 0 0 0-2.1 2.1C1.1 8.7 1 10.3 1 12s.1 3.3.5 4.8a3 3 0 0 0 2.1 2.1c1.5.4 4.8.6 8.4.6s6.9-.2 8.4-.6a3 3 0 0 0 2.1-2.1c.4-1.5.5-3.1.5-4.8s-.1-3.3-.5-4.8Z"/>
      <path fill={ZEMIN} d="M10 8.5v7l6-3.5Z"/>
    </> : ag === "INSTAGRAM" ? <>
      <rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.5" fill="none" stroke="currentColor" strokeWidth="2.2"/>
      <circle cx="12" cy="12" r="4.4" fill="none" stroke="currentColor" strokeWidth="2.2"/>
      <circle cx="17.6" cy="6.5" r="1.25"/>
    </> : <path d="M14 2h3.1c.3 2.6 1.9 4.4 4.5 4.9v3.3a9.7 9.7 0 0 1-4.5-1.7v7.3a6.5 6.5 0 1 1-6.5-6.5h.9v3.4a3.2 3.2 0 1 0 2.5 3.1Z"/>}
  </svg>
);

const Sosyal: React.FC = () => <div style={{...kutu(80, 887, 1068, 90), display: "flex",
  alignItems: "center", borderTop: "1px solid #353539", gap: 48}}>
  {[["YOUTUBE", "@sidecutterr"], ["INSTAGRAM", "@sidecutterrz"], ["TIKTOK", "@sidecutterr"]]
    .map(([ag, hesap]) => <div key={ag} style={{display: "flex", alignItems: "center", gap: 13}}>
      <SosyalIkon ag={ag}/>
      <div style={{display: "flex", flexDirection: "column", gap: 3}}>
        <span style={{fontSize: 12, letterSpacing: 2.2, fontWeight: 800, color: "#A9A9AD"}}>{ag}</span>
        <span style={{fontSize: 20, fontWeight: 700, letterSpacing: -.6}}>{hesap}</span>
      </div>
    </div>)}
</div>;

const Dongu: React.FC<SetProps & {sahne: Sahne}> = ({sahne, set = "kilicli"}) => {
  const t = (useCurrentFrame() % PERIYOT) / PERIYOT;
  const sohbet = sahne === "sohbet";
  const metin = sahne === "sohbet" ? null : metinler[sahne];
  return <AbsoluteFill style={{fontFamily, color: "white", backgroundColor: ZEMIN, overflow: "hidden"}}>
    <Atmosfer t={t} sohbet={sohbet}/>
    {metin ? <>
      <Marka x={80} y={67}/>
      <div style={{...kutu(80, 145, 586, 1), background: "#39393D"}}>
        <div style={{width: 73, height: 3, background: KIRMIZI}}/>
      </div>
      <div style={{...kutu(76, 334, 645, 270), fontWeight: 900, letterSpacing: -5}}>
        <div style={{fontSize: 84, lineHeight: 1.08}}>{metin.ust}</div>
        <div style={{fontSize: 111, lineHeight: 1.16, color: KIRMIZI}}>{metin.alt}</div>
        <div style={{marginLeft: 5, marginTop: 23, maxWidth: 607, fontSize: 28, fontWeight: 600,
          lineHeight: 1.38, letterSpacing: -.7, color: "#D5D5D7"}}>{metin.aciklama}</div>
      </div>
      <Maskot set={set} poz={metin.poz} x={735} en={445} boy={715} taban={841}
        nefes={.996 + .004 * Math.cos(2 * TAU * t)}/>
    </> : <>
      <div style={{...kutu(80, 68, 1080, 68), display: "flex", alignItems: "center", gap: 24}}>
        <Imza boy={48}/>
        <div style={{fontSize: 46, letterSpacing: -1.8, fontWeight: 900}}>SOHBET <span style={{color: KIRMIZI}}>·</span> SIDECUTTERR</div>
      </div>
      <KaynakCerçevesi x={80} y={170} en={1080} boy={608} t={t}/>
    </>}
    <KaynakCerçevesi x={1200} y={110} en={660} boy={860} t={t} sohbet/>
    <Sosyal/>
  </AbsoluteFill>;
};

export const BasliyorLoop: React.FC<SetProps> = (props) => <Dongu {...props} sahne="basliyor"/>;
export const MolaLoop: React.FC<SetProps> = (props) => <Dongu {...props} sahne="mola"/>;
export const BittiLoop: React.FC<SetProps> = (props) => <Dongu {...props} sahne="bitti"/>;
export const SohbetLoop: React.FC<SetProps> = (props) => <Dongu {...props} sahne="sohbet"/>;

// Mevcut Remotion Root içinde <Sahneler/> kullanmak tüm kayıtları ekler.
const alfaCiktisi = {
  defaultCodec: "prores", defaultProResProfile: "4444",
  defaultPixelFormat: "yuva444p10le", defaultVideoImageFormat: "png",
} as const;

export const Sahneler: React.FC = () => <>
  <Composition id="Stinger" component={Stinger} width={1920} height={1080} fps={30}
    durationInFrames={45} defaultProps={{set: "kilicli" as SetAdi}}
    calculateMetadata={() => alfaCiktisi}/>
  {UYARILAR.map(({id, ...ayar}) =>
    <Composition key={id} id={id} component={Uyari} width={1200} height={500} fps={30}
      durationInFrames={ayar.kare}
      defaultProps={{...ayar, isim: "kullanici_adi", set: "kilicli" as SetAdi}}
      calculateMetadata={({props}: {props: UyariProps}) => ({
        ...alfaCiktisi, durationInFrames: props.kare ?? ayar.kare,
      })}/>
  )}
  {Object.entries({BasliyorLoop, MolaLoop, BittiLoop, SohbetLoop}).map(([id, component]) =>
    <Composition key={id} id={id} component={component} width={1920} height={1080} fps={30}
      durationInFrames={PERIYOT} defaultProps={{set: "kilicli" as SetAdi}}/>
  )}
</>;
