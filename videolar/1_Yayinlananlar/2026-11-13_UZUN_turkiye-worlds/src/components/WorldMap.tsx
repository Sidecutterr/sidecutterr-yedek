import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { geoGraticule10, geoMercator, geoPath } from "d3-geo";
import { feature, mesh } from "topojson-client";
import countriesTopo from "world-atlas/countries-50m.json";
import { HEIGHT, WIDTH } from "../data";
import { C, body, clamp, ease } from "../theme";

export type LonLat = [number, number];
export type Cam = { lon: number; lat: number; span: number }; // span = degrees of longitude across the frame
export type Pr = (p: LonLat) => [number, number];

/* eslint-disable @typescript-eslint/no-explicit-any */
const topo = countriesTopo as any;
const land = feature(topo, topo.objects.land ?? topo.objects.countries);
const countries = (feature(topo, topo.objects.countries) as any).features as any[];
const borders = mesh(topo, topo.objects.countries, (a: any, b: any) => a !== b);
/* eslint-enable @typescript-eslint/no-explicit-any */

// Camera move between two framings: centre eased linearly, zoom eased in log space.
export const camAt = (f: number, from: Cam, to: Cam, t0: number, t1: number): Cam => {
  const t = interpolate(f, [t0, t1], [0, 1], { ...clamp, easing: ease });
  return {
    lon: from.lon + (to.lon - from.lon) * t,
    lat: from.lat + (to.lat - from.lat) * t,
    span: Math.exp(Math.log(from.span) + (Math.log(to.span) - Math.log(from.span)) * t),
  };
};

export const projectionFor = (cam: Cam) =>
  geoMercator()
    .scale(WIDTH / ((cam.span * Math.PI) / 180))
    .center([cam.lon, cam.lat])
    .translate([WIDTH / 2, HEIGHT / 2])
    .clipExtent([
      [-200, -200],
      [WIDTH + 200, HEIGHT + 200],
    ]);

// Polyline cut at `progress` (0..1) of its on-screen length; returns the points and the head.
export const partial = (pts: [number, number][], progress: number) => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  let left = Math.max(0, Math.min(1, progress)) * total;
  const out: [number, number][] = [pts[0]];
  for (let i = 0; i < seg.length; i++) {
    if (left >= seg[i]) {
      out.push(pts[i + 1]);
      left -= seg[i];
    } else {
      const k = seg[i] ? left / seg[i] : 0;
      out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]);
      break;
    }
  }
  return { pts: out, head: out[out.length - 1] };
};

export type Route = { pts: LonLat[]; progress: number; color: string; opacity?: number; dashed?: boolean; ship?: boolean };
export type Pin = { at: LonLat; label: string; sub?: string; side?: "left" | "right"; color?: string; show?: number; above?: boolean };

type Props = {
  cam: Cam;
  routes?: Route[];
  pins?: Pin[];
  labels?: { at: LonLat; text: string; show?: number; size?: number; sea?: boolean }[];
  // Extra SVG drawn above the routes, in screen space.
  overlay?: (pr: Pr) => React.ReactNode;
  dim?: number;
  highlight?: { id: string; color: string; opacity: number }[];
};

export const WorldMap: React.FC<Props> = ({ cam, routes = [], pins = [], labels = [], overlay, dim = 0, highlight = [] }) => {
  const f = useCurrentFrame();
  const projection = useMemo(() => projectionFor(cam), [cam]);
  const path = geoPath(projection);
  const pr: Pr = (p) => projection(p) as [number, number];
  const landD = path(land) ?? "";
  const borderD = path(borders) ?? "";
  const gratD = useMemo(() => path(geoGraticule10()) ?? "", [path]);
  const pulse = 0.5 + 0.5 * Math.sin(f / 6);

  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${C.ocean} 0%, ${C.deep} 70%, ${C.night} 100%)` }}>
      <svg width={WIDTH} height={HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <path d={gratD} fill="none" stroke="rgba(169,188,207,0.10)" strokeWidth={1} />
        <path d={landD} fill={C.land} stroke={C.landEdge} strokeWidth={1.2} />
        {highlight.map((h) => {
          const c = countries.find((x) => x.id === h.id);
          return c ? <path key={h.id} d={path(c) ?? ""} fill={h.color} fillOpacity={h.opacity} stroke={h.color} strokeOpacity={Math.min(1, h.opacity * 2)} strokeWidth={2} /> : null;
        })}
        <path d={borderD} fill="none" stroke={C.border} strokeWidth={1} />
        {routes.map((r, i) => {
          const { pts, head } = partial(r.pts.map(pr), r.progress);
          if (r.progress <= 0) return null;
          const d = pts.map((p) => p.join(",")).join(" ");
          return (
            <g key={i} opacity={r.opacity ?? 1}>
              <polyline points={d} fill="none" stroke={r.color} strokeWidth={14} strokeOpacity={0.35} strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" />
              <polyline
                points={d}
                fill="none"
                stroke={r.color}
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={r.dashed ? "14 14" : undefined}
              />
              {r.ship !== false && r.progress < 1 && (
                <>
                  <circle cx={head[0]} cy={head[1]} r={16 + pulse * 8} fill={r.color} opacity={0.3} />
                  <circle cx={head[0]} cy={head[1]} r={9} fill="#fff" stroke={r.color} strokeWidth={4} />
                </>
              )}
            </g>
          );
        })}
        {overlay?.(pr)}
        {pins.map((p, i) => {
          const [x, y] = pr(p.at);
          const col = p.color ?? C.text;
          return (
            <g key={i} opacity={p.show ?? 1}>
              <circle cx={x} cy={y} r={14 + pulse * 8} fill={col} opacity={0.25} />
              <circle cx={x} cy={y} r={7} fill={col} />
            </g>
          );
        })}
      </svg>
      {labels.map((l, i) => {
        const [x, y] = pr(l.at);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              translate: "-50% -50%",
              opacity: (l.show ?? 1) * (l.sea ? 0.75 : 0.55),
              fontFamily: body,
              fontWeight: l.sea ? 500 : 800,
              fontStyle: l.sea ? "italic" : "normal",
              fontSize: l.size ?? (l.sea ? 26 : 34),
              letterSpacing: l.sea ? 3 : 10,
              color: l.sea ? "#9fd8f0" : C.text,
              whiteSpace: "nowrap",
            }}
          >
            {l.text}
          </div>
        );
      })}
      {pins.map((p, i) => {
        const [x, y] = pr(p.at);
        const right = (p.side ?? "right") === "right";
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: right ? x + 22 : x - 422,
              top: p.above ? y - 90 : y - 24,
              width: 400,
              opacity: p.show ?? 1,
              textAlign: right ? "left" : "right",
              fontFamily: body,
              color: C.text,
              textShadow: "0 2px 10px rgba(0,0,0,0.9)",
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 30, letterSpacing: 1 }}>{p.label}</div>
            {p.sub && <div style={{ fontWeight: 500, fontSize: 22, color: C.muted }}>{p.sub}</div>}
          </div>
        );
      })}
      {dim > 0 && <AbsoluteFill style={{ background: C.night, opacity: dim }} />}
    </AbsoluteFill>
  );
};

export const fadeIn = (f: number, at: number, len = 10) => interpolate(f, [at, at + len], [0, 1], clamp);
