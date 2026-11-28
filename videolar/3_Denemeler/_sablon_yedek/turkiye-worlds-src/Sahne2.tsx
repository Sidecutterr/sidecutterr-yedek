// 3. şüpheli (izleyici), 4. şüpheli (göç), karşılaştırma, hüküm, pratik yol, 2027 umudu, kapanış.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, COND, Chip, Count, Flag, HAND, Hand, Icon, IconName, Kinetic, LS, Logo, Mascot, Role, SANS, Sheet, Stamp, TYPE, Typewriter, WA, clamp, easeOut, fadeIn, pulse, sp } from "./kit2";
import { SUSPECTS } from "./Sahne1";

type B = React.FC<{ s: number }>;
const useR = (s: number) => (abs: number) => abs - s;
const big = (size: number, color = C.ink): React.CSSProperties => ({ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1 });

// ---------- B18 · İzleyici zirveleri ----------
const PTS = [
  { y: 2022, v: 89159, at: (r: (n: number) => number) => r(LS(55)) + 4 },
  { y: 2023, v: 23928, at: (r: (n: number) => number) => r(WA(57, "24")) },
  { y: 2024, v: 20850, at: (r: (n: number) => number) => r(LS(59)) - 6 },
  { y: 2025, v: 48167, at: (r: (n: number) => number) => r(WA(59, "48")) },
  { y: 2026, v: 25652, at: (r: (n: number) => number) => r(WA(59, "26")) },
];
export const B18: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const X0 = 260, W = 1100, Y0 = 820, H = 560;
  const px = (i: number) => X0 + (i / 4) * W;
  const py = (v: number) => Y0 - (v / 100000) * H;
  const ats = PTS.map((p) => p.at(r));
  const tickAt = r(LS(56));
  const crowdAt = r(LS(58));
  // path drawn segment by segment
  let d = "";
  PTS.forEach((p, i) => {
    if (f < ats[i]) return;
    const prog = i === 0 ? 1 : interpolate(f, [ats[i], ats[i] + 14], [0, 1], clamp);
    const x = px(i - 1) + (px(i) - px(i - 1)) * prog;
    const y = i === 0 ? py(p.v) : py(PTS[i - 1].v) + (py(p.v) - py(PTS[i - 1].v)) * prog;
    d += i === 0 ? `M${px(0)} ${py(p.v)}` : ` L${x} ${y}`;
  });
  return (
    <AbsoluteFill>
      <Sheet x={80} y={90} w={1760} h={930} rot={-0.4} at={0}>
        <div style={{ position: "absolute", left: 60, top: 36 }}><Typewriter text="TCL · AYNI ANDA EN ÇOK İZLEYEN (YAZ SEZONU)" at={4} cps={40} style={{ fontSize: 40 }} /></div>
        <svg width={1760} height={930} style={{ position: "absolute", left: 0, top: 0 }}>
          {[0, 25000, 50000, 75000, 100000].map((g) => (
            <g key={g}>
              <line x1={X0 - 30} x2={X0 + W + 30} y1={py(g)} y2={py(g)} stroke="rgba(27,36,51,0.15)" strokeWidth={2} />
              <text x={X0 - 50} y={py(g) + 10} textAnchor="end" fontFamily={COND} fontStyle="italic" fontWeight={800} fontSize={30} fill={C.muted}>{g === 0 ? "0" : `${g / 1000} bin`}</text>
            </g>
          ))}
          <path d={d} fill="none" stroke={C.red} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          {PTS.map((p, i) => (f >= ats[i] ? null : <circle key={`g${p.y}`} cx={px(i)} cy={Y0 - 0.5 * H} r={22} fill="none" stroke={C.muted} strokeWidth={4} strokeDasharray="6 6" opacity={fadeIn(f, r(LS(54)) + 6 + i * 4) * 0.7} />))}
          {PTS.map((p, i) => (f >= ats[i] ? <circle key={p.y} cx={px(i)} cy={py(p.v)} r={18 * pulse(f, ats[i] + (i ? 14 : 0), 0.5)} fill={C.ink} stroke="#fff" strokeWidth={6} /> : null))}
        </svg>
        {PTS.map((p, i) => (
          <div key={p.y}>
            <div style={{ position: "absolute", left: px(i) - 70, top: Y0 + 26, width: 140, textAlign: "center", ...big(44) }}>{p.y}</div>
            {f >= ats[i] && (
              <div style={{ position: "absolute", left: i === 0 ? px(i) + 26 : px(i) - 110, top: i > 0 && p.v < PTS[i - 1].v ? py(p.v) + 30 : py(p.v) - 86, width: 220, textAlign: i === 0 ? "left" : "center", ...big(54, i === 0 ? C.ink : C.redDeep), opacity: fadeIn(f, ats[i] + 8) }}>
                <Count from={i ? PTS[i - 1].v : 0} to={p.v} at={ats[i] + 2} len={16} />
              </div>
            )}
          </div>
        ))}
        {/* Worlds ticket over 2022 */}
        <div style={{ position: "absolute", left: px(0) + 260, top: py(PTS[0].v) - 70, opacity: fadeIn(f, tickAt), rotate: "-6deg", display: "flex", alignItems: "center", gap: 6 }}>
          <Icon n="ticket" size={90} color={C.goldDeep} /><div style={{ fontFamily: HAND, fontSize: 36, color: C.goldDeep }}>Worlds bileti vardı</div>
        </div>
        {/* 3/4 gone */}
        <div style={{ position: "absolute", left: 1420, top: 260, width: 300, opacity: fadeIn(f, crowdAt) }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {[0, 1, 2, 3].map((k) => (
              <div key={k} style={{ opacity: k < 3 ? interpolate(f, [crowdAt + 10 + k * 4, crowdAt + 22 + k * 4], [1, 0.12], clamp) : 1 }}>
                <Icon n="people" size={130} color={k < 3 ? C.muted : C.ink} />
              </div>
            ))}
          </div>
          <div style={{ ...big(56, C.red), textAlign: "center", marginTop: 10, opacity: fadeIn(f, r(WA(58, "dörtte"))) }}>~ ¾ GİTTİ</div>
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};

// ---------- B19 · İzleyici → sponsor → para ----------
export const B19: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const flowAt = r(LS(61));
  const nodes: { t: string; n: IconName; x: number }[] = [
    { t: "İZLEYİCİ", n: "people", x: 230 },
    { t: "SPONSOR", n: "briefcase", x: 810 },
    { t: "TAKIMA PARA", n: "coin", x: 1390 },
  ];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 110, display: "flex", justifyContent: "center" }}>
        <Kinetic size={92} color={C.paper} center words={[{ t: "İZLEYİCİ", at: 2 }, { t: "NEDEN", at: 7 }, { t: "ÖNEMLİ?", at: 12, hi: true }]} />
      </div>
      {nodes.map((n, i) => (
        <Sheet key={n.t} x={n.x - 30} y={330} w={360} h={400} rot={[-2, 1, -1][i]} at={flowAt + i * 10 - (i === 0 ? 14 : 0)} color="#fff">
          <div style={{ position: "absolute", left: 70, top: 50 }}><Icon n={n.n} size={220} color={i === 2 ? C.goldDeep : C.ink} /></div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", ...big(50) }}>{n.t}</div>
        </Sheet>
      ))}
      {[0, 1].map((k) => {
        const at = flowAt + 10 + k * 10;
        return (
          <svg key={k} width={300} height={60} style={{ position: "absolute", left: 540 + k * 580, top: 500, opacity: fadeIn(f, at) }}>
            <path d="M10 30 H260 M232 8 L268 30 L232 52" stroke={C.paper} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={340} strokeDashoffset={340 * (1 - interpolate(f, [at, at + 12], [0, 1], clamp))} />
          </svg>
        );
      })}
      <Hand text="sponsor, izleyiciye para verir" at={flowAt + 20} size={64} color={C.paper} style={{ left: 560, top: 830 }} rot={-2} />
      {/* coins travelling */}
      {f > flowAt + 24 && Array.from({ length: 4 }).map((_, k) => {
        const t = ((f - flowAt - 24 + k * 14) % 56) / 56;
        const gx = (k % 2 ? 1150 : 570) + t * 160;
        return <div key={k} data-qa-ignore style={{ position: "absolute", left: gx, top: 440 - Math.sin(t * Math.PI) * 50, opacity: interpolate(t, [0, 0.15, 0.85, 1], [0, 1, 1, 0]), width: 50, height: 50, borderRadius: 25, background: C.gold, border: "4px solid #fff", boxShadow: "0 4px 10px rgba(0,0,0,0.3)" }} />;
      })}
    </AbsoluteFill>
  );
};

