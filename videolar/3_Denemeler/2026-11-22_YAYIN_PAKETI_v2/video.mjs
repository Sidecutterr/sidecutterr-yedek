// node video.mjs <id...>            -> cikti/hareketli/<id>.webm (saydam: VP9 alfa) / .mp4 (opak)
// node video.mjs --kare <id> 0,10,20 -> cikti/kare/<id>_<n>.png (kontrol için)
import { bundle } from "@remotion/bundler";
import { getCompositions, renderMedia, renderStill } from "@remotion/renderer";
import path from "node:path";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const CHROME = path.resolve(HERE, "../../../../_sistem/chrome/win64/chrome-headless-shell-win64/chrome-headless-shell.exe");
const a = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.join(HERE, "src/index.ts"), publicDir: path.join(HERE, "public") });
const comps = await getCompositions(serveUrl, { browserExecutable: CHROME });
const bul = (id) => comps.find((c) => c.id === id) ?? (() => { throw new Error("yok: " + id); })();
if (a[0] === "--kare") {
  const c = bul(a[1]);
  for (const n of a[2].split(",").map(Number)) {
    await renderStill({ composition: c, serveUrl, frame: n, output: path.join(HERE, "cikti", "kare", `${c.id}_${n}.png`), imageFormat: "png", browserExecutable: CHROME, scale: Number(process.env.OLCEK || 1) });
  }
  console.log("kareler ok");
} else {
  const saydamlar = new Set(["Stinger", "TakipUyari"]);
  for (const id of a) {
    const c = bul(id);
    const saydam = id.includes("Stinger") || id.includes("-Uyari-") || id.includes("-Ornek-");
    const out = path.join(HERE, "cikti", "hareketli", `${id}.${saydam ? "webm" : "mp4"}`);
    await renderMedia({
      composition: c, serveUrl, outputLocation: out, browserExecutable: CHROME,
      ...(saydam ? { codec: "vp9", imageFormat: "png", pixelFormat: "yuva420p" } : { codec: "h264", imageFormat: "png", crf: Number(process.env.CRF || 18), x264Preset: "slow" }),
      scale: process.env.OLCEK === "2k" ? 4 / 3 : Number(process.env.OLCEK || 1),
    });
    console.log("ok", out);
  }
}
