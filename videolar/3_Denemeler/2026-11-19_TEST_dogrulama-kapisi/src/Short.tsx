// Sidecutterr Short · "2026'da Türkiye'de e-sporcu olunur mu?" — uzun videoya (2026-11-17_UZUN_esporcu-olmak-2026) yönlendiren Short.
// Görsel dil: uzun videonun espor paketi (oyun arenası arka planı, cam kart, kinetik başlık, gerçek logolar, pro fotoğrafları), dikey.
// Kurallar: her öğe kendi kelimesinde (timeline.json, WA), içerik y 200–1450, kanal adı yok, maskot yok (kanal.json shorts.maskot false), K-311 büyük yazı.
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, getStaticFiles, interpolate, staticFile, useCurrentFrame } from "remotion";
import { QAProbe } from "./QAProbe";
import { FPS, LANG, SHORT_FRAMES, lines } from "./data";
import { C, COND, Flag, Icon, LEnd, LS, SANS, WA, clamp, easeOut, fadeIn, pulse, sp } from "./kit2";
import { Arena, D, Glass, Label, LogoPop, Pill, Pro, Word } from "./ui";

const COVER_FILE = "img/kapak.jpg"; // kapak chatgpt.com'dan gelecek; dosya yoksa ilk sahne görünür

type B = React.FC<{ s: number }>;
const useR = (s: number) => (abs: number) => abs - s;

// ---------- 1 · 2026'da Türkiye'de e-sporcu olunur mu? ----------
const S1: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const trAt = r(WA(0, "türkiye"));
  const muAt = r(WA(0, "mu"));
  const q = sp(f, muAt, 9, 220);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 40, right: 40, top: 360, display: "flex", flexDirection: "column", alignItems: "center", rowGap: 26 }}>
        <Word t="2026'DA" a={r(WA(0, "2026"))} size={190} c={D.gold} />
        <Word t={<><Flag id="turkey" w={200} wave style={{ boxShadow: "0 8px 20px rgba(0,0,0,0.45)" }} />TÜRKİYE'DE</>} a={trAt} size={160} />
        <Word t="E-SPORCU" a={r(WA(0, "e-sporcu"))} size={190} hi={D.red} />
        <Word t="OLUNUR MU?" a={r(WA(0, "olunur"))} size={180} />
      </div>
      {f >= muAt && (
        <div style={{ position: "absolute", left: 445, top: 1215, width: 190, height: 190, borderRadius: 95, background: D.gold, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 160, color: C.ink, scale: `${interpolate(q, [0, 1], [2, 1])}`, opacity: Math.min(1, q * 2), rotate: "8deg", boxShadow: "0 16px 36px rgba(0,0,0,0.45)" }}>?</div>
      )}
    </AbsoluteFill>
  );
};