// ---------- B20 · Closer'ın sözü + terazi ----------
export const B20: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const scaleAt = r(LS(65));
  const tipAt = r(WA(65, "değerli"));
  const tip = interpolate(f, [tipAt - 6, tipAt + 20], [0, 14], { ...clamp, easing: easeOut });
  const toSide = interpolate(f, [scaleAt - 10, scaleAt + 10], [0, 1], { ...clamp, easing: easeOut });
  const ecoAt = r(LS(66));
  const noteAt = r(LS(67));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, translate: `0px ${-toSide * 40}px`, scale: `${1 - toSide * 0.42}`, transformOrigin: "50% 8%" }}>
        <Sheet x={180} y={150} w={1560} h={640} rot={-1} at={0}>
          <div style={{ position: "absolute", left: 50, top: 50, width: 300, height: 300, borderRadius: 12, background: "linear-gradient(160deg, #1d2230, #3a4256)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
            <Role r="jungle" size={140} />
            <Flag id="turkey" w={110} />
          </div>
          <div style={{ position: "absolute", left: 50, top: 380, width: 300, textAlign: "center", ...big(78) }}>CLOSER</div>
          <div style={{ position: "absolute", left: 50, top: 470, width: 300, textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 26, color: C.muted }}>kendi kanalında</div>
          <div style={{ position: "absolute", left: 400, top: 40, fontFamily: HAND, fontSize: 160, color: C.red, opacity: 0.8 }}>“</div>
          <div style={{ position: "absolute", left: 470, top: 70, right: 70 }}>
            <Typewriter text="Soru: Neden Türkiye olarak Worlds'e gidemiyoruz?" at={r(LS(62)) + 10} cps={36} caret={false} style={{ fontSize: 34, color: C.muted }} />
          </div>
          <div style={{ position: "absolute", left: 470, top: 160, right: 70 }}>
            <Typewriter text="İzlenmelerimiz düşük. Türk izleyici firmalara para kazandırmıyor." at={r(LS(64))} cps={30} style={{ fontSize: 58, lineHeight: 1.18 }} />
          </div>
        </Sheet>
      </div>
      {/* balance scale */}
      <div style={{ position: "absolute", left: 410, top: 440, width: 1100, height: 640, opacity: toSide }}>
        <svg width={1100} height={700} style={{ position: "absolute", inset: 0 }}>
          <path d="M550 600 L550 160 M450 600 H650" stroke={C.paper} strokeWidth={18} strokeLinecap="round" />
          <g transform={`rotate(${tip} 550 160)`}>
            <line x1={150} y1={160} x2={950} y2={160} stroke={C.paper} strokeWidth={16} strokeLinecap="round" />
            <circle cx={550} cy={160} r={22} fill={C.gold} />
          </g>
        </svg>
        {[{ side: -1, t: "TÜRK YAYINCI", v: "15.000", flag: true, at: r(WA(65, "15")) }, { side: 1, t: "İNGİLİZ / ABD YAYINCI", v: "3.000", flag: false, at: r(WA(65, "3")) }].map((p) => {
          const ax = 550 + p.side * 400;
          const ay = 160 + Math.sin((tip * Math.PI) / 180) * 400 * p.side;
          return (
            <div key={p.side} style={{ position: "absolute", left: ax - 200, top: ay }}>
              <svg width={400} height={110} style={{ position: "absolute", left: 0, top: 0 }}><path d="M200 0 L40 100 M200 0 L360 100" stroke={C.paper} strokeWidth={5} /></svg>
              <div style={{ position: "absolute", left: 0, top: 100, width: 400, height: 210, borderRadius: "0 0 200px 200px", background: p.side > 0 ? C.gold : C.paper, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 26px rgba(40,20,5,0.45)" }}>
                <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 26, color: C.ink, display: "flex", alignItems: "center", gap: 8 }}>{p.flag && <Flag id="turkey" w={40} />}{p.t}</div>
                <div style={{ ...big(76), opacity: fadeIn(f, p.at), scale: `${pulse(f, p.at, 0.2)}` }}>{p.v}</div>
                <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 24, color: C.ink }}>izleyici</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 1210, top: 1012, width: 300, padding: "6px 10px", whiteSpace: "nowrap", borderRadius: 10, background: C.red, textAlign: "center", ...big(40, "#fff"), lineHeight: 1.1, opacity: fadeIn(f, tipAt + 6), translate: `0px ${(1 - sp(f, tipAt + 6)) * 40}px` }}>DAHA DEĞERLİ</div>
      <Stamp text="EKONOMİK GÜÇ" at={ecoAt} size={60} rot={-8} style={{ left: 70, top: 230 }} />
      <div style={{ position: "absolute", left: 70, top: 985, width: 700, opacity: fadeIn(f, noteAt) }}>
        <Chip bg={C.paper} color={C.ink} size={30}>CLOSER'IN GÖRÜŞÜ · RESMÎ AÇIKLAMA DEĞİL</Chip>
      </div>
    </AbsoluteFill>
  );
};

