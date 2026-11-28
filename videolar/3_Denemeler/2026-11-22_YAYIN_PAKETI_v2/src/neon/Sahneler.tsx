import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";

const { fontFamily: MONTSERRAT_FAMILY } = loadFont("normal", {
  weights: ["500", "600", "700", "800", "900"],
  subsets: ["latin", "latin-ext"],
});

const FONT = `${MONTSERRAT_FAMILY}, "Montserrat", sans-serif`;

type MaskotSet = "kilicli" | "kilicsiz";

// [sol, ust, sag, alt] piksel; tum gorseller 1254x1254 (MASKOTLAR.md)
type BBox = readonly [number, number, number, number];

const MASKOT_NATIVE = 1254;
const DEFAULT_BBOX: BBox = [170, 5, 1084, 1250];

const MASKOT_BBOX: Record<string, BBox> = {
  k0_duruyor: [206, 2, 1056, 1253],
  k0_gosterme: [100, 5, 1175, 1254],
  k0_gulme: [171, 9, 1083, 1244],
  k0_selam: [207, 8, 1046, 1253],
  // k0_sasirma ve k0_sirt 1254x1254 ortali uretiliyor
  k0_sasirma: [170, 5, 1084, 1250],
  k0_sirt: [220, 9, 1034, 1245],
  k1_duruyor: [176, 1, 1079, 1238],
  k1_gosterme: [13, 10, 1242, 1237],
  k1_gulme: [119, 10, 1162, 1240],
  k1_sasirma: [121, 1, 1112, 1247],
  k1_selam: [90, 7, 1071, 1236],
  k1_sirt: [222, 9, 882, 1245],
};

const PALETTE = {
  bg: "#0B0B0E",
  surface: "#121216",
  surfaceElevated: "#18181E",
  void: "#08080A",
  border: "#26262E",
  borderSubtle: "#1C1C22",
  red: "#E3101A",
  redBright: "#FF2A36",
  redDeep: "#8C0A11",
  white: "#FFFFFF",
  textMuted: "#C8C8D0",
  textDim: "#7D7D88",
} as const;

const LOOP_FRAMES = 300;
const STINGER_FRAMES = 45;

export const UYARILAR = [
  { id: "TakipUyari", etiket: "YENİ TAKİPÇİ", poz: "selam", kare: 150 },
  { id: "AboneUyari", etiket: "YENİ ABONE", poz: "gulme", kare: 240 },
  { id: "HediyeAboneUyari", etiket: "HEDİYE ABONELİK", poz: "gosterme", kare: 240 },
  { id: "BitUyari", etiket: "BİT GELDİ", poz: "sasirma", kare: 150 },
  { id: "BagisUyari", etiket: "BAĞIŞ", poz: "duruyor", kare: 150 },
  { id: "RaidUyari", etiket: "RAID · HOST", poz: "selam", kare: 150 },
];

const getMaskotKey = (set: MaskotSet, poz: string): string => {
  const prefix = set === "kilicsiz" ? "k0" : "k1";
  return `${prefix}_${poz}`;
};

const getMaskotSrc = (set: MaskotSet, poz: string): string => {
  return staticFile(`${getMaskotKey(set, poz)}.png`);
};

// Deterministik sozde-rastgele sayi (0..1)
const seeded = (seed: number): number => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

interface MaskotYerlesimProps {
  set: MaskotSet;
  poz: string;
  boxX: number;
  boxY: number;
  boxW: number;
  boxH: number;
  maxScale?: number;
  alignY?: "bottom" | "center";
  opacity?: number;
  offsetX?: number;
  offsetY?: number;
  animScaleX?: number;
  animScaleY?: number;
  rotateDeg?: number;
  shadow?: boolean;
}

const MaskotYerlesim: React.FC<MaskotYerlesimProps> = ({
  set,
  poz,
  boxX,
  boxY,
  boxW,
  boxH,
  maxScale = 0.95,
  alignY = "bottom",
  opacity = 1,
  offsetX = 0,
  offsetY = 0,
  animScaleX = 1,
  animScaleY = 1,
  rotateDeg = 0,
  shadow = true,
}) => {
  const key = getMaskotKey(set, poz);
  const [l, t, r, b] = MASKOT_BBOX[key] ?? DEFAULT_BBOX;
  const visW = r - l;
  const visH = b - t;

  // Asla native 1254px boyutunu asma (animScale dahil <= 1.0)
  const animMax = Math.max(animScaleX, animScaleY, 1);
  const safeMaxScale = Math.min(maxScale, 1 / animMax);
  const scale = Math.min(boxW / visW, boxH / visH, safeMaxScale);

  const visRenderedW = visW * scale;
  const visRenderedH = visH * scale;
  const imgSize = MASKOT_NATIVE * scale;

  const targetVisLeft = boxX + (boxW - visRenderedW) / 2;
  const targetVisTop =
    alignY === "bottom"
      ? boxY + (boxH - visRenderedH)
      : boxY + (boxH - visRenderedH) / 2;

  const imgLeft = targetVisLeft - l * scale;
  const imgTop = targetVisTop - t * scale;

  // Transform origin tam olarak gorunur ayaklarin ortasi
  const originX = targetVisLeft + visRenderedW / 2 - imgLeft;
  const originY = targetVisTop + visRenderedH - imgTop;

  return (
    <div
      style={{
        position: "absolute",
        left: imgLeft,
        top: imgTop,
        width: imgSize,
        height: imgSize,
        opacity,
        transformOrigin: `${originX}px ${originY}px`,
        transform: `translate3d(${offsetX}px, ${offsetY}px, 0) rotate(${rotateDeg}deg) scale(${animScaleX}, ${animScaleY})`,
        pointerEvents: "none",
      }}
    >
      <Img
        src={getMaskotSrc(set, poz)}
        style={{
          width: imgSize,
          height: imgSize,
          display: "block",
          filter: shadow
            ? "drop-shadow(0 16px 26px rgba(0, 0, 0, 0.72))"
            : undefined,
        }}
      />
    </div>
  );
};

// ============================================================================
// 1) STINGER — 1920x1080, 45 kare (1.5 sn), SEFFAF ARKA PLAN
//    Kare 0 ve 44 tamamen bos. Kare 20-24 arasi ekran %100 kapali (OBS kesim: 22).
// ============================================================================

interface StingerEmber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  start: number;
  life: number;
  hot: boolean;
}

const STINGER_EMBERS: StingerEmber[] = Array.from({ length: 24 }, (_, i) => {
  const t = i / 24;
  // Capraz kesik hatti boyunca (1100, 540) merkezli -24 deg dogru
  const along = (t - 0.5) * 1850;
  const angle = (-24 * Math.PI) / 180;
  const baseX = 1100 + Math.cos(angle) * along;
  const baseY = 540 + Math.sin(angle) * along;
  const perpSign = i % 2 === 0 ? 1 : -1;
  const speed = 90 + seeded(i + 11) * 170;
  return {
    x: baseX,
    y: baseY,
    vx: -Math.sin(angle) * perpSign * speed * 0.65 + (seeded(i + 31) - 0.5) * 90,
    vy: Math.cos(angle) * perpSign * speed,
    size: 3 + seeded(i + 51) * 5,
    start: i < 14 ? 8 + Math.floor(seeded(i + 71) * 4) : 25 + Math.floor(seeded(i + 83) * 3),
    life: 11 + Math.floor(seeded(i + 97) * 4),
    hot: i % 3 === 0,
  };
});

