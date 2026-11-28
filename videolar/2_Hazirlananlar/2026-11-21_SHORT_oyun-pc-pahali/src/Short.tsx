// Sidecutterr Short · "Oyun bilgisayarı neden bu kadar pahalı?" — uzun videoya (2026-11-20_UZUN_oyun-pahaliligi) yönlendiren Short (K-315).
// Görsel dil: espor yayın paketi (kinetik başlık, eğik renkli bant, cam kart, sayaçlar, damga), dikey.
// Sahneler: uzun videonun Neon SVG animasyonları (public/anim, SvgSahne ile kare kare) + onaylı Astra çizimleri (public/cizim).
// Kurallar: her bilgi kendi kelimesinde (timeline.json, WA), içerik y 200–1450, kanal adı yok, marka/model adı yok, K-311 büyük yazı.
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { QAProbe } from "./QAProbe";
import { FPS, LANG, SHORT_FRAMES, lines } from "./data";
import { C, COND, Count, Icon, LEnd, LS, SANS, Stamp, WA, clamp, easeOut, fadeIn, pulse, sp } from "./kit2";
import { Arena, D, Glass, Pill, Word } from "./ui";
import { SvgSahne } from "./SvgSahne";
import kanal from "../../../kanal.json";

type B = React.FC<{ s: number }>;
const useR = (s: number) => (abs: number) => abs - s;
const tl = (n: number) => n.toLocaleString("tr-TR");

// ---------- ortak parçalar ----------
// Astra çizimi (şeffaf SVG): yumuşak giriş + hafif süzülme; isteğe bağlı çıkış
const Cizim: React.FC<{ src: string; a: number; b?: number; x: number; y: number; w: number; h: number; rot?: number }> = ({ src, a, b, x, y, w, h, rot = 0 }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 13, 150);
  const out = b !== undefined ? interpolate(f, [b - 6, b], [0, 1], clamp) : 0;
  if (f < a || out >= 1) return null;
  return (
    <Img src={staticFile(`cizim/${src}.svg`)} style={{ position: "absolute", left: x, top: y, width: w, height: h, objectFit: "contain", opacity: Math.min(1, s * 2) * (1 - out),
      scale: `${interpolate(s, [0, 1], [0.7, 1]) * (1 - out * 0.3)}`, rotate: `${rot + (1 - s) * -8}deg`, translate: `0px ${Math.sin((f - a) / 24) * 8}px`,
      filter: "drop-shadow(0 22px 34px rgba(0,0,0,0.55))" }} />
  );
};

// Yatay (16:9) Neon animasyonunu dikey ekranda pencereye yerleştirir; çocuklar SVG koordinatında (1920×1080) konur.
const SvgWin: React.FC<{ src: string; harita: [number, number][]; y: number; h: number; shift: number; a?: number; b?: number; children?: React.ReactNode }> = ({ src, harita, y, h, shift, a = 0, b, children }) => {
  const f = useCurrentFrame();
  const k = h / 1080;
  const s = sp(f, a, 14, 140);
  const out = b !== undefined ? interpolate(f, [b, b + 6], [0, 1], clamp) : 0;
  if (f < a || out >= 1) return null;
  return (
    <div style={{ position: "absolute", left: 30, top: y, width: 1020, height: h, borderRadius: 26, overflow: "hidden", border: "5px solid rgba(255,255,255,0.95)", boxShadow: "0 28px 70px rgba(0,0,0,0.55)", boxSizing: "border-box",
      opacity: Math.min(1, s * 1.8) * (1 - out), scale: `${interpolate(s, [0, 1], [0.88, 1])}` }}>
      <div style={{ position: "absolute", left: -shift, top: 0, width: 1920, height: 1080, scale: `${k}`, transformOrigin: "0 0" }}>
        <SvgSahne src={src} harita={harita} />
        {children}
      </div>
    </div>
  );
};

// Animasyondaki boş panelin üstüne yazı (SVG koordinatı)
const PanelYazi: React.FC<{ a: number; b?: number; x: number; y: number; w: number; h: number; ust?: string; ana: React.ReactNode; renk?: string; anaSize?: number; ustSize?: number }> = ({ a, b, x, y, w, h, ust, ana, renk = D.bg, anaSize = 80, ustSize = 38 }) => {
  const f = useCurrentFrame();
  const o = fadeIn(f, a, 5) * (b !== undefined ? 1 - fadeIn(f, b - 3, 3) : 1);
  if (f < a || o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", opacity: o,
      fontFamily: COND, fontStyle: "italic", fontWeight: 900, color: renk, lineHeight: 1.0, whiteSpace: "nowrap", scale: `${interpolate(f, [a, a + 8], [1.2, 1], clamp)}` }}>
      {ust && <div style={{ fontSize: ustSize, color: "#2a2f3c" }}>{ust}</div>}
      <div style={{ fontSize: anaSize }}>{ana}</div>
    </div>
  );
};

