// Gera app/icon.png e app/apple-icon.png.
// Precisa do site no ar: npm run qa:build && npm run qa:start
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const BASE = process.env.SITE_URL ?? "http://localhost:3000";
const raiz = fileURLToPath(new URL("..", import.meta.url));

const targets = [
  { path: "app/icon.png", px: 512 },
  { path: "app/apple-icon.png", px: 180 },
];

const browser = await chromium.launch();

for (const { path, px } of targets) {
  const page = await browser.newPage({ viewport: { width: px, height: px } });
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);

  await page.evaluate((size) => {
    document.body.className = "";
    document.body.style.cssText =
      `margin:0;width:${size}px;height:${size}px;display:flex;flex-direction:row;` +
      "align-items:center;justify-content:center;background:#0a0a0a";
    document.body.innerHTML =
      `<div style="color:#ededed;font-weight:600;letter-spacing:-0.05em;` +
      `font-size:${size * 0.4}px;line-height:1">PB</div>`;
  }, px);

  await page.screenshot({ path: join(raiz, path) });
  await page.close();
  console.log(`${path}  ${px}x${px}`);
}

await browser.close();
