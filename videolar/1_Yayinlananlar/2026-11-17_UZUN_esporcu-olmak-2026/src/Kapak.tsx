// Uzun video kapakları v3 (2026-11-18, kullanıcı: "fontlar güzeldi, sadece oraya doğru sıralanmamıştı").
// Sahne chatgpt.com (boş pano), harfler Claude: eski font (Barlow Condensed italik 900, altın parıltı), HER HARF KENDİ KAROSUNUN
// ORTASINDA. Karo kenarları ve satır merkezleri görselden ölçüldü (src/pano.ts ← kaynak/kapak/pano_olcum.json).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { COND, Logo } from "./kit2";
import { PANO } from "./pano";

type Row = { edges: readonly number[]; c: readonly number[] };
const lerp = (xs: readonly number[], ys: readonly number[], x: number) => {
  if (x <= xs[0]) return ys[0] + ((ys[1] - ys[0]) * (x - xs[0])) / (xs[1] - xs[0]);
  for (let i = 0; i < xs.length - 1; i++) if (x <= xs[i + 1]) return ys[i] + ((ys[i + 1] - ys[i]) * (x - xs[i])) / (xs[i + 1] - xs[i]);
  const n = xs.length - 1;
  return ys[n] + ((ys[n] - ys[n - 1]) * (x - xs[n])) / (xs[n] - xs[n - 1]);
};


const ROWS: { logo?: string; t: string; red?: boolean }[] = [
  { logo: "g_valorant", t: "AVRUPA LİGİ" },
  { logo: "g_pubgm", t: "DÜNYA 1." },
  { logo: "g_cs2", t: "MAJOR" },
  { logo: "g_lol", t: "YURT DIŞI" },
  { t: "SIRADA SEN?", red: true },
];


