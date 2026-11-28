// Kalite kontrol ölçer (kullanıcı 2026-10-25). Sadece kontrol.py `--props '{"qa":{...}}'` ile render ettiğinde çalışır,
// normal render'da hiçbir şey yapmaz. Her karede ekrandaki yazıları/görselleri ölçer ve sorunları console'a "QA\t{json}"
// satırı olarak yazar; kontrol.py bunları toplar. Videonun EN SONUNA (son çocuk olarak) koy: <QAProbe />
//
// Bileşenlerin yardımı (isteğe bağlı ama önerilir):
//   imleç:  data-qa-cursor  data-qa-x={ucX} data-qa-y={ucY} data-qa-click={tıklama karesiyse 1}
//   hedef:  data-qa-target="model-menu"   (tıklanabilir her sahte düğme / satır)
//   yok say: data-qa-ignore  (bilerek taşan / çakışan süs öğeleri)
//   yorum kartı: data-qa-yorum        (G20: yanında klip/görsel olmalı)
//   model/şirket kartı: data-qa-model="Claude Opus 5.5"   (G22: içinde gerçek logo img/svg olmalı)
//   işaretsiz kart da: yazısında bilinen marka/model adı geçiyorsa logo aranır (2026-10-31); bilerek yoksa
//   data-qa-logo-yok="gerekçe" (ör. "kullanıcının mesajı, logo değil")
import { useEffect } from "react";
import { continueRender, delayRender, getInputProps, useCurrentFrame, useVideoConfig } from "remotion";