// ---------- B21 · Bence ipucu: döviz ----------
export const B21: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const at = r(LS(69));
  const shrink = interpolate(f, [at + 10, at + 60], [1, 0.45], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill>
      <Hand text="bence önemli bir ipucu" at={10} size={80} color={C.paper} style={{ left: 520, top: 110 }} />
      <div style={{ position: "absolute", left: 420, top: 330, width: 420, height: 420, display: "flex", alignItems: "center", justifyContent: "center", opacity: fadeIn(f, 3) }}>
        <div style={{ width: 400 * shrink, height: 400 * shrink, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, #fff6, ${C.red} 45%, ${C.redDeep})`, border: "10px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...big(220 * shrink, "#fff"), boxShadow: "0 16px 30px rgba(0,0,0,0.35)" }}>₺</div>
      </div>
      <div style={{ position: "absolute", left: 1080, top: 330, width: 420, height: 420, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, #fff8, ${C.gold} 45%, ${C.goldDeep})`, border: "10px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...big(220, "#fff"), boxShadow: "0 16px 30px rgba(0,0,0,0.35)",
        opacity: fadeIn(f, at), scale: `${sp(f, at, 12, 150)}` }}>€</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center", gap: 30, opacity: fadeIn(f, at + 20) }}>
        <Chip size={46} bg={C.ink}>DÖVİZ ↑</Chip>
        <Chip size={46} bg={C.red}>İZLEYİCİ BAŞINA REKLAM PARASI ↓</Chip>
      </div>
    </AbsoluteFill>
  );
};

// ---------- B23 · Türk takımı yok, Türk oyuncu her yerde ----------
const PLAYERS: { n: string; r: "top" | "jungle" | "middle" | "bottom" | "utility"; team: string; line: number; word: string }[] = [
  { n: "BROKENBLADE", r: "top", team: "g2", line: 73, word: "BrokenBlade" },
  { n: "RHILECH", r: "jungle", team: "navi", line: 74, word: "Rhilech" },
  { n: "PARUS", r: "utility", team: "navi", line: 74, word: "Parus" },
  { n: "FLESHY", r: "utility", team: "vitality", line: 75, word: "Fleshy" },
];
export const B23: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const everyAt = r(LS(72));
  const rolesAt = r(LS(76));
  const toRoles = interpolate(f, [rolesAt - 6, rolesAt + 12], [0, 1], { ...clamp, easing: easeOut });
  return (
    <AbsoluteFill>
      {(() => {
        const firstCard = r(WA(73, "BrokenBlade"));
        const o = fadeIn(f, 2) * interpolate(f, [firstCard - 8, firstCard + 2], [1, 0], clamp);
        const pAt = r(WA(72, "oyuncu"));
        return (
          <div style={{ opacity: o }}>
            <Hand text="bir çelişki" at={6} size={80} color={C.paper} style={{ left: 760, top: 150 }} />
            <Sheet x={180} y={300} w={720} h={560} rot={-2} at={4}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 50, textAlign: "center", ...big(64) }}>TÜRK TAKIMI</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", ...big(300, C.red), opacity: fadeIn(f, r(WA(72, "yok")) - 2, 6) }}>0</div>
            </Sheet>
            <Sheet x={1020} y={300} w={720} h={560} rot={2} at={pAt - 4} pin={C.green}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 50, textAlign: "center", ...big(64) }}>TÜRK OYUNCU</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", justifyContent: "center", gap: 20 }}>
                {[0, 1, 2, 3].map((k) => <div key={k} style={{ scale: `${sp(f, pAt + 4 + k * 4)}` }}><Icon n="people" size={140} color={C.green} /></div>)}
              </div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", ...big(80, C.green), opacity: fadeIn(f, pAt + 16) }}>HER YERDE</div>
            </Sheet>
          </div>
        );
      })()}
      <div style={{ position: "absolute", left: 120, top: 90, display: "flex", gap: 40, alignItems: "center", opacity: fadeIn(f, r(WA(73, "BrokenBlade")) - 2) }}>
        <Chip bg={C.ink} size={56}>TÜRK TAKIMI: 0</Chip>
        <Chip bg={C.red} size={56}>TÜRK OYUNCU: HER YERDE</Chip>
      </div>
      <div style={{ opacity: 1 - toRoles, translate: `0px ${-toRoles * 60}px` }}>
        {PLAYERS.map((p, i) => {
          const at = r(WA(p.line, p.word)) + (p.n === "PARUS" ? 4 : 0);
          return (
            <Sheet key={p.n} x={110 + i * 435} y={240} w={400} h={560} rot={[-2, 1.5, -1, 2][i]} at={Math.max(at, everyAt)} color="#fff">
              <div style={{ position: "absolute", left: 24, top: 40, right: 24, height: 280, background: p.team === "vitality" ? "linear-gradient(160deg, #FFE45C, #F2C230)" : "linear-gradient(160deg, #1d2230, #3a4256)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Logo id={p.team} size={210} />
              </div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 340, textAlign: "center", ...big(54) }}>{p.n}</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 420, display: "flex", justifyContent: "center", gap: 18, alignItems: "center" }}>
                <Role r={p.r} size={74} />
                <Flag id="turkey" w={90} />
              </div>
            </Sheet>
          );
        })}
      </div>
      {/* 4 of 5 roles */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", alignItems: "center", gap: 60, opacity: toRoles }}>
        <Flag id="turkey" w={260} wave />
        <div style={{ ...big(330, C.paper), textShadow: "0 10px 30px rgba(40,15,0,0.6)" }}><Count from={0} to={4} at={rolesAt + 8} len={14} /><span style={{ fontSize: 200, color: C.gold }}> / 5</span></div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", ...big(64, C.paper), opacity: fadeIn(f, rolesAt + 20), textShadow: "0 6px 18px rgba(40,15,0,0.6)" }}>MİLLİ TAKIMDA 5 ROLÜN 4'ÜNE</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 790, textAlign: "center", ...big(64, C.gold), opacity: fadeIn(f, rolesAt + 26), textShadow: "0 6px 18px rgba(40,15,0,0.6)" }}>LEC'DE OYNAYAN BİR TÜRK</div>
    </AbsoluteFill>
  );
};

