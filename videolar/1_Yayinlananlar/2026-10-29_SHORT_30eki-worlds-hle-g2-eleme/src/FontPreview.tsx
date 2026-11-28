import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont as oswald } from "@remotion/google-fonts/Oswald";
import { loadFont as inter } from "@remotion/google-fonts/Inter";
import { loadFont as bebas } from "@remotion/google-fonts/BebasNeue";
import { loadFont as poppins } from "@remotion/google-fonts/Poppins";
import { loadFont as montserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as anton } from "@remotion/google-fonts/Anton";
import { loadFont as rubik } from "@remotion/google-fonts/Rubik";
import { loadFont as nunito } from "@remotion/google-fonts/Nunito";
import { loadFont as dmsans } from "@remotion/google-fonts/DMSans";
import { loadFont as sora } from "@remotion/google-fonts/Sora";
import { Avatar } from "./components/Avatar";
import { LightBackground } from "./BgPreview";
import { BRAND } from "./theme";

// Font comparison on the chosen cream background: one sample scene per font pair.
const sub = ["latin", "latin-ext"] as const;
const F = {
  oswald: oswald("normal", { weights: ["700"], subsets: [...sub] }).fontFamily,
  inter: inter("normal", { weights: ["500", "800"], subsets: [...sub] }).fontFamily,
  bebas: bebas("normal", { weights: ["400"], subsets: [...sub] }).fontFamily,
  poppins: poppins("normal", { weights: ["500", "800"], subsets: [...sub] }).fontFamily,
  montserrat: montserrat("normal", { weights: ["500", "900"], subsets: [...sub] }).fontFamily,
  anton: anton("normal", { weights: ["400"], subsets: [...sub] }).fontFamily,
  rubik: rubik("normal", { weights: ["500", "800"], subsets: [...sub] }).fontFamily,
  nunito: nunito("normal", { weights: ["600", "800"], subsets: [...sub] }).fontFamily,
  dmsans: dmsans("normal", { weights: ["500", "800"], subsets: [...sub] }).fontFamily,
  sora: sora("normal", { weights: ["500", "800"], subsets: [...sub] }).fontFamily,
};

export const PAIRS = [
  { id: "1", name: "Oswald + Inter (şu anki)", head: F.oswald, hw: 700, body: F.inter },
  { id: "2", name: "Bebas Neue + Inter", head: F.bebas, hw: 400, body: F.inter },
  { id: "3", name: "Poppins + Poppins", head: F.poppins, hw: 800, body: F.poppins },
  { id: "4", name: "Montserrat + Nunito", head: F.montserrat, hw: 900, body: F.nunito },
  { id: "5", name: "Anton + DM Sans", head: F.anton, hw: 400, body: F.dmsans },
  { id: "6", name: "Rubik + Rubik", head: F.rubik, hw: 800, body: F.rubik },
  { id: "7", name: "Sora + Sora", head: F.sora, hw: 800, body: F.sora },
];

export const FontPreview: React.FC<{ pair: string }> = ({ pair }) => {
  const p = PAIRS.find((x) => x.id === pair) ?? PAIRS[0];
  const ink = "#1d1408";
  return (
    <AbsoluteFill lang="tr">
      <LightBackground variant="krem" />
      <div style={{ position: "absolute", left: 80, top: 60, width: 1380, height: 820, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34 }}>
        <div style={{ fontFamily: p.body, fontWeight: 800, fontSize: 42, letterSpacing: 10, color: BRAND.orange }}>DURAK 1 · TEMİZ ODA</div>
        <div style={{ fontFamily: p.head, fontWeight: p.hw, fontSize: 150, lineHeight: 1.02, color: ink, textAlign: "center" }}>TERSİNE MÜHENDİSLİK</div>
        <div style={{ fontFamily: p.body, fontWeight: 500, fontSize: 40, color: "#5a4a30", textAlign: "center", maxWidth: 1200 }}>
          Şirketler sana pastayı verir, tarifi saklar. Çığır açan değişiklik: işçi, öğrenci, ağaç, gümüş.
        </div>
        <div style={{ display: "flex", gap: 30 }}>
          <div style={{ width: 560, background: "#1b1b1b", borderLeft: `14px solid ${BRAND.orange}`, borderRadius: 24, padding: "26px 36px", boxShadow: "0 20px 50px rgba(120,70,10,0.35)" }}>
            <div style={{ fontFamily: p.head, fontWeight: p.hw, fontSize: 70, color: BRAND.yellow }}>“Kesinlikle temiz oda değil.”</div>
            <div style={{ fontFamily: p.body, fontWeight: 500, fontSize: 26, color: "#ccc", marginTop: 8 }}>James Bottomley, Linux geliştiricisi</div>
          </div>
          <div style={{ width: 380, background: "#fff", border: `4px solid ${BRAND.orange}`, borderRadius: 24, padding: "26px 36px", boxShadow: "0 20px 50px rgba(120,70,10,0.25)" }}>
            <div style={{ fontFamily: p.head, fontWeight: p.hw, fontSize: 110, color: ink, lineHeight: 1 }}>%83</div>
            <div style={{ fontFamily: p.body, fontWeight: 800, fontSize: 28, color: "#6a5a40", marginTop: 8 }}>orijinaliyle bayt bayt aynı</div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", right: 10, bottom: -70 }}>
        <Avatar size={430} />
      </div>
      <div style={{ position: "absolute", left: 40, bottom: 30, fontFamily: p.body, fontWeight: 800, fontSize: 40, color: "#fff", background: BRAND.orange, borderRadius: 14, padding: "8px 24px" }}>
        {p.id} · {p.name}
      </div>
    </AbsoluteFill>
  );
};