// ---------- 2 · Bence olunuyor, ama artık tek bir yoldan değil ----------
const S2: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const olAt = r(WA(1, "olunuyor"));
  const tekAt = r(WA(1, "tek"));
  const yolAt = r(WA(1, "yoldan"));
  const degAt = r(WA(1, "değil"));
  const trunk = interpolate(f, [tekAt - 2, tekAt + 8], [0, 1], { ...clamp, easing: easeOut });
  const split = interpolate(f, [yolAt, yolAt + 12], [0, 1], { ...clamp, easing: easeOut });
  const ends: [number, number, string][] = [[190, 990, D.purple], [540, 950, D.gold], [890, 990, D.green]];
  return (
    <AbsoluteFill>
      <Label text="BENCE" a={r(WA(1, "bence"))} x={0} y={340} w={1080} center size={64} color={D.text} weight={900} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 430, display: "flex", justifyContent: "center" }}>
        <Word t="OLUNUYOR" a={olAt} size={200} hi={D.green} />
      </div>
      {/* one road splits into three */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M540 1400 V1130" stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - trunk} style={{ filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.5))" }} />
        {ends.map(([x, y, c], i) => (
          <path key={i} d={`M540 1130 C 540 1030, ${x} ${1080}, ${x} ${y + 60}`} stroke={c} strokeWidth={20} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - split}
            style={{ filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.5))" }} />
        ))}
      </svg>
      {ends.map(([x, y, c], i) => {
        const a = yolAt + 8 + i * 3;
        const k = sp(f, a, 10, 220);
        return f >= a ? (
          <div key={i} style={{ position: "absolute", left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: 60, background: c, border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 76, color: "#fff", scale: `${interpolate(k, [0, 1], [0.3, 1])}`, opacity: Math.min(1, k * 2), boxShadow: "0 12px 26px rgba(0,0,0,0.45)" }}>{i + 1}</div>
        ) : null;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 680, display: "flex", justifyContent: "center", alignItems: "center", columnGap: 30 }}>
        <Word t="TEK YOL" a={tekAt} size={130} c="#fff" />
        <Word t="DEĞİL" a={degAt} size={130} hi={D.red} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3 · Valorant: Avrupa liginin neredeyse 1/4'ü Türk ----------
const Pie: React.FC<{ a: number; size: number }> = ({ a, size }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 14], [0, 1], { ...clamp, easing: easeOut });
  const R = size / 2 - 10;
  const c = size / 2;
  const ang = (Math.PI / 2) * p;
  const x = c + R * Math.sin(ang);
  const y = c - R * Math.cos(ang);
  return (
    <svg width={size} height={size} style={{ filter: "drop-shadow(0 14px 30px rgba(0,0,0,0.5))" }}>
      <circle cx={c} cy={c} r={R} fill="rgba(12,20,40,0.82)" stroke="#fff" strokeWidth={6} />
      <path d={`M${c} ${c - R} V${c + R} M${c - R} ${c} H${c + R}`} stroke="rgba(255,255,255,0.55)" strokeWidth={5} />
      {p > 0 && <path d={`M${c} ${c} L${c} ${c - R} A${R} ${R} 0 0 1 ${x} ${y} Z`} fill={D.red} stroke="#fff" strokeWidth={6} strokeLinejoin="round" />}
    </svg>
  );
};
const S3: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const yAt = r(WA(2, "2025"));
  const avAt = r(WA(2, "avrupa"));
  const vAt = r(WA(2, "valorant"));
  const nerAt = r(WA(2, "neredeyse"));
  const dAt = r(WA(2, "dörtte"));
  const tAt = r(WA(2, "türk"));
  const big = sp(f, dAt, 11, 180);
  return (
    <AbsoluteFill>
      <Glass x={50} y={320} w={980} h={230} at={yAt} accent="rgba(255,70,85,0.85)">
        <Pill a={yAt} x={36} y={38} size={62} bg={D.red}>2025</Pill>
        <div style={{ position: "absolute", left: 36, top: 136, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: "#fff", opacity: f < avAt ? 0 : fadeIn(f, avAt, 6), lineHeight: 1 }}>AVRUPA LİGİ</div>
        <LogoPop id="g_valorant" a={vAt} x={600} y={22} size={340} h={186} />
      </Glass>
      <Label text="NEREDEYSE" a={nerAt} x={60} y={580} w={430} center size={60} color={D.text} weight={900} />
      <div style={{ position: "absolute", left: 60, top: 660, opacity: f < dAt ? 0 : 1 }}><Pie a={dAt} size={430} /></div>
      <Pro id="wo0t" name="Wo0t" a={tAt} x={540} y={600} w={480} h={500} pos="46% 30%" accent="rgba(255,70,85,0.95)" />
      {f >= dAt && (
        <div style={{ position: "absolute", left: 50, right: 50, top: 1140, height: 270, borderRadius: 24, background: D.glass, border: `4px solid ${D.gold}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 36,
          opacity: Math.min(1, big * 2), scale: `${interpolate(big, [0, 1], [0.7, 1])}`, boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
          <span style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 196, color: D.gold, lineHeight: 0.9, textShadow: "0 10px 30px rgba(0,0,0,0.6)" }}>1/4</span>
          <span style={{ display: "flex", alignItems: "center", gap: 22, opacity: f < tAt ? 0 : fadeIn(f, tAt, 5), translate: `${(1 - sp(f, tAt)) * 40}px 0px` }}>
            <Flag id="turkey" w={150} />
            <span style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 150, color: "#fff", lineHeight: 1 }}>TÜRK</span>
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- 4 · PUBG Mobile: bir Türk takımı 2026'da Paris'te dünya şampiyonu ----------
const S4: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const pAt = r(WA(3, "pubg"));
  const trAt = r(WA(3, "türk"));
  const tkAt = r(WA(3, "takımı"));
  const yAt = r(WA(3, "2026"));
  const parAt = r(WA(3, "paris"));
  const dAt = r(WA(3, "dünya"));
  const b = sp(f, dAt, 9, 220);
  return (
    <AbsoluteFill>
      <Glass x={50} y={320} w={980} h={220} at={pAt} accent="rgba(242,169,0,0.9)">
        <LogoPop id="g_pubgm" a={pAt} x={240} y={20} size={500} h={176} />
      </Glass>
      <Glass x={50} y={580} w={500} h={540} at={trAt} accent="rgba(242,169,0,0.9)" from="left">
        <div style={{ position: "absolute", left: 0, right: 0, top: 36, display: "flex", justifyContent: "center" }}><Flag id="turkey" w={170} /></div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 76, color: "#fff", lineHeight: 1 }}>TÜRK TAKIMI</div>
        <LogoPop id="s2g" a={tkAt} x={150} y={270} size={200} h={240} />
      </Glass>
      <Pro id="calse" name="Calse" a={tkAt} x={580} y={580} w={450} h={540} pos="50% 2%" accent="rgba(242,169,0,0.95)" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1150, display: "flex", justifyContent: "center", gap: 24 }}>
        <Pill a={yAt} size={64} bg="#1b2233">2026</Pill>
        <Pill a={parAt} size={64} bg={D.blue}>PARİS</Pill>
      </div>
      {f >= dAt && (
        <div style={{ position: "absolute", left: 50, right: 50, top: 1270, height: 150, borderRadius: 20, background: `linear-gradient(120deg, ${C.goldDeep}, ${D.gold} 55%, #F3D488)`, display: "flex", alignItems: "center", justifyContent: "center", gap: 22,
          scale: `${interpolate(b, [0, 1], [1.6, 1]) * pulse(f, dAt + 8, 0.05)}`, opacity: Math.min(1, b * 2.5), boxShadow: "0 18px 40px rgba(0,0,0,0.5)", border: "4px solid #fff" }}>
          <Icon n="trophy" size={120} color={C.ink} />
          <span style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 104, color: C.ink, lineHeight: 1 }}>DÜNYA ŞAMPİYONU</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- 5 · LoL: yol artık daha çok yurt dışından ----------
const S5: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const lAt = r(WA(4, "lol"));
  const iseAt = r(WA(4, "ise"));
  const yolAt = r(WA(4, "yol"));
  const artAt = r(WA(4, "artık"));
  const dcAt = r(WA(4, "daha"));
  const yuAt = r(WA(4, "yurt"));
  const diAt = r(WA(4, "dışından"));
  const route = interpolate(f, [yuAt - 2, yuAt + 16], [0, 1], { ...clamp, easing: easeOut });
  // route arc: Türkiye (left) → abroad (right)
  const P0 = [200, 1230], P1 = [540, 1000], P2 = [860, 1230];
  const bt = (t: number) => [(1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0], (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]];
  const [px, py] = bt(Math.min(0.8, route));
  return (
    <AbsoluteFill>
      <Glass x={50} y={320} w={980} h={200} at={lAt} accent="rgba(200,170,110,0.9)">
        <LogoPop id="g_lol" a={lAt} x={190} y={26} size={600} h={148} />
      </Glass>
      <Pro id="rhilech" name="Rhilech" a={iseAt} x={50} y={560} w={540} h={420} pos="55% 30%" accent="rgba(200,170,110,0.95)" />
      <div style={{ position: "absolute", left: 620, top: 570, width: 420, display: "flex", flexDirection: "column", alignItems: "flex-start", rowGap: 6 }}>
        <Word t="YOL" a={yolAt} size={140} c={D.gold} />
        <Word t="ARTIK" a={artAt} size={110} />
        <Word t="DAHA ÇOK" a={dcAt} size={96} />
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: f < yuAt - 2 ? 0 : 1 }}>
        <path d={`M${P0[0]} ${P0[1]} Q ${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`} stroke="#fff" strokeWidth={12} strokeDasharray="30 20" fill="none" strokeLinecap="round"
          style={{ clipPath: `inset(0 ${(1 - route) * 100}% 0 0)`, filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.6))" }} />
      </svg>
      {f >= yuAt && (
        <div style={{ position: "absolute", left: px - 50, top: py - 50, rotate: `${interpolate(route, [0, 1], [-35, 30])}deg`, filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.6))" }}>
          <Icon n="plane" size={100} color="#fff" />
        </div>
      )}
      {f >= yolAt && (
        <div style={{ position: "absolute", left: 90, top: 1200, opacity: fadeIn(f, yolAt, 6) }}><Flag id="turkey" w={200} /></div>
      )}
      <LogoPop id="navi" a={diAt} x={790} y={1120} size={200} h={190} plate="dark" />
      <Pill a={yuAt} x={330} y={1300} size={78} bg={D.red}>YURT DIŞI</Pill>
    </AbsoluteFill>
  );
};

