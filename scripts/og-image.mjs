// Gera public/og.png (1200x630) com a fonte e as cores do próprio site.
// Precisa do site no ar: npm run qa:build && npm run qa:start
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const URL_BASE = process.env.SITE_URL ?? "http://localhost:3000";
const raiz = fileURLToPath(new URL("..", import.meta.url));
const OUT = join(raiz, "public/og.png");

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});

// Só o <body> é trocado, então a Inter e as variáveis de cor continuam valendo.
await page.goto(URL_BASE, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

await page.evaluate(() => {
  document.body.style.cssText =
    "margin:0;height:100vh;display:flex;flex-direction:column;justify-content:center;" +
    "padding:80px;background:var(--background);box-sizing:border-box";
  document.body.innerHTML = `
    <div style="font-size:30px;color:var(--secondary)">Pedro Balestra</div>
    <div style="margin-top:30px;font-size:60px;font-weight:600;color:var(--foreground);
                letter-spacing:-0.02em;line-height:1.15;white-space:nowrap">
      Desenvolvedor Full Stack<br/>com foco em frontend.
    </div>
    <div style="margin-top:48px;font-size:28px;color:var(--secondary)">React, Next.js, Angular, Java e Spring Boot</div>`;
});

await page.screenshot({ path: OUT });
await browser.close();
console.log("public/og.png gerado (1200x630)");
