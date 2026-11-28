// Sidecutterr Short · "TCL şampiyonu neden Worlds'e gidemiyor?" — uzun videoya (Türkiye–Worlds) yönlendiren Short 2.
// Görsel dil: uzun videonun "dedektif panosu" (mantar pano, iğneli kâğıt, damga, el yazısı), dikey için yeniden kuruldu.
// Kurallar: her öğe kendi kelimesinde (timeline.json, WA), y 1450 altı boş, kanal adı yok, maskot yok (kanal.json shorts.maskot false).
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, getStaticFiles, interpolate, staticFile, useCurrentFrame } from "remotion";
import { QAProbe } from "./QAProbe";
import { FPS, LANG, SHORT_FRAMES, lines } from "./data";
import { C, COND, Chip, Flag, Hand, Icon, IconName, Kinetic, LEnd, LS, SANS, Sheet, Stamp, TYPE, WA, clamp, easeOut, fadeIn, pulse, sp } from "./kit2";

const COVER_FILE = "img/kapak.jpg"; // kapak chatgpt.com'dan gelecek; dosya yoksa ilk sahne görünür

type B = React.FC<{ s: number }>;
const useR = (s: number) => (abs: number) => abs - s;

// ---------- 1 · Soru: TCL şampiyonu ≠ Worlds? ----------
const S1: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const champAt = r(WA(0, "şampiyon"));
  const wAt = r(WA(0, "worlds"));
  const goAt = r(WA(0, "gitmek"));
  const noAt = r(WA(0, "değil"));
  const arrow = interpolate(f, [goAt, goAt + 10], [0, 1], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill>
      <Sheet x={90} y={360} w={900} h={330} rot={-2} at={-3} from="left">
        <div style={{ position: "absolute", left: 60, top: 70, display: "flex", alignItems: "center", gap: 34, opacity: fadeIn(f, r(WA(0, "TCL")) - 2, 5) }}>
          <Flag id="turkey" w={190} />
          <div>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 150, color: C.ink, lineHeight: 0.9 }}>TCL</div>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, color: C.red, opacity: fadeIn(f, champAt, 6), translate: `0px ${(1 - sp(f, champAt)) * 30}px` }}>ŞAMPİYONU</div>
          </div>
        </div>
        <div style={{ position: "absolute", right: 50, top: 80, opacity: fadeIn(f, champAt, 6), scale: `${pulse(f, champAt, 0.18)}` }}><Icon n="trophy" size={170} color={C.goldDeep} /></div>
      </Sheet>
      {/* dashed road between them */}
      <svg width={60} height={200} style={{ position: "absolute", left: 510, top: 700 }}>
        <path d="M30 0 V170 M10 150 L30 185 L50 150" stroke={C.paper} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="22 14" strokeDashoffset={-f * 1.5}
          style={{ clipPath: `inset(0 0 ${(1 - arrow) * 100}% 0)` }} />
      </svg>
      <Sheet x={150} y={920} w={780} h={330} rot={2} at={wAt} color={C.ink} pin={C.gold}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
          <Icon n="trophy" size={160} color={C.gold} />
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 150, color: C.gold, lineHeight: 1 }}>WORLDS</div>
        </div>
      </Sheet>
      {/* "değil": not equal */}
      {f >= noAt && (
        <div style={{ position: "absolute", left: 740, top: 698, width: 180, height: 180, borderRadius: 90, background: C.red, display: "flex", alignItems: "center", justifyContent: "center",
          scale: `${interpolate(sp(f, noAt, 9, 240), [0, 1], [2.2, 1])}`, opacity: Math.min(1, sp(f, noAt, 9, 240) * 2), boxShadow: "0 16px 36px rgba(0,0,0,0.45)",
          fontFamily: SANS, fontWeight: 900, fontSize: 136, color: "#fff", lineHeight: 1 }}>≠</div>
      )}
      <Hand text="neden?" at={r(WA(0, "neden"))} size={110} color={C.paper} rot={-6} style={{ left: 120, top: 1290, textShadow: "0 6px 18px rgba(40,15,0,0.7)" }} />
    </AbsoluteFill>
  );
};

