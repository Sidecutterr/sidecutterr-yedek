import React from "react";
import { Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";

export const { fontFamily: FONT } = loadFont("normal", {
  weights: ["600", "800", "900"],
  subsets: ["latin", "latin-ext"],
});

export const R = {
  zemin: "#0B0B0E",
  zemin2: "#141418",
  kirmizi: "#E3101A",
  koyuKirmizi: "#6E0710",
  beyaz: "#FFFFFF",
  gri: "#9A9AA3",
};

export const HANDLE = "@sidecutterr";

export type Poz = "duruyor" | "gosterme" | "gulme" | "sasirma" | "selam" | "sirt" | "sinirli" | "aglama" | "sok" | "kahkaha" | "kalp" | "uykulu";
export const poz = (p: Poz) => staticFile(`sc_${p}.png`);

/** Örümcek ağı: merkez (0,0) etrafında, r yarıçapında; kollar + halkalar (halkalar hafif içe kavisli). */
export const Ag: React.FC<{
  r: number;
  kol?: number;
  halka?: number;
  renk?: string;
  kalinlik?: number;
  opak?: number;
  aci0?: number;
  aciAralik?: number; // derece; tam daire için 360
  ilerleme?: number; // 0..1 (çizim ilerlemesi, animasyon için)
}> = ({ r, kol = 12, halka = 7, renk = R.kirmizi, kalinlik = 2, opak = 1, aci0 = 0, aciAralik = 360, ilerleme = 1 }) => {
  const tam = aciAralik >= 360;
  const kolSay = tam ? kol : kol + 1;
  const acilar = Array.from({ length: kolSay }, (_, i) => ((aci0 + (i * aciAralik) / kol) * Math.PI) / 180);
  const kollar = acilar.map((a, i) => (
    <line key={`k${i}`} x1={0} y1={0} x2={Math.cos(a) * r * ilerleme} y2={Math.sin(a) * r * ilerleme} />
  ));
  const halkalar: React.ReactNode[] = [];
  const gorunur = Math.floor(halka * ilerleme + 0.0001);
  for (let h = 1; h <= gorunur; h++) {
    const rr = (r * h) / (halka + 0.4);
    let d = "";
    const n = tam ? acilar.length : acilar.length - 1;
    for (let i = 0; i < n; i++) {
      const a1 = acilar[i];
      const a2 = acilar[(i + 1) % acilar.length];
      const x1 = Math.cos(a1) * rr, y1 = Math.sin(a1) * rr;
      const x2 = Math.cos(a2) * rr, y2 = Math.sin(a2) * rr;
      const da = (((a2 - a1) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      const am = a1 + da / 2;
      const cx = Math.cos(am) * rr * 0.86, cy = Math.sin(am) * rr * 0.86;
      if (i === 0) d = `M${x1},${y1}`;
      d += ` Q${cx},${cy} ${x2},${y2}`;
    }
    halkalar.push(<path key={`h${h}`} d={d} fill="none" />);
  }
  return (
    <g stroke={renk} strokeWidth={kalinlik} opacity={opak} strokeLinecap="round">
      {kollar}
      {halkalar}
    </g>
  );
};

/** Köşe ağı: ekran köşesine oturan çeyrek ağ. */
export const KoseAg: React.FC<{
  w: number;
  h: number;
  kose: "sol-ust" | "sag-ust" | "sol-alt" | "sag-alt";
  r: number;
  opak?: number;
  kalinlik?: number;
  renk?: string;
}> = ({ w, h, kose, r, opak = 0.5, kalinlik = 2, renk }) => {
  const m = {
    "sol-ust": { x: 0, y: 0, a: 0 },
    "sag-ust": { x: w, y: 0, a: 90 },
    "sag-alt": { x: w, y: h, a: 180 },
    "sol-alt": { x: 0, y: h, a: 270 },
  }[kose];
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
      <g transform={`translate(${m.x},${m.y})`}>
        <Ag r={r} kol={6} halka={6} aci0={m.a} aciAralik={90} opak={opak} kalinlik={kalinlik} renk={renk} />
      </g>
    </svg>
  );
};

/** Arka plan: koyu zemin + kırmızı ışık lekesi + ince çapraz doku. */
export const Zemin: React.FC<{ w: number; h: number; isikX?: number; isikY?: number }> = ({ w, h, isikX = 0.75, isikY = 0.55 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: `radial-gradient(ellipse ${w * 0.55}px ${h * 0.75}px at ${isikX * 100}% ${isikY * 100}%, rgba(227,16,26,0.28), rgba(227,16,26,0) 70%), linear-gradient(180deg, ${R.zemin2}, ${R.zemin})`,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,0.025) 0 2px, transparent 2px 14px)",
      }}
    />
  </div>
);

