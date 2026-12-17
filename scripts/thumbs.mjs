// Gera as miniaturas de public/projects/ a partir dos sites no ar.
// Uso: npm run gen:thumbs
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const destino = (nome) => join(raiz, "public/projects", nome);

// O hero desses sites ocupa ~93% da altura da viewport. A captura é mais alta
// que o recorte para a seção seguinte não aparecer no rodapé da miniatura.
const SHOT = { width: 1024, height: 900 };
const CROP = { width: 1024, height: 717 };
const OUT = { width: 480, height: 336 };

const singles = [
  { url: "https://www.draanajuliamoreira.com.br", out: "ana-julia" },
  { url: "https://www.balestrawebstudio.com.br", out: "balestra-studio" },
];

// Grade 2x2 do projeto "Templates por nicho".
const grid = [
  "https://odonto-advanced-demo.vercel.app/",
  "https://contabilidade-advanced-demo.vercel.app/",
  "https://academia-advanced-demo.vercel.app/",
  "https://estetica-automotiva-advanced-demo.vercel.app/",
];

const tmp = await mkdtemp(join(tmpdir(), "thumbs-"));
const browser = await chromium.launch();

async function capture(url, file) {
  const page = await browser.newPage({
    viewport: SHOT,
    deviceScaleFactor: 1,
  });
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);

  // Rola até o fim para carregar as imagens lazy.
  await page.evaluate(async () => {
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 600));
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(600);

  const path = join(tmp, file);
  await page.screenshot({ path, clip: { x: 0, y: 0, ...CROP } });
  await page.close();
  console.log(`  capturado  ${url}`);
  return path;
}

for (const { url, out } of singles) {
  const raw = await capture(url, `${out}.png`);
  await sharp(raw)
    .resize(OUT.width, OUT.height)
    .webp({ quality: 82 })
    .toFile(destino(`${out}.webp`));
  console.log(`public/projects/${out}.webp`);
}

const half = { width: OUT.width / 2, height: OUT.height / 2 };
const tiles = [];
for (const [i, url] of grid.entries()) {
  const raw = await capture(url, `grid-${i}.png`);
  tiles.push({
    input: await sharp(raw)
      .resize(half.width, half.height, { fit: "cover", position: "top" })
      .toBuffer(),
    left: (i % 2) * half.width,
    top: Math.floor(i / 2) * half.height,
  });
}

await sharp({
  create: {
    width: OUT.width,
    height: OUT.height,
    channels: 3,
    background: "#0a0a0a",
  },
})
  .composite(tiles)
  .webp({ quality: 82 })
  .toFile(destino("templates.webp"));
console.log("public/projects/templates.webp  (grade 2x2)");

await browser.close();
await rm(tmp, { recursive: true, force: true });

// Os heros são escuros: um rodapé claro indica que a seção seguinte vazou.
let falhou = false;
for (const f of ["ana-julia", "balestra-studio", "templates"]) {
  const p = destino(`${f}.webp`);
  const meta = await sharp(p).metadata();
  const faixa = Math.round(meta.height * 0.1);
  const { data, info } = await sharp(p)
    .extract({
      left: 0,
      top: meta.height - faixa,
      width: meta.width,
      height: faixa,
    })
    .raw()
    .toBuffer({ resolveWithObject: true });

  let soma = 0;
  for (let i = 0; i < data.length; i += info.channels) {
    soma += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
  }
  const media = soma / (data.length / info.channels);
  const ok = media <= 180;
  if (!ok) falhou = true;
  console.log(
    `  ${ok ? "ok  " : "FALHA"} ${f}  luminância do rodapé ${media.toFixed(1)}`,
  );
}

if (falhou) {
  console.error(
    "\nUma miniatura tem faixa clara no rodapé: aumente SHOT.height ou reduza CROP.height.",
  );
  process.exit(1);
}