// ---------- 2 · Kasım 2022: Avrupa + Türkiye + çevresi → EMEA ----------
const S2: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const kasAt = r(WA(1, "kasım"));
  const yAt = r(WA(1, "2022"));
  const riotAt = r(WA(1, "riot"));
  const p2 = interpolate(f, [r(WA(1, "avrupa")) - 6, r(WA(1, "avrupa")) + 6], [0, 1], { ...clamp, easing: easeOut });
  const mergeAt = r(WA(1, "tek"));
  const m = interpolate(f, [mergeAt - 2, mergeAt + 14], [0, 1], { ...clamp, easing: easeOut });
  const emeaAt = r(WA(1, "emea"));
  const e = sp(f, emeaAt, 10, 200);
  const regions: { t: string; x: number; y: number; at: number; c: string; flag?: boolean }[] = [
    { t: "AVRUPA", x: 60, y: 660, at: r(WA(1, "avrupa")), c: C.blue },
    { t: "TÜRKİYE", x: 560, y: 660, at: r(WA(1, "türkiye")), c: C.red, flag: true },
    { t: "VE ÇEVRESİ", x: 310, y: 900, at: r(WA(1, "çevre")), c: "#6B4FA0" },
  ];
  return (
    <AbsoluteFill>
      {/* calendar + stamp; shrinks to the corner when the regions come */}
      <div style={{ position: "absolute", left: interpolate(p2, [0, 1], [290, 50]), top: interpolate(p2, [0, 1], [340, 310]), width: 500, height: 640, scale: `${interpolate(p2, [0, 1], [1, 0.48])}`, transformOrigin: "top left" }}>
        <Sheet x={0} y={0} w={500} h={470} rot={-2} at={kasAt} color="#fff">
          <div style={{ position: "absolute", left: 0, right: 0, top: 40, display: "flex", justifyContent: "center" }}><Icon n="calendar" size={190} /></div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 80, color: C.red }}>KASIM</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 310, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 130, color: C.ink, lineHeight: 1, opacity: fadeIn(f, yAt, 5), scale: `${pulse(f, yAt, 0.12)}` }}>2022</div>
        </Sheet>
        <Stamp text="RIOT'UN KARARI" at={riotAt} size={66} rot={-7} style={{ left: 20, top: 500 }} />
      </div>
      {/* the three regions merge into one */}
      {regions.map((g, i) => {
        const tx = interpolate(m, [0, 1], [g.x, 310]);
        const ty = interpolate(m, [0, 1], [g.y, 760]);
        const a = sp(f, g.at);
        return (
          <div key={i} style={{ position: "absolute", left: tx, top: ty, width: 460, height: 200, borderRadius: 18, background: g.c, opacity: f >= g.at ? Math.min(1, a * 2) * (1 - m) : 0,
            scale: `${interpolate(a, [0, 1], [0.6, 1])}`, rotate: `${[-2, 2, -1][i]}deg`, display: "flex", alignItems: "center", justifyContent: "center", gap: 18,
            fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: "#fff", boxShadow: "0 14px 30px rgba(0,0,0,0.35)" }}>
            {g.flag && <Flag id="turkey" w={90} />}{g.t}
          </div>
        );
      })}
      {/* merged block: chips first ("tek bölge"), EMEA on its word */}
      <div style={{ position: "absolute", left: 110, top: 640, width: 860, height: 440, borderRadius: 26, background: `linear-gradient(135deg, ${C.ink}, #34405a)`, border: `8px solid ${C.gold}`,
        opacity: m, scale: `${interpolate(m, [0, 1], [0.6, 1]) * pulse(f, emeaAt, 0.06)}`, boxShadow: "0 24px 60px rgba(0,0,0,0.45)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: f >= emeaAt ? 300 : 70, display: "flex", flexDirection: f >= emeaAt ? "row" : "column", alignItems: "center", gap: f >= emeaAt ? 12 : 22, justifyContent: "center" }}>
          {regions.map((g) => (
            <Chip key={g.t} bg={g.c} size={f >= emeaAt ? 34 : 56} style={{ opacity: f >= emeaAt && f < emeaAt + 3 ? 0 : 1 }}>{g.flag && <Flag id="turkey" w={f >= emeaAt ? 40 : 64} />}{g.t}</Chip>
          ))}
        </div>
        {f >= emeaAt && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 230, color: "#fff", letterSpacing: 8, lineHeight: 1,
            opacity: 1, scale: `${interpolate(e, [0, 1], [1.15, 1])}` }}>EMEA</div>
        )}
      </div>
      <Hand text="tek bölge" at={r(WA(1, "bölge"))} size={96} color={C.paper} rot={-4} style={{ left: 300, top: 1150, textShadow: "0 6px 18px rgba(40,15,0,0.7)" }} />
    </AbsoluteFill>
  );
};