// ---------- B24 · Yetenek kalmıyor: göç yolu ve vize duvarı ----------
export const B24: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const routeAt = r(LS(79));
  const wallAt = r(WA(79, "vize"));
  const calAt = r(LS(80));
  const rhAt = r(LS(81));
  const newsAt = r(LS(82));
  const p = interpolate(f, [routeAt + 6, wallAt], [0, 0.48], clamp);
  const bx = (t: number) => (1 - t) * (1 - t) * 260 + 2 * (1 - t) * t * 960 + t * t * 1660;
  const by = (t: number) => (1 - t) * (1 - t) * 560 + 2 * (1 - t) * t * 220 + t * t * 560;
  const late = f >= calAt;
  const k1 = interpolate(f, [r(LS(77)), r(LS(77)) + 10], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 90, display: "flex", justifyContent: "center", gap: 30, opacity: k1 * interpolate(f, [routeAt - 4, routeAt + 6], [1, 0], clamp) }}>
        <Kinetic size={104} color={C.paper} center words={[{ t: "YETENEK", at: r(LS(77)) }, { t: "BİTMEDİ", at: r(LS(77)) + 6, hi: true, c: C.green }]} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center", opacity: fadeIn(f, r(LS(78))) * interpolate(f, [routeAt - 4, routeAt + 6], [1, 0], clamp) }}>
        <Kinetic size={104} color={C.paper} center words={[{ t: "TÜRKİYE'DE", at: r(LS(78)) }, { t: "KALMIYOR", at: r(LS(78)) + 6, hi: true }]} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 440, display: "flex", justifyContent: "center", gap: 24, opacity: fadeIn(f, 8) * interpolate(f, [routeAt - 4, routeAt + 6], [1, 0], clamp) }}>
        {[{ n: "BROKENBLADE", t: "g2" }, { n: "RHILECH", t: "navi" }, { n: "PARUS", t: "navi" }, { n: "FLESHY", t: "vitality" }].map((p, i) => (
          <div key={p.n} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 22px", borderRadius: 12, background: C.paper, boxShadow: "0 10px 24px rgba(40,20,5,0.4)", translate: `0px ${(1 - sp(f, 8 + i * 4)) * 50}px` }}>
            <Flag id="turkey" w={60} /><div style={{ ...big(44) }}>{p.n}</div>
          </div>
        ))}
      </div>
      <div style={{ opacity: fadeIn(f, routeAt), translate: `0px ${late ? -interpolate(f, [calAt, calAt + 14], [0, 120], clamp) : 0}px` }}>
        <svg width={1920} height={800} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M260 560 Q960 220 1660 560" fill="none" stroke={C.paper} strokeWidth={8} strokeDasharray="20 16" />
        </svg>
        {[{ x: 260, t: "İSTANBUL", tr: true }, { x: 1660, t: "AVRUPA · LEC" }].map((pin) => (
          <div key={pin.t} style={{ position: "absolute", left: pin.x - 150, top: 590, width: 300, textAlign: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: "50% 50% 50% 0", rotate: "-45deg", background: C.red, margin: "0 auto", border: "6px solid #fff" }} />
            <div style={{ marginTop: 14, display: "flex", justifyContent: "center" }}><Chip bg={C.paper} color={C.ink} size={40}>{pin.tr && <Flag id="turkey" w={44} />}{pin.t}</Chip></div>
          </div>
        ))}
        <div data-qa-ignore style={{ position: "absolute", left: bx(p) - 60, top: by(p) - 60, rotate: `${interpolate(p, [0, 0.5], [-20, 0])}deg` }}><Icon n="plane" size={120} color={C.paper} /></div>
        {/* visa wall */}
        <div style={{ position: "absolute", left: 1010, top: 210, width: 150, height: 400, translate: `0px ${(1 - sp(f, wallAt, 9, 240)) * -700}px`, opacity: f >= wallAt ? 1 : 0,
          backgroundColor: "#9c4a2c", backgroundImage: "linear-gradient(#0000 92%, #e9d8c0 92%), linear-gradient(90deg, #0000 92%, #e9d8c0 92%)", backgroundSize: "75px 40px", boxShadow: "0 18px 30px rgba(0,0,0,0.45)" }}>
          <div style={{ position: "absolute", left: -40, right: -40, top: 160, display: "flex", justifyContent: "center" }}><Chip bg={C.ink} size={56}>VİZE</Chip></div>
        </div>
      </div>
      {/* calendar delay */}
      <div style={{ position: "absolute", left: 300, top: 720, display: "flex", alignItems: "center", gap: 30, opacity: fadeIn(f, calAt) }}>
        <div style={{ position: "relative", width: 170, height: 170 }}>
          <Icon n="calendar" size={170} color={C.paper} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 66, textAlign: "center", ...big(64, C.paper) }}>{["OCA", "ŞUB", "MAR", "NİS", "MAY", "HAZ"][Math.min(5, Math.max(0, Math.floor((f - calAt) / 9)))]}</div>
        </div>
        <Chip bg={C.red} size={52}>ÇALIŞMA VİZESİ GECİKEBİLİYOR</Chip>
      </div>
      {/* Rhilech example */}
      <Sheet x={1180} y={680} w={660} h={330} rot={1.5} at={rhAt} color="#fff">
        <div style={{ position: "absolute", left: 30, top: 34, display: "flex", alignItems: "center", gap: 16 }}><Role r="jungle" size={70} /><div style={{ ...big(56) }}>RHILECH</div></div>
        <div style={{ position: "absolute", left: 34, top: 130, fontFamily: SANS, fontWeight: 800, fontSize: 32, color: C.green, opacity: fadeIn(f, r(WA(81, "iyi"))) }}>✓ Denemelerde çok iyi</div>
        <div style={{ position: "absolute", left: 34, top: 184, fontFamily: SANS, fontWeight: 800, fontSize: 32, color: C.red, opacity: fadeIn(f, r(WA(81, "teklif"))) }}>✗ Vize yüzünden teklif yok</div>
        <div style={{ position: "absolute", left: 34, top: 254, fontFamily: TYPE, fontWeight: 700, fontSize: 24, color: C.muted, opacity: fadeIn(f, newsAt) }}>bir LEC yorumcusunun aktarımı · ikinci el</div>
      </Sheet>
    </AbsoluteFill>
  );
};

