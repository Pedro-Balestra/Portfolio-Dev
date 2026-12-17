import { expect, test } from "@playwright/test";

test.describe("SEO e semântica", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("o título e a descrição cabem no resultado de busca", async ({
    page,
  }) => {
    await expect(page).toHaveTitle(
      "Pedro Balestra - Desenvolvedor Full Stack e Frontend",
    );

    const titulo = await page.title();
    expect(titulo.length, "título acima de 60 caracteres").toBeLessThanOrEqual(
      60,
    );

    const descricao = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(descricao).toBeTruthy();
    expect(
      descricao!.length,
      "description acima de 155 caracteres",
    ).toBeLessThanOrEqual(155);
  });

  test("as tags de compartilhamento estão completas", async ({ page }) => {
    const conteudo = (sel: string) =>
      page.locator(sel).first().getAttribute("content");

    expect(await conteudo('meta[property="og:title"]')).toBeTruthy();
    expect(await conteudo('meta[property="og:image"]')).toContain("og.png");
    expect(await conteudo('meta[property="og:locale"]')).toBe("pt_BR");
    expect(await conteudo('meta[name="twitter:card"]')).toBe(
      "summary_large_image",
    );

    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  });

  test("o idioma declarado é pt-BR", async ({ page }) => {
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  });

  test("não existe meta keywords", async ({ page }) => {
    await expect(page.locator('meta[name="keywords"]')).toHaveCount(0);
  });

  test("há exatamente um h1 e nenhum nível de título é pulado", async ({
    page,
  }) => {
    await expect(page.locator("h1")).toHaveCount(1);

    const niveis = await page.evaluate(() =>
      [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")].map((h) =>
        Number(h.tagName[1]),
      ),
    );

    expect(niveis[0], "o primeiro título da página deveria ser h1").toBe(1);

    for (let i = 1; i < niveis.length; i++) {
      expect(
        niveis[i] - niveis[i - 1],
        `salto de h${niveis[i - 1]} para h${niveis[i]}`,
      ).toBeLessThanOrEqual(1);
    }
  });

  test("toda imagem tem alt descritivo e dimensões explícitas", async ({
    page,
  }) => {
    const imagens = await page.evaluate(() =>
      [...document.querySelectorAll("img")].map((img) => ({
        src: img.getAttribute("src")?.slice(0, 60) ?? "",
        alt: img.getAttribute("alt"),
        width: img.getAttribute("width"),
        height: img.getAttribute("height"),
      })),
    );

    expect(imagens.length).toBeGreaterThan(0);

    for (const img of imagens) {
      expect(img.alt, `alt ausente em ${img.src}`).toBeTruthy();
      expect(img.alt!.length, `alt curto demais em ${img.src}`).toBeGreaterThan(
        10,
      );

      // Dimensões explícitas evitam que o layout pule no carregamento.
      expect(img.width, `width ausente em ${img.src}`).toBeTruthy();
      expect(img.height, `height ausente em ${img.src}`).toBeTruthy();
    }
  });

  test("robots.txt e sitemap.xml respondem", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBe(true);
    expect(await robots.text()).toContain("Sitemap:");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBe(true);
    expect(await sitemap.text()).toContain("<urlset");
  });

  test("os cabeçalhos de segurança estão presentes", async ({ request }) => {
    const r = await request.get("/");
    const h = r.headers();

    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["x-frame-options"]).toBe("DENY");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  });
});