// ---------- 3 · Eskiden bilet → şimdi davetiye (tek şekil dönüşür) ----------
const S3: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const oldAt = r(WA(2, "eskiden"));
  const champAt = r(WA(2, "şampiyon"));
  const dirAt = r(WA(2, "doğrudan"));
  const wAt = r(WA(2, "worlds"));
  const bAt = r(WA(2, "bilet"));
  const nowAt = r(WA(3, "şimdi"));
  const champ2At = r(WA(3, "şampiyon"));
  const noAt = r(WA(3, "değil"));
  const emeaAt = r(WA(3, "emea"));
  const mastAt = r(WA(3, "masters"));
  const davAt = r(WA(3, "davetiye"));
  const m = interpolate(f, [emeaAt - 4, emeaAt + 14], [0, 1], { ...clamp, easing: easeOut });
  const enter = sp(f, dirAt, 13, 140);
  const w = interpolate(m, [0, 1], [900, 780]);
  const h = interpolate(m, [0, 1], [380, 480]);
  const cross = interpolate(f, [noAt, noAt + 8], [0, 1], clamp) * (1 - m);
  return (
    <AbsoluteFill>
      <div style={{ opacity: 1 - fadeIn(f, nowAt, 6) }}><Hand text="eskiden" at={oldAt} size={110} color={C.paper} rot={-5} style={{ left: 90, top: 300, textShadow: "0 6px 18px rgba(40,15,0,0.7)" }} /></div>
      <Hand text="şimdi" at={nowAt} size={110} color={C.gold} rot={-5} style={{ left: 90, top: 300, textShadow: "0 6px 18px rgba(40,15,0,0.7)" }} />
      {/* league + champion */}
      <Sheet x={560} y={330} w={440} h={260} rot={2} at={0} pin={C.blue}>
        <div style={{ position: "absolute", left: 34, top: 56, display: "flex", alignItems: "center", gap: 20 }}>
          <Flag id="turkey" w={110} />
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 96, color: C.ink, lineHeight: 1 }}>TCL</div>
        </div>
        <div style={{ position: "absolute", left: 30, top: 170, opacity: fadeIn(f, champAt, 5), scale: `${Math.max(pulse(f, champAt, 0.15), pulse(f, champ2At, 0.15))}` }}>
          <Chip bg={C.goldDeep} size={42}><Icon n="trophy" size={46} color="#fff" />ŞAMPİYON</Chip>
        </div>
      </Sheet>
      <div style={{ position: "absolute", left: 90, top: 710, width: 900, height: 380, borderRadius: 22, border: `7px dashed ${C.paper}`, background: "rgba(30,15,5,0.25)", rotate: "-3deg",
        opacity: 0.8 * fadeIn(f, 2, 6) * (f >= dirAt + 4 ? 0 : 1), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 200, color: C.paper }}>?</div>
      {/* one shape: golden ticket → EMEA Masters invitation envelope */}
      {f >= dirAt && (
        <div style={{ position: "absolute", left: 540 - w / 2, top: 900 - h / 2, width: w, height: h, rotate: `${-3 + m * 5 + (1 - enter) * 25}deg`, translate: `0px ${(1 - enter) * 800}px`,
          background: m < 0.5 ? C.gold : C.paper, borderRadius: 22, filter: m < 0.5 ? `grayscale(${0.75 * fadeIn(f, nowAt, 8)}) brightness(${1 - 0.15 * fadeIn(f, nowAt, 8)})` : undefined, boxShadow: "0 24px 50px rgba(40,20,5,0.5)", overflow: "hidden", scale: `${pulse(f, emeaAt + 10, 0.06)}` }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - m * 2, display: "flex", alignItems: "center", paddingLeft: 50, gap: 34, background: `linear-gradient(120deg, ${C.gold}, #F3D488 60%, ${C.goldDeep})` }}>
            <Icon n="ticket" size={200} color={C.ink} />
            <div>
              <div style={{ fontFamily: TYPE, fontWeight: 700, fontSize: 46, color: C.ink }}>DOĞRUDAN</div>
              <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 130, color: C.ink, lineHeight: 0.95, opacity: fadeIn(f, wAt, 4) }}>WORLDS</div>
              <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 76, color: C.redDeep, opacity: fadeIn(f, bAt, 4) }}>BİLETİ</div>
            </div>
          </div>
          <div style={{ position: "absolute", inset: 0, opacity: Math.max(0, m * 2 - 1) }}>
            <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}><path d={`M0 0 L${w / 2} ${h * 0.46} L${w} 0`} fill="none" stroke={C.manilaDeep} strokeWidth={9} /></svg>
            <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.5, textAlign: "center" }}>
              <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 104, color: C.ink, lineHeight: 1 }}>EMEA <span style={{ opacity: fadeIn(f, mastAt, 4) }}>MASTERS</span></div>
              <div style={{ fontFamily: TYPE, fontWeight: 700, fontSize: 56, color: C.redDeep, opacity: fadeIn(f, davAt, 4) }}>DAVETİYESİ</div>
            </div>
          </div>
          {/* "bilet değil": red cross over the ticket */}
          <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: cross > 0 ? Math.max(0, 1 - m * 3) : 0 }}>
            <path d={`M40 40 L${w - 40} ${h - 40}`} stroke={C.red} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, cross * 2)} />
            <path d={`M${w - 40} 40 L40 ${h - 40}`} stroke={C.red} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, cross * 2 - 1)} />
          </svg>
        </div>
      )}
      {f >= dirAt && (
        <svg width={120} height={80} style={{ position: "absolute", left: 640, top: 580, opacity: fadeIn(f, dirAt, 6) }}>
          <path d="M90 6 C 70 30, 50 45, 45 70 M28 50 L45 74 L64 52" stroke={C.paper} strokeWidth={9} fill="none" strokeLinecap="round" />
        </svg>
      )}
      <Stamp text="DAVETİYE" at={davAt + 4} size={74} rot={-8} style={{ left: 560, top: 1210 }} />
    </AbsoluteFill>
  );
};