// ---------- B25 · Vietnam ile karşılaştırma ----------
export const B25: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const lostAt = r(LS(86));
  const w26 = r(WA(87, "Vietnam")) - 8;
  const tswAt = r(WA(87, "Secret"));
  const mvkAt = r(WA(87, "MVK"));
  const Row: React.FC<{ y: number; at: number; label: string; children: React.ReactNode }> = ({ y, at, label, children }) => (
    <div style={{ position: "absolute", left: 40, right: 40, top: y, opacity: fadeIn(f, at), translate: `${(1 - sp(f, at)) * -40}px 0px` }}>
      <div style={{ fontFamily: TYPE, fontWeight: 700, fontSize: 26, color: C.muted }}>{label}</div>
      <div style={{ marginTop: 6 }}>{children}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, display: "flex", justifyContent: "center" }}>
        <Kinetic size={84} color={C.paper} center words={[{ t: "PEKİ", at: 2 }, { t: "KARŞILAŞTIRINCA?", at: 6, hi: true, c: C.ink }]} />
      </div>
      {/* Vietnam */}
      <Sheet x={120} y={190} w={820} h={790} rot={-1.2} at={6}>
        <div style={{ position: "absolute", left: 40, top: 40, display: "flex", alignItems: "center", gap: 20 }}><Flag id="vietnam" w={130} /><div style={{ ...big(72) }}>VİETNAM</div></div>
        <Row y={200} at={r(LS(85))} label="LİG"><div style={{ ...big(48) }}>2025: Pasifik ligi LCP'ye katıldı</div></Row>
        <Row y={330} at={lostAt} label="KENDİ BİLETİ"><Chip bg={C.red} size={40}>KAYBETTİ</Chip></Row>
        <Row y={460} at={w26} label="WORLDS 2026">
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ ...big(120, C.green) }}>2</div>
            <div style={{ opacity: fadeIn(f, tswAt), scale: `${sp(f, tswAt)}` }}><Logo id="tsw" size={130} /></div>
            <div style={{ opacity: fadeIn(f, mvkAt), scale: `${sp(f, mvkAt)}` }}><Logo id="mvk" size={130} /></div>
          </div>
        </Row>
        <Row y={660} at={r(WA(88, "üst"))} label="TEAM SECRET WHALES"><Chip bg={C.gold} color={C.ink} size={40}>LCP'Yİ ÜST ÜSTE 3. KEZ KAZANDI</Chip></Row>
      </Sheet>
      {/* Turkey */}
      <Sheet x={980} y={190} w={820} h={790} rot={1.2} at={12}>
        <div style={{ position: "absolute", left: 40, top: 40, display: "flex", alignItems: "center", gap: 20 }}><Flag id="turkey" w={130} /><div style={{ ...big(72) }}>TÜRKİYE</div></div>
        <Row y={200} at={r(LS(85)) + 8} label="LİG"><div style={{ ...big(48) }}>2023: TCL bölgesel lig oldu</div></Row>
        <Row y={330} at={lostAt + 6} label="KENDİ BİLETİ"><Chip bg={C.red} size={40}>KAYBETTİ</Chip></Row>
        <Row y={460} at={w26 + 6} label="WORLDS 2026"><div style={{ ...big(120, C.red) }}>0</div></Row>
      </Sheet>
      <Hand text="ikisi de biletini kaybetti" at={lostAt + 10} size={50} color={C.paper} style={{ left: 700, top: 1002 }} rot={0} />
    </AbsoluteFill>
  );
};

// ---------- B26 · Brezilya + birleşme ölüm fermanı değil ----------
export const B26: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const brAt = r(LS(90));
  const notAt = r(LS(91));
  const diffAt = r(LS(92));
  return (
    <AbsoluteFill>
      <Sheet x={160} y={150} w={760} h={560} rot={-2} at={0}>
        <div style={{ position: "absolute", left: 40, top: 40, display: "flex", alignItems: "center", gap: 20 }}><Flag id="brazil" w={150} /><div style={{ ...big(76) }}>BREZİLYA</div></div>
        <div style={{ position: "absolute", left: 40, top: 230, fontFamily: TYPE, fontWeight: 700, fontSize: 30, color: C.muted, opacity: fadeIn(f, brAt) }}>MART 2026</div>
        <div style={{ position: "absolute", left: 40, top: 280, display: "flex", alignItems: "center", gap: 20, opacity: fadeIn(f, brAt + 4) }}>
          <Icon n="ticket" size={120} color={C.goldDeep} />
          <div style={{ ...big(64) }}>+1 WORLDS YERİ</div>
        </div>
        <div style={{ position: "absolute", left: 40, top: 430, opacity: fadeIn(f, brAt + 16) }}><Chip bg={C.green} size={40}>TOPLAM 2 TAKIM</Chip></div>
      </Sheet>
      <div style={{ position: "absolute", left: 1000, top: 220, width: 800 }}>
        <Kinetic size={104} color={C.paper} words={[{ t: "BİRLEŞME", at: notAt }, { t: "≠", at: notAt + 6, c: C.gold }, { t: "SON", at: notAt + 10, hi: true }]} />
      </div>
      <Sheet x={1000} y={500} w={780} h={460} rot={1.5} at={diffAt} color="#fff">
        <div style={{ position: "absolute", left: 40, top: 36, ...big(52) }}>FARK: TAKIMLAR AYAKTA MI?</div>
        {[{ id: "vietnam" as const, ok: true }, { id: "brazil" as const, ok: true }, { id: "turkey" as const, ok: false }].map((c, i) => (
          <div key={c.id} style={{ position: "absolute", left: 60 + i * 240, top: 160, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: fadeIn(f, diffAt + 10 + i * 6) }}>
            <Flag id={c.id} w={160} />
            <div style={{ ...big(110, c.ok ? C.green : C.red), scale: `${pulse(f, diffAt + 14 + i * 6, 0.25)}` }}>{c.ok ? "✓" : "✗"}</div>
          </div>
        ))}
      </Sheet>
    </AbsoluteFill>
  );
};

