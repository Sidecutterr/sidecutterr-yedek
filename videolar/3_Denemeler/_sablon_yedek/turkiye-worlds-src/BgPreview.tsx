import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { Avatar } from "./components/Avatar";
import { BRAND, body, headline } from "./theme";

// Preview of light, warm background options (cream / soft-yellow) with a sample scene on top.
export type BgVariant = "krem" | "cizgili" | "kagit";

const DOTS = Array.from({ length: 30 }, (_, i) => ({ x: random(`bx${i}`), y: random(`by${i}`), r: 40 + random(`br${i}`) * 140 }));

export const LightBackground: React.FC<{ variant: BgVariant }> = ({ variant }) => {
  const f = useCurrentFrame();
  if (variant === "krem") {
    return (
      <AbsoluteFill style={{ background: "linear-gradient(160deg, #FFF8E6 0%, #FFEFC9 55%, #FFE3A8 100%)" }}>
        <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(190,120,30,0.18) 2.5px, transparent 2.5px)", backgroundSize: "36px 36px", backgroundPosition: `${f * 0.3}px ${f * 0.3}px` }} />
        <div style={{ position: "absolute", left: -300, top: -300, width: 1100, height: 1100, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.9), transparent 65%)" }} />
        <div style={{ position: "absolute", right: -260, bottom: -320, width: 1100, height: 1100, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,150,40,0.28), transparent 65%)" }} />
      </AbsoluteFill>
    );
  }
  if (variant === "cizgili") {
    return (
      <AbsoluteFill style={{ background: "#FFF3D1" }}>
        <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(135deg, rgba(255,170,60,0.10) 0 34px, transparent 34px 68px)", backgroundPosition: `${f * 0.6}px 0px` }} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 40%, rgba(255,255,255,0.75) 0%, transparent 60%)" }} />
        <AbsoluteFill style={{ boxShadow: "inset 0 0 220px rgba(230,140,40,0.35)" }} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#FBF4E2" }}>
      {DOTS.map((d, i) => (
        <div key={i} style={{ position: "absolute", left: `${d.x * 100}%`, top: `${d.y * 100}%`, width: d.r, height: d.r, borderRadius: "50%", background: i % 3 ? "rgba(255,196,90,0.20)" : "rgba(255,140,40,0.14)", translate: `0px ${Math.sin(f / 40 + i) * 8}px` }} />
      ))}
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(120,80,20,0.09) 1px, transparent 1.4px)", backgroundSize: "7px 7px" }} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, transparent 70%, rgba(255,170,60,0.18) 100%)" }} />
    </AbsoluteFill>
  );
};

const NAMES: Record<BgVariant, string> = { krem: "A · Krem + nokta deseni", cizgili: "B · Açık sarı + çapraz çizgiler", kagit: "C · Kâğıt dokusu + yumuşak daireler" };

export const BgPreview: React.FC<{ variant: BgVariant }> = ({ variant }) => (
  <AbsoluteFill lang="tr">
    <LightBackground variant={variant} />
    <div style={{ position: "absolute", left: 80, top: 70, width: 1380, height: 800, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 46 }}>
      <div style={{ fontFamily: body, fontWeight: 900, fontSize: 44, letterSpacing: 10, color: BRAND.orange }}>DURAK 1</div>
      <div style={{ fontFamily: headline, fontWeight: 700, fontSize: 200, lineHeight: 1, color: "#1d1408" }}>1980'ler</div>
      <div style={{ display: "flex", gap: 30 }}>
        <div style={{ width: 520, background: "#1b1b1b", borderLeft: `14px solid ${BRAND.orange}`, borderRadius: 24, padding: "30px 40px", boxShadow: "0 20px 50px rgba(120,70,10,0.35)" }}>
          <div style={{ fontFamily: headline, fontWeight: 700, fontSize: 64, color: BRAND.yellow }}>“Temiz oda”</div>
          <div style={{ fontFamily: body, fontWeight: 700, fontSize: 28, color: "#ddd", marginTop: 10 }}>koyu kartlar açık zeminde öne çıkar</div>
        </div>
        <div style={{ width: 520, background: "#fff", border: `4px solid ${BRAND.orange}`, borderRadius: 24, padding: "30px 40px", boxShadow: "0 20px 50px rgba(120,70,10,0.25)" }}>
          <div style={{ fontFamily: headline, fontWeight: 700, fontSize: 64, color: "#1d1408" }}>%83</div>
          <div style={{ fontFamily: body, fontWeight: 700, fontSize: 28, color: "#6a5a40", marginTop: 10 }}>ya da beyaz kartlar, koyu yazı</div>
        </div>
      </div>
    </div>
    <div style={{ position: "absolute", right: 10, bottom: -70 }}>
      <Avatar size={430} />
    </div>
    <div style={{ position: "absolute", left: 40, bottom: 30, fontFamily: body, fontWeight: 900, fontSize: 34, color: "#1d1408", background: "rgba(255,255,255,0.7)", borderRadius: 14, padding: "8px 22px" }}>{NAMES[variant]}</div>
  </AbsoluteFill>
);