// ---------- 4 · Oradan Worlds'e çıkış yok ----------
const S4: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const wAt = r(WA(4, "worlds"));
  const exitAt = r(WA(4, "çıkış"));
  const yokAt = r(WA(4, "yok"));
  const road = interpolate(f, [wAt, wAt + 10], [0, 1], { ...clamp, easing: easeOut });
  const bar = sp(f, exitAt, 10, 220);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 110, top: 330, width: 860, height: 290, borderRadius: 10, border: `7px dashed ${C.paper}`, background: "rgba(30,15,5,0.25)", rotate: "-1.5deg",
        opacity: 0.8 * fadeIn(f, 2, 6) * (f >= wAt + 4 ? 0 : 1), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 180, color: C.paper }}>?</div>
      <Sheet x={110} y={330} w={860} h={290} rot={-1.5} at={wAt} from="up" color={C.ink} pin={C.gold}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
          <Icon n="trophy" size={150} color={C.gold} />
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 150, color: C.gold, lineHeight: 1 }}>WORLDS</div>
        </div>
      </Sheet>
      {/* road from the invitation up to Worlds */}
      <svg width={80} height={420} style={{ position: "absolute", left: 500, top: 630 }}>
        <path d="M40 420 V0" stroke={C.paper} strokeWidth={12} strokeDasharray="30 20" fill="none" strokeLinecap="round" style={{ clipPath: `inset(${(1 - road) * 100}% 0 0 0)` }} />
      </svg>
      {/* barrier */}
      {f >= exitAt && (
        <div style={{ position: "absolute", left: 140, top: 790, width: 800, height: 64, borderRadius: 12, scale: `${bar} 1`, rotate: "-4deg",
          background: `repeating-linear-gradient(135deg, ${C.red} 0 46px, #fff 46px 92px)`, boxShadow: "0 10px 24px rgba(0,0,0,0.45)", border: "5px solid #fff" }} />
      )}
      <Stamp text={<>ÇIKIŞ <span style={{ opacity: f >= yokAt ? 1 : 0 }}>YOK</span></>} at={exitAt + 2} size={84} rot={-6} style={{ left: 575, top: 880, background: C.paper, mixBlendMode: "normal" }} />
      {/* the invitation, already known from the previous line */}
      <Sheet x={190} y={1060} w={700} h={330} rot={2} at={4} color={C.paper} pin={C.red}>
        <svg width={700} height={330} style={{ position: "absolute", inset: 0 }}><path d="M0 0 L350 150 L700 0" fill="none" stroke={C.manilaDeep} strokeWidth={8} /></svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 84, color: C.ink, lineHeight: 1 }}>EMEA MASTERS</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 256, textAlign: "center", fontFamily: TYPE, fontWeight: 700, fontSize: 44, color: C.redDeep }}>DAVETİYESİ</div>
      </Sheet>
    </AbsoluteFill>
  );
};

