// Sidecutterr Short · "Ocak'ta LoL'de herkes Demir IV'ten başlıyor" — uzun videoya (2026-11-19_UZUN_herkes-demir) yönlendiren Short.
// Görsel dil: espor yayın paketi (kinetik başlık, eğik renkli bant, cam kart, Şanlı kostüm splash arka planı, resmî derece amblemleri), dikey.
// Kurallar: her öğe kendi kelimesinde (timeline.json, WA), içerik y 200–1450, kanal adı yok, K-311 büyük yazı.
// Maskot sadece "sen de" anında (kullanıcının isteği, 2026-11-19).
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, getStaticFiles, interpolate, staticFile, useCurrentFrame } from "remotion";
import { QAProbe } from "./QAProbe";
import { FPS, LANG, SHORT_FRAMES, lines } from "./data";
import { C, COND, Icon, LEnd, LS, SANS, WA, clamp, easeOut, fadeIn, pulse, sp } from "./kit2";
import { Arena, D, Glass, Label, LogoPop, Pill, Word } from "./ui";

const COVER_FILE = "img/kapak.jpg"; // dikey kapak chatgpt.com'dan gelecek; dosya yoksa ilk sahne görünür

const IRON = "#7E6C63"; // Demir amblemi tonu

type B = React.FC<{ s: number }>;
const useR = (s: number) => (abs: number) => abs - s;

// Resmî derece amblemi (public/rank, Riot): kelimesinde düşer/pop eder.
const Rank: React.FC<{ r: string; a: number; x: number; y: number; w: number; h: number; drop?: boolean; gray?: number }> = ({ r, a, x, y, w, h, drop, gray = 0 }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 11, 170);
  if (f < a) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: Math.min(1, s * 2), scale: `${interpolate(s, [0, 1], [drop ? 1.5 : 0.4, 1])}`, translate: drop ? `0px ${(1 - s) * -260}px` : undefined }}>
      <Img src={staticFile(`rank/${r}.png`)} style={{ width: "100%", height: "100%", objectFit: "contain", filter: `grayscale(${gray}) drop-shadow(0 18px 30px rgba(0,0,0,0.55))` }} />
    </div>
  );
};

// Maskot: ölçek + saydamlık sadece girişte (ilk ~5 kare), sonra tam opak; kendi kutusunda kalır.
const MascotPop: React.FC<{ pose: "gosterme" | "sasirma" | "selam"; a: number; x: number; y: number; size: number }> = ({ pose, a, x, y, size }) => {
  const f = useCurrentFrame();
  const k = sp(f, a, 11, 200);
  if (f < a) return null;
  return (
    <Img data-qa-ignore src={staticFile(`maskot/sc_${pose}.png`)} style={{ position: "absolute", left: x, top: y, width: size, height: size, objectFit: "contain", opacity: fadeIn(f, a, 5),
      scale: `${interpolate(k, [0, 1], [0.6, 1])}`, translate: `0px ${Math.sin((f - a) / 20) * 5}px`, filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.5))" }} />
  );
};

const Arrow: React.FC<{ a: number; x: number; y: number; h: number; color?: string }> = ({ a, x, y, h, color = "#fff" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 8], [0, 1], { ...clamp, easing: easeOut });
  if (f < a) return null;
  return (
    <svg width={60} height={h} style={{ position: "absolute", left: x - 30, top: y, overflow: "visible", filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.6))" }}>
      <path d={`M30 0 V${(h - 10) * p}`} stroke={color} strokeWidth={12} strokeLinecap="round" fill="none" />
      {p > 0.9 && <path d={`M8 ${h - 34} L30 ${h - 6} L52 ${h - 34}`} stroke={color} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />}
    </svg>
  );
};