export type KapakProps = { sahne: "A" | "B" | "C" | "D"; baslik: string; yalin?: boolean };
export const Kapak: React.FC<KapakProps> = ({ sahne, baslik, yalin }) => {
  const P = PANO[sahne], rows = P.rows as Row[], S = P.S, TOP = P.top;
  const yAt = (r: number, x: number) => lerp(P.xs, rows[r].c, x);
  const sp = (r: number, x: number) => (r < rows.length - 1 ? yAt(r + 1, x) - yAt(r, x) : yAt(r, x) - yAt(r - 1, x));
  const ang = (r: number, x: number) => (Math.atan2(yAt(r, x + 20) - yAt(r, x - 20), 40) * 180) / Math.PI;
  return (
    <AbsoluteFill style={{ backgroundColor: "#060b18", overflow: "hidden" }}>
      <Img src={staticFile(P.img)} style={{ position: "absolute", left: 0, top: TOP, width: P.w * S, height: P.h * S }} />
      {!yalin && <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,11,24,0) 64%, rgba(6,11,24,0.9) 88%)" }} />}
      {ROWS.map((row, r) => (
        <React.Fragment key={r}>
          {row.logo && (() => {
            const x = P.slotX - r * 7 * (sahne === "C" ? 1 : 0), y = yAt(r, x), s = sp(r, x) * 0.56 * S;
            return <div style={{ position: "absolute", left: x * S - s / 2, top: y * S + TOP - s / 2, width: s, height: s, rotate: `${ang(r, x)}deg` }}><Logo id={row.logo} size={s} /></div>;
          })()}
          {[...row.t].map((ch, i) => {
            if (ch === " ") return null;
            const e = rows[r].edges;
            const x = (e[i] + e[i + 1]) / 2, y = yAt(r, x), fs = sp(r, x) * 0.66 * S, w = (e[i + 1] - e[i]) * S;
            return (
              <div key={i} style={{ position: "absolute", left: x * S - w / 2, width: w, top: y * S + TOP - fs * 0.6, height: fs * 1.2, lineHeight: `${fs * 1.2}px`, textAlign: "center", rotate: `${ang(r, x)}deg`,
                fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: fs, color: row.red ? "#FF4D4D" : "#FFD27A",
                textShadow: row.red ? "0 0 16px rgba(255,60,60,0.6), 0 3px 6px #000" : "0 0 16px rgba(255,190,80,0.6), 0 3px 6px #000" }}>{ch}</div>
            );
          })}
        </React.Fragment>
      ))}
      {!yalin && <div style={{ position: "absolute", left: 40, top: 36, padding: "4px 26px", background: "#D7263D", transform: "skewX(-10deg)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 72, color: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}>2026 TÜRKİYE</div>}
      {!yalin && <div style={{ position: "absolute", left: 40, right: 40, bottom: 24, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 170, lineHeight: 0.95, color: "#FFC83D", textShadow: "0 10px 30px rgba(0,0,0,0.95)" }}>{baslik}</div>}
    </AbsoluteFill>
  );
};

// v4 (2026-11-18, kullanıcı: "3 farklı tipte maskotla üret"): B = yol ayrımı (boş tabelalara yazı Claude, eski font), C = boş dev sahne.
const SK = 1920 / 1672;
const Tabela: React.FC<{ t: string; x: number; y: number; rot: number; size: number }> = ({ t, x, y, rot, size }) => (
  <div style={{ position: "absolute", left: x * SK - 300, top: y * SK - size * 0.62, width: 600, textAlign: "center", rotate: `${rot}deg`, fontFamily: COND, fontStyle: "italic", fontWeight: 900,
    fontSize: size * SK, lineHeight: 1.2, color: "#13203A", textShadow: "0 1px 0 rgba(255,255,255,0.4)" }}>{t}</div>
);
export const KapakSahne: React.FC<{ sahne: "yol" | "bos"; baslik: string; yalin?: boolean }> = ({ sahne, baslik, yalin }) => (
  <AbsoluteFill style={{ backgroundColor: "#060b18", overflow: "hidden" }}>
    <Img src={staticFile(`img/kapak_${sahne}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }} />
    {!yalin && <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,11,24,0) 66%, rgba(6,11,24,0.88) 90%)" }} />}
    {sahne === "yol" && (
      <>
        <Tabela t="PC" x={530} y={192} rot={4} size={92} />
        <Tabela t="MOBİL" x={835} y={102} rot={0} size={84} />
        <Tabela t="YAYIN" x={1160} y={197} rot={-3} size={84} />
      </>
    )}
    {sahne === "bos" && (
      <div style={{ position: "absolute", left: 470 * SK, width: 420 * SK, top: 70 * SK, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 132, lineHeight: 1.0, color: "#FF4D5E",
        textShadow: "0 0 24px rgba(255,60,80,0.85), 0 0 60px rgba(255,40,60,0.5)" }}>HYPE<br />BİTTİ Mİ?</div>
    )}
    {!yalin && <div style={{ position: "absolute", left: 40, top: 36, padding: "4px 26px", background: "#D7263D", transform: "skewX(-10deg)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 72, color: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}>2026 TÜRKİYE</div>}
    {!yalin && <div style={{ position: "absolute", left: 40, right: 40, bottom: 24, textAlign: sahne === "yol" ? "center" : "left", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 170, lineHeight: 0.95, color: "#FFC83D", textShadow: "0 10px 30px rgba(0,0,0,0.95)" }}>{baslik}</div>}
  </AbsoluteFill>
);

// v5 (2026-11-18, kullanıcı: "yazılar altta üstte, küçük; orta solu kullan, 2026 okunmuyor"):
// sahne sağa kayar (sol kenarı yumuşak), sol ortada büyük, alt alta yazı bloğu.
export const KapakV5: React.FC<{ base: string; satirlar: string[]; vurgu: number; kay?: number; genislik?: number; boyut?: number }> = ({ base, satirlar, vurgu, kay = 0, genislik = 900, boyut = 210 }) => (
  <AbsoluteFill style={{ backgroundColor: "#060b18", overflow: "hidden" }}>
    <Img src={staticFile(base)} style={{ position: "absolute", left: -200, top: -120, width: 2320, height: 1305, filter: "blur(28px) brightness(0.45)" }} />
    <Img src={staticFile(base)} style={{ position: "absolute", left: kay, top: 0, width: 1920, height: 1080,
      WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 26%)", maskImage: "linear-gradient(90deg, transparent 0%, #000 26%)" }} />
    <div style={{ position: "absolute", left: 56, top: 0, bottom: 0, width: genislik, display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
      <div style={{ alignSelf: "flex-start", padding: "6px 34px", background: "#D7263D", transform: "skewX(-10deg)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 112, lineHeight: 1.05, color: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,0.6)" }}>2026 TÜRKİYE</div>
      {satirlar.map((t, i) => (
        <div key={i} style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: boyut, lineHeight: 0.92, color: i >= vurgu ? "#FFC83D" : "#fff", textShadow: "0 12px 34px rgba(0,0,0,0.95), 0 0 2px #000" }}>{t}</div>
      ))}
    </div>
  </AbsoluteFill>
);

// v6 (2026-11-18, kullanıcı: "yazı hizaları berbat, gerekirse tabloyu farklı yap"): pano artık Claude'un kendi çizimi —
// önden düz split-flap tablo, 5 satır × 11 karo, her harf kendi karosunun tam ortasında (hizalama garantili).
const PANO_T: { logo?: string; t: string; red?: boolean }[] = [
  { logo: "g_valorant", t: "AVRUPA LİGİ" },
  { logo: "g_pubgm", t: "DÜNYA 1." },
  { logo: "g_cs2", t: "MAJOR" },
  { logo: "g_lol", t: "YURT DIŞI" },
  { t: "SIRADA SEN?", red: true },
];
export const CizPano: React.FC<{ x: number; y: number; w: number; h?: number }> = ({ x, y, w, h: hh }) => {
  const pad = 26, head = 70, gap = 7, cols = 11;
  const slot = 84;
  const tile = (w - pad * 2 - slot - 14 - gap * (cols - 1)) / cols;
  const h = hh ?? pad * 2 + head + (tile * 1.32 + 14) * 5 - 14;
  const rowH = (h - pad * 2 - head + 14) / 5;
  const th = Math.min(tile * 1.4, rowH - 14);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 26, background: "linear-gradient(180deg,#2a2016,#120d09)",
      border: "10px solid #E2B44B", boxShadow: "0 0 40px rgba(255,190,80,0.55), inset 0 0 30px rgba(0,0,0,0.8), 0 30px 60px rgba(0,0,0,0.7)", boxSizing: "border-box" }}>
      <div style={{ position: "absolute", left: pad, top: pad - 6, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 54, letterSpacing: 6, color: "#FFD27A", textShadow: "0 0 14px rgba(255,190,80,0.6)" }}>KALKIŞ ✈</div>
      {PANO_T.map((r, i) => {
        const top = pad + head + i * rowH;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: pad, top: top + (th - slot) / 2, width: slot, height: slot, borderRadius: 12, border: "4px solid #FFB938", background: "#0d0a08",
              boxShadow: "0 0 14px rgba(255,185,56,0.6)", display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>
              {r.logo && <Logo id={r.logo} size={slot - 18} />}
            </div>
            {Array.from({ length: cols }).map((_, c) => {
              const ch = [...r.t][c] ?? "";
              return (
                <div key={c} style={{ position: "absolute", left: pad + slot + 14 + c * (tile + gap), top, width: tile, height: th, borderRadius: 6,
                  background: "linear-gradient(180deg,#2b2b2e 0%,#1c1c1f 49%,#0b0b0c 50%,#1e1e21 51%,#151517 100%)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 2px 4px rgba(0,0,0,0.8)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: th * 0.78, lineHeight: 1,
                  color: r.red ? "#FF4D4D" : "#FFD27A", textShadow: r.red ? "0 0 12px rgba(255,60,60,0.6)" : "0 0 12px rgba(255,190,80,0.55)" }}>
                  {ch.trim()}
                  <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 2, background: "rgba(0,0,0,0.85)" }} />
                </div>
              );
            })}
          </React.Fragment>
        );
      })}
    </div>
  );
};
export const KapakV6A: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#060b18", overflow: "hidden" }}>
    <Img src={staticFile("img/kapak_s4.png")} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }} />
    <CizPano x={1100} y={62} w={808} h={600} />
    <div style={{ position: "absolute", left: 56, top: 0, bottom: 0, width: 640, display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
      <div style={{ alignSelf: "flex-start", padding: "6px 34px", background: "#D7263D", transform: "skewX(-10deg)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 112, lineHeight: 1.05, color: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,0.6)" }}>2026 TÜRKİYE</div>
      {["E-SPORCU", "OLUNUR", "MU?"].map((t, i) => (
        <div key={i} style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 172, lineHeight: 0.92, color: i >= 1 ? "#FFC83D" : "#fff", textShadow: "0 12px 34px rgba(0,0,0,0.95), 0 0 2px #000" }}>{t}</div>
      ))}
    </div>
  </AbsoluteFill>
);

// Yönlendiren Short'un 9:16 kapağı (2026-11-19): sahne chatgpt.com (üç neon yol), yazı üst-ortada büyük (K-311), 3:4 güvenli alanda.
export const KapakDikey: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#060b18", overflow: "hidden" }}>
    <Img src={staticFile("img/short_kapak_sahne.png")} style={{ position: "absolute", left: -100, top: 0, width: 1280, height: 1920 }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,11,24,0.55) 0%, rgba(6,11,24,0) 45%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
      <div style={{ padding: "8px 40px", background: "#D7263D", transform: "skewX(-10deg)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 120, lineHeight: 1.05, color: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,0.6)" }}>2026 TÜRKİYE</div>
      {["E-SPORCU", "OLUNUR MU?"].map((t, i) => (
        <div key={i} style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 210, lineHeight: 0.95, color: i ? "#FFC83D" : "#fff", textShadow: "0 12px 34px rgba(0,0,0,0.95), 0 0 2px #000" }}>{t}</div>
      ))}
    </div>
  </AbsoluteFill>
);