// ---------- 5 · Tek suçlu bu değil: para, izleyici, oyuncu göçü ----------
const CARDS: { name: string; icon: IconName; x: number; y: number; rot: number }[] = [
  { name: "EMEA KARARI", icon: "envelope", x: 60, y: 400, rot: -2.5 },
  { name: "PARA", icon: "coin", x: 570, y: 420, rot: 2 },
  { name: "İZLEYİCİ", icon: "eye", x: 70, y: 880, rot: 1.5 },
  { name: "OYUNCU GÖÇÜ", icon: "plane", x: 570, y: 870, rot: -2 },
];
const CW = 450;
const CH = 400;
const S5: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const sucAt = r(WA(5, "suçlu"));
  const at = [0, r(WA(6, "para")), r(WA(6, "izleyici")), r(WA(6, "göç"))];
  const longAt = r(WA(6, "YouTube"));
  const tickAt = r(WA(6, "tek"));
  const str = interpolate(f, [longAt, longAt + 14], [0, 1], { ...clamp, easing: easeOut });
  const cx = 540;
  const cy = 850;
  return (
    <AbsoluteFill>
      {/* placeholders for the other suspects ("bu değil") */}
      {CARDS.slice(1).map((c, i) => (
        <div key={`ph${i}`} style={{ position: "absolute", left: c.x, top: c.y, width: CW, height: CH, borderRadius: 10, border: `7px dashed ${C.paper}`, rotate: `${c.rot}deg`,
          opacity: fadeIn(f, 2 + i * 3, 6) * (f >= at[i + 1] + 6 ? 0 : 0.8), background: "rgba(30,15,5,0.25)", display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 200, color: C.paper }}>?</div>
      ))}
      {/* red strings to the centre pin on "uzun videoda" */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: str > 0 ? 1 : 0 }}>
        {CARDS.map((c, i) => {
          const px = c.x + CW / 2;
          const py = c.y + 16;
          const ex = px + (cx - px) * str;
          const ey = py + (cy - py) * str;
          return <path key={i} d={`M${px} ${py} Q ${(px + ex) / 2} ${(py + ey) / 2 + 50} ${ex} ${ey}`} stroke={C.string} strokeWidth={6} fill="none" />;
        })}
      </svg>
      {CARDS.map((c, i) => (
        <Sheet key={c.name} x={c.x} y={c.y} w={CW} h={CH} rot={c.rot} at={at[i]} from={i % 2 ? "right" : "left"}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 50, display: "flex", justifyContent: "center" }}><Icon n={c.icon} size={200} color={i === 0 ? C.redDeep : C.ink} /></div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 262, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: c.name.length > 9 ? 62 : 80, color: C.ink, lineHeight: 1 }}>{c.name}</div>
          {i === 0 && <Stamp text="ŞÜPHELİ" at={sucAt} size={36} rot={-4} style={{ left: 150, top: 336 }} />}
          {/* "tek tek": a tick on every card */}
          {f >= tickAt + i * 4 && (
            <svg width={110} height={110} style={{ position: "absolute", right: 14, top: 14 }}>
              <circle cx={55} cy={55} r={48} fill={C.green} opacity={0.95} />
              <path d="M30 57 L48 75 L82 36" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - interpolate(f, [tickAt + i * 4, tickAt + i * 4 + 7], [0, 1], clamp)} />
            </svg>
          )}
        </Sheet>
      ))}
      {/* centre pin + "uzun videoda" note */}
      {str > 0 && (
        <div style={{ position: "absolute", left: cx - 22, top: cy - 22, width: 44, height: 44, borderRadius: 22, opacity: str, background: `radial-gradient(circle at 35% 30%, #fff8 0 18%, ${C.red} 40%, #0006 100%)`, boxShadow: "3px 6px 6px rgba(0,0,0,0.35)" }} />
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1310, display: "flex", justifyContent: "center", opacity: fadeIn(f, longAt, 6), translate: `0px ${(1 - sp(f, longAt)) * 40}px` }}>
        <Chip bg={C.ink} size={58}>HEPSİ YOUTUBE'DA</Chip>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 6 · Tamamı uzun videoda, takip et ----------