const MascotPop: React.FC<{ pose: "gosterme" | "sasirma" | "selam" | "gulme"; a: number; x: number; y: number; size: number }> = ({ pose, a, x, y, size }) => {
  const f = useCurrentFrame();
  const k = sp(f, a, 11, 200);
  if (f < a) return null;
  return (
    <Img data-qa-ignore src={staticFile(`maskot/sc_${pose}.png`)} style={{ position: "absolute", left: x, top: y, width: size, height: size, objectFit: "contain", opacity: fadeIn(f, a, 5),
      scale: `${interpolate(k, [0, 1], [0.6, 1])}`, translate: `0px ${Math.sin((f - a) / 20) * 5}px`, filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.5))" }} />
  );
};

const Row: React.FC<{ top: number; gap?: number; children: React.ReactNode }> = ({ top, gap = 26, children }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", alignItems: "center", columnGap: gap }}>{children}</div>
);

// ---------- KAPAK (ilk 4 kare): uzun videonun kapağı dikeye, bulanık zemin + büyük başlık ----------
const Kapak: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: D.bg, overflow: "hidden" }}>
    <Img src={staticFile("img/uzun_kapak.jpg")} style={{ position: "absolute", left: -40, top: -40, width: 1160, height: 2000, objectFit: "cover", objectPosition: "85% 50%", filter: "blur(26px) brightness(0.95) saturate(1.2)" }} />
    {/* sahne: kapaktaki karakter + vitrin (soldaki yazısız kısım kırpıldı) */}
    <div style={{ position: "absolute", left: 0, top: 640, width: 1080, height: 1280, overflow: "hidden", WebkitMaskImage: "linear-gradient(180deg, transparent 0px, #000 300px)", maskImage: "linear-gradient(180deg, transparent 0px, #000 300px)" }}>
      <Img src={staticFile("img/uzun_kapak.jpg")} style={{ position: "absolute", left: -900, top: 0, width: 2276, height: 1280 }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", flexDirection: "column", alignItems: "center", rowGap: 14, fontFamily: COND, fontStyle: "italic", fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ fontSize: 170, color: "#fff", padding: "0 40px", background: C.red, transform: "skewX(-10deg)", boxShadow: "0 14px 34px rgba(0,0,0,0.5)" }}>
        <div style={{ transform: "skewX(10deg)" }}>OYUN PC'Sİ</div>
      </div>
      <div style={{ fontSize: 158, color: "#fff", textShadow: "0 8px 28px rgba(0,0,0,0.85), 0 0 4px rgba(0,0,0,0.9)" }}>NEDEN BU KADAR</div>
      <div style={{ fontSize: 210, color: "#FFD23F", textShadow: "0 8px 28px rgba(0,0,0,0.85), 0 0 4px rgba(0,0,0,0.9)" }}>PAHALI?</div>
    </div>
  </AbsoluteFill>
);

// ---------- 1 · 2026'da bilgisayar neden bu kadar pahalı? ----------
const S1: B = ({ s }) => {
  const r = useR(s);
  return (
    <AbsoluteFill>
      <Row top={300}>
        <Word t="BİLGİSAYAR" a={r(WA(0, "bilgisayar"))} size={124} c={D.gold} />
      </Row>
      <Row top={438}>
        <Word t="NEDEN" a={r(WA(0, "neden"))} size={124} />
        <Word t="PAHALI?" a={r(WA(0, "pahalı"))} size={124} hi={D.red} />
      </Row>
      <SvgWin src="anim/oyun.svg" y={600} h={700} shift={150} a={2} harita={[[0, 0.6], [r(WA(0, "neden")), 4.6], [r(WA(0, "pahalı")) - 4, 5.75], [r(WA(0, "pahalı")), 6.0], [r(LEnd(0)) + 10, 6.5]]}>
        <PanelYazi a={r(WA(0, "pahalı"))} x={760} y={300} w={400} h={140} ana="NEDEN?" anaSize={86} renk={D.red} />
      </SvgWin>
      <Row top={1330}>
        <Pill a={0} size={78} bg="#1b2233"><Icon n="calendar" size={74} color="#fff" />2026</Pill>
      </Row>
    </AbsoluteFill>
  );
};

