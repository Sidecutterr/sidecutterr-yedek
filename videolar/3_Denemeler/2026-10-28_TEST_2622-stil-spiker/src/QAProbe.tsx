// Kalite kontrol ölçer (kullanıcı 2026-10-25). Sadece kontrol.py `--props '{"qa":{...}}'` ile render ettiğinde çalışır,
// normal render'da hiçbir şey yapmaz. Her karede ekrandaki yazıları/görselleri ölçer ve sorunları console'a "QA\t{json}"
// satırı olarak yazar; kontrol.py bunları toplar. Videonun EN SONUNA (son çocuk olarak) koy: <QAProbe />
//
// Bileşenlerin yardımı (isteğe bağlı ama önerilir):
//   imleç:  data-qa-cursor  data-qa-x={ucX} data-qa-y={ucY} data-qa-click={tıklama karesiyse 1}
//   hedef:  data-qa-target="model-menu"   (tıklanabilir her sahte düğme / satır)
//   yok say: data-qa-ignore  (bilerek taşan / çakışan süs öğeleri)
import { useEffect } from "react";
import { continueRender, delayRender, getInputProps, useCurrentFrame, useVideoConfig } from "remotion";

type QA = { guvenli?: [number, number] } | true;
type Box = { l: number; t: number; r: number; b: number };

const area = (a: Box) => Math.max(0, a.r - a.l) * Math.max(0, a.b - a.t);
const inter = (a: Box, b: Box): Box => ({ l: Math.max(a.l, b.l), t: Math.max(a.t, b.t), r: Math.min(a.r, b.r), b: Math.min(a.b, b.b) });
const boxOf = (r: DOMRect): Box => ({ l: r.left, t: r.top, r: r.right, b: r.bottom });
const BRAND = /(^|[^A-ZÇĞİÖŞÜ])(Aİ|GEMİNİ|OPENAİ|CHATGPT\S*İ|CLAUDE\S*İ|Mİ?DJOURNEY|Lİ?NUX)([^A-ZÇĞİÖŞÜ]|$)/;

function opacity(el: Element): number {
  let o = 1;
  for (let e: Element | null = el; e && e !== document.body; e = e.parentElement) {
    const s = getComputedStyle(e);
    if (s.display === "none" || s.visibility === "hidden") return 0;
    o *= parseFloat(s.opacity || "1");
  }
  return o;
}

function ignored(el: Element) {
  return !!el.closest("[data-qa-ignore],[data-qa-cursor]");
}

function hasSkin(e: Element) {
  const s = getComputedStyle(e);
  const bg = s.backgroundColor && !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor);
  return bg || parseFloat(s.borderTopWidth) > 0 || parseFloat(s.borderLeftWidth) > 0 || s.backgroundImage !== "none";
}

function opaque(e: Element) {
  if (["IMG", "VIDEO", "CANVAS"].includes(e.tagName)) return true; // a picture / video frame hides what is under it
  const s = getComputedStyle(e);
  const m = s.backgroundColor.match(/rgba?\(([^)]+)\)/);
  const a = m ? (m[1].split(",")[3] === undefined ? 1 : parseFloat(m[1].split(",")[3])) : 0;
  return a > 0.85 || s.backgroundImage !== "none";
}

// true when, at the middle of the overlap, one text is hidden under an opaque card that sits above it
function occluded(a: Element, b: Element, box: Box) {
  const stack = document.elementsFromPoint((box.l + box.r) / 2, (box.t + box.b) / 2);
  const ia = stack.findIndex((e) => e === a || a.contains(e)), ib = stack.findIndex((e) => e === b || b.contains(e));
  if (ia < 0 || ib < 0) return true; // one of them is not actually drawn there
  const [top, low, lowEl] = ia < ib ? [ia, ib, b] : [ib, ia, a];
  for (let k = top; k < low; k++) if (!stack[k].contains(lowEl) && opaque(stack[k])) return true;
  return false;
}

const inset = (b: Box): Box => { const d = (b.b - b.t) * 0.18; return { l: b.l, r: b.r, t: b.t + d, b: b.b - d }; };