// ---------- 6 · Peki hangi oyunda hangi kapı açık, yaş bir duvar mı, okul ne olacak? ----------
const Wall: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    {[0, 1, 2, 3].map((row) => [0, 1, 2].map((k) => {
      const off = row % 2 ? -16 : 0;
      return <rect key={`${row}${k}`} x={8 + off + k * 32} y={14 + row * 19} width={30} height={17} rx={2} fill="none" stroke="#fff" strokeWidth={4.5} style={{ clipPath: "inset(0 0 0 0)" }} />;
    }))}
  </svg>
);
const Cap: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M6 40 L50 20 L94 40 L50 60 Z M26 50 V72 C 36 82, 64 82, 74 72 V50 M88 43 V68" fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);
const S6: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const pAt = r(WA(5, "peki"));
  const oyAt = r(WA(5, "oyunda"));
  const kpAt = r(WA(5, "kapı"));
  const yasAt = r(WA(5, "yaş"));
  const duAt = r(WA(5, "duvar"));
  const okAt = r(WA(5, "okul"));
  const card = (y: number, a: number, accent: string, icon: React.ReactNode, title: string, titleAt: number, extra?: React.ReactNode) => (
    <Glass x={50} y={y} w={980} h={270} at={a} accent={accent} from="right">
      <div style={{ position: "absolute", left: 30, top: 35, width: 200, height: 200, borderRadius: 100, background: accent, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
      <div style={{ position: "absolute", left: 270, top: 40, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 130, color: "#fff", lineHeight: 1, opacity: f < titleAt ? 0 : fadeIn(f, titleAt, 5), scale: `${pulse(f, titleAt, 0.08)}`, transformOrigin: "left" }}>{title}</div>
      {extra}
    </Glass>
  );
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center" }}><Word t="PEKİ?" a={pAt} size={130} c={D.gold} /></div>
      {card(480, oyAt, D.purple, <Icon n="door" size={140} color="#fff" />, "HANGİ KAPI?", kpAt,
        <div style={{ position: "absolute", left: 260, top: 176, display: "flex", gap: 22, alignItems: "center" }}>
          <LogoPop id="g_valorant" a={oyAt} x={0} y={0} size={140} h={68} />
          <LogoPop id="g_pubgm" a={oyAt + 3} x={180} y={0} size={150} h={68} />
          <LogoPop id="g_lol" a={oyAt + 6} x={380} y={0} size={220} h={68} />
        </div>)}
      {card(790, yasAt, D.red, <Wall size={140} />, "YAŞ?", yasAt,
        <Pill a={duAt} x={560} y={78} size={80} bg="#fff" color={C.ink} rot={-4}>DUVAR MI?</Pill>)}
      {card(1100, okAt, D.blue, <Cap size={150} />, "OKUL?", okAt)}
    </AbsoluteFill>
  );
};