const S6: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const tamAt = r(WA(7, "tamamı"));
  const uzAt = r(WA(7, "YouTube"));
  const vidAt = r(WA(7, "kanalımda"));
  const takAt = r(WA(7, "takip"));
  const bell = f >= takAt ? Math.sin((f - takAt) / 2) * 14 * Math.max(0, 1 - (f - takAt) / 30) : 0;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 40, right: 40, top: 300, display: "flex", justifyContent: "center" }}>
        <Kinetic size={150} color={C.paper} center words={[{ t: "TAMAMI", at: tamAt }, { t: "YOUTUBE", at: uzAt, hi: true, c: C.red }, { t: "KANALIMDA", at: vidAt, hi: true, c: C.red }]} style={{ textShadow: "0 8px 24px rgba(40,15,0,0.6)" }} />
      </div>
      {/* the long video's own thumbnail, pinned like a photo */}
      <Sheet x={70} y={690} w={940} h={580} rot={-2} at={0} color="#fff">
        <Img src={staticFile("img/uzun_kapak.jpg")} style={{ position: "absolute", left: 24, top: 40, width: 892, height: 502, objectFit: "cover", borderRadius: 4 }} />
        <div style={{ position: "absolute", left: 700 - 70, top: 330 - 50, width: 140, height: 100, borderRadius: 26, background: C.red, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 20px rgba(0,0,0,0.5)", scale: `${pulse(f, vidAt + 2, 0.18)}` }}>
          <svg width={50} height={56}><path d="M4 2 L48 28 L4 54 Z" fill="#fff" /></svg>
        </div>
      </Sheet>
      {f >= takAt && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1300, display: "flex", justifyContent: "center", scale: `${interpolate(sp(f, takAt, 9, 240), [0, 1], [1.8, 1])}`, opacity: Math.min(1, sp(f, takAt, 9, 240) * 2) }}>
          <Chip bg={C.red} size={66}><span style={{ display: "inline-block", rotate: `${bell}deg` }}><Icon n="bell" size={70} color="#fff" /></span>TAKİP ET</Chip>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- scene timeline ----------
const BEATS: { line: number; C: B }[] = [{ line: 0, C: S1 }, { line: 1, C: S2 }, { line: 2, C: S3 }, { line: 4, C: S4 }, { line: 5, C: S5 }, { line: 7, C: S6 }];
const LEAD = 6;
const OUT = 6;
// S3 starts a little after "Eskiden" so the EMEA reveal (last word of line 1) stays on screen
const starts = BEATS.map((b, i) => (i === 0 ? 0 : Math.max(LS(b.line) - LEAD, LEnd(b.line - 1) + 1)));

const BeatWrap: React.FC<{ len: number; i: number; children: React.ReactNode }> = ({ len, i, children }) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [len - 2, len + OUT - 2], [0, 1], clamp);
  const dir = i % 2 ? 1 : -1;
  return (
    <AbsoluteFill style={{ opacity: 1 - out, translate: `${out * dir * 360}px ${out * -80}px`, rotate: `${out * dir * 5}deg`, scale: `${1 - out * 0.06}` }}>{children}</AbsoluteFill>
  );
};

