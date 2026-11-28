import React, { useId } from "react";
import { useCurrentFrame } from "remotion";

// Channel avatar: friendly cartoon person with anime-style spiky hair and glasses, black hoodie with the
// hood down (lying on the back), red-lit gaming headset. Pure SVG, 400x440 design box.
export type AvatarMood = "normal" | "happy" | "surprised" | "thinking" | "sad";

const INK = "#0a0a0a";
const HOOD = "#171717";
const HOOD_IN = "#0f0f0f";
const HOOD_FOLD = "#2c2c2c";
const RIM = "#ff7a1a"; // brand orange
const SKIN = "#f2c9a4";
const SKIN_DARK = "#d49a74";
const HAIR = "#141414";
const HAIR_LIGHT = "#3c3c3c";
const MOUTH = "#5a1a1a";
const TONGUE = "#e8707a";

const blinkAt = (f: number) => {
  const cycle = 100 + ((Math.floor(f / 120) * 41) % 60);
  const t = f % cycle;
  return t < 3 ? [1, 0.1, 1][t] : 1;
};

// Face layout
const EYE_Y = 206;
const EYE_X = [174, 226];
const MOUTH_Y = 256;

export const Avatar: React.FC<{
  size?: number;
  talk?: number; // mouth opening 0..1
  mood?: AvatarMood;
  look?: [number, number];
  desk?: boolean; // keyboard + hands in front
  typing?: boolean;
  style?: React.CSSProperties;
}> = ({ size = 400, talk = 0, mood = "normal", look = [0, 0], desk = false, typing = false, style }) => {
  const f = useCurrentFrame();
  const id = useId().replace(/:/g, "");
  const glow = `url(#glow${id})`;
  const open = Math.max(0, Math.min(1, talk));
  const quiet = open < 0.06;
  const blink = blinkAt(f);
  const pulse = 0.65 + 0.35 * Math.sin(f / 10);
  const tilt = Math.sin(f / 40) * 1.5 + open * 1.2;
  const sway = Math.sin(f / 22) * 1.2; // hair tips move a little
  const [lx, ly] = mood === "thinking" && look[0] === 0 && look[1] === 0 ? [0.8, -0.7] : look;

  // Brows: [outer y, inner y] for the left brow; right mirrors (thinking raises one).
  const BROW: Record<AvatarMood, [number, number]> = {
    normal: [180, 180],
    happy: [175, 175],
    surprised: [168, 168],
    thinking: [182, 184],
    sad: [184, 174],
  };
  const brow = (side: 1 | -1, [yo, yi]: [number, number]) => {
    const outer = 200 - side * 46;
    const inner = 200 - side * 12;
    return `M ${outer} ${yo} Q ${(outer + inner) / 2} ${Math.min(yo, yi) - 5} ${inner} ${yi}`;
  };

  const eye = (cx: number) => {
    const big = mood === "surprised" ? 1.2 : 1;
    if (mood === "happy" && quiet) {
      return <path d={`M ${cx - 10} ${EYE_Y + 3} Q ${cx} ${EYE_Y - 9} ${cx + 10} ${EYE_Y + 3}`} fill="none" stroke={INK} strokeWidth={5.5} strokeLinecap="round" />;
    }
    return (
      <g transform={`translate(${cx} ${EYE_Y}) scale(${big} ${blink * big})`}>
        <ellipse rx={9} ry={12} fill={INK} />
        <circle cx={-2.5 + lx * 3} cy={-5 + ly * 3} r={3.5} fill="#fff" />
      </g>
    );
  };

  const glasses = (
    <g>
      {EYE_X.map((cx) => (
        <g key={cx}>
          <rect x={cx - 22} y={EYE_Y - 16} width={44} height={32} rx={11} fill="#ffffff" fillOpacity={0.1} stroke={INK} strokeWidth={5} />
          <path d={`M ${cx - 12} ${EYE_Y + 10} L ${cx - 2} ${EYE_Y - 8}`} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.35} />
        </g>
      ))}
      <path d={`M ${EYE_X[0] + 22} ${EYE_Y - 4} Q 200 ${EYE_Y - 11} ${EYE_X[1] - 22} ${EYE_Y - 4}`} fill="none" stroke={INK} strokeWidth={5} />
      <path d={`M ${EYE_X[0] - 22} ${EYE_Y - 6} L 136 ${EYE_Y - 10} M ${EYE_X[1] + 22} ${EYE_Y - 6} L 264 ${EYE_Y - 10}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </g>
  );

  const mouth = () => {
    const y = MOUTH_Y;
    if (quiet && mood === "surprised") return <ellipse cx={200} cy={y + 8} rx={9} ry={12} fill={MOUTH} stroke={INK} strokeWidth={3} />;
    if (quiet && mood === "sad") return <path d={`M 186 ${y + 10} Q 200 ${y - 1} 214 ${y + 10}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    if (quiet && mood === "thinking") return <path d={`M 188 ${y + 6} Q 204 ${y + 8} 214 ${y - 2}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    if (quiet && mood !== "happy") return <path d={`M 184 ${y} Q 200 ${y + 14} 216 ${y}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    const h = quiet ? 16 : 5 + open * 20; // happy shows an open smile even when quiet
    const w = quiet ? 21 : 16 + open * 4;
    return (
      <g>
        <path d={`M ${200 - w} ${y - 2} Q 200 ${y - 2 + h * 1.9} ${200 + w} ${y - 2} Z`} fill={MOUTH} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        <path d={`M ${200 - w + 4} ${y - 0.5} L ${200 + w - 4} ${y - 0.5} L ${200 + w - 7} ${y + 4} L ${200 - w + 7} ${y + 4} Z`} fill="#fff" />
        <ellipse cx={200} cy={y - 2 + h * 0.75} rx={w * 0.45} ry={h * 0.28} fill={TONGUE} />
      </g>
    );
  };

  return (
    <svg viewBox="0 0 400 440" width={size} height={(size * 440) / 400} style={{ overflow: "visible", ...style }}>
      <defs>
        <filter id={`glow${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g transform={`rotate(${tilt} 200 340)`}>
        {/* hood lying on the back, bunched up behind the neck */}
        <path d="M 130 340 C 122 298, 158 270, 200 270 C 242 270, 278 298, 270 340 Z" fill={HOOD} stroke={INK} strokeWidth={5} />
        <path d="M 130 340 C 122 298, 158 270, 200 270 C 242 270, 278 298, 270 340" fill="none" stroke={RIM} strokeWidth={2.5} opacity={0.85} filter={glow} />
        <path d="M 148 334 C 148 306, 172 290, 200 290 C 228 290, 252 306, 252 334 Z" fill={HOOD_IN} />

        {/* slim zip hoodie: squared shoulders, sleeve seams, open front over a dark red tee */}
        <path d="M 66 440 C 70 394, 88 358, 122 344 L 166 324 L 234 324 L 278 344 C 312 358, 330 394, 334 440 Z" fill={HOOD} stroke={INK} strokeWidth={5} />
        <path d="M 66 440 C 70 394, 88 358, 122 344 L 166 324 M 334 440 C 330 394, 312 358, 278 344 L 234 324" fill="none" stroke={RIM} strokeWidth={3} filter={glow} />
        <path d="M 114 440 C 114 404, 118 378, 126 358 M 286 440 C 286 404, 282 378, 274 358" fill="none" stroke={HOOD_FOLD} strokeWidth={5} strokeLinecap="round" />
        <path d="M 180 330 Q 200 346 220 330 L 228 440 L 172 440 Z" fill="#8a3b0c" />
        <path d="M 180 330 L 172 440 M 220 330 L 228 440" fill="none" stroke="#3a3a3a" strokeWidth={5} />
        <path d="M 180 330 L 172 440 M 220 330 L 228 440" fill="none" stroke="#8a8a8a" strokeWidth={2} strokeDasharray="2 4" />

        {/* neck + tee collar */}
        <path d="M 180 292 L 180 328 Q 200 340 220 328 L 220 292 Z" fill={SKIN} stroke={INK} strokeWidth={4} />
        <path d="M 180 304 Q 200 316 220 304" fill="none" stroke={SKIN_DARK} strokeWidth={5} opacity={0.6} />
        <path d="M 180 330 Q 200 346 220 330" fill="none" stroke="#5a2406" strokeWidth={5} strokeLinecap="round" />
        <path d="M 172 334 C 170 352, 168 366, 166 388 M 228 334 C 230 352, 232 366, 234 388" fill="none" stroke="#d8d8d8" strokeWidth={4} strokeLinecap="round" />
        <rect x={161} y={386} width={10} height={14} rx={3} fill="#9a9a9a" />
        <rect x={229} y={386} width={10} height={14} rx={3} fill="#9a9a9a" />

        {/* back hair: spiky anime silhouette behind the head */}
        <path
          d={`M 124 236 L ${104 + sway} 196 L 120 176 L ${100 + sway} 140 L 134 128 L ${126 + sway} 88 L 164 100 L ${172 + sway} 58 L 202 84 L ${232 + sway} 52 L 240 92 L ${280 + sway} 82 L 272 120 L ${304 + sway} 132 L 286 164 L ${304 + sway} 192 L 280 202 L 276 236 C 270 160, 240 118, 200 116 C 160 118, 130 160, 124 236 Z`}
          fill={HAIR}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />

        {/* face */}
        <path d="M 200 98 C 245 100, 266 148, 265 204 C 264 256, 236 298, 200 306 C 164 298, 136 256, 135 204 C 134 148, 155 100, 200 98 Z" fill={SKIN} stroke={INK} strokeWidth={4} />

        {/* front bangs: pointed strands over the forehead, side locks along the cheeks */}
        <path
          d={`M 134 200 C 128 140, 160 102, 202 100 C 246 102, 274 140, 266 200 L 258 170 L ${250 + sway} 196 L 238 152 L ${226 + sway} 186 L 214 146 L ${198 + sway} 182 L 188 144 L ${172 + sway} 186 L 162 152 L ${150 + sway} 194 L 144 168 Z`}
          fill={HAIR}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path d={`M 138 186 L ${130 + sway} 252 L 148 214 Z M 262 186 L ${270 + sway} 252 L 252 214 Z`} fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        {/* anime shine band */}
        <path d="M 156 128 C 176 114, 224 114, 244 128 L 238 136 C 220 126, 180 126, 162 136 Z" fill={HAIR_LIGHT} />
        <path d="M 176 124 L 184 132 M 214 124 L 222 132" stroke={HAIR} strokeWidth={5} strokeLinecap="round" />

        <g fill="none" stroke={HAIR} strokeWidth={6} strokeLinecap="round">
          <path d={brow(1, BROW[mood])} />
          <path d={brow(-1, mood === "thinking" ? [170, 166] : BROW[mood])} />
        </g>
        {eye(EYE_X[0])}
        {eye(EYE_X[1])}
        {glasses}
        <path d="M 199 222 Q 208 234 197 238" fill="none" stroke={SKIN_DARK} strokeWidth={4} strokeLinecap="round" />
        <circle cx={156} cy={238} r={10} fill="#f08a8a" opacity={mood === "happy" ? 0.45 : 0.22} />
        <circle cx={244} cy={238} r={10} fill="#f08a8a" opacity={mood === "happy" ? 0.45 : 0.22} />
        {mouth()}

        {/* headset over the hair */}
        <path d="M 122 190 C 118 74, 282 74, 278 190" fill="none" stroke="#1f1f1f" strokeWidth={14} strokeLinecap="round" />
        <path d="M 130 180 C 128 92, 272 92, 270 180" fill="none" stroke={RIM} strokeWidth={2.5} opacity={pulse} filter={glow} />
        {[106, 256].map((x) => (
          <g key={x}>
            <rect x={x} y={180} width={38} height={70} rx={15} fill="#1b1b1b" stroke={INK} strokeWidth={5} />
            <rect x={x + 14} y={192} width={10} height={46} rx={5} fill={RIM} opacity={pulse} filter={glow} />
          </g>
        ))}
        <path d="M 272 244 C 270 270, 260 284, 240 290" fill="none" stroke="#1f1f1f" strokeWidth={7} strokeLinecap="round" />
        <rect x={222} y={283} width={22} height={13} rx={6.5} fill={RIM} opacity={0.5 + open * 0.5} filter={glow} transform="rotate(-12 233 289)" />
      </g>

      {desk && (
        <g>
          {/* keyboard */}
          <path d="M 70 392 L 330 392 L 352 436 L 48 436 Z" fill="#0d0d0d" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 3 }).map((_, r) =>
            Array.from({ length: 13 }).map((__, c) => {
              const lit = typing && (Math.floor(f / 3) + r * 5 + c * 7) % 11 === 0;
              return (
                <rect key={`${r}-${c}`} x={66 + c * 21 - r * 6} y={399 + r * 12} width={16} height={8} rx={2}
                  fill={lit ? "#ffb066" : "#2a1405"} stroke={RIM} strokeWidth={0.8} opacity={0.9} />
              );
            }),
          )}
          {/* hands in hoodie sleeves resting on the keys, thumbs towards the middle */}
          {[-1, 1].map((s) => {
            const tap = typing ? Math.max(0, Math.sin(f / 2.2 + (s > 0 ? 1.6 : 0))) * 5 : 0;
            return (
              <g key={s} transform={`translate(${200 + s * 80} ${384 + tap}) scale(${s} 1)`}>
                {[-21, -8, 5, 18].map((x, i) => (
                  <rect key={i} x={x - 5.5} y={6} width={11} height={24 - Math.abs(i - 1.5) * 3} rx={5.5} fill={SKIN} stroke={INK} strokeWidth={2.5} />
                ))}
                <path d="M -30 12 C -30 -12, 30 -14, 30 10 C 30 20, -30 22, -30 12 Z" fill={SKIN} stroke={INK} strokeWidth={2.5} />
                <rect x={-40} y={2} width={11} height={20} rx={5.5} fill={SKIN} stroke={INK} strokeWidth={2.5} transform="rotate(30 -34 12)" />
                <path d="M -34 -4 C -30 -26, 30 -28, 34 -6 L 30 6 C 10 -2, -10 -2, -30 6 Z" fill={HOOD} stroke={RIM} strokeWidth={2} filter={glow} />
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
};