// ---------- 2 · Popüler bir 32 GB RAM kiti, tek başına net asgari ücretin 1,5 katından pahalı ----------
const RAM_TL = 43000;
const ASGARI_TL = 28075;
const S2: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const gbAt = r(WA(1, "32"));
  const ramAt = r(WA(1, "ram"));
  const tekAt = r(WA(1, "tek"));
  const netAt = r(WA(1, "net"));
  const katAt = r(WA(1, "1,5"));
  const pAt = r(WA(1, "pahalı"));
  const MAXW = 900;
  const bar = (a: number, val: number, color: string, label: string, top: number, prefix = "") => {
    const p = interpolate(f, [a, a + 20], [0, 1], { ...clamp, easing: easeOut });
    if (f < a) return null;
    return (
      <>
        <div style={{ position: "absolute", left: 36, top, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 54, color: D.muted, lineHeight: 1, opacity: fadeIn(f, a, 5), whiteSpace: "nowrap" }}>{label}</div>
        <div style={{ position: "absolute", left: 36, top: top + 66, width: (MAXW * val) / RAM_TL * p, height: 112, borderRadius: 14, background: color, boxShadow: "0 8px 20px rgba(0,0,0,0.4)" }} />
        <div style={{ position: "absolute", left: 60, top: top + 66, height: 112, display: "flex", alignItems: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 92, color: "#fff", lineHeight: 1, whiteSpace: "nowrap", textShadow: "0 3px 10px rgba(0,0,0,0.5)" }}>
          {prefix}<Count from={0} to={val} at={a} len={20} fmt={tl} />&nbsp;TL
        </div>
      </>
    );
  };
  return (
    <AbsoluteFill>
      <Row top={300}>
        <Word t="POPÜLER" a={r(WA(1, "popüler"))} size={112} />
        <Word t="32 GB" a={gbAt} size={112} hi={C.goldDeep} />
        <Word t="RAM" a={ramAt} size={112} hi={D.blue} />
      </Row>
      <Cizim src="ram" a={gbAt} x={250} y={430} w={580} h={435} rot={-4} />
      <Glass x={40} y={880} w={1000} h={385} at={tekAt} accent={D.red} from="left">
        {bar(tekAt, RAM_TL, D.red, "32 GB RAM KİTİ · 13 KASIM", 18, "~")}
        {bar(netAt, ASGARI_TL, D.green, "NET ASGARİ ÜCRET · 2026", 196)}
      </Glass>
      <Stamp text="1,5 KATINDAN PAHALI" at={katAt} color={D.red} size={76} rot={-3}
        style={{ left: 160, top: 1300, mixBlendMode: "normal", background: "rgba(255,255,255,0.96)", scale: `${pulse(f, pAt, 0.08)}` }} />
    </AbsoluteFill>
  );
};

// ---------- 3 · Orta seviye bir ekran kartı 6 ayda neredeyse 2 katına çıktı ----------
const S3: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const eAt = r(WA(2, "ekran"));
  const altiAt = r(WA(2, "6"));
  const nAt = r(WA(2, "neredeyse"));
  const kAt = r(WA(2, "katına"));
  const arrowP = interpolate(f, [nAt, nAt + 8], [0, 1], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill>
      <Row top={300}>
        <Word t="ORTA" a={r(WA(2, "orta"))} size={118} />
        <Word t="SEVİYE" a={r(WA(2, "seviye"))} size={118} c={D.gold} />
      </Row>
      <Row top={430}>
        <Word t="EKRAN KARTI" a={eAt} size={118} hi={D.purple} />
      </Row>
      <Cizim src="ekran_karti" a={eAt} x={210} y={570} w={660} h={420} rot={3} />
      <Glass x={40} y={1010} w={1000} h={260} at={altiAt} accent={D.purple} from="up">
        <div style={{ position: "absolute", left: 24, top: 26, width: 400, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, lineHeight: 1 }}>
          <div style={{ fontSize: 50, color: D.muted }}>6 AY ÖNCE</div>
          <div style={{ fontSize: 88, color: "#fff", marginTop: 30, whiteSpace: "nowrap" }}>18.000 TL</div>
        </div>
        <svg width={110} height={80} viewBox="0 0 110 80" style={{ position: "absolute", left: 445, top: 120, opacity: arrowP }}>
          <path d={`M6 40 H${6 + 80 * arrowP}`} stroke={D.gold} strokeWidth={14} strokeLinecap="round" />
          {arrowP > 0.8 && <path d="M66 12 L98 40 L66 68" stroke={D.gold} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />}
        </svg>
        {f >= nAt && (
          <div style={{ position: "absolute", left: 570, top: 26, width: 400, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, lineHeight: 1 }}>
            <div style={{ fontSize: 50, color: D.muted }}>BUGÜN</div>
            <div style={{ fontSize: 88, color: "#FF5A5F", marginTop: 30, whiteSpace: "nowrap", scale: `${pulse(f, kAt, 0.1)}` }}><Count from={18000} to={32500} at={nAt} len={18} fmt={tl} /> TL</div>
          </div>
        )}
      </Glass>
      <Stamp text="6 AYDA %82" at={kAt} color={D.red} size={86} rot={-4}
        style={{ left: 280, top: 1302, mixBlendMode: "normal", background: "rgba(255,255,255,0.96)" }} />
    </AbsoluteFill>
  );
};