// cork board (vertical), slow drift, lamp light; bottom stays plain (YouTube UI)
const Board: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#A87A4E" }}>
      <Img src={staticFile("doku/mantar.jpg")} style={{ position: "absolute", left: -160, top: -80, width: 1400, height: 2080, objectFit: "cover",
        translate: `${Math.sin(f / 200) * 40}px ${Math.cos(f / 260) * 30}px`, scale: `${1.04 + Math.sin(f / 380) * 0.02}` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(255,226,170,0.22) 0%, rgba(0,0,0,0) 45%, rgba(40,18,4,0.55) 100%)" }} />
      <AbsoluteFill style={{ background: `linear-gradient(170deg, rgba(255,240,200,0) ${25 + Math.sin(f / 150) * 20}%, rgba(255,240,200,0.10) ${40 + Math.sin(f / 150) * 20}%, rgba(255,240,200,0) ${55 + Math.sin(f / 150) * 20}%)` }} />
    </AbsoluteFill>
  );
};

// top file tab + scene label (label changes on the spoken word) + progress bar
const LABELS: [number, string][] = [
  [WA(0, "TCL"), "SORU"], [WA(1, "2022"), "KASIM 2022"], [WA(2, "eskiden"), "ESKİDEN"], [WA(3, "şimdi"), "ŞİMDİ"],
  [WA(4, "worlds"), "WORLDS YOLU"], [WA(5, "ama"), "ŞÜPHELİLER"], [WA(7, "tamamı"), "YOUTUBE"],
];
const TopBar: React.FC = () => {
  const f = useCurrentFrame();
  const show = sp(f, -12, 14, 150);
  let k = 0;
  while (k + 1 < LABELS.length && f >= LABELS[k + 1][0]) k++;
  const s = sp(f, LABELS[k][0], 14, 160);
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: 205, height: 70, opacity: Math.min(1, show * 2), translate: `0px ${(1 - show) * -60}px` }}>
      <div style={{ position: "absolute", left: 0, top: 0, padding: "8px 20px", background: C.manila, borderRadius: "12px 12px 4px 4px", fontFamily: TYPE, fontWeight: 700, fontSize: 34, color: C.ink, boxShadow: "0 4px 10px rgba(0,0,0,0.3)", display: "flex", alignItems: "center", gap: 12 }}>
        <Flag id="turkey" w={44} style={{ boxShadow: "none" }} />DOSYA · TCL
      </div>
      <div style={{ position: "absolute", right: 0, top: 0, padding: "6px 20px", borderRadius: 10, background: C.red, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 40, letterSpacing: 1,
        opacity: Math.min(1, s * 1.6), translate: `0px ${(1 - s) * -24}px`, boxShadow: "0 4px 10px rgba(0,0,0,0.3)" }}>{LABELS[k][1]}</div>
      <div data-qa-ignore style={{ position: "absolute", left: 0, right: 0, top: 78, height: 7, borderRadius: 4, background: "rgba(255,240,210,0.35)" }}>
        <div style={{ width: `${(f / SHORT_FRAMES) * 100}%`, height: "100%", borderRadius: 4, background: C.paper }} />
      </div>
    </div>
  );
};

// ---------- sound ----------
// music: kanal.json recete.muzik (talking 0.06, between 0.11, soft in/out); public/muzik.mp3 = chatgpt_1 (60 sn)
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
  [WA(0, "TCL"), "pop", 0.18], [WA(0, "worlds"), "pop", 0.18], [WA(0, "değil"), "vurgu", 0.2],
  [WA(1, "kasım"), "pop", 0.18], [WA(1, "riot"), "vurgu", 0.18], [WA(1, "emea"), "vurgu", 0.22],
  [WA(2, "doğrudan"), "pop", 0.18], [WA(3, "değil"), "carpi", 0.16], [WA(3, "davetiye"), "ding", 0.18],
  [WA(4, "çıkış"), "vurgu", 0.22], [WA(5, "suçlu"), "vurgu", 0.18],
  [WA(6, "para"), "pop", 0.16], [WA(6, "izleyici"), "pop", 0.16], [WA(6, "göç"), "pop", 0.16], [WA(6, "tek"), "tik", 0.18],
  [WA(7, "takip"), "ding", 0.22],
];
const sfxList = () => SFX.map(([at, n, v]) => [at, n, talkingAt(at) ? v * TALK_MUL : v] as [number, string, number]);

export const Short: React.FC = () => {
  const hasCover = getStaticFiles().some((x) => x.name === COVER_FILE);
  return (
    <AbsoluteFill lang={LANG} style={{ backgroundColor: "#A87A4E", fontFamily: SANS }}>
      <Board />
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
      <Audio src={staticFile("voice.mp3")} />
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