// ---------- 7 · Hepsini YouTube'daki videoda oyun oyun anlattık ----------
const S7: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const hAt = r(WA(6, "hepsini"));
  const ytAt = r(WA(6, "youtube"));
  const vAt = r(WA(6, "videoda"));
  const o1 = r(WA(6, "oyun", 0));
  const o2 = r(WA(6, "oyun", 1));
  const an = r(WA(6, "anlattık"));
  const th = sp(f, ytAt, 14, 130);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", columnGap: 30 }}>
        <Word t="HEPSİ" a={hAt} size={128} />
        <Word t="YOUTUBE'DA" a={ytAt} size={128} hi={D.red} />
      </div>
      {f >= ytAt && (
        <div style={{ position: "absolute", left: 50, top: 540, width: 980, height: 551, borderRadius: 24, overflow: "hidden", border: "5px solid #fff", boxShadow: "0 28px 70px rgba(0,0,0,0.55)",
          opacity: Math.min(1, th * 1.6), scale: `${interpolate(th, [0, 1], [0.85, 1])}`, rotate: `${(1 - th) * -4}deg` }}>
          <Img src={staticFile("img/uzun_kapak.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", left: 980 / 2 - 90, top: 551 / 2 - 64, width: 180, height: 128, borderRadius: 32, background: C.red, display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 10px 26px rgba(0,0,0,0.5)", opacity: f < vAt ? 0 : 1, scale: `${pulse(f, vAt, 0.25)}` }}>
            <svg width={64} height={72}><path d="M6 4 L60 36 L6 68 Z" fill="#fff" /></svg>
          </div>
        </div>
      )}
      <Label text="OYUN OYUN" a={o1} x={0} y={1130} w={1080} center size={64} color="#fff" weight={900} />
      <LogoPop id="g_valorant" a={o1} x={90} y={1230} size={230} h={150} plate="dark" />
      <LogoPop id="g_pubgm" a={o2} x={425} y={1230} size={230} h={150} plate="dark" />
      <LogoPop id="g_lol" a={an} x={760} y={1230} size={230} h={150} plate="dark" />
    </AbsoluteFill>
  );
};