// ---------- 4 · Suçlu oyunlar değil, yapay zekâ ----------
const S4: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const oAt = r(WA(3, "oyunlar"));
  const dAt = r(WA(3, "değil"));
  const yAt = r(WA(3, "yapay"));
  const strike = interpolate(f, [dAt, dAt + 8], [0, 1], { ...clamp, easing: easeOut });
  const band = sp(f, yAt, 10, 200);
  return (
    <AbsoluteFill>
      <Row top={310}>
        <Word t="SUÇLU" a={r(WA(3, "suçlu")) - 2} size={150} c={D.gold} />
      </Row>
      <div style={{ position: "absolute", left: 0, right: 0, top: 540, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", display: "inline-flex", columnGap: 24 }}>
          <Word t="OYUNLAR" a={oAt} size={120} c={D.muted} />
          <Word t="DEĞİL" a={dAt} size={120} c={D.muted} />
          {f >= dAt && <div style={{ position: "absolute", left: -20, top: "52%", height: 16, width: `calc(${strike * 100}% + 40px)`, background: D.red, borderRadius: 8, rotate: "-3deg", boxShadow: "0 4px 10px rgba(0,0,0,0.4)" }} />}
        </div>
      </div>
      {f >= yAt && (
        <div style={{ position: "absolute", left: -40, right: -40, top: 760, height: 300, background: D.red, transform: "skewY(-4deg)", boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
          scale: `${interpolate(band, [0, 1], [0, 1])} 1`, transformOrigin: "left", borderTop: "6px solid #fff", borderBottom: "6px solid #fff" }} />
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 790, display: "flex", justifyContent: "center", columnGap: 30 }}>
        <Word t="YAPAY" a={yAt + 2} size={200} style={{ rotate: "-4deg" }} />
        <Word t="ZEKÂ" a={r(WA(3, "zekâ"))} size={200} c="#FFD23F" style={{ rotate: "-4deg" }} />
      </div>
      <MascotPop pose="sasirma" a={yAt + 4} x={330} y={1090} size={380} />
    </AbsoluteFill>
  );
};

// ---------- 5 · Bellek fabrikaları önceliği yapay zekâ sunucularına veriyor, rafa daha az RAM kalıyor ----------
const S5: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const bAt = r(WA(4, "bellek"));
  const oAt = r(WA(4, "önceliği"));
  const yAt = r(WA(4, "yapay"));
  const suAt = r(WA(4, "sunucularına"));
  const raAt = r(WA(4, "rafa"));
  const ramAt = r(WA(4, "ram"));
  const pAt = r(WA(4, "az"));
  const end = r(LEnd(4));
  return (
    <AbsoluteFill>
      <Row top={300}>
        <Word t="BELLEK" a={bAt} size={112} />
        <Word t="FABRİKALARI" a={r(WA(4, "fabrikaları"))} size={112} c={D.gold} />
      </Row>
      <Row top={430}>
        <Word t="ÖNCELİK:" a={oAt} size={112} />
        <Word t="YAPAY ZEKÂ" a={yAt} size={112} hi={D.blue} />
      </Row>
      <SvgWin src="anim/sunucu.svg" y={620} h={620} shift={35} a={0} b={raAt} harita={[[0, 1.5], [Math.max(1, oAt), 3.5], [Math.max(2, suAt), 4.6], [Math.max(3, raAt), 8.2]]}>
        <PanelYazi a={bAt + 2} x={120} y={70} w={400} h={100} ana="OYUNCULAR" anaSize={78} />
        <PanelYazi a={yAt} x={1240} y={70} w={520} h={100} ana="YAPAY ZEKÂ" anaSize={78} renk={D.red} />
      </SvgWin>
      <SvgWin src="anim/magaza.svg" y={580} h={700} shift={134} a={raAt} harita={[[0, 6.6], [Math.max(1, pAt), 7.3], [Math.max(2, ramAt), 9], [Math.max(3, end + 30), 10.6]]}>
        <PanelYazi a={0} b={pAt} x={1180} y={380} w={340} h={180} ana="RAM" anaSize={100} />
        <PanelYazi a={pAt} x={1180} y={380} w={340} h={180} ust="RAFTA" ana="AZ RAM" anaSize={84} renk={D.red} />
      </SvgWin>
      {/* alt bant: önce sunuculara giden bellek, sonra raftaki RAM */}
      <Row top={1310}>
        {f < raAt && <Pill a={suAt} size={74} bg={D.blue}>SUNUCULARA GİDİYOR</Pill>}
      </Row>
      <RafPill a={raAt} p={pAt} />
    </AbsoluteFill>
  );
};
// raftaki RAM bandı, sunucu bandının yerine geçer (aynı satırda üst üste binmesin diye alttaki bandın üstünü örter)
const RafPill: React.FC<{ a: number; p: number }> = ({ a, p }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1295, height: 130, display: "flex", justifyContent: "center", alignItems: "center", background: "transparent" }}>
      <Pill a={a} size={74} bg={D.red} style={{ scale: `${pulse(f, p, 0.1)}` }}>RAFA DAHA AZ RAM KALIYOR</Pill>
    </div>
  );
};

