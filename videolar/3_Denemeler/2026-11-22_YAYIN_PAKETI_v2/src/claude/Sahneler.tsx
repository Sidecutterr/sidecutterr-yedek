// Sidecutterr yayın paketi v2 — Claude (Opus 5.5) sürümü. Dil: katana kesiği, keskin paneller, kor parçacıkları. Ağ yok.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import OLCU from "../maskotlar.json";

const { fontFamily: FONT } = loadFont("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const K = "#E3101A";
const KOYU = "#0B0B0E";
const BEYAZ = "#FFFFFF";
const TAU = Math.PI * 2;
type Set = "kilicli" | "kilicsiz";
type Bilgi = { w: number; h: number; bbox: number[] };
const olcu = OLCU as Record<string, Bilgi>;

const p = (f: number, a: number, b: number, e = Easing.linear) =>
  interpolate(f, [a, b], [0, 1], { easing: e, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const cikis = Easing.bezier(0.16, 1, 0.3, 1);
const giris = Easing.bezier(0.55, 0, 0.85, 0.4);
const ikisi = Easing.bezier(0.65, 0, 0.35, 1);

/** Pozun dosyası; o set'te yoksa aynı pozun öbür setine, o da yoksa "duruyor"a düşer. */
const dosya = (set: Set, poz: string) => {
  const on = set === "kilicsiz" ? "k0" : "k1";
  const aday = [`${on}_${poz}.png`, `${on === "k0" ? "k1" : "k0"}_${poz}.png`, `${on}_duruyor.png`];
  return aday.find((a) => olcu[a]) ?? "k1_duruyor.png";
};

/** Maskotu görünür alanına göre yerleştirir: merkez x, taban y, en çok boy/en. Görsel asla kendi boyutundan büyük basılmaz
 *  (2K render 4/3 ölçekli olduğu için CSS boyu en çok 940). */
const Maskot: React.FC<{ ad: string; mx: number; taban: number; boy: number; en: number; style?: React.CSSProperties }> = ({ ad, mx, taban, boy, en, style }) => {
  const o = olcu[ad];
  const [x0, y0, x1, y1] = o.bbox;
  let s = Math.min(boy / (y1 - y0), en / (x1 - x0));
  s = Math.min(s, 940 / o.h);
  return (
    <Img
      src={staticFile(ad)}
      style={{ position: "absolute", width: o.w * s, height: o.h * s, left: mx - ((x0 + x1) / 2) * s, top: taban - y1 * s, ...style }}
    />
  );
};

// ---------------------------------------------------------------- ortak zemin (300 karelik kusursuz döngü)
const tohum = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const KORLAR = Array.from({ length: 46 }, (_, i) => ({
  x: tohum(i) * 1920,
  hiz: 1 + Math.floor(tohum(i + 50) * 2), // periyotta tam tur sayısı → döngü kusursuz
  faz: tohum(i + 100),
  r: 1.5 + tohum(i + 150) * 3,
  sal: 10 + tohum(i + 200) * 30,
}));
const KESIKLER = [
  { y: 240, faz: 0.0, k: 1 },
  { y: 520, faz: 0.37, k: 1 },
  { y: 820, faz: 0.71, k: 2 },
  { y: 1020, faz: 0.18, k: 1 },
];

const Zemin: React.FC<{ f: number; isikX?: number; isikY?: number }> = ({ f, isikX = 960, isikY = 600 }) => {
  const t = (f % 300) / 300;
  const nabiz = 0.5 + 0.5 * Math.sin(t * TAU);
  return (
    <AbsoluteFill style={{ background: KOYU, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 900px 700px at ${isikX}px ${isikY}px, rgba(227,16,26,${0.2 + nabiz * 0.08}) 0%, rgba(120,8,14,0.10) 45%, transparent 75%)`,
        }}
      />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="kesikIz" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={K} stopOpacity="0" />
            <stop offset="0.7" stopColor={K} stopOpacity="0.55" />
            <stop offset="0.97" stopColor="#ffd6d8" stopOpacity="0.9" />
            <stop offset="1" stopColor={K} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* sabit, çok soluk dev kesik izleri */}
        <g opacity={0.12} stroke={K} strokeWidth={2}>
          <line x1={-100} y1={980} x2={2020} y2={-120} />
          <line x1={300} y1={1180} x2={2100} y2={250} opacity={0.6} />
        </g>
        {/* kayan kılıç ışıkları: çapraz, periyotta tam tur */}
        <g transform="rotate(-28 960 540)">
          {KESIKLER.map((k, i) => {
            const u = (t * k.k + k.faz) % 1;
            const x = -900 + u * 3700;
            return <rect key={i} x={x} y={k.y} width={520} height={2} fill="url(#kesikIz)" />;
          })}
        </g>
        {/* korlar */}
        {KORLAR.map((k, i) => {
          const u = (t * k.hiz + k.faz) % 1;
          const y = 1110 - u * 1180;
          const x = k.x + Math.sin((t * k.hiz + k.faz) * TAU * 2) * k.sal;
          const op = Math.sin(u * Math.PI) * (0.35 + 0.4 * tohum(i + 300));
          return <circle key={i} cx={x} cy={y} r={k.r} fill={i % 5 === 0 ? "#ff8a8f" : K} opacity={op} />;
        })}
      </svg>
      {/* hafif kenar karartması */}
      <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 220px rgba(0,0,0,0.75)" }} />
    </AbsoluteFill>
  );
};

/** Köşeleri kesik koyu panel çerçevesi (sohbet, kamera). İç boş. Kenarda dönen ince kırmızı ışık. */
const Cerceve: React.FC<{ x: number; y: number; w: number; h: number; etiket?: string; f: number }> = ({ x, y, w, h, etiket, f }) => {
  const c = 28;
  const yol = `M${c},0 H${w} V${h - c} L${w - c},${h} H0 V${c} Z`;
  const cevre = 2 * (w + h);
  const u = ((f % 300) / 300) * cevre;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
      <svg width={w} height={h} style={{ position: "absolute", overflow: "visible" }}>
        <path d={yol} fill="rgba(6,6,8,0.86)" stroke="#2c2c31" strokeWidth={2} />
        <path d={yol} fill="none" stroke={K} strokeWidth={3} strokeDasharray={`160 ${cevre - 160}`} strokeDashoffset={-u} opacity={0.85} />
        <path d={`M0,${c + 46} V${c} L${c},0 H${c + 46}`} fill="none" stroke={K} strokeWidth={5} />
        <path d={`M${w},${h - c - 46} V${h - c} L${w - c},${h} H${w - c - 46}`} fill="none" stroke={K} strokeWidth={5} />
      </svg>
      {etiket ? (
        <div
          style={{
            position: "absolute",
            left: 34,
            top: -20,
            padding: "6px 18px 6px 14px",
            background: K,
            clipPath: "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 22,
            letterSpacing: 3,
            color: BEYAZ,
          }}
        >
          {etiket}
        </div>
      ) : null}
    </div>
  );
};

const Sosyal: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div style={{ position: "absolute", left: x, top: y, display: "flex", gap: 42, fontFamily: FONT }}>
    {[
      ["YOUTUBE", "@sidecutterr"],
      ["INSTAGRAM", "@sidecutterrz"],
      ["TIKTOK", "@sidecutterr"],
    ].map(([a, b]) => (
      <div key={a}>
        <div style={{ color: K, fontWeight: 800, fontSize: 15, letterSpacing: 4 }}>{a}</div>
        <div style={{ color: BEYAZ, fontWeight: 800, fontSize: 26, marginTop: 4 }}>{b}</div>
      </div>
    ))}
  </div>
);

// ---------------------------------------------------------------- tam ekran döngüler
const SOHBET = { x: 1200, y: 110, w: 660, h: 860 };

const Ekran: React.FC<{ ana: string; vurgu: string; alt: string; poz: string; set: Set }> = ({ ana, vurgu, alt, poz, set }) => {
  const f = useCurrentFrame();
  const t = (f % 300) / 300;
  const nefes = 1 + Math.sin(t * TAU * 2) * 0.008;
  const kesik = 0.55 + 0.45 * Math.sin(t * TAU);
  const ad = dosya(set, poz);
  const nokta = (i: number) => 0.25 + 0.75 * Math.max(0, Math.sin(((f % 30) / 30) * TAU - i * 0.9));
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Zemin f={f} isikX={980} isikY={640} />
      {/* başlık bloğu */}
      <div style={{ position: "absolute", left: 110, top: 270 }}>
        <div style={{ color: K, fontWeight: 800, fontSize: 24, letterSpacing: 9 }}>SIDECUTTERR</div>
        <div style={{ color: BEYAZ, fontWeight: 900, fontSize: 104, lineHeight: 1.02, marginTop: 14, letterSpacing: -2 }}>{ana}</div>
        <div style={{ color: K, fontWeight: 900, fontSize: 104, lineHeight: 1.02, letterSpacing: -2 }}>{vurgu}</div>
        {/* kesik çubuğu */}
        <svg width={420} height={26} style={{ display: "block", marginTop: 26 }}>
          <polygon points="0,18 300,4 312,8 6,24" fill={K} opacity={0.6 + kesik * 0.4} />
          <polygon points="300,4 420,0 312,8" fill="#ffd0d3" opacity={kesik} />
        </svg>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginTop: 22 }}>
          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 14, height: 14, background: K, transform: "rotate(45deg)", opacity: nokta(i) }} />
            ))}
          </div>
          <div style={{ color: "#D6D6DC", fontWeight: 600, fontSize: 34, maxWidth: 560, lineHeight: 1.3 }}>{alt}</div>
        </div>
      </div>
      <Sosyal x={110} y={930} />
      {/* maskot: başlık ile sohbet arasında, arkasında hale */}
      <div
        style={{
          position: "absolute",
          left: 975 - 330,
          top: 300,
          width: 660,
          height: 760,
          background: `radial-gradient(ellipse 50% 55% at 50% 55%, rgba(227,16,26,${0.22 + kesik * 0.1}) 0%, transparent 70%)`,
        }}
      />
      <div style={{ position: "absolute", inset: 0, transform: `scale(${nefes})`, transformOrigin: "975px 1050px" }}>
        <Maskot ad={ad} mx={975} taban={1050} boy={640} en={420} />
      </div>
      <Cerceve {...SOHBET} etiket="SOHBET" f={f} />
    </AbsoluteFill>
  );
};

export const BasliyorLoop: React.FC<{ set?: Set }> = ({ set = "kilicli" }) => (
  <Ekran ana="YAYIN" vurgu="BAŞLIYOR" alt="Birazdan buradayız, yerini al." poz="duruyor" set={set} />
);
export const MolaLoop: React.FC<{ set?: Set }> = ({ set = "kilicli" }) => (
  <Ekran ana="KISA BİR" vurgu="MOLA" alt="Hemen dönüyorum, bir yere gitme." poz="sirt" set={set} />
);
export const BittiLoop: React.FC<{ set?: Set }> = ({ set = "kilicli" }) => (
  <Ekran ana="YAYIN" vurgu="BİTTİ" alt="İzlediğin için sağ ol, bir sonrakinde görüşürüz." poz="selam" set={set} />
);
export const SohbetLoop: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f % 300) / 300;
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Zemin f={f} isikX={620} isikY={480} />
      <div style={{ position: "absolute", left: 80, top: 62, fontWeight: 900, fontSize: 46, color: BEYAZ, letterSpacing: 2 }}>
        SOHBET <span style={{ color: K }}>· SIDECUTTERR</span>
      </div>
      <svg width={1080} height={10} style={{ position: "absolute", left: 80, top: 132 }}>
        <rect x={0} y={4} width={1080} height={2} fill="#2c2c31" />
        <rect x={((t * 1.0) % 1) * 1300 - 220} y={3} width={220} height={4} fill={K} />
      </svg>
      <Cerceve x={80} y={170} w={1080} h={608} f={f} />
      <Cerceve {...SOHBET} etiket="SOHBET" f={f + 150} />
      <Sosyal x={80} y={930} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Stinger (şeffaf, 45 kare, kesme 22)
// Ekranı çapraz bir kılıç kesiği yarar; kesiğin iki yanından koyu paneller kayıp kapatır, sonra kesikten ayrılıp açılır.
const A = { x: 1720, y: -140 };
const B = { x: 200, y: 1220 };
const dx = B.x - A.x, dy = B.y - A.y;
const dl = Math.hypot(dx, dy);
const ux = dx / dl, uy = dy / dl; // kesik yönü
const nx = -uy, ny = ux; // kesiğe dik (sağ-alt taraf +)
const uzat = (o: { x: number; y: number }, s: number) => ({ x: o.x + ux * s, y: o.y + uy * s });
const A2 = uzat(A, -2500), B2 = uzat(B, 2500);
const yari = (isaret: 1 | -1) => {
  const q = (o: { x: number; y: number }) => `${o.x + nx * 5000 * isaret},${o.y + ny * 5000 * isaret}`;
  return `${A2.x},${A2.y} ${B2.x},${B2.y} ${q(B2)} ${q(A2)}`;
};

export const Stinger: React.FC<{ set?: Set }> = ({ set = "kilicli" }) => {
  const f = useCurrentFrame();
  if (f <= 0 || f >= 44) return null;
  const ad = dosya(set, "gosterme");
  const gir = p(f, 0, 8, cikis);
  const mx = -520 + 760 * gir;
  const ciz = p(f, 6, 12, cikis); // kesik çizgisi çizilir
  const kapa = p(f, 10, 19, ikisi); // paneller kapanır
  const ac = p(f, 25, 42, ikisi); // paneller açılır
  const uzak = 2600 * (1 - kapa) + 2600 * ac;
  const parla = p(f, 12, 15) * (1 - p(f, 26, 34));
  const kesikOp = (1 - p(f, 19, 21)) + p(f, 25, 27) * (1 - p(f, 34, 40));
  const ax = A.x + (B.x - A.x) * 0, ay = A.y;
  const bx = A.x + (B.x - A.x) * ciz, by = A.y + (B.y - A.y) * ciz;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {f < 21 ? (
        <div style={{ position: "absolute", left: mx, top: 0, width: 900, height: 1080 }}>
          <Maskot ad={ad} mx={420} taban={1060} boy={760} en={900} />
        </div>
      ) : null}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="stPanel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#16161a" />
            <stop offset="0.6" stopColor={KOYU} />
            <stop offset="1" stopColor="#2a0306" />
          </linearGradient>
        </defs>
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${nx * s * (uzak - 4)},${ny * s * (uzak - 4)})`}>
            <polygon points={yari(s as 1 | -1)} fill="url(#stPanel)" />
            {/* panelin kesik kenarında kırmızı ışık */}
            <line x1={A2.x} y1={A2.y} x2={B2.x} y2={B2.y} stroke={K} strokeWidth={10} opacity={0.9} />
            <line x1={A2.x} y1={A2.y} x2={B2.x} y2={B2.y} stroke="#ffd6d8" strokeWidth={2} opacity={0.8} />
          </g>
        ))}
        {/* kesik çizgisi: önce çekilir, kapanınca kaybolur, açılırken bir an parlar */}
        <g opacity={kesikOp}>
          <line x1={ax} y1={ay} x2={bx} y2={by} stroke={K} strokeWidth={26} opacity={0.35} strokeLinecap="round" />
          <line x1={ax} y1={ay} x2={bx} y2={by} stroke={K} strokeWidth={9} strokeLinecap="round" />
          <line x1={ax} y1={ay} x2={bx} y2={by} stroke={BEYAZ} strokeWidth={3} strokeLinecap="round" />
        </g>
      </svg>
      {/* panel kapalıyken ortada kanal adı */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: p(f, 17, 20) * (1 - p(f, 24, 26)),
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 96,
          letterSpacing: 18,
          color: BEYAZ,
          textShadow: `0 0 ${30 * parla}px rgba(227,16,26,0.8)`,
        }}
      >
        SIDECUTTERR
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Uyarılar (şeffaf, 1200x500)
// İsim alanı yayıncının uyarı aracında ayarlı: x 471–1081, dikey merkez y 278 (v1 ile aynı).
const KART = { x0: 395, y0: 153, x1: 1135, y1: 350 };

const Isim: React.FC<{ isim: string }> = ({ isim }) => {
  const boy = Math.min(58, 610 / Math.max(1, isim.length * 0.64));
  return (
    <div
      style={{
        position: "absolute",
        left: 471,
        top: 278 - boy * 0.62,
        width: 610,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: boy,
        lineHeight: 1.24,
        color: BEYAZ,
        whiteSpace: "nowrap",
        overflow: "hidden",
      }}
    >
      {isim}
    </div>
  );
};

export const Uyari: React.FC<{ etiket?: string; isim?: string; set?: Set; poz?: string; kare?: number }> = ({
  etiket = "YENİ TAKİPÇİ",
  isim = "kullanici_adi",
  set = "kilicli",
  poz = "selam",
  kare = 150,
}) => {
  const f = useCurrentFrame();
  if (f <= 0 || f >= kare - 1) return null;
  const son = kare;
  const cizgi = p(f, 2, 9, cikis) * (1 - p(f, son - 12, son - 6, giris));
  const cizgiGor = Math.max(1 - p(f, 16, 22), p(f, son - 20, son - 14)) * cizgi;
  const acil = p(f, 8, 18, cikis) * (1 - p(f, son - 20, son - 12, ikisi));
  const yazi = p(f, 14, 22, cikis) * (1 - p(f, son - 22, son - 16));
  const mGir = p(f, 3, 15, cikis);
  const mCik = p(f, son - 18, son - 4, giris);
  const nefes = Math.sin((f / 30) * TAU * 0.5) * 3;
  const orta = (KART.y0 + KART.y1) / 2;
  const yh = ((KART.y1 - KART.y0) / 2) * acil;
  const cizgiSag = KART.x1 + 40;
  const cizgiSol = cizgiSag - (cizgiSag - (KART.x0 - 30)) * cizgi;
  const c = 26;
  const kartYol = `M${KART.x0 + c},${KART.y0} H${KART.x1} V${KART.y1 - c} L${KART.x1 - c},${KART.y1} H${KART.x0} V${KART.y0 + c} Z`;
  const ad = dosya(set, poz);
  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: FONT }}>
      <svg width={1200} height={500} style={{ position: "absolute" }}>
        <defs>
          <clipPath id="kartAc">
            <rect x={0} y={orta - yh} width={1200} height={yh * 2} />
          </clipPath>
          <linearGradient id="kartZemin" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#1c1c21" />
            <stop offset="0.7" stopColor="#111114" />
            <stop offset="1" stopColor="#1d0507" />
          </linearGradient>
        </defs>
        <g clipPath="url(#kartAc)">
          <path d={kartYol} fill="url(#kartZemin)" stroke="#3a3a40" strokeWidth={2} />
          <path d={`M${KART.x0},${KART.y0 + c + 60} V${KART.y0 + c} L${KART.x0 + c},${KART.y0} H${KART.x0 + 90}`} fill="none" stroke={K} strokeWidth={6} />
          <path d={`M${KART.x1 - 80},${KART.y1} H${KART.x1 - c} L${KART.x1},${KART.y1 - c}`} fill="none" stroke={K} strokeWidth={6} />
          {/* kartın içinde soluk çapraz kesik */}
          <line x1={KART.x1 - 220} y1={KART.y1} x2={KART.x1 - 60} y2={KART.y0} stroke={K} strokeWidth={2} opacity={0.35} />
          <line x1={KART.x1 - 190} y1={KART.y1} x2={KART.x1 - 30} y2={KART.y0} stroke={K} strokeWidth={1} opacity={0.2} />
          <rect x={471} y={232} width={610} height={2} fill="#3a3a40" />
          <rect x={471} y={231} width={70 * yazi} height={4} fill={K} />
        </g>
        {/* kesik çizgisi (kartın açıldığı çizgi) */}
        <g opacity={cizgiGor}>
          <line x1={cizgiSol} y1={orta} x2={cizgiSag} y2={orta} stroke={K} strokeWidth={14} opacity={0.3} />
          <line x1={cizgiSol} y1={orta} x2={cizgiSag} y2={orta} stroke={K} strokeWidth={5} />
          <line x1={cizgiSol} y1={orta} x2={cizgiSag} y2={orta} stroke={BEYAZ} strokeWidth={1.6} />
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          left: 471 + (1 - yazi) * 18,
          top: 186,
          opacity: yazi,
          color: BEYAZ,
          fontWeight: 800,
          fontSize: 24,
          letterSpacing: 4,
        }}
      >
        {etiket}
      </div>
      <div style={{ position: "absolute", left: 1062, top: 182, opacity: yazi, color: K, fontWeight: 900, fontSize: 22, letterSpacing: 1, fontStyle: "italic" }}>SC</div>
      {isim !== "" ? (
        <div style={{ opacity: p(f, 18, 26) * (1 - p(f, son - 22, son - 16)) }}>
          <Isim isim={isim.trim() || "kullanici_adi"} />
        </div>
      ) : null}
      {/* maskot: alttan yükselir, arkasında hale */}
      <div
        style={{
          position: "absolute",
          left: 250 - 170,
          top: 120,
          width: 340,
          height: 380,
          background: "radial-gradient(ellipse 50% 50% at 50% 55%, rgba(227,16,26,0.35) 0%, transparent 70%)",
          opacity: mGir * (1 - mCik),
        }}
      />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - mGir) * 420 + mCik * 460 + nefes}px)` }}>
        <Maskot ad={ad} mx={250} taban={492} boy={380} en={400} />
      </div>
    </AbsoluteFill>
  );
};

export const UYARILAR = [
  { id: "TakipUyari", etiket: "YENİ TAKİPÇİ", poz: "selam", kare: 150 },
  { id: "AboneUyari", etiket: "YENİ ABONE", poz: "gulme", kare: 240 },
  { id: "HediyeAboneUyari", etiket: "HEDİYE ABONELİK", poz: "gosterme", kare: 240 },
  { id: "BitUyari", etiket: "BİT GELDİ", poz: "sasirma", kare: 150 },
  { id: "BagisUyari", etiket: "BAĞIŞ", poz: "duruyor", kare: 150 },
  { id: "RaidUyari", etiket: "RAID · HOST", poz: "selam", kare: 150 },
];