// ---------- 1 · Ocak'ta League of Legends'ta herkes Demir IV'ten başlıyor ----------
const S1: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const dAt = r(WA(0, "demir"));
  const bAt = r(WA(0, "başlıyor"));
  const lolAt = r(WA(0, "league"));
  const lolS = sp(f, lolAt, 12, 180);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 325, display: "flex", justifyContent: "center" }}>
        <Pill a={Math.max(4, r(WA(0, "ocak")) + 4)} size={100} bg={D.blue}><Icon n="calendar" size={92} color="#fff" />OCAK 2027</Pill>
      </div>
      {f >= lolAt && (
        <div style={{ position: "absolute", left: 150, top: 490, width: 780, height: 280, opacity: Math.min(1, lolS * 2.5), scale: `${interpolate(lolS, [0, 1], [0.6, 1])}` }}>
          <div style={{ position: "absolute", inset: -30, borderRadius: 200, background: "radial-gradient(ellipse, rgba(8,14,30,0.55) 0%, rgba(8,14,30,0) 70%)" }} />
          <Img src={staticFile("logo/g_lol.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 6px 4px rgba(0,0,0,0.85)) drop-shadow(0 14px 28px rgba(0,0,0,0.6))" }} />
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 785, display: "flex", justifyContent: "center" }}>
        <Word t="HERKES" a={r(WA(0, "herkes"))} size={140} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 935, display: "flex", justifyContent: "center", columnGap: 26 }}>
        <Word t="DEMİR" a={dAt} size={170} hi={IRON} />
        <Word t="IV" a={r(WA(0, "IV"))} size={170} c={D.gold} />
      </div>
      <Rank r="iron" a={dAt} x={290} y={1130} w={500} h={290} drop />
      {f >= bAt && (
        <div data-qa-ignore style={{ position: "absolute", left: 240, top: 1090, width: 600, height: 360, borderRadius: 300, background: "radial-gradient(ellipse, rgba(255,240,210,0.35) 0%, rgba(255,240,210,0) 65%)", opacity: interpolate(f, [bAt, bAt + 6, bAt + 20], [0, 1, 0.4], clamp), zIndex: -1 }} />
      )}
    </AbsoluteFill>
  );
};

// ---------- 2 · Şampiyon da, Usta da, sen de ----------
const S2: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const cAt = r(WA(1, "şampiyon"));
  const mAt = r(WA(1, "usta"));
  const senAt = r(WA(1, "sen"));
  const col = (cx: number, a: number, label: string, color: string, top: React.ReactNode, fallAt: number) => (
    <>
      {top}
      <div style={{ position: "absolute", left: cx - 160, width: 320, top: 740, display: "flex", justifyContent: "center" }}>
        <Word t={label} a={a} size={label.length > 6 ? 72 : 86} hi={color} />
      </div>
      <Arrow a={fallAt} x={cx} y={870} h={150} color="#fff" />
      <Rank r="iron" a={fallAt + 3} x={cx - 130} y={1040} w={260} h={156} drop />
    </>
  );
  return (
    <AbsoluteFill>
      {col(210, cAt, "ŞAMPİYON", "#2A8FBF", <Rank r="challenger" a={cAt} x={80} y={420} w={260} h={270} />, cAt + 8)}
      {col(540, mAt, "USTA", D.purple, <Rank r="master" a={mAt} x={410} y={420} w={260} h={270} />, mAt + 6)}
      {col(870, senAt, "SEN DE", D.red, <MascotPop pose="sasirma" a={senAt} x={725} y={395} size={290} />, senAt)}
      {f >= mAt + 12 && (
        <div style={{ position: "absolute", left: 70, width: 940, top: 1240, height: 120, borderRadius: 18, background: IRON, border: "4px solid #fff", display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 84, color: "#fff", lineHeight: 1, boxShadow: "0 14px 30px rgba(0,0,0,0.45)",
          opacity: Math.min(1, sp(f, mAt + 12, 10, 220) * 2.5), scale: `${interpolate(sp(f, mAt + 12, 10, 220), [0, 1], [1.3, 1])}` }}>HEPSİ DEMİR IV</div>
      )}
    </AbsoluteFill>
  );
};

