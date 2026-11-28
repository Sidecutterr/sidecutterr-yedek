// v2 statik parçalar (Claude): paneller, afişler, offline, profil, kamera çerçeveleri, bantlar. Ağ yok; kesik dili.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import OLCU from "./maskotlar.json";

const { fontFamily: FONT } = loadFont("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const K = "#E3101A";
const KOYU = "#0B0B0E";
const BEYAZ = "#FFFFFF";
type Set = "kilicli" | "kilicsiz";
const olcu = OLCU as Record<string, { w: number; h: number; bbox: number[] }>;
const dosya = (set: Set, poz: string) => `${set === "kilicsiz" ? "k0" : "k1"}_${poz}.png`;

/** Maskot: görünür alanına göre; ölçek en çok `azami` (2x render için 0.5 → kendi pikselinden büyük basılmaz). */
const Maskot: React.FC<{ ad: string; mx: number; ust?: number; taban?: number; boy: number; azami?: number; style?: React.CSSProperties }> = ({
  ad,
  mx,
  ust,
  taban,
  boy,
  azami = 1,
  style,
}) => {
  const o = olcu[ad];
  const [x0, y0, x1, y1] = o.bbox;
  const s = Math.min(boy / (y1 - y0), azami);
  const top = ust !== undefined ? ust - y0 * s : (taban ?? 0) - y1 * s;
  return <Img src={staticFile(ad)} style={{ position: "absolute", width: o.w * s, height: o.h * s, left: mx - ((x0 + x1) / 2) * s, top, ...style }} />;
};

const Kesikler: React.FC<{ w: number; h: number; op?: number }> = ({ w, h, op = 1 }) => (
  <svg width={w} height={h} style={{ position: "absolute" }}>
    <g stroke={K} opacity={0.16 * op}>
      <line x1={w * 0.35} y1={h + 20} x2={w * 0.95} y2={-20} strokeWidth={3} />
      <line x1={w * 0.48} y1={h + 20} x2={w * 1.08} y2={-20} strokeWidth={1.5} />
    </g>
    <g opacity={0.5 * op}>
      <line x1={w * 0.62} y1={h * 0.92} x2={w * 0.86} y2={h * 0.06} stroke={K} strokeWidth={2} />
    </g>
  </svg>
);

const Zemin: React.FC<{ w: number; h: number; x: number; y: number; r?: number }> = ({ w, h, x, y, r = 0.6 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse ${w * r}px ${h * 0.9}px at ${x}px ${y}px, rgba(227,16,26,0.32) 0%, rgba(120,8,14,0.12) 45%, ${KOYU} 78%)`,
      backgroundColor: KOYU,
    }}
  />
);

// ---------------------------------------------------------------- paneller 640x200 (2x render → 1280x400)
export const PANELLER = [
  { id: "hakkimda", yazi: "HAKKIMDA" },
  { id: "yayin-saatleri", yazi: "YAYIN SAATLERİ" },
  { id: "abone-ol", yazi: "ABONE OL" },
  { id: "instagram", yazi: "INSTAGRAM" },
  { id: "tiktok", yazi: "TIKTOK" },
  { id: "youtube", yazi: "YOUTUBE" },
  { id: "kurallar", yazi: "KURALLAR" },
  { id: "komutlar", yazi: "KOMUTLAR" },
  { id: "discord", yazi: "DISCORD" },
];
export const Panel: React.FC<{ i: number; set: Set }> = ({ i, set }) => {
  const p = PANELLER[i];
  const W = 640, H = 200;
  const iki = p.yazi.includes(" ") && p.yazi.length > 10;
  const ad = dosya(set, "duruyor");
  return (
    <AbsoluteFill style={{ background: KOYU, overflow: "hidden", borderRadius: 10, fontFamily: FONT }}>
      <Zemin w={W} h={H} x={W - 140} y={H * 0.4} r={0.5} />
      <Kesikler w={W} h={H} />
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 14, background: K }} />
      <div style={{ position: "absolute", left: 44, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ color: K, fontWeight: 800, fontSize: 18, letterSpacing: 6, marginBottom: 6 }}>SIDECUTTERR</div>
        {(iki ? p.yazi.split(" ") : [p.yazi]).map((t) => (
          <div key={t} style={{ color: BEYAZ, fontWeight: 900, fontSize: iki ? 44 : 50, lineHeight: 1.02, whiteSpace: "nowrap" }}>
            {t}
          </div>
        ))}
      </div>
      {/* maskot büstü: kafa üstte tam, gövde panelin altından taşar */}
      <Maskot ad={ad} mx={W - 128} ust={14} boy={420} azami={0.5} style={{ filter: "drop-shadow(0 0 14px rgba(0,0,0,0.9))" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 6, background: K }} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <path d={`M${W - 34},0 L${W},0 L${W},34`} fill={K} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- profil 800x800
export const Profil: React.FC<{ set: Set }> = ({ set }) => (
  <AbsoluteFill style={{ background: KOYU, overflow: "hidden" }}>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${K} 0%, #5a060b 42%, ${KOYU} 75%)` }} />
    <Kesikler w={800} h={800} op={1.4} />
    <Maskot ad={dosya(set, "duruyor")} mx={400} ust={40} boy={1500} azami={1} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- Kick afişi 2560x1400 (sadece orta şerit y560–840 görünüyor)