export const Maskot: React.FC<{ p: Poz; h: number; style?: React.CSSProperties; ayna?: boolean }> = ({ p, h, style, ayna }) => (
  <Img
    src={poz(p)}
    style={{ position: "absolute", height: h, width: h, transform: ayna ? "scaleX(-1)" : undefined, ...style }}
  />
);

/** Başlık: kalın, sade beyaz; vurgulu kelime kırmızı. */
export const Baslik: React.FC<{ ust?: string; ana: string; vurgu?: string; boy: number; style?: React.CSSProperties }> = ({
  ust,
  ana,
  vurgu,
  boy,
  style,
}) => (
  <div style={{ fontFamily: FONT, color: R.beyaz, ...style }}>
    {ust ? (
      <div style={{ fontWeight: 800, fontSize: boy * 0.26, letterSpacing: boy * 0.06, color: R.kirmizi, marginBottom: boy * 0.08 }}>
        {ust}
      </div>
    ) : null}
    <div style={{ fontWeight: 900, fontSize: boy, lineHeight: 1.04, letterSpacing: -boy * 0.01 }}>
      {ana}
      {vurgu ? (
        <>
          <br />
          <span style={{ color: R.kirmizi }}>{vurgu}</span>
        </>
      ) : null}
    </div>
  </div>
);

/** Kırmızı köşeli çerçeve (kamera, sohbet kutusu). */
export const Cerceve: React.FC<{ x: number; y: number; w: number; h: number; etiket?: string; ic?: boolean }> = ({
  x,
  y,
  w,
  h,
  etiket,
  ic = true,
}) => {
  const k = 34;
  const kose = (s: React.CSSProperties) => (
    <div style={{ position: "absolute", width: k, height: k, borderColor: R.kirmizi, borderStyle: "solid", borderWidth: 0, ...s }} />
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          border: "3px solid rgba(255,255,255,0.14)",
          borderRadius: 6,
          background: ic ? "rgba(0,0,0,0.25)" : undefined,
        }}
      />
      {kose({ left: -6, top: -6, borderLeftWidth: 6, borderTopWidth: 6 })}
      {kose({ right: -6, top: -6, borderRightWidth: 6, borderTopWidth: 6 })}
      {kose({ left: -6, bottom: -6, borderLeftWidth: 6, borderBottomWidth: 6 })}
      {kose({ right: -6, bottom: -6, borderRightWidth: 6, borderBottomWidth: 6 })}
      {etiket ? (
        <div
          style={{
            position: "absolute",
            left: 22,
            top: -22,
            background: R.kirmizi,
            color: R.beyaz,
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 24,
            letterSpacing: 3,
            padding: "6px 16px",
            borderRadius: 4,
          }}
        >
          {etiket}
        </div>
      ) : null}
    </div>
  );
};

/** Görünür alanın (alfa) görsele oranı: [sol, sağ, üst, alt]. Yeni poz eklenince ölçülüp yazılır. */
export const BBOX: Record<string, [number, number, number, number]> = {
  duruyor: [0.164, 0.878, 0.006, 0.984],
  sirt: [0.183, 0.83, 0.002, 0.989],
  selam: [0.15, 0.887, 0.022, 0.98],
  gulme: [0.118, 0.933, 0.012, 0.986],
  gosterme: [0.095, 0.907, 0.014, 0.983],
  sasirma: [0.128, 0.872, 0.012, 0.984],
  sinirli: [0.095, 0.905, 0.023, 0.988],
  aglama: [0.162, 0.843, 0.004, 0.990],
  sok: [0.100, 0.916, 0.004, 0.994],
  kahkaha: [0.128, 0.892, 0.004, 0.998],
  kalp: [0.121, 0.884, 0.004, 0.992],
  uykulu: [0.015, 0.986, 0.014, 0.986],
};

/** Maskotu görünür ortası merkezX'te, ayakları altY'de olacak şekilde yerleştirir. */
export const MaskotOrtala: React.FC<{ p: Poz; h: number; merkezX: number; altY: number; style?: React.CSSProperties }> = ({
  p,
  h,
  merkezX,
  altY,
  style,
}) => {
  const b = BBOX[p] ?? [0, 1, 0, 1];
  const left = merkezX - ((b[0] + b[1]) / 2) * h;
  const top = altY - b[3] * h;
  return <Maskot p={p} h={h} style={{ left, top, ...style }} />;
};

/** Mola / Başlıyor / Bitti ekranlarında sohbet kutusu ve maskot yeri (kullanıcı 21 Kas: sohbet uzun, maskot sohbetten uzak). */
export const SOHBET_KUTU = { x: 1480, y: 120, w: 380, h: 860 };
export const MASKOT_YERI = { merkezX: 1170, altY: 1072, h: 720 };
