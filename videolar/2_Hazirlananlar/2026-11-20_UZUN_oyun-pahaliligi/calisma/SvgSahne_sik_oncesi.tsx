// Neon/Astra SMIL animasyonlu SVG sahnesini kare kare sürer (deterministik): her karede pauseAnimations + setCurrentTime.
// harita: [[yerel kare, animasyon saniyesi], ...] — anlatıma göre animasyonu hızlandırır, yavaşlatır ya da bekletir.
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const SvgSahne: React.FC<{ src: string; harita?: [number, number][]; style?: React.CSSProperties }> = ({ src, harita, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [html, setHtml] = useState<string | null>(null);
  const [handle] = useState(() => delayRender("svg " + src));
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    fetch(staticFile(src)).then((r) => r.text()).then((t) => { setHtml(t); continueRender(handle); });
  }, [src, handle]);
  const t = harita && harita.length > 1
    ? interpolate(f, harita.map((h) => h[0]), harita.map((h) => h[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : f / fps;
  useLayoutEffect(() => {
    const svg = ref.current?.querySelector("svg") as SVGSVGElement | null;
    if (!svg) return;
    svg.pauseAnimations();
    svg.setCurrentTime(Math.max(0, t));
  }, [t, html]);
  return (
    <div ref={ref} style={{ position: "absolute", inset: 0, ...style }}
      dangerouslySetInnerHTML={html ? { __html: html.replace(/<svg /, '<svg style="width:100%;height:100%;display:block" ') } : undefined} />
  );
};