// ---------- 3 · Riot buna Dereceli Hücumu diyor ----------
const S3: B = ({ s }) => {
  const r = useR(s);
  const rAt = r(WA(2, "riot"));
  return (
    <AbsoluteFill>
      <Glass x={90} y={360} w={900} h={190} at={rAt} accent="rgba(235,0,41,0.9)">
        <LogoPop id="riot" a={rAt} x={70} y={46} size={760} h={98} />
      </Glass>
      <Label text="BUNA DİYOR" a={r(WA(2, "buna"))} x={0} y={600} w={1080} center size={64} color="#fff" weight={900} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", flexDirection: "column", alignItems: "center", rowGap: 18 }}>
        <Word t="DERECELİ" a={r(WA(2, "dereceli"))} size={190} hi={D.red} />
        <Word t="HÜCUMU" a={r(WA(2, "hücumu"))} size={210} hi={D.gold} style={{ color: C.ink, textShadow: "none" }} />
      </div>
      <MascotPop pose="gosterme" a={r(WA(2, "dereceli"))} x={70} y={1170} size={270} />
      <Rank r="iron" a={r(WA(2, "hücumu")) + 4} x={560} y={1200} w={360} h={216} />
    </AbsoluteFill>
  );
};

// ---------- 4 · Ama panik yok, sıfırlanan sadece rozetin, MMR'ın aynı kalıyor ----------
const Lock: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x="18" y="44" width="64" height="46" rx="8" fill="#fff" />
    <path d="M32 44 V32 a18 18 0 0 1 36 0 V44" fill="none" stroke="#fff" strokeWidth={9} />
    <circle cx="50" cy="66" r="7" fill={D.green} />
  </svg>
);
const Check: React.FC<{ a: number; size: number }> = ({ a, size }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 10], [0, 1], { ...clamp, easing: easeOut });
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <path d="M20 52 L42 74 L82 28" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    </svg>
  );
};
const S4: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const sAt = r(WA(3, "sıfırlanan"));
  const rzAt = r(WA(3, "rozetin"));
  const mAt = r(WA(3, "mmr"));
  const aAt = r(WA(3, "aynı"));
  const morph = interpolate(f, [rzAt + 4, rzAt + 16], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", columnGap: 28 }}>
        <Word t="AMA" a={r(WA(3, "ama")) - 3} size={130} c={D.gold} />
        <Word t="PANİK" a={r(WA(3, "panik"))} size={130} />
        <Word t="YOK" a={r(WA(3, "yok"))} size={130} hi={D.green} />
      </div>
      <Glass x={50} y={530} w={980} h={410} at={sAt} accent={D.red} from="left">
        <div style={{ position: "absolute", left: 30, top: 60, width: 300, height: 290 }}>
          {f >= sAt && f < rzAt && (
            <svg width={300} height={290} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, rotate: `${-(f - sAt) * 9}deg`, opacity: fadeIn(f, sAt, 5) }}>
              <path d="M78 34 A32 32 0 1 0 82 58" fill="none" stroke={D.red} strokeWidth={9} strokeLinecap="round" />
              <path d="M66 30 L82 34 L80 16" fill="none" stroke={D.red} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {f >= rzAt && <>
            <Img src={staticFile("rank/diamond.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", opacity: (1 - morph) * fadeIn(f, rzAt, 4) }} />
            <Img src={staticFile("rank/iron.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", opacity: morph, scale: `${pulse(f, rzAt + 14, 0.12)}` }} />
          </>}
        </div>
        <div style={{ position: "absolute", left: 360, top: 50, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 150, color: "#fff", lineHeight: 1, opacity: f < rzAt ? 0 : fadeIn(f, rzAt, 5), scale: `${pulse(f, rzAt, 0.08)}`, transformOrigin: "left" }}>ROZET</div>
        <Pill a={sAt} x={360} y={250} size={74} bg={D.red}>SIFIRLANIYOR</Pill>
      </Glass>
      <Glass x={50} y={985} w={980} h={410} at={mAt} accent={D.green} from="right">
        <div style={{ position: "absolute", left: 60, top: 85, width: 240, height: 240, borderRadius: 120, background: D.green, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
          {f >= aAt ? <Check a={aAt} size={170} /> : <Lock size={150} />}
        </div>
        <div style={{ position: "absolute", left: 360, top: 50, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 150, color: "#fff", lineHeight: 1 }}>MMR</div>
        <Pill a={aAt} x={360} y={250} size={74} bg={D.green}><Lock size={70} />AYNI KALIYOR</Pill>
      </Glass>
    </AbsoluteFill>
  );
};

// ---------- 5 · Rozetin Demir olsa da kendi seviyendekilerle eşleşip her galibiyette büyük LP ----------
const S5: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const yAt = r(WA(4, "yani"));
  const rzAt = r(WA(4, "rozetin"));
  const dAt = r(WA(4, "demir"));
  const kAt = r(WA(4, "kendi"));
  const svAt = r(WA(4, "seviyendeki"));
  const oyAt = r(WA(4, "oyuncularla"));
  const esAt = r(WA(4, "eşleşip"));
  const gAt = r(WA(4, "galibiyette"));
  const bAt = r(WA(4, "büyük"));
  const lpAt = r(WA(4, "lp"));
  const fill = interpolate(f, [lpAt, lpAt + 22], [0.15, 1], { ...clamp, easing: easeOut });
  const team = (x: number, color: string, a: number, side: "left" | "right") => {
    const k = sp(f, a, 12, 160);
    return f >= a ? (
      <div style={{ position: "absolute", left: x, top: 150, width: 300, height: 190, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, opacity: Math.min(1, k * 2), translate: `${(1 - k) * (side === "left" ? -120 : 120)}px 0px` }}>
        <div style={{ width: 170, height: 170, borderRadius: 85, background: color, display: "flex", alignItems: "center", justifyContent: "center", border: "5px solid #fff" }}><Icon n="people" size={130} color="#fff" /></div>
      </div>
    ) : null;
  };
  const eq = sp(f, esAt, 9, 220);
  return (
    <AbsoluteFill>
      <Glass x={50} y={330} w={980} h={270} at={Math.max(0, yAt - 3)} accent={IRON} from="up">
        {f < rzAt + 3 && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 50, display: "flex", justifyContent: "center", opacity: 1 - fadeIn(f, rzAt, 3) }}>
            <Word t="YANİ" a={Math.max(0, yAt - 3)} size={150} c={D.gold} />
          </div>
        )}
        <div style={{ position: "absolute", left: 30, top: 35, width: 330, height: 200, opacity: f < dAt ? 0 : 1 }}><Rank r="iron" a={dAt} x={0} y={0} w={330} h={200} /></div>
        <div style={{ position: "absolute", left: 390, top: 40, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 84, color: D.muted, lineHeight: 1, opacity: f < rzAt ? 0 : fadeIn(f, rzAt, 4) }}>ROZETİN</div>
        <div style={{ position: "absolute", left: 390, top: 130, display: "flex" }}><Word t="DEMİR IV" a={dAt} size={110} hi={IRON} /></div>
      </Glass>
      <Glass x={50} y={640} w={980} h={420} at={kAt} accent={D.blue} from="right">
        <div style={{ position: "absolute", left: 0, right: 0, top: 30, display: "flex", justifyContent: "center", columnGap: 22 }}>
          <Word t="KENDİ" a={kAt} size={100} />
          <Word t="SEVİYEN" a={svAt} size={100} hi={D.blue} />
        </div>
        {team(80, D.blue, oyAt, "left")}
        {team(600, D.red, oyAt + 3, "right")}
        {f >= esAt && (
          <div style={{ position: "absolute", left: 390, top: 175, width: 200, height: 140, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 150, color: D.gold, lineHeight: 1,
            scale: `${interpolate(eq, [0, 1], [2, 1])}`, opacity: Math.min(1, eq * 2), textShadow: "0 8px 20px rgba(0,0,0,0.6)" }}>=</div>
        )}
      </Glass>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1100, display: "flex", justifyContent: "center", alignItems: "center", columnGap: 20 }}>
        <Pill a={gAt} size={64} bg={D.green}><Icon n="trophy" size={64} color="#fff" />HER GALİBİYET</Pill>
      </div>
      {f >= bAt && (
        <div style={{ position: "absolute", left: 90, top: 1215, width: 900, height: 190, borderRadius: 24, background: `linear-gradient(120deg, ${C.goldDeep}, ${D.gold} 55%, #F3D488)`, border: "5px solid #fff", boxShadow: "0 18px 40px rgba(0,0,0,0.5)", overflow: "hidden",
          opacity: fadeIn(f, bAt, 5), scale: `${interpolate(sp(f, bAt, 9, 220), [0, 1], [1.5, 1]) * pulse(f, lpAt, 0.06)}` }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: "rgba(255,255,255,0.28)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 130, color: C.ink, lineHeight: 1 }}>
            <span>+ BÜYÜK</span><span style={{ opacity: f < lpAt ? 0 : 1 }}>LP</span>
            <svg width={90} height={110} viewBox="0 0 90 110" style={{ opacity: f < lpAt ? 0 : 1, translate: `0px ${-((f - lpAt) % 20) * 1.2}px` }}>
              <path d="M45 100 V20 M15 48 L45 14 L75 48" stroke={C.ink} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- 6 · Peki bu ne kadar sürecek, ödülü ne, nelere dikkat etmelisin? ----------
const Warn: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M50 12 L92 86 H8 Z" fill="none" stroke="#fff" strokeWidth={7} strokeLinejoin="round" />
    <path d="M50 40 V62" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
    <circle cx="50" cy="74" r="5" fill="#fff" />
  </svg>
);
const S6: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const card = (y: number, a: number, accent: string, icon: React.ReactNode, title: string) => (
    <Glass x={50} y={y} w={980} h={250} at={a} accent={accent} from="right">
      <div style={{ position: "absolute", left: 28, top: 30, width: 190, height: 190, borderRadius: 95, background: accent, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
      <div style={{ position: "absolute", left: 250, right: 20, top: 0, bottom: 0, display: "flex", alignItems: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 86, color: "#fff", lineHeight: 1, whiteSpace: "nowrap", scale: `${pulse(f, a, 0.06)}`, transformOrigin: "left" }}>{title}</div>
    </Glass>
  );
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center" }}><Word t="PEKİ?" a={r(WA(5, "peki")) - 3} size={140} c={D.gold} /></div>
      {card(500, r(WA(5, "ne")), D.blue, <Icon n="calendar" size={130} color="#fff" />, "NE KADAR SÜRECEK?")}
      {card(800, r(WA(5, "ödülü")), D.purple, <Icon n="trophy" size={130} color="#fff" />, "ÖDÜLÜ NE?")}
      {card(1100, r(WA(5, "nelere")), D.red, <Warn size={130} />, "NELERE DİKKAT?")}
    </AbsoluteFill>
  );
};

// ---------- 7 · Hepsini YouTube'daki videoda anlattık ----------
const S7: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const hAt = r(WA(6, "hepsini"));
  const ytAt = r(WA(6, "youtube"));
  const vAt = r(WA(6, "videoda"));
  const anAt = r(WA(6, "anlattık"));
  const th = sp(f, ytAt, 14, 130);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", columnGap: 30 }}>
        <Word t="HEPSİ" a={hAt} size={128} />
        <Word t="YOUTUBE'DA" a={ytAt} size={128} hi={D.red} />
      </div>
      {f >= ytAt && (
        <div style={{ position: "absolute", left: 50, top: 540, width: 980, height: 551, borderRadius: 10, overflow: "hidden", border: "5px solid #fff", boxShadow: "0 28px 70px rgba(0,0,0,0.55)",
          opacity: Math.min(1, th * 1.6), scale: `${interpolate(th, [0, 1], [0.85, 1])}`, rotate: `${(1 - th) * -4}deg` }}>
          <Img src={staticFile("img/uzun_kapak.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", left: 980 - 220, top: 551 - 168, width: 180, height: 128, borderRadius: 32, background: C.red, display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 10px 26px rgba(0,0,0,0.5)", opacity: f < vAt ? 0 : 1, scale: `${pulse(f, vAt, 0.25)}` }}>
            <svg width={64} height={72}><path d="M6 4 L60 36 L6 68 Z" fill="#fff" /></svg>
          </div>
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1170, display: "flex", justifyContent: "center", columnGap: 24 }}>
        <Pill a={vAt} size={76} bg="#1b2233">UZUN VİDEO</Pill>
        <Pill a={anAt} size={76} bg={D.gold} color={C.ink}>ANLATTIK</Pill>
      </div>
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
      <div style={{ position: "absolute", left: 160, top: 800, width: 760, height: 428, borderRadius: 8, overflow: "hidden", border: "5px solid #fff", boxShadow: "0 24px 60px rgba(0,0,0,0.55)", rotate: "-2deg", opacity: f < ytAt ? 0 : fadeIn(f, ytAt, 6), scale: `${interpolate(sp(f, ytAt, 14, 130), [0, 1], [0.85, 1])}` }}>
        <Img src={staticFile("img/uzun_kapak.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 760 - 175, top: 428 - 135, width: 140, height: 100, borderRadius: 26, background: C.red, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 20px rgba(0,0,0,0.5)", scale: `${pulse(f, kAt + 2, 0.18)}` }}>
          <svg width={50} height={56}><path d="M4 2 L48 28 L4 54 Z" fill="#fff" /></svg>
        </div>
      </div>
      {f >= takAt && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1290, display: "flex", justifyContent: "center", scale: `${interpolate(t, [0, 1], [1.8, 1])}`, opacity: Math.min(1, t * 2) }}>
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

// Şanlı (Victorious) kostüm splash'ları, sahneye göre; ne karanlık ne bembeyaz: parlaklık görsele göre.
const BGS = [
  { at: 0, src: "splash/Draven_68.jpg", light: 1.15 },
  { at: starts[1], src: "splash/Fiora_98.jpg", light: 1.0 },
  { at: starts[2], src: "splash/Sejuani_36.jpg", light: 1.5 },
  { at: starts[3], src: "splash/Aatrox_9.jpg", light: 1.05 },
  { at: starts[4], src: "splash/Lucian_25.jpg", light: 1.15 },
  { at: starts[5], src: "splash/Orianna_8.jpg", light: 1.1 },
  { at: starts[6], src: "splash/TwistedFate_45.jpg", light: 1.05 },
  { at: starts[7], src: "splash/Anivia_46.jpg", light: 1.0 },
];

// top strip: season chip + scene label (changes on the spoken word) + progress bar; no channel name
const LABELS: [number, string, string][] = [
  [0, "YENİ SEZON", D.blue], [WA(1, "şampiyon"), "HERKES DEMİR", IRON], [WA(2, "dereceli"), "DERECELİ HÜCUMU", D.red], [WA(3, "panik"), "ROZET / MMR", D.green],
  [WA(4, "kendi"), "EŞLEŞME", D.blue], [WA(5, "peki"), "SORULAR", D.purple], [WA(6, "youtube"), "UZUN VİDEO", D.red],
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
        <Img src={staticFile("rank/iron.png")} style={{ width: 64, height: 40, objectFit: "contain" }} />DERECELİ 2027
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
  [WA(0, "league"), "pop", 0.16], [WA(0, "demir"), "boom", 0.2],
  [WA(1, "şampiyon"), "pop", 0.18], [WA(1, "usta"), "pop", 0.18], [WA(1, "sen"), "vurgu", 0.2],
  [WA(2, "riot"), "pop", 0.18], [WA(2, "dereceli"), "vurgu", 0.22],
  [WA(3, "sıfırlanan"), "carpi", 0.16], [WA(3, "aynı"), "ding", 0.22],
  [WA(4, "demir"), "pop", 0.16], [WA(4, "eşleşip"), "tik", 0.18], [WA(4, "büyük"), "ding", 0.22],
  [WA(5, "ne"), "tik", 0.18], [WA(5, "ödülü"), "tik", 0.18], [WA(5, "nelere"), "tik", 0.18],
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