// ---------- 6 · Peki 2027'de düşecek mi? Üreticilerin söyledikleri pek iç açıcı değil ----------
// Grafik temsili: 2025→2026 yükseliş (S2/S3'teki doğrulanmış artış), 2027 için "düşüş mü?" kesik çizgi; üreticiler (SK hynix, Samsung, Microsoft, TrendForce; uzun video) yükselişin sürdüğünü söylüyor.
const S6: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const pkAt = r(WA(5, "peki"));
  const yAt = r(WA(5, "2027"));
  const dAt = r(WA(5, "düşecek"));
  const miAt = r(WA(5, "mi"));
  const uAt = r(WA(5, "üreticilerin"));
  const aAt = r(WA(5, "açıcı"));
  const solid = interpolate(f, [pkAt, pkAt + 18], [0, 1], { ...clamp, easing: easeOut });
  const down = interpolate(f, [dAt, dAt + 12], [0, 1], { ...clamp, easing: easeOut }) * (1 - interpolate(f, [uAt, uAt + 8], [0, 1], clamp));
  const up = interpolate(f, [uAt + 2, uAt + 18], [0, 1], { ...clamp, easing: easeOut });
  const q = sp(f, miAt, 10, 220) * (1 - interpolate(f, [uAt, uAt + 8], [0, 1], clamp));
  const P = { x25: 150, y25: 470, x26: 500, y26: 250, x27: 860, yDown: 420, yUp: 90 };
  return (
    <AbsoluteFill>
      <Row top={300}>
        <Word t="PEKİ" a={pkAt} size={112} c={D.gold} />
        <Word t="2027'DE" a={yAt} size={112} />
      </Row>
      <Row top={430}>
        <Word t="DÜŞECEK" a={dAt} size={112} />
        <Word t="Mİ?" a={miAt} size={112} hi={D.blue} />
      </Row>
      <Glass x={40} y={600} w={1000} h={660} at={pkAt} accent={D.gold} from="down">
        <svg width={1000} height={660} style={{ position: "absolute", left: 0, top: 0 }}>
          {[150, 250, 350, 450].map((y) => <line key={y} x1={90} x2={940} y1={y} y2={y} stroke="rgba(255,255,255,0.12)" strokeWidth={3} />)}
          <path d={`M${P.x25} ${P.y25} L${P.x26} ${P.y26}`} stroke="#FF5A5F" strokeWidth={16} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - solid} />
          {down > 0 && <path d={`M${P.x26} ${P.y26} L${P.x27} ${P.yDown}`} stroke="rgba(255,255,255,0.85)" strokeWidth={12} strokeDasharray="26 22" strokeLinecap="round" fill="none" opacity={down} />}
          {up > 0 && <path d={`M${P.x26} ${P.y26} L${P.x26 + (P.x27 - P.x26) * up} ${P.y26 + (P.yUp - P.y26) * up}`} stroke="#FF5A5F" strokeWidth={16} strokeLinecap="round" fill="none" />}
          {up > 0.95 && <path d={`M${P.x27 - 48} ${P.yUp + 6} L${P.x27 + 8} ${P.yUp - 6} L${P.x27 - 22} ${P.yUp + 54}`} fill="#FF5A5F" stroke="#FF5A5F" strokeWidth={8} strokeLinejoin="round" />}
          {[[P.x25, P.y25, solid > 0.05], [P.x26, P.y26, solid > 0.95]].map(([x, y, on], i) => on ? <circle key={i} cx={x as number} cy={y as number} r={16} fill="#fff" stroke="#FF5A5F" strokeWidth={7} /> : null)}
        </svg>
        {[["2025", P.x25], ["2026", P.x26], ["2027", P.x27]].map(([y, x], i) => (
          <div key={y as string} style={{ position: "absolute", left: (x as number) - 110, width: 220, top: 540, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, lineHeight: 1,
            color: i === 2 ? D.gold : "#fff", opacity: i === 2 ? fadeIn(f, yAt, 6) : fadeIn(f, pkAt, 6) }}>{y}</div>
        ))}
        {q > 0 && <div style={{ position: "absolute", left: P.x27 - 70, top: P.yDown - 190, width: 140, textAlign: "center", fontFamily: COND, fontWeight: 900, fontSize: 150, lineHeight: 1, color: "#fff",
          scale: `${interpolate(q, [0, 1], [0.4, 1])}`, opacity: Math.min(1, q * 2), textShadow: "0 6px 18px rgba(0,0,0,0.6)" }}>?</div>}
        <div style={{ position: "absolute", left: 40, top: 34 }}>
          <Pill a={uAt} size={60} bg="#1b2233"><Icon n="chat" size={58} color="#fff" />ÜRETİCİLER</Pill>
        </div>
      </Glass>
      <Stamp text="İÇ AÇICI DEĞİL" at={aAt} color={D.red} size={86} rot={-4}
        style={{ left: 250, top: 1302, mixBlendMode: "normal", background: "rgba(255,255,255,0.96)" }} />
    </AbsoluteFill>
  );
};