// ---------- 8 · Tamamı YouTube kanalımda, takip etmeyi unutma! (K-309) ----------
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
      <div style={{ position: "absolute", left: 40, right: 40, top: 310, display: "flex", flexDirection: "column", alignItems: "center", rowGap: 6 }}>
        <Word t="TAMAMI" a={tamAt} size={140} />
        <Word t="YOUTUBE" a={ytAt} size={140} hi={D.red} />
        <Word t="KANALIMDA" a={kAt} size={140} hi={D.red} />
      </div>
      <div style={{ position: "absolute", left: 160, top: 800, width: 760, height: 428, borderRadius: 22, overflow: "hidden", border: "5px solid #fff", boxShadow: "0 24px 60px rgba(0,0,0,0.55)", rotate: "-2deg", opacity: fadeIn(f, 0, 6) }}>
        <Img src={staticFile("img/uzun_kapak.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 380 - 70, top: 214 - 50, width: 140, height: 100, borderRadius: 26, background: C.red, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 20px rgba(0,0,0,0.5)", scale: `${pulse(f, kAt + 2, 0.18)}` }}>
          <svg width={50} height={56}><path d="M4 2 L48 28 L4 54 Z" fill="#fff" /></svg>
        </div>
      </div>
      {f >= takAt && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1300, display: "flex", justifyContent: "center", scale: `${interpolate(t, [0, 1], [1.8, 1])}`, opacity: Math.min(1, t * 2) }}>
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
    <AbsoluteFill style={{ opacity: (1 - out) * (i === 0 ? 1 : inn), translate: `${out * dir * 360 + (1 - inn) * -dir * 120}px ${out * -60}px`, rotate: `${out * dir * 4}deg`, scale: `${1 - out * 0.06}` }}>{children}</AbsoluteFill>
  );
};

