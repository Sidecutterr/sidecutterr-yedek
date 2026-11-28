import React from "react";
import { AbsoluteFill, Composition, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";

// Instagram story (1080x1920): ChatGPT draws only the scene (no text, no web decorations); the text, links and
// marks are set here in plain Montserrat so they look clean and the Turkish letters are exact (user 2026-10-26).
// Instagram covers roughly the top 230 px and bottom 260 px with its own buttons, so content stays between them.

const { fontFamily: SANS } = loadFont("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin", "latin-ext"] });

const YouTubeMark: React.FC<{ s: number }> = ({ s }) => (
  <div style={{ width: s * 1.42, height: s, borderRadius: s * 0.24, background: "#FF0033", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 0, height: 0, borderTop: `${s * 0.2}px solid transparent`, borderBottom: `${s * 0.2}px solid transparent`, borderLeft: `${s * 0.34}px solid #fff`, marginLeft: s * 0.06 }} />
  </div>
);

const KickMark: React.FC<{ s: number }> = ({ s }) => (
  <div style={{ width: s * 1.42, height: s, borderRadius: s * 0.24, background: "#53FC18", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: s * 0.5, color: "#0B0B0B", letterSpacing: 1 }}>KICK</div>
);

const Row: React.FC<{ mark: React.ReactNode; name: string; url: string }> = ({ mark, name, url }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 30, padding: "26px 34px", borderRadius: 28, background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.18)", backdropFilter: "blur(14px)" }}>
    {mark}
    <div>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 28, color: "rgba(255,255,255,0.65)", letterSpacing: 1 }}>{name}</div>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 44, color: "#fff", marginTop: 2 }}>{url}</div>
    </div>
  </div>
);

const Hikaye: React.FC<{ bg: string }> = ({ bg }) => (
  <AbsoluteFill style={{ background: "#141416" }}>
    {/* full-size blurred copy fills the frame; the scene itself sits a bit smaller and lower so the head stays under the title */}
    <Img src={staticFile(bg)} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover", filter: "blur(24px) brightness(0.7)", scale: 1.1 }} />
    <Img src={staticFile(bg)} style={{ position: "absolute", left: (1080 - 842) / 2, top: 150, width: 842, height: 1497, objectFit: "cover", WebkitMaskImage: "radial-gradient(ellipse 70% 62% at 50% 46%, #000 62%, transparent 100%)", maskImage: "radial-gradient(ellipse 70% 62% at 50% 46%, #000 62%, transparent 100%)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,10,12,0.55) 0%, rgba(10,10,12,0) 26%, rgba(10,10,12,0) 52%, rgba(10,10,12,0.78) 74%, rgba(10,10,12,0.9) 100%)" }} />
    <div style={{ position: "absolute", left: 90, right: 90, top: 250, textAlign: "center" }}>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 10, color: "rgba(255,255,255,0.75)" }}>SIDECUTTERR</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 112, color: "#fff", marginTop: 14, letterSpacing: -2 }}>Takip et</div>
    </div>
    <div style={{ position: "absolute", left: 90, right: 90, top: 1250, display: "flex", flexDirection: "column", gap: 26 }}>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 38, lineHeight: 1.35, color: "rgba(255,255,255,0.88)", textAlign: "center", marginBottom: 14 }}>
        Canlı yayınlar ve yakında<br />kendi oyun kliplerimiz
      </div>
      <Row mark={<YouTubeMark s={74} />} name="YouTube" url="@sidecutterr" />
      <Row mark={<KickMark s={74} />} name="Kick" url="kick.com/sidecutterr" />
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, color: "rgba(255,255,255,0.6)", textAlign: "center", marginTop: 8, letterSpacing: 1 }}>Bağlantılar profilde</div>
    </div>
  </AbsoluteFill>
);

// the liked first-style story (ChatGPT scene + clean headline) with one small line of our own
const Not: React.FC<{ bg: string; y: number; left?: number }> = ({ bg, y, left = 0 }) => (
  <AbsoluteFill>
    <Img src={staticFile(bg)} style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }} />
    <div style={{ position: "absolute", left, right: 0, top: y, textAlign: "center" }}>
      <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 34, color: "#fff", padding: "12px 28px", borderRadius: 40, background: "rgba(0,0,0,0.55)", letterSpacing: 0.5 }}>Bağlantılar profilde</span>
    </div>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="HikayeA" component={Hikaye} defaultProps={{ bg: "sahne_a.png" }} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="NotA" component={Not} defaultProps={{ bg: "hikaye_a2.png", y: 1756 }} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="NotB" component={Not} defaultProps={{ bg: "hikaye_b2.png", y: 1078, left: 500 }} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="HikayeB" component={Hikaye} defaultProps={{ bg: "sahne_b.png" }} durationInFrames={1} fps={30} width={1080} height={1920} />
  </>
);