// ---------- 7 · Cevabını ve bu fiyatlarla ne yapmanız gerektiğini YouTube'daki videoda anlattım ----------
const S7: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const bAt = r(WA(6, "fiyatlarla"));
  const ytAt = r(WA(6, "youtube"));
  const vAt = r(WA(6, "videoda"));
  const anAt = r(WA(6, "anlattım"));
  const th = sp(f, ytAt, 14, 130);
  const prog = interpolate(f, [vAt, vAt + 120], [0.02, 0.35], clamp);
  return (
    <AbsoluteFill>
      <Row top={300}>
        <Word t="CEVABI" a={r(WA(6, "cevabını"))} size={112} c={D.gold} />
        <Word t="VE" a={r(WA(6, "ve"))} size={112} />
      </Row>
      <Row top={430}>
        <Word t="NE YAPMALI?" a={r(WA(6, "yapmanız"))} size={112} hi={D.red} />
      </Row>
      <Cizim src="islemci" a={bAt} b={ytAt} x={60} y={640} w={420} h={315} rot={-6} />
      <Cizim src="ram" a={bAt + 4} b={ytAt} x={560} y={600} w={460} h={345} rot={5} />
      <Cizim src="ekran_karti" a={bAt + 8} b={ytAt} x={220} y={930} w={620} h={400} rot={-2} />
      {f >= ytAt && (
        <div style={{ position: "absolute", left: 40, top: 590, width: 1000, height: 700, borderRadius: 22, overflow: "hidden", background: "#0f0f0f", border: "4px solid rgba(255,255,255,0.9)", boxShadow: "0 28px 70px rgba(0,0,0,0.6)", boxSizing: "border-box",
          opacity: Math.min(1, th * 1.6), scale: `${interpolate(th, [0, 1], [0.85, 1])}`, rotate: `${(1 - th) * -4}deg` }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 992, height: 558, overflow: "hidden" }}>
            <Img src={staticFile("img/uzun_kapak.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", scale: `${1 + Math.max(0, f - vAt) * 0.0006}` }} />
            <div style={{ position: "absolute", left: 496 - 95, top: 279 - 66, width: 190, height: 132, borderRadius: 34, background: C.red, display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 10px 26px rgba(0,0,0,0.5)", opacity: f < vAt ? 0 : 1 - fadeIn(f, vAt + 18, 6), scale: `${pulse(f, vAt, 0.25)}` }}>
              <svg width={66} height={74}><path d="M6 4 L62 37 L6 70 Z" fill="#fff" /></svg>
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, top: 558, width: 992, height: 8, background: "rgba(255,255,255,0.25)" }}>
            <div style={{ width: `${prog * 100}%`, height: "100%", background: C.red }} />
          </div>
          <div style={{ position: "absolute", left: 30, right: 30, top: 582, fontFamily: SANS, fontWeight: 800, fontSize: 38, color: "#fff", lineHeight: 1.15 }}>
            2026'da Oyun Bilgisayarı Neden Bu Kadar Pahalı? RAM ve Ekran Kartı
          </div>
        </div>
      )}
      <Row top={1320}>
        <Pill a={vAt} size={78} bg={D.gold} color={C.ink}>VİDEODA</Pill>
        <Pill a={anAt} size={78} bg="#1b2233">ANLATTIM</Pill>
      </Row>
    </AbsoluteFill>
  );
};