// arena background per section
const BGS = [
  { at: 0, src: "img/kapak_sahne.png", light: 1.65 },
  { at: starts[2], src: "img/bg_valorant.png", light: 1.1 },
  { at: starts[3], src: "img/bg_mobil.png", light: 1.15 },
  { at: starts[4], src: "img/bg_lol.png", light: 1.1 },
  { at: starts[5], src: "img/kapak_sahne.png", light: 1.65 },
  { at: starts[6], src: "img/uzun_kapak.jpg", light: 1.0 },
];

// top strip: Turkish flag chip + scene label (changes on the spoken word) + progress bar; no channel name
const LABELS: [number, string, string][] = [
  [0, "SORU", D.red], [WA(1, "olunuyor"), "CEVAP", D.green], [WA(2, "valorant"), "VALORANT", "#FF4655"], [WA(3, "pubg"), "PUBG MOBILE", "#D99A00"],
  [WA(4, "lol"), "LOL", "#B8892F"], [WA(5, "peki"), "SORULAR", D.purple], [WA(6, "youtube"), "UZUN VİDEO", D.red],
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
        <Flag id="turkey" w={56} style={{ boxShadow: "none" }} />E-SPOR 2026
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
// music: kanal.json recete.muzik (talking 0.06, between 0.11, soft in/out)
const MUSIC = { talk: 0.06, gap: 0.11, ramp: 0.35, fade: 1.2 };
const musicVol = (fr: number) => {
  const t = fr / FPS;
  const talking = Math.max(0, ...lines.map((L) => interpolate(t, [L.start - MUSIC.ramp, L.start, L.end, L.end + MUSIC.ramp], [0, 1, 1, 0], clamp)));
  const edge = interpolate(t, [0, MUSIC.fade, SHORT_FRAMES / FPS - MUSIC.fade, SHORT_FRAMES / FPS], [0, 1, 1, 0], clamp);
  return (MUSIC.gap - (MUSIC.gap - MUSIC.talk) * talking) * edge;
};
// kanal.json recete.sfx: short effects over the voice x0.5
const TALK_MUL = 0.5;
const talkingAt = (fr: number) => lines.some((L) => fr / FPS >= L.start - 0.05 && fr / FPS <= L.end);
const SFX: [number, string, number][] = [
  ...starts.slice(1).map((st) => [st, "gecis", 0.12] as [number, string, number]),
  [WA(0, "e-sporcu"), "vurgu", 0.18], [WA(0, "mu"), "pop", 0.18],
  [WA(1, "olunuyor"), "vurgu", 0.2], [WA(1, "yoldan"), "pop", 0.16],
  [WA(2, "valorant"), "pop", 0.18], [WA(2, "dörtte"), "vurgu", 0.22],
  [WA(3, "pubg"), "pop", 0.18], [WA(3, "takımı"), "pop", 0.16], [WA(3, "dünya"), "ding", 0.22],
  [WA(4, "lol"), "pop", 0.18], [WA(4, "yurt"), "gecis", 0.14], [WA(4, "dışından"), "pop", 0.16],
  [WA(5, "kapı"), "tik", 0.18], [WA(5, "yaş"), "tik", 0.18], [WA(5, "okul"), "tik", 0.18],
  [WA(6, "videoda"), "click", 0.18],
  [WA(7, "takip"), "ding", 0.22],
];
const sfxList = () => SFX.map(([at, n, v]) => [at, n, talkingAt(at) ? v * TALK_MUL : v] as [number, string, number]);

export const Short: React.FC<{ voice?: string }> = ({ voice = "voice.mp3" }) => {
  const hasCover = getStaticFiles().some((x) => x.name === COVER_FILE);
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
      {hasCover && (
        <Sequence from={0} durationInFrames={4}>
          <Img src={staticFile(COVER_FILE)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
      )}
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