const BANT = { y0: 560, y1: 840 };
export const BannerKick: React.FC<{ set: Set }> = ({ set }) => {
  const W = 2560, H = 1400, bh = BANT.y1 - BANT.y0;
  const mx = 2290;
  return (
    <AbsoluteFill style={{ background: KOYU, overflow: "hidden", fontFamily: FONT }}>
      <Zemin w={W} h={H} x={mx} y={H * 0.5} r={0.5} />
      <Kesikler w={W} h={H} />
      <div style={{ position: "absolute", left: 200, top: BANT.y0, height: bh, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ color: BEYAZ, fontWeight: 900, fontSize: 150, lineHeight: 0.95, letterSpacing: -2 }}>SIDECUTTERR</div>
        <div style={{ color: K, fontWeight: 800, fontSize: 50, letterSpacing: 8, marginTop: 18 }}>LOL · TFT · VALORANT · CS2</div>
      </div>
      <div style={{ position: "absolute", left: 1440, top: BANT.y0, height: bh, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ width: 8, height: 120, background: K, position: "absolute", left: -40, top: (bh - 120) / 2, transform: "skewX(-18deg)" }} />
        <div style={{ color: "#D6D6DC", fontWeight: 700, fontSize: 46, lineHeight: 1.2 }}>Oyun dünyasının</div>
        <div style={{ color: BEYAZ, fontWeight: 900, fontSize: 56, lineHeight: 1.1 }}>gündemi, canlı.</div>
      </div>
      {/* maskot: kafa + gövde şeritte; kendi pikselinden büyük değil */}
      <Maskot ad={dosya(set, "duruyor")} mx={mx} ust={BANT.y0 + 8} boy={900} azami={1} style={{ filter: "drop-shadow(0 0 26px rgba(0,0,0,0.9))" }} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- offline 1920x1080 (4/3 render → 2560x1440)
export const Offline: React.FC<{ set: Set }> = ({ set }) => (
  <AbsoluteFill style={{ background: KOYU, overflow: "hidden", fontFamily: FONT }}>
    <Zemin w={1920} h={1080} x={1380} y={620} r={0.5} />
    <Kesikler w={1920} h={1080} />
    <div style={{ position: "absolute", left: 120, top: 300 }}>
      <div style={{ color: K, fontWeight: 800, fontSize: 26, letterSpacing: 9 }}>SIDECUTTERR</div>
      <div style={{ color: BEYAZ, fontWeight: 900, fontSize: 112, lineHeight: 1.02, marginTop: 14, letterSpacing: -2 }}>ŞU AN YAYINDA</div>
      <div style={{ color: K, fontWeight: 900, fontSize: 112, lineHeight: 1.02, letterSpacing: -2 }}>DEĞİLİZ</div>
      <svg width={420} height={26} style={{ display: "block", marginTop: 26 }}>
        <polygon points="0,18 300,4 312,8 6,24" fill={K} />
        <polygon points="300,4 420,0 312,8" fill="#ffd0d3" />
      </svg>
      <div style={{ color: "#D6D6DC", fontWeight: 600, fontSize: 36, marginTop: 22, maxWidth: 700, lineHeight: 1.3 }}>
        Gündem her gün YouTube, Instagram ve TikTok'ta.
      </div>
    </div>
    <div style={{ position: "absolute", left: 120, top: 930, display: "flex", gap: 42 }}>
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
    <Maskot ad={dosya(set, "duruyor")} mx={1440} taban={1060} boy={920} azami={0.75} style={{ filter: "drop-shadow(0 0 30px rgba(0,0,0,0.9))" }} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- oyun üstü: kamera çerçevesi + bantlar (şeffaf)
export const Kamera: React.FC<{ icW: number; icH: number }> = ({ icW, icH }) => {
  const c = 24, w = icW, h = icH;
  return (
    <AbsoluteFill>
      <svg width={w + 40} height={h + 60} style={{ position: "absolute" }}>
        <g transform="translate(20,40)">
          <path d={`M${c},0 H${w} V${h - c} L${w - c},${h} H0 V${c} Z`} fill="none" stroke="#2c2c31" strokeWidth={3} />
          <path d={`M0,${c + 60} V${c} L${c},0 H${c + 60}`} fill="none" stroke={K} strokeWidth={6} />
          <path d={`M${w},${h - c - 60} V${h - c} L${w - c},${h} H${w - c - 60}`} fill="none" stroke={K} strokeWidth={6} />
          <line x1={w - 150} y1={h + 12} x2={w - 70} y2={h + 12} stroke={K} strokeWidth={3} />
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          left: 54,
          top: 18,
          padding: "5px 18px 5px 14px",
          background: K,
          clipPath: "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 20,
          letterSpacing: 3,
          color: BEYAZ,
        }}
      >
        SIDECUTTERR
      </div>
    </AbsoluteFill>
  );
};

export const Etiket: React.FC<{ yazi: string }> = ({ yazi }) => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <div
      style={{
        position: "absolute",
        left: 6,
        top: 10,
        right: 6,
        bottom: 10,
        background: "rgba(11,11,14,0.9)",
        clipPath: "polygon(0 0, 100% 0, 100% 60%, calc(100% - 26px) 100%, 0 100%)",
        borderLeft: `4px solid ${K}`,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 6,
        top: 10,
        bottom: 10,
        width: 220,
        background: K,
        clipPath: "polygon(0 0, 100% 0, calc(100% - 18px) 100%, 0 100%)",
        display: "flex",
        alignItems: "center",
        paddingLeft: 22,
        fontWeight: 900,
        fontSize: 22,
        letterSpacing: 2,
        color: BEYAZ,
      }}
    >
      {yazi}
    </div>
  </AbsoluteFill>
);