export const Stinger: React.FC<{ set?: MaskotSet }> = ({ set = "kilicli" }) => {
  const frame = useCurrentFrame();

  // Kare 0 ve kare 44 kesin olarak tamamen bos
  if (frame <= 0 || frame >= STINGER_FRAMES - 1) {
    return <AbsoluteFill />;
  }

  // Kesik cizgisi fazlari
  const slashDraw = interpolate(frame, [7, 13], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const slashFadeIn = interpolate(frame, [7, 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slashFadeOut = interpolate(frame, [13, 18], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const introSlashOpacity = Math.min(slashFadeIn, slashFadeOut);

  // Acilis esnasinda ikinci kesik pariltisi (kare 24-31)
  const outroSlashOpacity = interpolate(frame, [24, 26, 30, 34], [0, 1, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Panellerin kesikten acilarak ekrani kapatmasi (kare 9-20)
  const closeRed = interpolate(frame, [9, 17], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const closeDark = interpolate(frame, [11, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Panellerin kesik cizgisinden ayrilarak acilmasi (kare 24-42)
  const openDark = interpolate(frame, [24, 39], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const openRed = interpolate(frame, [26, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  // Kare 20..24 arasi ekranin %100 kapali kaldigindan emin ol
  const isFullyClosedHold = frame >= 20 && frame <= 24;

  // Maskot giris / vurus / cikis koreografisi
  const mascotEnter = interpolate(frame, [1, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const mascotStrike = interpolate(frame, [8, 12, 18], [0, 1, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mascotExit = interpolate(frame, [26, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const mascotOpacity =
    interpolate(frame, [1, 3], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [33, 39], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const mascotOffsetX =
    interpolate(mascotEnter, [0, 1], [-520, 0]) +
    mascotStrike * 36 -
    mascotExit * 680;
  const mascotOffsetY =
    interpolate(mascotEnter, [0, 1], [65, 0]) -
    mascotStrike * 10 -
    mascotExit * 90;
  const mascotRotate =
    interpolate(mascotEnter, [0, 1], [-10, 0]) +
    mascotStrike * 2.5 -
    mascotExit * 9;
  const mascotPulseScale = 1 + mascotStrike * 0.035;

  // Marka yazisi gorunurlugu (kapali bolum + bolunerek cikis)
  const titleOpacity =
    interpolate(frame, [15, 19], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [32, 39], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const titleTrack = interpolate(frame, [15, 22], [0.22, 0.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Donmus panel geometrisi: merkez (1100, 540), 3000x3000 (yaricap 1500 > 1226 kose mesafesi)
  const C_SIZE = 3000;
  const C_HALF = 1500;
  const MAX_H = 1540;
  const OPEN_TRAVEL = 1560;

  const darkH = closeDark * MAX_H;
  const redH = closeRed * MAX_H;
  const darkShift = openDark * OPEN_TRAVEL;
  const redShift = openRed * OPEN_TRAVEL;

  const splitEdgeOpacity = interpolate(openDark, [0, 0.05], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Marka yazisi parcasi (hem ust hem alt panel icinde ayni noktaya hizali -> kesikten ikiye bolunur)
  const renderBrandBlock = () => (
    <div
      style={{
        position: "absolute",
        left: C_HALF - 460,
        top: -92,
        width: 920,
        height: 184,
        transform: "rotate(24deg)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: titleOpacity,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 78,
          letterSpacing: `${titleTrack}em`,
          color: PALETTE.white,
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        SIDECUTTERR
      </div>
      <div
        style={{
          marginTop: 14,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div style={{ width: 42, height: 2, backgroundColor: PALETTE.red }} />
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 15,
            letterSpacing: "0.34em",
            color: PALETTE.red,
          }}
        >
          LOL · TFT · VALORANT · CS2
        </div>
        <div style={{ width: 42, height: 2, backgroundColor: PALETTE.red }} />
      </div>
    </div>
  );

  // Hiz cizgileri (maskot girisi 2-11)
  const speedLineOpacity = interpolate(frame, [2, 5, 9, 13], [0, 0.85, 0.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Kare 20-24 arasi kesin %100 opak taban garantisi */}
      {isFullyClosedHold && (
        <AbsoluteFill style={{ backgroundColor: PALETTE.bg }} />
      )}

      {/* Capraz acilip kapanan kesik panelleri */}
      <div
        style={{
          position: "absolute",
          left: 1100 - C_HALF,
          top: 540 - C_HALF,
          width: C_SIZE,
          height: C_SIZE,
          transform: "rotate(-24deg)",
          pointerEvents: "none",
        }}
      >
        {/* UST KIRMIZI ONCU / ARTCI PANEL */}
        {redH > 0.5 && openRed < 0.999 && (
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: C_HALF - 4,
              width: C_SIZE,
              height: redH + 4,
              backgroundColor: PALETTE.red,
              transform: `translate3d(0, ${-redShift}px, 0)`,
            }}
          />
        )}

        {/* ALT KIRMIZI ONCU / ARTCI PANEL */}
        {redH > 0.5 && openRed < 0.999 && (
          <div
            style={{
              position: "absolute",
              left: 0,
              top: C_HALF - 4,
              width: C_SIZE,
              height: redH + 4,
              backgroundColor: PALETTE.red,
              transform: `translate3d(0, ${redShift}px, 0)`,
            }}
          />
        )}

        {/* UST KOYU OBSIDYEN PANEL + UST YARI BASLIK */}
        {darkH > 0.5 && openDark < 0.999 && (
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: C_HALF,
              width: C_SIZE,
              height: darkH,
              backgroundColor: PALETTE.bg,
              backgroundImage:
                "linear-gradient(0deg, #14141A 0%, #0B0B0E 24%, #0B0B0E 100%)",
              transform: `translate3d(0, ${-darkShift}px, 0)`,
              overflow: "hidden",
            }}
          >
            {/* Ince celik parilti seridi */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 24,
                height: 1,
                background:
                  "linear-gradient(90deg, transparent 10%, rgba(227,16,26,0.38) 50%, transparent 90%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                bottom: 0,
                width: C_SIZE,
                height: 0,
              }}
            >
              {renderBrandBlock()}
            </div>
            {/* Acilis kesigi kirmizi kenar bicagi (yalnizca ayrilirken yanar) */}
            {splitEdgeOpacity > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: 3,
                  backgroundColor: PALETTE.red,
                  opacity: splitEdgeOpacity,
                }}
              />
            )}
          </div>
        )}

        {/* ALT KOYU OBSIDYEN PANEL + ALT YARI BASLIK */}
        {darkH > 0.5 && openDark < 0.999 && (
          <div
            style={{
              position: "absolute",
              left: 0,
              top: C_HALF,
              width: C_SIZE,
              height: darkH,
              backgroundColor: PALETTE.bg,
              backgroundImage:
                "linear-gradient(180deg, #14141A 0%, #0B0B0E 24%, #0B0B0E 100%)",
              transform: `translate3d(0, ${darkShift}px, 0)`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 24,
                height: 1,
                background:
                  "linear-gradient(90deg, transparent 10%, rgba(255,255,255,0.12) 50%, transparent 90%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: C_SIZE,
                height: 0,
              }}
            >
              {renderBrandBlock()}
            </div>
            {splitEdgeOpacity > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 0,
                  height: 3,
                  backgroundColor: PALETTE.red,
                  opacity: splitEdgeOpacity,
                }}
              />
            )}
          </div>
        )}

        {/* Giris katana kesigi (kare 7-18) */}
        {introSlashOpacity > 0.01 && (
          <div
            style={{
              position: "absolute",
              left: C_HALF - 1350,
              top: C_HALF - 28,
              width: 2700,
              height: 56,
              opacity: introSlashOpacity,
              clipPath: `inset(0 ${(1 - slashDraw) * 100}% 0 0)`,
              display: "flex",
              alignItems: "center",
            }}
          >
            <svg width={2700} height={56} viewBox="0 0 2700 56">
              <defs>
                <linearGradient id="stinger-intro-slash-red" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={PALETTE.red} stopOpacity={0} />
                  <stop offset="20%" stopColor={PALETTE.red} stopOpacity={0.95} />
                  <stop offset="88%" stopColor={PALETTE.redBright} stopOpacity={1} />
                  <stop offset="100%" stopColor={PALETTE.white} stopOpacity={1} />
                </linearGradient>
              </defs>
              <polygon
                points="0,28 2420,10 2700,28 2420,46"
                fill="url(#stinger-intro-slash-red)"
                fillOpacity={0.42}
              />
              <polygon
                points="120,28 2480,20 2700,28 2480,36"
                fill={PALETTE.red}
              />
              <polygon
                points="280,28 2540,25 2700,28 2540,31"
                fill={PALETTE.white}
              />
            </svg>
          </div>
        )}

        {/* Acilis kesik pariltisi (kare 24-34) */}
        {outroSlashOpacity > 0.01 && (
          <div
            style={{
              position: "absolute",
              left: C_HALF - 1300,
              top: C_HALF - 14,
              width: 2600,
              height: 28,
              opacity: outroSlashOpacity,
              display: "flex",
              alignItems: "center",
            }}
          >
            <svg width={2600} height={28} viewBox="0 0 2600 28">
              <polygon
                points="0,14 1300,2 2600,14 1300,26"
                fill={PALETTE.red}
                fillOpacity={0.6}
              />
              <polygon
                points="160,14 1300,11 2440,14 1300,17"
                fill={PALETTE.white}
              />
            </svg>
          </div>
        )}
      </div>

      {/* Maskot giris hiz cizgileri */}
      {speedLineOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: speedLineOpacity,
            pointerEvents: "none",
          }}
        >
          {[290, 420, 560, 710].map((y, idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: interpolate(mascotEnter, [0, 1], [-360, 80 + idx * 45]),
                top: y,
                width: 240 + (idx % 2) * 140,
                height: idx % 2 === 0 ? 3 : 2,
                background:
                  "linear-gradient(90deg, transparent 0%, #E3101A 70%, #FFFFFF 100%)",
                transform: "skewX(-24deg)",
              }}
            />
          ))}
        </div>
      )}

      {/* Maskot arkasinda ince kirmizi kenar isigi (kapali anda silueti ayirir) */}
      {mascotOpacity > 0.01 && closeDark > 0.2 && (
        <div
          style={{
            position: "absolute",
            left: 110 + mascotOffsetX,
            top: 230 + mascotOffsetY,
            width: 560,
            height: 620,
            opacity: mascotOpacity * closeDark * (1 - openDark) * 0.45,
            background:
              "radial-gradient(ellipse at 50% 48%, rgba(227,16,26,0.48) 0%, rgba(227,16,26,0.12) 45%, rgba(227,16,26,0) 72%)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Maskot (gosterme: kilicli sette parlak katana ile, kilicsizda el ile kesik atar) */}
      {mascotOpacity > 0.01 && (
        <MaskotYerlesim
          set={set}
          poz="gosterme"
          boxX={135}
          boxY={175}
          boxW={540}
          boxH={740}
          maxScale={0.56}
          alignY="bottom"
          opacity={mascotOpacity}
          offsetX={mascotOffsetX}
          offsetY={mascotOffsetY}
          animScaleX={mascotPulseScale}
          animScaleY={mascotPulseScale}
          rotateDeg={mascotRotate}
          shadow
        />
      )}

      {/* Kesikten sicrayan kor kivilcimlari */}
      {STINGER_EMBERS.map((e, i) => {
        const local = frame - e.start;
        if (local < 0 || local > e.life) return null;
        const t = local / e.life;
        const ease = 1 - Math.pow(1 - t, 2.2);
        const op = Math.sin(Math.PI * t) * 0.95;
        const px = e.x + e.vx * ease;
        const py = e.y + e.vy * ease;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px - e.size / 2,
              top: py - e.size / 2,
              width: e.size * (1.8 - t * 0.8),
              height: Math.max(2, e.size * 0.55),
              backgroundColor: e.hot ? PALETTE.white : PALETTE.redBright,
              boxShadow: `0 0 8px ${PALETTE.red}`,
              opacity: op,
              transform: "rotate(-24deg)",
              pointerEvents: "none",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ============================================================================
// 2) UYARI — 1200x500, SEFFAF ARKA PLAN
//    Isim alani ZORUNLU: x 471..1081, dikey merkez y 278, yazi yuksekligi ~58px.
//    Etiket y ~200. Kart x 395..1135, y 152..352. Son kare bos.
// ============================================================================

const estimateNameUnits = (text: string): number => {
  let units = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if ("WM@ÖÜĞŞÇ".includes(ch)) {
      units += 0.88;
    } else if ("ilIİ1.,-!|:;' ".includes(ch)) {
      units += 0.36;
    } else if (ch >= "A" && ch <= "Z") {
      units += 0.7;
    } else {
      units += 0.59;
    }
  }
  return Math.max(units, 1);
};

interface UyariEmber {
  x: number;
  baseY: number;
  rise: number;
  drift: number;
  size: number;
  speed: number;
  phase: number;
  hot: boolean;
}

const UYARI_EMBERS: UyariEmber[] = Array.from({ length: 14 }, (_, i) => ({
  x: 110 + seeded(i + 3) * 980,
  baseY: 360 + seeded(i + 17) * 100,
  rise: 140 + seeded(i + 29) * 160,
  drift: 14 + seeded(i + 41) * 24,
  size: 2.5 + seeded(i + 53) * 3.5,
  speed: 0.008 + seeded(i + 67) * 0.007,
  phase: seeded(i + 79),
  hot: i % 3 === 0,
}));

export const Uyari: React.FC<{
  etiket?: string;
  isim?: string;
  set?: MaskotSet;
  poz?: string;
  kare?: number;
}> = ({
  etiket = "YENİ TAKİPÇİ",
  isim = "kullanici_adi",
  set = "kilicli",
  poz = "selam",
  kare = 150,
}) => {
  const frame = useCurrentFrame();

  // Son kare kesin olarak tamamen bos; ilk kare (0) de temiz baslar
  if (frame <= 0 || frame >= kare - 1) {
    return <AbsoluteFill />;
  }

  const exitDuration = 22;
  const exitStart = Math.max(26, kare - 1 - exitDuration);

  // Giris kesigi (kare 1-13)
  const enterSlashDraw = interpolate(frame, [1, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const enterSlashOpacity = interpolate(frame, [1, 3, 9, 14], [0, 1, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cikis kesigi
  const exitSlashOpacity = interpolate(
    frame,
    [exitStart, exitStart + 3, exitStart + 9, exitStart + 14],
    [0, 1, 0.7, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Kart acilis / kapanis
  const cardIn = interpolate(frame, [4, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const cardOut = interpolate(frame, [exitStart + 4, exitStart + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const cardReveal = Math.max(0, cardIn * (1 - cardOut));

  // Maskot giris / nefes / cikis
  const mascotIn = interpolate(frame, [3, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const mascotOut = interpolate(frame, [exitStart + 6, exitStart + 19], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const mascotOpacity =
    interpolate(frame, [3, 7], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [exitStart + 11, exitStart + 19], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const breath = Math.sin(Math.max(0, frame - 15) * 0.085);
  const mascotOffsetX =
    interpolate(mascotIn, [0, 1], [-85, 0]) - mascotOut * 78;
  const mascotOffsetY =
    interpolate(mascotIn, [0, 1], [16, 0]) - breath * 2.2 + mascotOut * 12;
  const mascotScaleY = 1 + breath * 0.008;

  // Etiket ve isim giris / cikis
  const labelIn = interpolate(frame, [10, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const textOut = interpolate(frame, [exitStart, exitStart + 8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const labelOpacity = labelIn * textOut;
  const labelShiftY = interpolate(labelIn, [0, 1], [10, 0]);

  const nameIn = interpolate(frame, [12, 21], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const nameOpacity = nameIn * textOut;
  const nameShiftX = interpolate(nameIn, [0, 1], [-16, 0]);

  // Uzun isimler icin dinamik punto (x 471..1081 -> 610px genislik, temel yukseklik ~58px)
  const showName = isim !== "";
  const units = estimateNameUnits(isim);
  const nameFontSize = Math.min(56, Math.max(20, Math.floor(588 / units)));

  // Alt ilerleme cubugu (kart aktif suresi boyunca)
  const progressRatio = interpolate(frame, [16, exitStart], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ust kenarda periyodik ince kirmizi isik pariltisi
  const glintCycle = (Math.max(0, frame - 18) % 90) / 90;
  const glintActive = frame >= 18 && frame < exitStart && glintCycle < 0.35;
  const glintX = glintActive
    ? interpolate(glintCycle, [0, 0.35], [-160, 760])
    : -200;

  // Kart koordinatlari: x 395..1135 (740px), y 152..352 (200px)
  const CARD_X = 395;
  const CARD_Y = 152;
  const CARD_W = 740;
  const CARD_H = 200;

  // Maskot kor parcaciklari genel gorunurlugu
  const emberMaster =
    interpolate(frame, [5, 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [exitStart + 8, kare - 2], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Arka planda hafif kor parcaciklari */}
      {emberMaster > 0.01 &&
        UYARI_EMBERS.map((e, i) => {
          const t = (e.phase + frame * e.speed) % 1;
          const op = Math.sin(Math.PI * t) * 0.8 * emberMaster;
          const px = e.x + Math.sin(t * Math.PI * 2 + i) * e.drift;
          const py = e.baseY - t * e.rise;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: px,
                top: py,
                width: e.size,
                height: e.size,
                borderRadius: e.hot ? 1 : "50%",
                transform: e.hot ? "rotate(45deg)" : undefined,
                backgroundColor: e.hot ? PALETTE.white : PALETTE.redBright,
                boxShadow: `0 0 6px ${PALETTE.red}`,
                opacity: op,
                pointerEvents: "none",
              }}
            />
          );
        })}

      {/* UYARI KARTI (x: 395..1135, y: 152..352) */}
      {cardReveal > 0.005 && (
        <div
          style={{
            position: "absolute",
            left: CARD_X,
            top: CARD_Y,
            width: CARD_W,
            height: CARD_H,
            clipPath:
              cardReveal < 0.999
                ? `inset(0 ${(1 - cardReveal) * 100}% 0 0)`
                : undefined,
            filter: "drop-shadow(0 14px 32px rgba(0, 0, 0, 0.72))",
          }}
        >
          {/* Capraz kesimli ana govde */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(120deg, #16161D 0%, #0D0D12 52%, #131319 100%)",
              clipPath:
                "polygon(28px 0%, 100% 0%, calc(100% - 26px) 100%, 0% 100%)",
            }}
          >
            {/* Sol ic kirmizi ortam pariltisi (maskot tarafindan gelen sinematik isik) */}
            <div
              style={{
                position: "absolute",
                left: -40,
                top: -30,
                width: 300,
                height: 260,
                background:
                  "radial-gradient(ellipse at 25% 50%, rgba(227,16,26,0.22) 0%, rgba(227,16,26,0) 70%)",
              }}
            />

            {/* Ince capraz yuzey katmani */}
            <div
              style={{
                position: "absolute",
                right: 36,
                top: 0,
                width: 140,
                height: CARD_H,
                background:
                  "linear-gradient(115deg, transparent 0%, rgba(255,255,255,0.03) 48%, transparent 54%)",
              }}
            />

            {/* Sol kesik boyunca keskin kirmizi dikey serit */}
            <div
              style={{
                position: "absolute",
                left: 16,
                top: 0,
                width: 5,
                height: CARD_H,
                backgroundColor: PALETTE.red,
                transform: "skewX(-8deg)",
              }}
            />

            {/* Ust kenar ince kirmizi cizgi + kayan parilti */}
            <div
              style={{
                position: "absolute",
                left: 28,
                right: 0,
                top: 0,
                height: 2,
                background:
                  "linear-gradient(90deg, #E3101A 0%, rgba(227,16,26,0.55) 55%, rgba(255,255,255,0.16) 100%)",
              }}
            />
            {glintActive && (
              <div
                style={{
                  position: "absolute",
                  left: glintX,
                  top: 0,
                  width: 150,
                  height: 3,
                  background:
                    "linear-gradient(90deg, transparent 0%, #E3101A 45%, #FFFFFF 70%, transparent 100%)",
                }}
              />
            )}

            {/* Sag ust kose kirmizi nisan cizgisi */}
            <div
              style={{
                position: "absolute",
                right: 0,
                top: 0,
                width: 34,
                height: 3,
                backgroundColor: PALETTE.red,
              }}
            />

            {/* Alt kenar ince cizgi + sure cubugu */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 26,
                bottom: 0,
                height: 2,
                backgroundColor: PALETTE.border,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                bottom: 0,
                width: (CARD_W - 26) * progressRatio,
                height: 3,
                background:
                  "linear-gradient(90deg, #E3101A 0%, #E3101A 92%, #FFFFFF 100%)",
              }}
            />
          </div>

          {/* Kart acilis/kapanis oncu kesik pariltisi */}
          {cardReveal > 0.04 && cardReveal < 0.98 && (
            <div
              style={{
                position: "absolute",
                left: CARD_W * cardReveal - 10,
                top: 0,
                width: 10,
                height: CARD_H,
                background:
                  "linear-gradient(90deg, transparent 0%, #E3101A 55%, #FFFFFF 100%)",
              }}
            />
          )}
        </div>
      )}

      {/* ETIKET ALANI (y ~200, x 471..1081) */}
      {labelOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 471,
            top: 180,
            width: 610,
            height: 38,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            opacity: labelOpacity,
            transform: `translate3d(0, ${labelShiftY}px, 0)`,
          }}
        >
          <div
            style={{
              width: 28,
              height: 2,
              backgroundColor: PALETTE.red,
              transform: "skewX(-24deg)",
            }}
          />
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 21,
              letterSpacing: "0.22em",
              color: PALETTE.red,
              lineHeight: 1,
              whiteSpace: "nowrap",
            }}
          >
            {etiket}
          </div>
          <div
            style={{
              width: 28,
              height: 2,
              backgroundColor: PALETTE.red,
              transform: "skewX(-24deg)",
            }}
          />
        </div>
      )}

      {/* Etiket ile isim arasi ince ayirici cizgi */}
      {cardReveal > 0.35 && (
        <div
          style={{
            position: "absolute",
            left: 471,
            top: 228,
            width: 610,
            height: 1,
            opacity: labelOpacity * 0.75,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(227,16,26,0.75) 20%, rgba(255,255,255,0.22) 50%, rgba(227,16,26,0.75) 80%, transparent 100%)",
          }}
        />
      )}

      {/* ISIM ALANI — ZORUNLU: x 471..1081, dikey merkez y 278, yukseklik ~58px */}
      {showName && nameOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 471,
            top: 278 - 35,
            width: 610,
            height: 70,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: nameOpacity,
            transform: `translate3d(${nameShiftX}px, 0, 0)`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: nameFontSize,
              lineHeight: 1.04,
              color: PALETTE.white,
              letterSpacing: "0.01em",
              whiteSpace: "nowrap",
              maxWidth: 610,
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {isim}
          </div>
        </div>
      )}

      {/* Maskot arkasinda ince kirmizi sinematik kenar pariltisi */}
      {mascotOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 55 + mascotOffsetX * 0.5,
            top: 50,
            width: 370,
            height: 410,
            opacity: mascotOpacity * 0.42,
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(227,16,26,0.5) 0%, rgba(227,16,26,0.12) 45%, rgba(227,16,26,0) 72%)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Maskot (x 35..450, y 22..478 — x 471 isim alanina ASLA binmez) */}
      {mascotOpacity > 0.01 && (
        <MaskotYerlesim
          set={set}
          poz={poz}
          boxX={35}
          boxY={22}
          boxW={415}
          boxH={456}
          maxScale={0.42}
          alignY="bottom"
          opacity={mascotOpacity}
          offsetX={mascotOffsetX}
          offsetY={mascotOffsetY}
          animScaleY={mascotScaleY}
          shadow
        />
      )}

      {/* Giris / cikis katana kesik pariltisi (kartin sol dikis hatti boyunca) */}
      {(enterSlashOpacity > 0.01 || exitSlashOpacity > 0.01) && (
        <svg
          width={1200}
          height={500}
          viewBox="0 0 1200 500"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
          }}
        >
          {enterSlashOpacity > 0.01 && (
            <g opacity={enterSlashOpacity}>
              <line
                x1={448}
                y1={42}
                x2={448 - 76 * enterSlashDraw}
                y2={42 + 416 * enterSlashDraw}
                stroke={PALETTE.red}
                strokeWidth={14}
                strokeLinecap="round"
                strokeOpacity={0.35}
              />
              <line
                x1={448}
                y1={42}
                x2={448 - 76 * enterSlashDraw}
                y2={42 + 416 * enterSlashDraw}
                stroke={PALETTE.redBright}
                strokeWidth={5}
                strokeLinecap="round"
              />
              <line
                x1={448}
                y1={42}
                x2={448 - 76 * enterSlashDraw}
                y2={42 + 416 * enterSlashDraw}
                stroke={PALETTE.white}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </g>
          )}
          {exitSlashOpacity > 0.01 && (
            <g opacity={exitSlashOpacity}>
              <line
                x1={448}
                y1={42}
                x2={372}
                y2={458}
                stroke={PALETTE.red}
                strokeWidth={12}
                strokeLinecap="round"
                strokeOpacity={0.35}
              />
              <line
                x1={448}
                y1={42}
                x2={372}
                y2={458}
                stroke={PALETTE.white}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
            </g>
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// 3) TAM EKRAN KUSURSUZ DONGULER (1920x1080, 300 kare = 10 sn, OPAK ARKA PLAN)
//    Tum hareketler 300 karelik periyotta (p = (frame % 300) / 300) kusursuz doner.
// ============================================================================

interface LoopEmber {
  x: number;
  baseY: number;
  rise: number;
  drift: number;
  size: number;
  phase: number;
  cycles: 1 | 2;
  hot: boolean;
}

const buildLoopEmbers = (seedOffset: number, excludeCamBox: boolean): LoopEmber[] => {
  const list: LoopEmber[] = [];
  let idx = 0;
  while (list.length < 30 && idx < 220) {
    idx++;
    const x = 35 + seeded(idx * 3.1 + seedOffset) * 1850;
    const baseY = 140 + seeded(idx * 5.7 + seedOffset) * 940;
    const rise = 150 + seeded(idx * 7.3 + seedOffset) * 240;

    // Sohbet kutusu (1200..1860, 110..970) icine ASLA girme
    const overlapsChat =
      x > 1182 && x < 1878 && baseY - rise < 985 && baseY > 95;
    if (overlapsChat) continue;

    // SohbetLoop kamera kutusu (80..1160, 170..778) icine ASLA girme
    if (excludeCamBox) {
      const overlapsCam =
        x > 64 && x < 1176 && baseY - rise < 792 && baseY > 155;
      if (overlapsCam) continue;
    }

    list.push({
      x,
      baseY,
      rise,
      drift: 16 + seeded(idx * 11.3 + seedOffset) * 28,
      size: 2.5 + seeded(idx * 13.7 + seedOffset) * 4,
      phase: seeded(idx * 17.9 + seedOffset),
      cycles: idx % 3 === 0 ? 2 : 1,
      hot: idx % 4 === 0,
    });
  }
  return list;
};

const MASCOT_LOOP_EMBERS = buildLoopEmbers(101, false);
const SOHBET_LOOP_EMBERS = buildLoopEmbers(409, true);

// Kusursuz 300 kare periyotlu arka plan (katana kesigi isiklari, duman/isik, korlar)
const LoopBackground: React.FC<{
  p: number;
  idPrefix: string;
  embers: LoopEmber[];
  showMascotMonolith: boolean;
}> = ({ p, idPrefix, embers, showMascotMonolith }) => {
  const tau = 2 * Math.PI * p;

  // Kapali eliptik yorungede suzulen sinematik duman/isik katmanlari
  const smoke1X = Math.sin(tau) * 85;
  const smoke1Y = Math.cos(tau) * 36;
  const smoke2X = Math.cos(tau) * 70;
  const smoke2Y = Math.sin(tau * 2) * 24;
  const rimPulse = 0.5 + 0.5 * Math.sin(tau);

  // Periyodik kayan katana isik hatlari (3 iz, kusursuz 300 kare dongu)
  const slashTracks = [
    { x1: -120, y1: 880, x2: 1180, y2: 260, phase: 0.06, window: 0.2 },
    { x1: 240, y1: 1160, x2: 1220, y2: 690, phase: 0.44, window: 0.22 },
    { x1: -80, y1: 310, x2: 720, y2: -70, phase: 0.74, window: 0.18 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg, overflow: "hidden" }}>
      {/* Mimari capraz koyu paneller */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(125deg, #121217 0%, #0B0B0E 42%, #0E0E13 78%, #09090C 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -120,
          top: -80,
          width: 1180,
          height: 1240,
          backgroundColor: "#101015",
          clipPath: "polygon(0 0, 82% 0, 56% 100%, 0 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: 1920,
          height: 220,
          background:
            "linear-gradient(0deg, rgba(16,16,22,0.92) 0%, rgba(11,11,14,0) 100%)",
        }}
      />

      {/* Suzulen sinematik duman / kirmizi ortam isiklari */}
      <div
        style={{
          position: "absolute",
          left: 640 + smoke1X,
          top: 180 + smoke1Y,
          width: 680,
          height: 680,
          opacity: 0.18 + rimPulse * 0.08,
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(227,16,26,0.45) 0%, rgba(140,10,17,0.16) 44%, rgba(11,11,14,0) 74%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -140 + smoke2X,
          top: 560 + smoke2Y,
          width: 820,
          height: 520,
          opacity: 0.14 + (1 - rimPulse) * 0.06,
          background:
            "radial-gradient(ellipse at 40% 55%, rgba(227,16,26,0.34) 0%, rgba(255,255,255,0.03) 45%, rgba(11,11,14,0) 72%)",
        }}
      />

      {/* Maskot arkasinda capraz kesimli koyu monolit sahne (Basliyor/Mola/Bitti) */}
      {showMascotMonolith && (
        <div
          style={{
            position: "absolute",
            left: 770,
            top: 138,
            width: 350,
            height: 836,
            clipPath: "polygon(18% 0%, 100% 0%, 82% 100%, 0% 100%)",
            background:
              "linear-gradient(180deg, rgba(24,24,31,0.92) 0%, rgba(15,15,20,0.88) 68%, rgba(227,16,26,0.12) 100%)",
            borderTop: `2px solid ${PALETTE.red}`,
          }}
        >
          {/* Monolit icindeki ince kirmizi kenar isigi */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 50% 44%, rgba(227,16,26,0.22) 0%, rgba(227,16,26,0) 68%)",
              opacity: 0.75 + rimPulse * 0.25,
            }}
          />
        </div>
      )}

      {/* Arka plan kesik raylari ve kayan kirmizi-beyaz katana isiklari */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          {slashTracks.map((_, idx) => (
            <linearGradient
              key={idx}
              id={`${idPrefix}-slash-${idx}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor={PALETTE.red} stopOpacity={0} />
              <stop offset="55%" stopColor={PALETTE.red} stopOpacity={0.85} />
              <stop offset="88%" stopColor={PALETTE.white} stopOpacity={1} />
              <stop offset="100%" stopColor={PALETTE.white} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>

        {/* Sabit ince mimari capraz cizgiler */}
        {slashTracks.map((tr, idx) => (
          <line
            key={`rail-${idx}`}
            x1={tr.x1}
            y1={tr.y1}
            x2={tr.x2}
            y2={tr.y2}
            stroke={idx === 0 ? PALETTE.red : PALETTE.border}
            strokeWidth={1}
            strokeOpacity={idx === 0 ? 0.22 : 0.45}
          />
        ))}

        {/* Kayan katana isik pariltilari */}
        {slashTracks.map((tr, idx) => {
          const local = (p - tr.phase + 1) % 1;
          if (local > tr.window) return null;
          const u = local / tr.window;
          const easeU = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          const segLen = 0.24;
          const s0 = Math.max(0, easeU - segLen);
          const s1 = Math.min(1, easeU);
          const sx1 = tr.x1 + (tr.x2 - tr.x1) * s0;
          const sy1 = tr.y1 + (tr.y2 - tr.y1) * s0;
          const sx2 = tr.x1 + (tr.x2 - tr.x1) * s1;
          const sy2 = tr.y1 + (tr.y2 - tr.y1) * s1;
          const op = Math.sin(Math.PI * u);
          return (
            <g key={`glint-${idx}`} opacity={op}>
              <line
                x1={sx1}
                y1={sy1}
                x2={sx2}
                y2={sy2}
                stroke={PALETTE.red}
                strokeWidth={5}
                strokeOpacity={0.3}
                strokeLinecap="round"
              />
              <line
                x1={sx1}
                y1={sy1}
                x2={sx2}
                y2={sy2}
                stroke={`url(#${idPrefix}-slash-${idx})`}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </g>
          );
        })}

        {/* Ust ve alt ince kenar isik rayi */}
        <line
          x1={84}
          y1={56}
          x2={1860}
          y2={56}
          stroke={PALETTE.border}
          strokeWidth={1}
          strokeOpacity={0.6}
        />
        <line
          x1={Math.max(84, 84 + p * 1776 - 180)}
          y1={56}
          x2={Math.min(1860, 84 + p * 1776)}
          y2={56}
          stroke={PALETTE.red}
          strokeWidth={2}
          strokeOpacity={Math.sin(Math.PI * p) * 0.85}
        />
        <line
          x1={84}
          y1={1024}
          x2={1860}
          y2={1024}
          stroke={PALETTE.border}
          strokeWidth={1}
          strokeOpacity={0.5}
        />
      </svg>

      {/* Kusursuz 300 kare dongulu kor (ember) parcaciklari */}
      {embers.map((e, i) => {
        const t = (p * e.cycles + e.phase) % 1;
        const op = Math.pow(Math.sin(Math.PI * t), 1.35) * (e.hot ? 0.85 : 0.72);
        const px = e.x + Math.sin(2 * Math.PI * t + i) * e.drift;
        const py = e.baseY - t * e.rise;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px,
              top: py,
              width: e.size,
              height: e.size,
              borderRadius: e.hot ? 1 : "50%",
              transform: e.hot ? "rotate(45deg)" : undefined,
              backgroundColor: e.hot ? PALETTE.white : PALETTE.redBright,
              boxShadow: `0 0 7px ${PALETTE.red}`,
              opacity: op,
              pointerEvents: "none",
            }}
          />
        );
      })}

      {/* Sinematik kenar vinyeti */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(11,11,14,0) 58%, rgba(5,5,7,0.68) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// OBS kaynak cercevesi (Sohbet kutusu ve Kamera kutusu) — ici koyu ve tamamen bos
const ObsFrame: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  p: number;
  label?: string;
  idPrefix: string;
}> = ({ x, y, w, h, p, label, idPrefix }) => {
  const dashOffset = 1000 * (1 - p);
  const dotPulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(2 * Math.PI * p * 2));

  return (
    <>
      {/* Ust etiket (orn. SOHBET) — kutunun hemen ustunde */}
      {label && (
        <div
          style={{
            position: "absolute",
            left: x,
            top: y - 34,
            width: w,
            height: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 8,
                height: 16,
                backgroundColor: PALETTE.red,
                transform: "skewX(-22deg)",
              }}
            />
            <div
              style={{
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 14,
                letterSpacing: "0.26em",
                color: PALETTE.white,
                lineHeight: 1,
              }}
            >
              {label}
            </div>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: PALETTE.red,
                opacity: dotPulse,
                marginLeft: 2,
              }}
            />
          </div>
          <div
            style={{
              flex: 1,
              height: 1,
              marginLeft: 18,
              background:
                "linear-gradient(90deg, rgba(227,16,26,0.55) 0%, rgba(38,38,46,0.7) 55%, transparent 100%)",
            }}
          />
        </div>
      )}

      {/* Kutu govdesi (ici tamamen koyu ve bos; OBS kaynagi icine oturur) */}
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: w,
          height: h,
          backgroundColor: PALETTE.void,
          boxShadow: "0 20px 52px rgba(0, 0, 0, 0.72)",
        }}
      >
        <svg
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          style={{
            position: "absolute",
            inset: 0,
            overflow: "visible",
            pointerEvents: "none",
          }}
        >
          <defs>
            <linearGradient id={`${idPrefix}-frame-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={PALETTE.red} stopOpacity={0.95} />
              <stop offset="50%" stopColor={PALETTE.white} stopOpacity={0.85} />
              <stop offset="100%" stopColor={PALETTE.red} stopOpacity={0.95} />
            </linearGradient>
          </defs>

          {/* Temel ince celik cerceve */}
          <rect
            x={0.75}
            y={0.75}
            width={w - 1.5}
            height={h - 1.5}
            fill="none"
            stroke={PALETTE.border}
            strokeWidth={1.5}
          />

          {/* Cerceve cevresinde 300 karede tam tur atan ince kirmizi isik hatti */}
          <rect
            x={0.75}
            y={0.75}
            width={w - 1.5}
            height={h - 1.5}
            pathLength={1000}
            fill="none"
            stroke={`url(#${idPrefix}-frame-grad)`}
            strokeWidth={2}
            strokeDasharray="140 360"
            strokeDashoffset={dashOffset}
            strokeOpacity={0.85}
          />

          {/* Keskin kose kirmizi nisan braketleri */}
          <path
            d="M 0 28 L 0 0 L 28 0"
            fill="none"
            stroke={PALETTE.red}
            strokeWidth={3}
          />
          <path
            d={`M ${w - 28} 0 L ${w} 0 L ${w} 28`}
            fill="none"
            stroke={PALETTE.white}
            strokeWidth={2}
            strokeOpacity={0.65}
          />
          <path
            d={`M 0 ${h - 28} L 0 ${h} L 28 ${h}`}
            fill="none"
            stroke={PALETTE.white}
            strokeWidth={2}
            strokeOpacity={0.65}
          />
          <path
            d={`M ${w - 28} ${h} L ${w} ${h} L ${w} ${h - 28}`}
            fill="none"
            stroke={PALETTE.red}
            strokeWidth={3}
          />
        </svg>
      </div>
    </>
  );
};

// Sosyal hesaplar bar'i — sol altta (y ~930)
const SocialIcon: React.FC<{ kind: "yt" | "ig" | "tt" }> = ({ kind }) => {
  if (kind === "yt") {
    return (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <rect
          x={2}
          y={5}
          width={20}
          height={14}
          rx={3.5}
          stroke={PALETTE.red}
          strokeWidth={2}
        />
        <polygon points="10,9 16,12 10,15" fill={PALETTE.red} />
      </svg>
    );
  }
  if (kind === "ig") {
    return (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <rect
          x={3}
          y={3}
          width={18}
          height={18}
          rx={5}
          stroke={PALETTE.red}
          strokeWidth={2}
        />
        <circle cx={12} cy={12} r={4} stroke={PALETTE.red} strokeWidth={2} />
        <circle cx={17.2} cy={6.8} r={1.2} fill={PALETTE.red} />
      </svg>
    );
  }
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <path
        d="M14 4v10.5a3.5 3.5 0 1 1-2.5-3.35V8.5a6.2 6.2 0 1 0 5 6.1V9.2a6.4 6.4 0 0 0 3.5 1.1V7.6a3.9 3.9 0 0 1-3.5-3.6H14z"
        fill={PALETTE.red}
      />
    </svg>
  );
};

const SosyalBar: React.FC<{ x?: number; y?: number }> = ({ x = 84, y = 918 }) => {
  const items: Array<{ kind: "yt" | "ig" | "tt"; platform: string; handle: string }> = [
    { kind: "yt", platform: "YOUTUBE", handle: "@sidecutterr" },
    { kind: "ig", platform: "INSTAGRAM", handle: "@sidecutterrz" },
    { kind: "tt", platform: "TIKTOK", handle: "@sidecutterr" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      {items.map((item, idx) => (
        <React.Fragment key={item.platform}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 14px 8px 12px",
              backgroundColor: "rgba(18, 18, 22, 0.88)",
              borderLeft: `2px solid ${PALETTE.red}`,
              borderTop: `1px solid ${PALETTE.borderSubtle}`,
              borderRight: `1px solid ${PALETTE.borderSubtle}`,
              borderBottom: `1px solid ${PALETTE.borderSubtle}`,
            }}
          >
            <SocialIcon kind={item.kind} />
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <div
                style={{
                  fontFamily: FONT,
                  fontWeight: 700,
                  fontSize: 10,
                  letterSpacing: "0.2em",
                  color: PALETTE.textDim,
                  lineHeight: 1,
                }}
              >
                {item.platform}
              </div>
              <div
                style={{
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: 14,
                  color: PALETTE.white,
                  lineHeight: 1.1,
                }}
              >
                {item.handle}
              </div>
            </div>
          </div>
          {idx < items.length - 1 && (
            <div
              style={{
                width: 2,
                height: 22,
                backgroundColor: PALETTE.border,
                transform: "skewX(-22deg)",
              }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// Basliyor / Mola / Bitti ortak sahne iskeleti
interface DurumLoopProps {
  set: MaskotSet;
  poz: string;
  ustEtiket: string;
  baslikSatir1: string;
  baslikSatir2: string;
  altYazi: string;
  idPrefix: string;
}

const DurumLoopBase: React.FC<DurumLoopProps> = ({
  set,
  poz,
  ustEtiket,
  baslikSatir1,
  baslikSatir2,
  altYazi,
  idPrefix,
}) => {
  const frame = useCurrentFrame();
  const p = (frame % LOOP_FRAMES) / LOOP_FRAMES;
  const tau = 2 * Math.PI * p;

  // Maskotun hafif kusursuz nefes almasi (10 sn'de 2 sakin nefes)
  const breath = Math.sin(tau * 2);
  const mascotScaleY = 1 + breath * 0.01;
  const mascotScaleX = 1 - breath * 0.003;
  const mascotShiftY = -breath * 2.5;

  // Baslik altindaki kirmizi kesik cizgisi uzerinde kayan beyaz isik noktasi
  const barPhase = (p * 2) % 1;
  const barGlintX = interpolate(barPhase, [0, 0.5], [-40, 175], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const barGlintOp =
    barPhase < 0.5 ? Math.sin((barPhase / 0.5) * Math.PI) : 0;

  const pulse = 0.5 + 0.5 * Math.sin(tau * 2);

  return (
    <AbsoluteFill>
      <LoopBackground
        p={p}
        idPrefix={idPrefix}
        embers={MASCOT_LOOP_EMBERS}
        showMascotMonolith
      />

      {/* SOL UST MARKA BASLIGI (x: 84..600, y: 108..162) */}
      <div
        style={{
          position: "absolute",
          left: 84,
          top: 108,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 10,
              height: 24,
              backgroundColor: PALETTE.red,
              transform: "skewX(-22deg)",
            }}
          />
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 22,
              letterSpacing: "0.24em",
              color: PALETTE.white,
              lineHeight: 1,
            }}
          >
            SIDECUTTERR
          </div>
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: 12,
            letterSpacing: "0.28em",
            color: PALETTE.textDim,
            paddingLeft: 22,
          }}
        >
          LOL · TFT · VALORANT · CS2
        </div>
      </div>

      {/* SOL ORTA ANA BASLIK + ALT YAZI (x: 84..640 — maskota ASLA binmez) */}
      <div
        style={{
          position: "absolute",
          left: 84,
          top: 282,
          width: 556,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Kucuk durum etiketi */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 22,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              backgroundColor: PALETTE.red,
              opacity: 0.45 + pulse * 0.55,
              transform: "rotate(45deg)",
            }}
          />
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 14,
              letterSpacing: "0.28em",
              color: PALETTE.textMuted,
              lineHeight: 1,
            }}
          >
            {ustEtiket}
          </div>
        </div>

        {/* Ana baslik — kalin, duz beyaz ve kirmizi (neon/parlama YOK) */}
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 84,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            color: PALETTE.white,
          }}
        >
          {baslikSatir1}
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 84,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            color: PALETTE.red,
            marginTop: 4,
          }}
        >
          {baslikSatir2}
        </div>

        {/* Keskin kirmizi ayirici kesik cizgisi */}
        <div
          style={{
            position: "relative",
            marginTop: 28,
            marginBottom: 24,
            width: 160,
            height: 4,
            backgroundColor: PALETTE.red,
            transform: "skewX(-24deg)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: barGlintX,
              top: 0,
              width: 48,
              height: 4,
              opacity: barGlintOp,
              background:
                "linear-gradient(90deg, transparent 0%, #FFFFFF 55%, transparent 100%)",
            }}
          />
        </div>

        {/* Alt yazi */}
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: 25,
            lineHeight: 1.45,
            color: PALETTE.textMuted,
            maxWidth: 530,
          }}
        >
          {altYazi}
        </div>
      </div>

      {/* Zemin golgesi ve ince kirmizi yansima (maskotun ayaklarinin tam altinda y = 968) */}
      <div
        style={{
          position: "absolute",
          left: 775,
          top: 948,
          width: 340,
          height: 36,
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0) 78%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 815,
          top: 968,
          width: 260,
          height: 2,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(227,16,26,0.65) 50%, transparent 100%)",
          opacity: 0.65 + pulse * 0.35,
          pointerEvents: "none",
        }}
      />

      {/* MASKOT — x 705..1185 arasinda boydan, ayaklari y = 968'de gorunur */}
      <MaskotYerlesim
        set={set}
        poz={poz}
        boxX={705}
        boxY={200}
        boxW={480}
        boxH={768}
        maxScale={0.56}
        alignY="bottom"
        offsetY={mascotShiftY}
        animScaleX={mascotScaleX}
        animScaleY={mascotScaleY}
        shadow
      />

      {/* SOL ALT SOSYAL HESAPLAR (y ~930) */}
      <SosyalBar x={84} y={918} />

      {/* SAGDA ZORUNLU SOHBET KUTUSU CERCEVESI (x=1200, y=110, 660x860) */}
      <ObsFrame
        x={1200}
        y={110}
        w={660}
        h={860}
        p={p}
        label="SOHBET"
        idPrefix={`${idPrefix}-chat`}
      />
    </AbsoluteFill>
  );
};

export const BasliyorLoop: React.FC<{ set?: MaskotSet }> = ({ set = "kilicli" }) => (
  <DurumLoopBase
    set={set}
    poz="duruyor"
    ustEtiket="CANLI YAYIN"
    baslikSatir1="YAYIN"
    baslikSatir2="BAŞLIYOR"
    altYazi="Birazdan buradayız, yerini al."
    idPrefix="basliyor"
  />
);

export const MolaLoop: React.FC<{ set?: MaskotSet }> = ({ set = "kilicli" }) => (
  <DurumLoopBase
    set={set}
    poz="sirt"
    ustEtiket="MOLA ARASI"
    baslikSatir1="KISA BİR"
    baslikSatir2="MOLA"
    altYazi="Hemen dönüyorum, bir yere gitme."
    idPrefix="mola"
  />
);

export const BittiLoop: React.FC<{ set?: MaskotSet }> = ({ set = "kilicli" }) => (
  <DurumLoopBase
    set={set}
    poz="selam"
    ustEtiket="TEŞEKKÜRLER"
    baslikSatir1="YAYIN"
    baslikSatir2="BİTTİ"
    altYazi="İzlediğin için sağ ol, bir sonrakinde görüşürüz."
    idPrefix="bitti"
  />
);

// ============================================================================
// 4) SOHBET LOOP — 1920x1080, 300 kare, MASKOT YOK
//    Kamera cercevesi: x=80, y=170, 1080x608 (ici bos)
//    Sohbet cercevesi: x=1200, y=110, 660x860 (ici bos, ustte SOHBET etiketi)
// ============================================================================

export const SohbetLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const p = (frame % LOOP_FRAMES) / LOOP_FRAMES;
  const tau = 2 * Math.PI * p;
  const pulse = 0.5 + 0.5 * Math.sin(tau * 2);

  // Baslik altindaki ince kirmizi cizgide kayan parilti
  const linePhase = (p * 2) % 1;
  const lineGlintX = interpolate(linePhase, [0, 0.55], [-80, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineGlintOp =
    linePhase < 0.55 ? Math.sin((linePhase / 0.55) * Math.PI) : 0;

  return (
    <AbsoluteFill>
      <LoopBackground
        p={p}
        idPrefix="sohbet"
        embers={SOHBET_LOOP_EMBERS}
        showMascotMonolith={false}
      />

      {/* UST BASLIK: "SOHBET · SIDECUTTERR" (x: 80..1160, y: 84..148 — kameraya binmez) */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 86,
          width: 1080,
          height: 58,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 10,
              height: 36,
              backgroundColor: PALETTE.red,
              transform: "skewX(-22deg)",
            }}
          />
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 38,
              letterSpacing: "0.06em",
              color: PALETTE.white,
              lineHeight: 1,
              whiteSpace: "nowrap",
            }}
          >
            SOHBET{" "}
            <span style={{ color: PALETTE.red }}>·</span>{" "}
            <span style={{ color: PALETTE.red }}>SIDECUTTERR</span>
          </div>
        </div>

        {/* Sagda sade canli yayin gostergesi */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: PALETTE.red,
              opacity: 0.45 + pulse * 0.55,
            }}
          />
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: "0.26em",
              color: PALETTE.textMuted,
              lineHeight: 1,
            }}
          >
            CANLI YAYIN
          </div>
        </div>
      </div>

      {/* Baslik ile kamera cercevesi arasinda ince kesik isik cizgisi (y: 152) */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 152,
          width: 1080,
          height: 2,
          backgroundColor: PALETTE.borderSubtle,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 160,
            height: 2,
            backgroundColor: PALETTE.red,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: lineGlintX,
            top: 0,
            width: 110,
            height: 2,
            opacity: lineGlintOp,
            background:
              "linear-gradient(90deg, transparent 0%, #E3101A 45%, #FFFFFF 75%, transparent 100%)",
          }}
        />
      </div>

      {/* ZORUNLU KAMERA CERCEVESI (x=80, y=170, 1080x608 — ici koyu ve bos) */}
      <ObsFrame
        x={80}
        y={170}
        w={1080}
        h={608}
        p={p}
        idPrefix="sohbet-cam"
      />

      {/* Kamera altinda sade gundem seridi (y: 808 — kameraya ve sosyallere binmez) */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 808,
          width: 1080,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 32,
              height: 3,
              backgroundColor: PALETTE.red,
              transform: "skewX(-24deg)",
            }}
          />
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: "0.28em",
              color: PALETTE.textDim,
            }}
          >
            LOL · TFT · VALORANT · CS2 GÜNDEMİ
          </div>
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 12,
            letterSpacing: "0.24em",
            color: PALETTE.textDim,
          }}
        >
          SIDECUTTERR
        </div>
      </div>

      {/* SOL ALT SOSYAL HESAPLAR (y ~930) */}
      <SosyalBar x={80} y={918} />

      {/* ZORUNLU SOHBET KUTUSU CERCEVESI (x=1200, y=110, 660x860, ustte SOHBET) */}
      <ObsFrame
        x={1200}
        y={110}
        w={660}
        h={860}
        p={p}
        label="SOHBET"
        idPrefix="sohbet-chat"
      />
    </AbsoluteFill>
  );
};