// ---------- 8 · Tamamı YouTube kanalımda, takip etmeyi unutma! ----------
const S8: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const tamAt = r(WA(7, "tamamı"));
  const ytAt = r(WA(7, "youtube"));
  const kAt = r(WA(7, "kanalımda"));
  const takAt = r(WA(7, "takip"));
  const bell = f >= takAt ? Math.sin((f - takAt) / 2) * 14 * Math.max(0, 1 - (f - takAt) / 30) : 0;
  const t = sp(f, takAt, 9, 240);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 40, right: 40, top: 300, display: "flex", flexDirection: "column", alignItems: "center", rowGap: 4 }}>
        <Word t="TAMAMI" a={tamAt} size={140} />
        <Word t="YOUTUBE" a={ytAt} size={140} hi={D.red} />
        <Word t="KANALIMDA" a={kAt} size={140} c={D.gold} />
      </div>
      <MascotPop pose="selam" a={tamAt + 2} x={290} y={790} size={500} />
      {f >= takAt && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1310, display: "flex", justifyContent: "center", scale: `${interpolate(t, [0, 1], [1.8, 1])}`, opacity: Math.min(1, t * 2) }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 18, padding: "14px 44px", borderRadius: 14, background: C.red, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 90, lineHeight: 1, boxShadow: "0 14px 30px rgba(0,0,0,0.5)", border: "4px solid #fff" }}>
            <span style={{ display: "inline-block", rotate: `${bell}deg` }}><Icon n="bell" size={90} color="#fff" /></span>TAKİP ET
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- scene timeline ----------
const BEATS: { line: number; C: B }[] = [
  { line: 0, C: S1 }, { line: 1, C: S2 }, { line: 2, C: S3 }, { line: 3, C: S4 },
  { line: 4, C: S5 }, { line: 5, C: S6 }, { line: 6, C: S7 }, { line: 7, C: S8 },
];
const LEAD = 6;
const OUT = 6;
// a scene never starts before the previous line's last word has ended (G37)
const starts = BEATS.map((b, i) => (i === 0 ? 0 : Math.max(LS(b.line) - LEAD, Math.ceil(lines[b.line - 1].end * FPS) + 1, LEnd(b.line - 1) + 1)));

const BeatWrap: React.FC<{ len: number; i: number; children: React.ReactNode }> = ({ len, i, children }) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [len - 2, len + OUT - 2], [0, 1], clamp);
  const inn = interpolate(f, [0, 6], [0, 1], { ...clamp, easing: easeOut });
  const dir = i % 2 ? 1 : -1;
  return (
    <AbsoluteFill style={{ opacity: (1 - out) * (i === 0 ? 1 : inn), translate: `${out * dir * 60 + (1 - inn) * -dir * 60}px ${out * -40}px`, rotate: `${out * dir * 1.5}deg`, scale: `${1 - out * 0.06}` }}>{children}</AbsoluteFill>
  );
};

// uzun videonun sahne görselleri (chatgpt.com), sahneye göre; ne karanlık ne bembeyaz: görseller karanlık, parlaklık artırıldı
const BGS = [
  { at: 0, src: "img/1_masa.jpg", light: 1.55 },
  { at: starts[1], src: "img/6_birikim.jpg", light: 1.2 },
  { at: starts[2], src: "img/2_salon.jpg", light: 1.5 },
  { at: starts[3], src: "img/4_veri_merkezi.jpg", light: 1.45 },
  { at: starts[5], src: "img/1_masa.jpg", light: 1.55 },
  { at: starts[6], src: "img/2_salon.jpg", light: 1.5 },
];

// top strip: topic chip + scene label (changes on the spoken word) + progress bar; no channel name
const LABELS: [number, string, string][] = [
  [0, "FİYATLAR", D.blue], [WA(1, "ram"), "RAM", D.blue], [WA(2, "ekran"), "EKRAN KARTI", D.purple], [WA(3, "suçlu"), "SEBEP", D.red],
  [WA(4, "bellek"), "BELLEK", D.purple], [WA(5, "2027"), "2027", D.green], [WA(6, "youtube"), "UZUN VİDEO", D.red],
];
const TopBar: React.FC = () => {
  const f = useCurrentFrame();
  const show = sp(f, -12, 14, 150);
  let k = 0;
  while (k + 1 < LABELS.length && f >= LABELS[k + 1][0]) k++;
  const s = sp(f, LABELS[k][0], 14, 160);
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: 205, height: 80, opacity: Math.min(1, show * 2), translate: `0px ${(1 - show) * -60}px` }}>
      <div style={{ position: "absolute", left: 0, top: 0, padding: "8px 22px", background: "rgba(12,20,40,0.85)", border: `3px solid ${D.edge}`, borderRadius: 12, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 46, color: "#fff", display: "flex", alignItems: "center", gap: 14, lineHeight: 1 }}>
        <Icon n="coin" size={44} color={D.gold} />OYUN PC'Sİ · 2026
      </div>
      <div style={{ position: "absolute", right: 0, top: 0, padding: "8px 22px", borderRadius: 12, background: LABELS[k][2], color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 46, letterSpacing: 1, lineHeight: 1.1,
        opacity: Math.min(1, s * 1.6), translate: `0px ${(1 - s) * -24}px`, boxShadow: "0 4px 10px rgba(0,0,0,0.3)" }}>{LABELS[k][1]}</div>
      <div data-qa-ignore style={{ position: "absolute", left: 0, right: 0, top: 86, height: 7, borderRadius: 4, background: "rgba(255,255,255,0.3)" }}>
        <div style={{ width: `${(f / SHORT_FRAMES) * 100}%`, height: "100%", borderRadius: 4, background: D.gold }} />
      </div>
    </div>
  );
};

