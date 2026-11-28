// Bütün still'leri (ya da verilen id'leri) PNG olarak cikti/ altına çıkarır.
// node cikar.mjs [id ...]
import { bundle } from "@remotion/bundler";
import { getCompositions, renderStill } from "@remotion/renderer";
import path from "node:path";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const CHROME = path.resolve(HERE, "../../../../_sistem/chrome/win64/chrome-headless-shell-win64/chrome-headless-shell.exe");
const istenen = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.join(HERE, "src/index.ts"), publicDir: path.join(HERE, "public") });
const comps = await getCompositions(serveUrl, { browserExecutable: CHROME });
for (const c of comps) {
  if (c.durationInFrames !== 1) continue;
  if (istenen.length && !istenen.includes(c.id)) continue;
  const saydam = /^(Kamera|Etiket)/.test(c.id);
  const out = path.join(HERE, "cikti", "statik", `${c.id}.png`);
  await renderStill({ composition: c, serveUrl, output: out, imageFormat: "png", browserExecutable: CHROME, scale: process.env.OLCEK === "2k" ? 4 / 3 : Number(process.env.OLCEK || 1) });
  console.log("ok", c.id);
}