type QA = { guvenli?: [number, number]; markalar?: string[] } | true;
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

  // 1b) G26/G27: a big emoji used as the picture of a card/concept (kullanıcı 2026-10-30: logo / ChatGPT görseli olmalı)
  document.body.querySelectorAll("*").forEach((el) => {
    if (ignored(el) || opacity(el) < 0.6) return;
    const own = Array.from(el.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim();
    if (!own || !/^[\p{Extended_Pictographic}️‍\s]+$/u.test(own)) return;
    if (parseFloat(getComputedStyle(el).fontSize) >= 60) push("emoji_ikon", `büyük emoji "${own}" görsel yerine kullanılmış (logo ya da ChatGPT görseli olmalı)`, "e:" + own);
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

  // 5) G23: a picture drawn over a text (kullanıcı 2026-10-28, Çin v4 12:48: Mac yığını GLM satırının üstünde)
  const shown = Array.from(document.body.querySelectorAll("img,video,canvas")).filter((p) => !ignored(p) && opacity(p) > 0.6)
    .map((p) => ({ p, b: boxOf(p.getBoundingClientRect()), src: (p.getAttribute("src") || p.tagName).split("/").pop() || p.tagName }));
  for (const { el, box, txt } of texts) {
    for (const { p, b, src } of shown) {
      if (p.contains(el) || el.contains(p)) continue;
      const ov = inter(inset(box), b);
      if (area(ov) < Math.max(60, 0.15 * area(box))) continue;
      const stack = document.elementsFromPoint((ov.l + ov.r) / 2, (ov.t + ov.b) / 2);
      const ip = stack.indexOf(p), it = stack.findIndex((e) => e === el || el.contains(e));
      if (ip >= 0 && it >= 0 && ip < it)
        push("gorsel_binme", `görsel ${src} "${txt.slice(0, 30)}" yazısının üstüne biniyor`, "gb:" + src + "|" + txt);
    }
  }

  // 5a) G28: a framed shape (card, circle, box with a border) running off the screen (kullanıcı 2026-10-31 öncesi, "çerçeve" dairesi sağdan taştı)
  document.body.querySelectorAll("*").forEach((el) => {
    if (ignored(el) || opacity(el) < 0.6) return;
    const s = getComputedStyle(el);
    if (!(parseFloat(s.borderTopWidth) >= 2 || parseFloat(s.borderLeftWidth) >= 2)) return;
    const b = boxOf(el.getBoundingClientRect());
    const w = b.r - b.l, h = b.b - b.t;
    if (w * h < 20000 || w * h > W * H * 0.9) return;
    const out = Math.max(0, -b.l) + Math.max(0, b.r - W) + Math.max(0, -b.t) + Math.max(0, b.b - H);
    if (out > 0.03 * Math.min(w + h, W)) push("sekil_tasma", `çerçeveli şekil (${Math.round(w)}x${Math.round(h)}) ekranın dışına taşıyor`, "st:" + Math.round(b.l) + "," + Math.round(b.t) + "," + Math.round(w));
  });

  // 5c) G31: a short text (≤3 words, its own box) broken over two lines (kullanıcı 2026-10-31, İstanbul: "→ indir →" flex
  //     satırında sıkışıp ikiye bölündü). A short phrase inside a running paragraph wraps normally: not counted.
  for (const { el, txt } of texts) {
    // ≤20 characters: a squeezed label ("→ indir →", "7.0 sn"); longer titles wrapping in a card are normal (measured 31 Oct)
    if (txt.length > 20 || label(el).length > 20 || label(el).split(" ").length > 3 || el.querySelector("br")) continue;
    const pd = el.parentElement ? getComputedStyle(el.parentElement).display : "";
    if (getComputedStyle(el).display === "inline" && !/flex|grid/.test(pd)) continue;
    const rng = document.createRange();
    const tops: number[] = [];
    el.childNodes.forEach((n) => {
      if (n.nodeType !== 3 || !(n.textContent || "").trim()) return;
      rng.selectNodeContents(n);
      for (const r of Array.from(rng.getClientRects()))
        if (r.width >= 1 && !tops.some((t) => Math.abs(t - r.top) < r.height * 0.5)) tops.push(r.top);
    });
    if (tops.length > 1) push("kirik_satir", `kısa yazı "${txt.slice(0, 30)}" ${tops.length} satıra bölünmüş`, "ks:" + txt);
  }

  // 5d) G32: a label / pill sitting on the edge of a framed shape (kullanıcı 2026-10-31, İstanbul "çerçeve" dairesi: konu
  //     etiketleri dairenin kenarından dışarı taştı). Fully inside or fully outside is fine. Tilted stamps are meant to sit on edges.
  const framed = Array.from(document.body.querySelectorAll("*")).filter((el) => {
    if (ignored(el) || opacity(el) < 0.6) return false;
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return (parseFloat(s.borderTopWidth) >= 2 || parseFloat(s.borderLeftWidth) >= 2) && r.width * r.height >= 20000 && r.width * r.height <= W * H * 0.9;
  }).map((el) => {
    const b = boxOf(el.getBoundingClientRect());
    const raw = getComputedStyle(el).borderTopLeftRadius;
    const rad = raw.endsWith("%") ? (parseFloat(raw) / 100) * (b.r - b.l) : parseFloat(raw) || 0;
    return { el, b, rad: Math.min(rad, (b.r - b.l) / 2, (b.b - b.t) / 2) };
  });
  const insideShape = (x: number, y: number, b: Box, r: number) => {
    if (x < b.l || x > b.r || y < b.t || y > b.b) return false;
    const cx = Math.min(Math.max(x, b.l + r), b.r - r), cy = Math.min(Math.max(y, b.t + r), b.b - r);
    return (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
  };
  const tilted = (e: Element) => { const m = getComputedStyle(e).transform.match(/matrix\(([^,]+), ([^,]+)/); return !!m && Math.abs(parseFloat(m[2])) > 0.02; };
  for (const { el, txt } of texts) {
    const plate = hasSkin(el) ? el : el.parentElement && hasSkin(el.parentElement) ? el.parentElement : null;
    if (!plate || tilted(plate) || (plate.parentElement && tilted(plate.parentElement))) continue;
    const lb = boxOf(plate.getBoundingClientRect());
    const pts = [[lb.l + 2, lb.t + 2], [lb.r - 2, lb.t + 2], [lb.l + 2, lb.b - 2], [lb.r - 2, lb.b - 2],
      [(lb.l + lb.r) / 2, lb.t + 2], [(lb.l + lb.r) / 2, lb.b - 2], [lb.l + 2, (lb.t + lb.b) / 2], [lb.r - 2, (lb.t + lb.b) / 2]];
    for (const { el: sh, b, rad } of framed) {
      if (sh === plate || sh.contains(plate) || plate.contains(sh) || area(inter(lb, b)) < 1) continue;
      const inn = pts.filter(([x, y]) => insideShape(x, y, b, rad)).length;
      if (inn > 0 && inn < pts.length)
        push("sekil_kenar", `"${txt.slice(0, 30)}" etiketi bir şeklin (${Math.round(b.r - b.l)}x${Math.round(b.b - b.t)}) kenarına biniyor: ya tamamen içinde ya tamamen dışında`, "sk:" + txt);
    }
  }

  // 5e) G33: a big panel / window (solid background, 20–85% of the screen) with (almost) nothing on it (kullanıcı 2026-10-31,
  //     İstanbul: temsili tarayıcıda sonuçlar yüklenirken 1,5 sn boş sayfa; G19 tüm ekrana baktığı için yakalamadı).
  //     Every drawn picture counts as content here, decorative (data-qa-ignore) ones too: a clip window is full, not empty.
  const things = [...texts.map(({ el, box }) => ({ el, b: box })),
    ...Array.from(document.body.querySelectorAll("img,video,canvas,svg")).filter((s) => opacity(s) > 0.6).map((s) => ({ el: s, b: boxOf(s.getBoundingClientRect()) }))];
  document.body.querySelectorAll("*").forEach((el) => {
    if (ignored(el) || opacity(el) < 0.6) return;
    const st = getComputedStyle(el);
    const m = st.backgroundColor.match(/rgba?\(([^)]+)\)/);
    const alpha = m ? (m[1].split(",")[3] === undefined ? 1 : parseFloat(m[1].split(",")[3])) : 0;
    if (alpha < 0.85) return;
    const r0 = el.getBoundingClientRect();
    if (parseFloat(st.borderTopLeftRadius) >= 0.4 * Math.min(r0.width, r0.height)) return; // a circle / pill is a shape, not a panel
    const vis = inter(boxOf(r0), { l: 0, t: 0, r: W, b: H });
    const A = area(vis);
    if (A < W * H * 0.2 || A > W * H * 0.85) return;
    let cov = 0;
    for (const t of things) cov += area(inter(t.b, vis));
    el.querySelectorAll("*").forEach((c) => {
      if (opacity(c) < 0.6 || !hasSkin(c)) return;
      const x = area(inter(boxOf(c.getBoundingClientRect()), vis));
      if (x < A * 0.25) cov += x;
    });
    if (cov < A * 0.08)
      push("bos_panel", `${Math.round(vis.r - vis.l)}x${Math.round(vis.b - vis.t)} panel neredeyse boş (%${Math.round((100 * cov) / A)} dolu)`, "bp:" + Math.round(vis.l) + "," + Math.round(vis.t));
  });

  // 5f) G34: a wall of pictures (collage) bleeding off both sides but stopping short of the bottom/top (or of a side):
  //     the background shows as an empty strip (kullanıcı 2026-10-31, İstanbul: kolajın altında siyah şerit). Decorative
  //     (data-qa-ignore) pictures count here: a collage is usually marked so.
  const wall = Array.from(document.body.querySelectorAll("img,video,canvas")).filter((p) => opacity(p) > 0.6)
    .map((p) => boxOf(p.getBoundingClientRect())).filter((b) => area(inter(b, { l: 0, t: 0, r: W, b: H })) > W * H * 0.005);
  if (wall.length >= 6) {
    const U = wall.reduce((a, b) => ({ l: Math.min(a.l, b.l), t: Math.min(a.t, b.t), r: Math.max(a.r, b.r), b: Math.max(a.b, b.b) }));
    const bare = (x: number, y: number) => {
      const top = document.elementsFromPoint(x, y)[0];
      return !top || top === document.body || top === document.documentElement || area(boxOf(top.getBoundingClientRect())) >= W * H * 0.85;
    };
    const strip = (side: string, gap: number, full: number, pts: [number, number][]) => {
      if (gap > full * 0.01 && gap < full * 0.25 && pts.every(([x, y]) => bare(x, y)))
        push("kolaj_serit", `görsel duvarının ${side} ${Math.round(gap)} px boş şerit kalıyor`, "ks2:" + side);
    };
    if (U.l <= 2 && U.r >= W - 2) {
      strip("altında", H - U.b, H, [0.2, 0.5, 0.8].map((k) => [W * k, (U.b + H) / 2] as [number, number]));
      strip("üstünde", U.t, H, [0.2, 0.5, 0.8].map((k) => [W * k, U.t / 2] as [number, number]));
    }
    if (U.t <= 2 && U.b >= H - 2) {
      strip("sağında", W - U.r, W, [0.2, 0.5, 0.8].map((k) => [(U.r + W) / 2, H * k] as [number, number]));
      strip("solunda", U.l, W, [0.2, 0.5, 0.8].map((k) => [U.l / 2, H * k] as [number, number]));
    }
  }

  // 5b) G25: a picture hidden BEHIND something else (kullanıcı 2026-10-30, montaj masası: klipler şeritlerin arkasına düştü)
  for (const { p, b, src } of shown) {
    if (area(b) > W * H * 0.5 || area(b) < 2000) continue;
    let pts = 0, hid = 0;
    for (let i = 1; i <= 5; i++)
      for (let j = 1; j <= 5; j++) {
        const x = b.l + ((b.r - b.l) * i) / 6, y = b.t + ((b.b - b.t) * j) / 6;
        if (x < 0 || y < 0 || x > W || y > H) continue;
        const stack = document.elementsFromPoint(x, y);
        const ip = stack.indexOf(p);
        if (ip < 0) continue;
        pts++;
        // something opaque above the picture that is neither inside it nor one of its own frames, and not a small label on it
        if (stack.slice(0, ip).some((e) => !ignored(e) && !e.contains(p) && !p.contains(e) && opaque(e) && opacity(e) > 0.6 && area(boxOf(e.getBoundingClientRect())) > 0.5 * area(b))) hid++;
      }
    if (pts >= 5 && hid / pts > 0.4) push("gorsel_ortu", `görsel ${src} başka bir öğenin arkasında kalıyor (%${Math.round((100 * hid) / pts)} örtülü)`, "go:" + src);
  }

  // 6) G5: background clip / picture darkened (a dark see-through layer over it, or brightness < 0.8; kullanıcı 2026-10-24)
  for (const { p, b, src } of shown) {
    if (area(b) < W * H * 0.5) continue;
    for (let e: Element | null = p; e && e !== document.body; e = e.parentElement) {
      const m = getComputedStyle(e).filter.match(/brightness\(([\d.]+)\)/);
      if (m && parseFloat(m[1]) < 0.8) push("karartma", `arka plan ${src} karartılmış (brightness ${m[1]})`, "kb:" + src);
    }
    const stack = document.elementsFromPoint(W / 2, H / 2);
    for (const e of stack.slice(0, Math.max(0, stack.indexOf(p)))) {
      const r = e.getBoundingClientRect();
      const c = getComputedStyle(e).backgroundColor.match(/rgba\((\d+), (\d+), (\d+), ([\d.]+)\)/);
      if (r.width * r.height >= W * H * 0.85 && c && +c[1] < 40 && +c[2] < 40 && +c[3] < 40 && +c[4] >= 0.25 && +c[4] < 0.95)
        push("karartma", `arka plan ${src} üstünde karartma katmanı (siyah %${Math.round(+c[4] * 100)})`, "kk:" + src);
    }
  }

  // G21 (kavram görseli) is not measured here: tried 2026-10-29, app screens drawn with divs look like text cards
  // (88% false alarms on the ChatGPT+Remotion video). It stays an eye check.
  const content = shown.filter(({ b }) => area(b) > W * H * 0.02 && area(b) < W * H * 0.8);

  // 8) G20: a comment card never stands alone (data-qa-yorum): next to it a clip / picture (kullanıcı 2026-10-27)
  const yorum = Array.from(document.body.querySelectorAll("[data-qa-yorum]")).filter((y) => opacity(y) > 0.6);
  if (yorum.length && !content.some(({ p }) => !yorum.some((y) => y.contains(p))))
    push("yorum_yalniz", "yorum kartı tek başına: yanında ilgili klip/görsel yok", "yy");

  // 9) G22: a model / company card (data-qa-model) carries the real logo (kullanıcı 2026-10-27)
  document.body.querySelectorAll("[data-qa-model]").forEach((m) => {
    if (opacity(m) < 0.6 || m.querySelector("img,svg,canvas")) return;
    const name = m.getAttribute("data-qa-model") || label(m);
    push("logo_yok", `model kartı "${name}" logosuz (gerçek logo PNG/SVG)`, "lg:" + name);
  });

  // 9b) G22 by default (inceltme Faz 7 madde 3; kullanıcı 2026-10-30, İstanbul: Chrome/Claude kartında logo yerine emoji):
  //     a card whose text names a known brand / model (kontrol.py passes the list) carries a logo (img/svg/canvas).
  //     Logo left out on purpose: data-qa-logo-yok="gerekçe" on the card (or around it); the report shows the reason.
  const names = qa !== true && qa.markalar ? qa.markalar : [];
  if (names.length) {
    const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(^|[^\\p{L}\\p{N}])(${names.map(esc).join("|")})(?=$|[^\\p{L}\\p{N}])`, "u");
    const done = new Set<Element>();
    for (const { el, txt } of texts) {
      const m = txt.match(re);
      const c = m ? (hasSkin(el) ? el : card(el, W, H)) : null;
      if (!m || !c || done.has(c)) continue;
      done.add(c);
      if (c.querySelector("img,svg,canvas") || c.closest("[data-qa-model]")) continue; // data-qa-model: checked in 9
      const why = c.closest("[data-qa-logo-yok]")?.getAttribute("data-qa-logo-yok");
      const cb = c.getBoundingClientRect();
      if (why) push("logo_bilerek_yok", `"${m[2]}" geçen kartta logo yok, gerekçe: ${why}`, "lb:" + m[2] + "|" + why);
      else push("logo_yok_marka", `"${m[2]}" geçen kartta logo yok ("${txt.slice(0, 30)}"): gerçek logo PNG/SVG koy ya da data-qa-logo-yok="gerekçe"`,
        "lg:" + m[2] + "@" + Math.round(cb.left) + "," + Math.round(cb.top));
    }
  }

  for (const o of out) console.log("QA\t" + JSON.stringify(o));
}

export const QAProbe: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const qa = (getInputProps() as { qa?: QA }).qa;
  useEffect(() => {
    if (!qa) return;
    const h = delayRender("qa-olcum");
    // Wait until every other delayRender (OffthreadVideo frames, images) is done: before 31 Oct the probe measured too
    // early and clip windows had no picture in them yet (G33 false alarms; also G23/G25 never saw clips). Max ~4 s.
    const t0 = Date.now();
    const pending = () => ((window as unknown as { remotion_delayRenderHandles?: number[] }).remotion_delayRenderHandles || []).filter((x) => x !== h).length;
    const run = () => {
      if (pending() > 0 && Date.now() - t0 < 4000) return void setTimeout(run, 30);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        try { measure(frame, width, height, qa); } catch (e) { console.log("QA\t" + JSON.stringify({ f: frame, t: "hata", m: String(e), k: "err" })); }
        continueRender(h);
      }));
    };
    run();
  }, [frame, qa, width, height]);
  return null;
};