// ---------- sound ----------
// music: kanal.json recete.muzik (konuşurken / arada), soft in/out
const MUSIC = { talk: kanal.recete.muzik.konusurken, gap: kanal.recete.muzik.arada, ramp: 0.35, fade: 1.2 };
const musicVol = (fr: number) => {
  const t = fr / FPS;
  const talking = Math.max(0, ...lines.map((L) => interpolate(t, [L.start - MUSIC.ramp, L.start, L.end, L.end + MUSIC.ramp], [0, 1, 1, 0], clamp)));
  const edge = interpolate(t, [0, MUSIC.fade, SHORT_FRAMES / FPS - MUSIC.fade, SHORT_FRAMES / FPS], [0, 1, 1, 0], clamp);
  return (MUSIC.gap - (MUSIC.gap - MUSIC.talk) * talking) * edge;
};
// kanal.json recete.sfx: short effects over the voice × kisa_efekt_konusurken_carpan (kept low)
const TALK_MUL = kanal.recete.sfx.kisa_efekt_konusurken_carpan;
const talkingAt = (fr: number) => lines.some((L) => fr / FPS >= L.start - 0.05 && fr / FPS <= L.end);
const SFX: [number, string, number][] = [
  ...starts.slice(1).map((st) => [st, "gecis", 0.1] as [number, string, number]),
  [WA(0, "pahalı"), "pop", 0.14],
  [WA(1, "32"), "pop", 0.14], [WA(1, "tek"), "tik", 0.14], [WA(1, "net"), "tik", 0.14], [WA(1, "1,5"), "vurgu", 0.18],
  [WA(2, "ekran"), "pop", 0.14], [WA(2, "neredeyse"), "tik", 0.14], [WA(2, "katına"), "vurgu", 0.18],
  [WA(3, "değil"), "carpi", 0.14], [WA(3, "yapay"), "boom", 0.16],
  [WA(4, "rafa"), "gecis", 0.1], [WA(4, "az"), "ding", 0.16],
  [WA(5, "mi"), "pop", 0.14], [WA(5, "açıcı"), "vurgu", 0.18],
  [WA(6, "videoda"), "click", 0.14],
  [WA(7, "takip"), "ding", 0.16],
];
const sfxList = () => SFX.map(([at, n, v]) => [at, n, talkingAt(at) ? v * TALK_MUL : v] as [number, string, number]);

export const Short: React.FC<{ voice?: string }> = ({ voice = "voice.mp3" }) => {
  return (
    <AbsoluteFill lang={LANG} style={{ backgroundColor: D.bg, fontFamily: SANS }}>
      <Arena bgs={BGS} />
      {BEATS.map((b, i) => {
        const from = starts[i];
        const to = i < BEATS.length - 1 ? starts[i + 1] : SHORT_FRAMES;
        const len = to - from;
        return (
          <Sequence key={i} name={`S${i + 1} · satır ${b.line}`} from={from} durationInFrames={i < BEATS.length - 1 ? len + OUT : len}>
            <BeatWrap len={i < BEATS.length - 1 ? len : len + 999} i={i}><b.C s={from} /></BeatWrap>
          </Sequence>
        );
      })}
      <TopBar />
      <Sequence from={0} durationInFrames={4} name="Kapak">
        <Kapak />
      </Sequence>
      <Audio src={staticFile(voice)} />
      <Audio src={staticFile("muzik.mp3")} volume={musicVol} />
      {sfxList().map(([at, name, vol], k) => (
        <Sequence key={`sfx${k}`} from={Math.max(0, at)} durationInFrames={45} layout="none">
          <Audio src={staticFile(`sfx/${name}.mp3`)} volume={vol} />
        </Sequence>
      ))}
      <QAProbe />
    </AbsoluteFill>
  );
};