function card(el: Element, W: number, H: number): Element | null {
  if (hasSkin(el)) return null; // a badge / pill: it is its own card
  for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) {
    const s = getComputedStyle(e);
    const bg = s.backgroundColor && !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor);
    const border = parseFloat(s.borderTopWidth) > 0 || parseFloat(s.borderLeftWidth) > 0;
    const clip = s.overflow !== "visible";
    const r = e.getBoundingClientRect();
    if ((bg || border || clip || s.backgroundImage !== "none") && r.width * r.height < W * H * 0.85) return e;
  }
  return null;
}

function textBox(el: Element): Box | null {
  const rng = document.createRange();
  let box: Box | null = null;
  el.childNodes.forEach((n) => {
    if (n.nodeType !== 3 || !(n.textContent || "").trim()) return;
    rng.selectNodeContents(n);
    for (const r of Array.from(rng.getClientRects())) {
      if (r.width < 1 || r.height < 1) continue;
      const b = boxOf(r);
      box = box ? { l: Math.min(box.l, b.l), t: Math.min(box.t, b.t), r: Math.max(box.r, b.r), b: Math.max(box.b, b.b) } : b;
    }
  });
  return box;
}

function measure(frame: number, W: number, H: number, qa: QA) {
  const out: object[] = [];
  const push = (t: string, m: string, k: string) => out.push({ f: frame, t, m, k });
  const label = (el: Element) => ((el as HTMLElement).innerText || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 50);

  // 1) visible text pieces
  const texts: { el: Element; box: Box; txt: string }[] = [];
  document.body.querySelectorAll("*").forEach((el) => {
    if (ignored(el) || ["SCRIPT", "STYLE"].includes(el.tagName)) return;
    const box = textBox(el);
    if (!box || area(box) < 4 || opacity(el) < 0.6) return;
    const txt = Array.from(el.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim();
    if (txt.length < 2) return;
    texts.push({ el, box, txt });
  });

  for (const { el, box, txt } of texts) {
    if (box.l < -4 || box.t < -4 || box.r > W + 4 || box.b > H + 4) push("cerceve_disi", `"${txt.slice(0, 40)}" çerçevenin dışına taşıyor`, "c:" + txt);
    const c = card(el, W, H);
    if (c) {
      const cb = boxOf(c.getBoundingClientRect());
      if (box.l < cb.l - 3 || box.t < cb.t - 3 || box.r > cb.r + 3 || box.b > cb.b + 3) push("tasma", `"${txt.slice(0, 40)}" kendi kartından taşıyor`, "t:" + txt);
    }
    if (qa !== true && qa.guvenli && H > W && (box.t < qa.guvenli[0] || box.b > qa.guvenli[1]))
      push("guvenli_alan", `"${txt.slice(0, 40)}" Shorts güvenli alanı dışında (y ${Math.round(box.t)}-${Math.round(box.b)})`, "g:" + txt);
    if (BRAND.test(txt)) push("buyuk_harf", `"${txt.slice(0, 40)}": marka adı büyük harfe yanlış çevrilmiş (İ)`, "b:" + txt);
  }

  // 2) text-on-text overlaps (not parent/child)
  for (let i = 0; i < texts.length; i++)
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i], b = texts[j];
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      const ov = inter(inset(a.box), inset(b.box));
      const x = area(ov);
      if ((x > 150 || x > 0.03 * Math.min(area(a.box), area(b.box))) && !occluded(a.el, b.el, ov))
        push("cakisma", `"${a.txt.slice(0, 30)}" ile "${b.txt.slice(0, 30)}" üst üste`, "o:" + [a.txt, b.txt].sort().join("|"));
    }

  // 2b) a label / name plate (text on its own background) half on a picture's edge (kullanıcı 2026-10-25, TFT
  //     "ÖNCÜ MORGANA"): fully inside a picture is fine, fully outside is fine, sitting on the edge is not.
  const pics = Array.from(document.body.querySelectorAll("img,video,canvas")).filter((p) => !ignored(p) && opacity(p) > 0.6)
    .map((p) => ({ p, b: boxOf(p.getBoundingClientRect()) })).filter(({ b }) => area(b) > W * H * 0.02);
  for (const { el, txt } of texts) {
    const plate = hasSkin(el) ? el : el.parentElement && hasSkin(el.parentElement) ? el.parentElement : null;
    if (!plate) continue;
    const lb = boxOf(plate.getBoundingClientRect());
    for (const { p, b } of pics) {
      if (plate.contains(p) || p.contains(plate)) continue;
      const x = area(inter(lb, b));
      if (x > area(lb) * 0.08 && x < area(lb) * 0.92)
        push("etiket_kenar", `"${txt.slice(0, 30)}" etiketi bir görselin kenarına biniyor (ya tamamen içinde ya tamamen dışında olsun)`, "e:" + txt);
    }
  }

  // 3) pictures/videos sticking out of their card
  document.body.querySelectorAll("img,video,canvas").forEach((el) => {
    if (ignored(el) || opacity(el) < 0.6) return;
    const c = card(el, W, H);
    if (!c) return;
    const b = boxOf(el.getBoundingClientRect()), cb = boxOf(c.getBoundingClientRect());
    const s = getComputedStyle(c);
    if (s.overflow !== "visible") return; // the card clips it
    if (b.l < cb.l - 3 || b.t < cb.t - 3 || b.r > cb.r + 3 || b.b > cb.b + 3) {
      const src = (el.getAttribute("src") || el.tagName).split("/").pop();
      push("tasma", `görsel ${src} kartından taşıyor`, "ti:" + src);
    }
  });

  // 3b) mascot / object pictures cut by the frame edge (kullanıcı 2026-10-25: maskotun kafası sol kenardan çıkıyordu).
  // Only pictures marked data-qa-gorsel; full-bleed backgrounds and clips are meant to cross the edge.
  document.body.querySelectorAll("[data-qa-gorsel]").forEach((el) => {
    if (ignored(el) || opacity(el) < 0.6) return;
    const b = boxOf(el.getBoundingClientRect());
    const w = b.r - b.l, h = b.b - b.t;
    if (b.l < -0.04 * w || b.r > W + 0.04 * w || b.t < -0.04 * h || b.b > H + 0.04 * h) {
      const src = (el.getAttribute("src") || el.tagName).split("/").pop();
      push("gorsel_kenar", `görsel ${src} ekranın kenarından taşıyor (kesiliyor)`, "gk:" + src);
    }
  });

  // 4) clicks: the cursor tip must be on a target
  document.body.querySelectorAll('[data-qa-cursor][data-qa-click="1"]').forEach((cur) => {
    const x = parseFloat(cur.getAttribute("data-qa-x") || "NaN"), y = parseFloat(cur.getAttribute("data-qa-y") || "NaN");
    if (isNaN(x)) return;
    const under = document.elementsFromPoint(x, y).filter((e) => !ignored(e) && e !== document.body && e !== document.documentElement);
    const tgt = under.find((e) => e.closest("[data-qa-target]"));
    if (tgt) {
      push("tiklama_ok", `tıklama hedefte: ${tgt.closest("[data-qa-target]")!.getAttribute("data-qa-target")}`, "ok:" + Math.round(x) + "," + Math.round(y));
      return;
    }
    const small = under.find((e) => { const r = e.getBoundingClientRect(); return r.width * r.height < W * H * 0.2 && label(e); });
    if (small) push("tiklama_bilgi", `tıklama "${label(small)}" üstünde (hedef etiketi yok, gözle doğrula)`, "tb:" + Math.round(x) + "," + Math.round(y));
    else push("tiklama_bosluga", `tıklama (${Math.round(x)},${Math.round(y)}) boşluğa / büyük bir zemine denk geliyor`, "tx:" + Math.round(x) + "," + Math.round(y));
  });

  for (const o of out) console.log("QA\t" + JSON.stringify(o));
}

export const QAProbe: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const qa = (getInputProps() as { qa?: QA }).qa;
  useEffect(() => {
    if (!qa) return;
    const h = delayRender("qa-olcum");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      try { measure(frame, width, height, qa); } catch (e) { console.log("QA\t" + JSON.stringify({ f: frame, t: "hata", m: String(e), k: "err" })); }
      continueRender(h);
    }));
  }, [frame, qa, width, height]);
  return null;
};