// ---------- B27 · Hüküm: tek suçlu yok, zincir var ----------
const CHAIN = [
  { t: "KONTENJAN", sub: "kalktı", line: 95, w: "Kontenjan" },
  { t: "İZLEYİCİ", sub: "düştü", line: 95, w: "izleyici" },
  { t: "SPONSOR", sub: "azaldı", line: 96, w: "sponsor" },
  { t: "TAKIMLAR", sub: "maaş yok, kapandı", line: 97, w: "maaş" },
  { t: "OYUNCULAR", sub: "gitti ya da vize", line: 98, w: "oyuncular" },
];
export const B27: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const chainAt = r(WA(94, "zincir"));
  const vnAt = r(LS(99));
  const tightAt = r(LS(100));
  const tight = f >= tightAt ? Math.sin(f * 1.3) * interpolate(f, [tightAt, tightAt + 20], [0, 4], clamp) : 0;
  const xs = [200, 560, 920, 1280, 1640];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 80, display: "flex", justifyContent: "center" }}>
        <Kinetic size={96} color={C.paper} center words={[{ t: "SUÇLU", at: 2 }, { t: "KİM?", at: 8, hi: true }]} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, display: "flex", justifyContent: "center", gap: 40, opacity: interpolate(f, [chainAt - 6, chainAt + 4], [1, 0], clamp) }}>
        {SUSPECTS.map((sx, i) => (
          <div key={sx.name} style={{ width: 300, height: 260, borderRadius: 12, background: "#fff", boxShadow: "0 14px 30px rgba(40,20,5,0.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, opacity: fadeIn(f, 6 + i * 4), translate: `0px ${(1 - sp(f, 6 + i * 4)) * 60}px` }}>
            <Icon n={sx.icon} size={120} />
            <div style={{ ...big(48) }}>{sx.name}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 210, textAlign: "center", fontFamily: HAND, fontSize: 64, color: C.paper, opacity: fadeIn(f, r(LS(94))) }}>bence tek suçlu yok, bir zincir var</div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: tight }}>
        {xs.slice(0, -1).map((x, i) => {
          const at = Math.max(chainAt, r(WA(CHAIN[i + 1].line, CHAIN[i + 1].w)));
          const prog = interpolate(f, [at, at + 12], [0, 1], clamp);
          return (
            <g key={i}>
              {Array.from({ length: 4 }).map((_, k) => {
                const cx = x + 90 + k * 50;
                return k / 4 < prog ? <ellipse key={k} cx={cx} cy={540} rx={30} ry={16} fill="none" stroke={f >= tightAt ? C.red : C.string} strokeWidth={9} transform={`rotate(${k % 2 ? 0 : 0} ${cx} 540)`} /> : null;
              })}
            </g>
          );
        })}
      </svg>
      {CHAIN.map((c, i) => {
        const at = i === 0 ? Math.max(chainAt - 8, r(WA(95, "Kontenjan"))) : r(WA(c.line, c.w));
        return (
          <div key={c.t} style={{ position: "absolute", left: xs[i] - 150, top: 420 + tight, width: 300, height: 240, opacity: f >= at ? 1 : 0, scale: `${f >= at ? sp(f, at, 11, 200) : 0}`,
            borderRadius: 14, background: i === 0 ? C.red : C.paper, boxShadow: "0 14px 30px rgba(40,20,5,0.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, textAlign: "center" }}>
            <div style={{ ...big(48, i === 0 ? "#fff" : C.ink), whiteSpace: "nowrap" }}>{c.t}</div>
            <div style={{ fontFamily: HAND, fontSize: 30, color: i === 0 ? "#fff" : C.red, whiteSpace: "nowrap" }}>{c.sub}</div>
          </div>
        );
      })}
      {/* Vietnam's chain held */}
      <div style={{ position: "absolute", left: 120, top: 760, display: "flex", alignItems: "center", gap: 20, opacity: fadeIn(f, vnAt) * interpolate(f, [tightAt, tightAt + 10], [1, 0.4], clamp) }}>
        <Flag id="vietnam" w={110} />
        <Chip bg={C.green} size={44}>TAKIMLAR AYAKTA KALDI → LCP ŞAMPİYONLUĞU</Chip>
      </div>
      <div style={{ position: "absolute", left: 120, top: 880, display: "flex", alignItems: "center", gap: 20, opacity: fadeIn(f, tightAt) }}>
        <Flag id="turkey" w={110} />
        <Chip bg={C.red} size={44}>BİZDE ZİNCİR HER HALKADA SIKIŞTI</Chip>
      </div>
      <Mascot pose="sasirma" size={260} at={r(LS(94))} style={{ left: 1630, top: 760 }} />
    </AbsoluteFill>
  );
};

// ---------- B28 · Pro olmak isteyene yol haritası ----------
export const B28: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const roadAt = r(LS(102)) - 4;
  const stops = [
    { t: "TCL", at: r(WA(103, "TCL")) },
    { t: "EMEA MASTERS", at: r(WA(103, "Masters")) },
    { t: "LEC", at: r(WA(103, "LEC")) },
  ];
  const tokenP = interpolate(f, [roadAt, stops[0].at, stops[1].at, stops[2].at + 10], [0, 0, 0.5, 1], clamp); // jeton her durağa kendi kelimesinde varır
  const yerliAt = r(LS(104));
  const visaAt = r(LS(105));
  const viewAt = r(LS(106)) + 4;
  const meter = interpolate(f, [viewAt + 10, viewAt + 50], [0.25, 0.7], { ...clamp, easing: easeOut });
  const phaseB = interpolate(f, [viewAt - 2, viewAt + 8], [0, 1], clamp);
  const phaseA = interpolate(f, [viewAt - 10, viewAt - 2], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", opacity: interpolate(f, [r(LS(102)) - 6, r(LS(102)) + 4], [1, 0], clamp) }}>
        <Kinetic size={120} color={C.paper} center words={[{ t: "PEKİ", at: 2 }, { t: "BU", at: 4 }, { t: "SİZİN", at: 6 }, { t: "İÇİN", at: 8 }, { t: "NE DEMEK?", at: 11, hi: true }]} style={{ textShadow: "0 8px 24px rgba(40,15,0,0.6)" }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 80, display: "flex", justifyContent: "center" }}>
        <Kinetic size={88} color={C.paper} center words={[{ t: "PRO", at: r(LS(102)) }, { t: "OLMAK", at: r(LS(102)) + 4 }, { t: "İSTİYORSAN", at: r(LS(102)) + 8, hi: true }]} />
      </div>
      <div style={{ opacity: phaseA }}>
        <svg width={1920} height={400} style={{ position: "absolute", left: 0, top: 260 }}>
          <path d="M240 200 H1680" stroke={C.paper} strokeWidth={14} strokeDasharray="30 20" opacity={fadeIn(f, roadAt)} />
        </svg>
        {stops.map((st, i) => (
          <div key={st.t} style={{ position: "absolute", left: 240 + i * 720 - 170, top: 380, width: 340, textAlign: "center", opacity: fadeIn(f, st.at), scale: `${sp(f, st.at)}` }}>
            <div style={{ width: 110, height: 110, borderRadius: 55, background: i === 2 ? C.gold : C.paper, margin: "0 auto", border: `8px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center", ...big(54) }}>{i + 1}</div>
            <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}><Chip bg={i === 0 ? C.red : C.ink} size={44}>{st.t}</Chip></div>
          </div>
        ))}
        <div data-qa-ignore style={{ position: "absolute", left: 240 + tokenP * 1440 - 50, top: 340, opacity: fadeIn(f, roadAt) }}><Flag id="turkey" w={100} /></div>
        <Sheet x={240} y={660} w={660} h={180} rot={-1.5} at={yerliAt} color="#fff">
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, ...big(46) }}>LEC'DE <span style={{ color: C.green }}>YERLİ OYUNCU ✓</span></div>
        </Sheet>
        <Sheet x={1000} y={660} w={700} h={180} rot={1.5} at={visaAt} color="#fff" pin={C.blue}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}><Icon n="passport" size={110} /><div style={{ ...big(46) }}>PASAPORT + VİZE: ERKEN!</div></div>
        </Sheet>
      </div>
      {/* viewers push sponsor meter */}
      <div style={{ opacity: phaseB }}>
        <div style={{ position: "absolute", left: 260, top: 330, display: "flex", alignItems: "center", gap: 20 }}>
          <Icon n="people" size={200} color={C.paper} />
          <div style={{ ...big(80, C.paper) }}>+ BİRKAÇ BİN İZLEYİCİ</div>
        </div>
        <div style={{ position: "absolute", left: 260, top: 620, width: 1400, height: 90, borderRadius: 45, background: "rgba(30,15,5,0.45)", border: `6px solid ${C.paper}`, overflow: "hidden" }}>
          <div style={{ width: `${meter * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.gold}, ${C.green})` }} />
        </div>
        <div style={{ position: "absolute", left: 260, top: 730, ...big(48, C.paper) }}>SPONSOR İLGİSİ</div>
        <Hand text="TCL'yi açıp izlemek bile destek" at={r(LS(107))} size={64} color={C.paper} style={{ left: 640, top: 840 }} rot={-2} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- B29 · 2027 umudu: ENC ----------
const ROSTER: { n: string; r: "top" | "jungle" | "middle" | "bottom" | "utility"; w: string }[] = [
  { n: "BrokenBlade", r: "top", w: "BrokenBlade" }, { n: "Rhilech", r: "jungle", w: "Rhilech" }, { n: "Closer", r: "jungle", w: "Closer" },
  { n: "Serin", r: "middle", w: "Serin" }, { n: "Aetinoth", r: "bottom", w: "Aetinoth" }, { n: "Parus", r: "utility", w: "Parus" }, { n: "Fleshy", r: "utility", w: "Fleshy" },
];
export const B29: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const encAt = r(LS(111));
  const placeAt = r(LS(112));
  const postAt = r(WA(113, "2027"));
  const rosterAt = r(LS(114));
  const bbAt = r(LS(116));
  const flagAt = r(LS(117));
  const ph = (a: number, b: number) => interpolate(f, [a - 6, a + 8, b - 6, b + 6], [0, 1, 1, 0], clamp);
  const p1 = interpolate(f, [encAt - 8, encAt], [1, 0], clamp);
  const p2 = ph(encAt, rosterAt);
  const p3 = ph(rosterAt, bbAt);
  const p4 = ph(bbAt, flagAt);
  const p5 = interpolate(f, [flagAt - 6, flagAt + 8], [0, 1], clamp);
  const year = f >= postAt ? "KASIM 2027" : "KASIM 2026";
  return (
    <AbsoluteFill>
      <div style={{ opacity: p1 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center" }}>
          <Kinetic size={96} color={C.paper} center words={[{ t: "TÜRK", at: r(LS(109)) }, { t: "OYUNCULAR", at: r(LS(109)) + 4 }, { t: "SAHNEDEN", at: r(LS(109)) + 9 }, { t: "GİTMEDİ", at: r(LS(109)) + 14, hi: true }]} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 480, display: "flex", justifyContent: "center", opacity: fadeIn(f, 4), scale: `${interpolate(sp(f, 4, 14, 120), [0, 1], [0.7, 1])}` }}><Flag id="turkey" w={360} wave /></div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: HAND, fontSize: 72, color: C.paper, opacity: fadeIn(f, 8) * interpolate(f, [r(LS(109)) - 4, r(LS(109)) + 6], [1, 0], clamp) }}>umut var</div>
      </div>
      <div style={{ opacity: p2 }}>
        <Sheet x={360} y={170} w={1200} h={560} rot={-1} at={encAt - 4} color={C.ink} pin={C.gold}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: TYPE, fontWeight: 700, fontSize: 34, color: C.gold }}>ÜLKELERİN YARIŞTIĞI YENİ TURNUVA</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", ...big(118, "#fff") }}>ESPORTS NATIONS CUP</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", gap: 30, opacity: fadeIn(f, placeAt) }}>
            <div style={{ position: "relative" }}>
              <Chip bg={f >= postAt ? C.green : C.red} size={56}><span style={{ textDecoration: f >= r(WA(113, "Ağustos")) && f < postAt ? "line-through" : "none", textDecorationThickness: 6 }}>{year}</span></Chip>
            </div>
            <Chip bg={C.paper} color={C.ink} size={56}>RİYAD</Chip>
          </div>
        </Sheet>
        <Stamp text="ERTELENDİ" at={postAt} size={96} rot={-10} style={{ left: 760, top: 760 }} />
      </div>
      <div style={{ opacity: p3 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", ...big(70, C.paper) }}>TÜRKİYE LOL KADROSU</div>
        {ROSTER.map((p, i) => (
          <div key={`slot${i}`} style={{ position: "absolute", left: 70 + i * 256, top: 260, width: 230, height: 360, borderRadius: 8, border: `5px dashed ${C.paper}`, background: "rgba(30,15,5,0.3)", opacity: fadeIn(f, rosterAt + 4 + i * 3), display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Role r={p.r} size={100} style={{ opacity: 0.6 }} />
          </div>
        ))}
        {ROSTER.map((p, i) => {
          const at = r(WA(114, p.w));
          return (
            <Sheet key={p.n} x={70 + i * 256} y={260} w={230} h={360} rot={[-2, 1, -1, 2, -1.5, 1.5, -1][i]} at={at} color="#fff" from="up">
              <div style={{ position: "absolute", left: 0, right: 0, top: 50, display: "flex", justifyContent: "center" }}><Role r={p.r} size={110} /></div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", justifyContent: "center" }}><Flag id="turkey" w={80} /></div>
              <div style={{ position: "absolute", left: 6, right: 6, top: 270, textAlign: "center", ...big(p.n.length > 9 ? 38 : 44) }}>{p.n.toUpperCase()}</div>
            </Sheet>
          );
        })}
        <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", justifyContent: "center", opacity: fadeIn(f, rosterAt + 8) }}><Chip bg={C.red} size={46}>HABERLERE GÖRE · HENÜZ RESMÎ DEĞİL</Chip></div>
        <Hand text="çok güçlü bir takım çıkar" at={r(WA(115, "güçlü"))} size={60} color={C.paper} style={{ left: 640, top: 820 }} rot={-2} />
      </div>
      <div style={{ opacity: p4 }}>
        <Sheet x={660} y={160} w={600} h={600} rot={-1} at={bbAt - 4} color="#fff">
          <div style={{ position: "absolute", left: 0, right: 0, top: 60, display: "flex", justifyContent: "center" }}><Role r="top" size={150} /></div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center", ...big(80) }}>BROKENBLADE</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 60, opacity: fadeIn(f, r(WA(116, "Almanya"))) }}>
            <div style={{ textAlign: "center", opacity: interpolate(f, [r(WA(116, "Türkiye")), r(WA(116, "Türkiye")) + 10], [1, 0.35], clamp) }}>
              <Flag id="germany" w={150} /><div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 26, marginTop: 8 }}>ALMANYA</div>
            </div>
            <div style={{ textAlign: "center", opacity: fadeIn(f, r(WA(116, "Türkiye")) - 4), scale: `${pulse(f, r(WA(116, "Türkiye")), 0.2)}` }}>
              <Flag id="turkey" w={150} /><div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 26, marginTop: 8, color: C.red }}>TÜRKİYE ✓</div>
            </div>
          </div>
        </Sheet>
        <Hand text="Türkiye'yi seçtiği yazıldı" at={r(WA(116, "seçtiği"))} size={56} color={C.paper} style={{ left: 660, top: 820 }} />
      </div>
      <div style={{ opacity: p5 }}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40 }}>
          <Flag id="turkey" w={620} wave />
          <Kinetic size={110} color={C.paper} center words={[{ t: "KASIM", at: flagAt + 6 }, { t: "2027", at: flagAt + 12, hi: true }]} style={{ textShadow: "0 8px 24px rgba(40,15,0,0.6)" }} />
        </AbsoluteFill>
      </div>
    </AbsoluteFill>
  );
};

// ---------- B30 · Anket + kapanış ----------
export const B30: B = ({ s }) => {
  const f = useCurrentFrame();
  const r = useR(s);
  const words = ["Kontenjan", "para", "izleyici", "göç"];
  const comAt = r(LS(120));
  const subAt = r(LS(121));
  const byeAt = r(LS(122));
  return (
    <AbsoluteFill>
      <Sheet x={210} y={110} w={1000} h={860} rot={-1} at={0}>
        <div style={{ position: "absolute", left: 50, top: 50, right: 50 }}><Typewriter text="SİZCE ASIL SORUN HANGİSİ?" at={4} cps={34} style={{ fontSize: 58 }} /></div>
        {SUSPECTS.map((sx, i) => {
          const at = 16 + i * 6;
          const said = r(WA(119, words[i]));
          return (
            <div key={sx.name} style={{ position: "absolute", left: 60, top: 200 + i * 150, display: "flex", alignItems: "center", gap: 30, opacity: fadeIn(f, at), translate: `${(1 - sp(f, at)) * -60}px 0px`, scale: `${pulse(f, said, 0.12)}`, transformOrigin: "left center" }}>
              <div style={{ width: 90, height: 90, borderRadius: 12, border: `7px solid ${C.ink}` }} />
              <Icon n={sx.icon} size={100} />
              <div style={{ ...big(76) }}>{sx.name}</div>
            </div>
          );
        })}
      </Sheet>
      <div style={{ position: "absolute", left: 1290, top: 170, width: 520, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <div style={{ opacity: fadeIn(f, comAt), scale: `${sp(f, comAt)}`, display: "flex", alignItems: "center", gap: 18 }}>
          <Icon n="chat" size={130} color={C.paper} /><div style={{ ...big(54, C.paper) }}>YORUMLARA YAZ</div>
        </div>
        <div style={{ opacity: fadeIn(f, subAt), display: "flex", gap: 20 }}>
          <div style={{ width: 250, height: 110, borderRadius: 55, background: C.paper, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, scale: `${pulse(f, subAt + 10, 0.12)}` }}><Icon n="like" size={64} /><div style={{ ...big(40) }}>BEĞEN</div></div>
          <div style={{ width: 250, height: 110, borderRadius: 55, background: C.red, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, scale: `${pulse(f, subAt + 22, 0.12)}` }}><Icon n="bell" size={64} color="#fff" /><div style={{ ...big(40, "#fff") }}>ABONE OL</div></div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 1290, top: 520, width: 560, textAlign: "center", fontFamily: HAND, fontSize: 48, color: C.paper, opacity: fadeIn(f, byeAt) }}>bir sonraki videoda görüşmek üzere</div>
      <Mascot pose="selam" size={290} at={byeAt - 10} style={{ left: 1420, top: 760 }} />
    </AbsoluteFill>
  );
};
