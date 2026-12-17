import { expect, test } from "@playwright/test";

const LARGURAS = [320, 360, 375, 768, 1280];

test.describe("Layout", () => {
  for (const largura of LARGURAS) {
    test(`sem rolagem horizontal em ${largura}px`, async ({ page }, info) => {
      await page.setViewportSize({ width: largura, height: 900 });
      await page.goto("/");

      const r = await page.evaluate(() => {
        const doc = document.documentElement;
        const culpados: string[] = [];
        for (const el of document.querySelectorAll("*")) {
          const b = el.getBoundingClientRect();
          if (b.right > doc.clientWidth + 1 || b.left < -1) {
            culpados.push(
              `<${el.tagName.toLowerCase()} class="${String(el.className).slice(0, 40)}"> ${Math.round(b.left)}..${Math.round(b.right)}`,
            );
          }
        }
        return {
          scroll: doc.scrollWidth,
          visivel: doc.clientWidth,
          culpados: culpados.slice(0, 5),
        };
      });

      await info.attach(`${largura}px`, {
        body: await page.screenshot({ fullPage: true }),
        contentType: "image/png",
      });

      expect(
        r.scroll,
        r.culpados.length
          ? `elementos que estouram a largura:\n  ${r.culpados.join("\n  ")}`
          : "página mais larga que a viewport",
      ).toBeLessThanOrEqual(r.visivel);
    });
  }

  test("nenhuma linha de texto passa de 75 caracteres", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const linhas = await page.evaluate(() => {
      const alvos: [string, string][] = [
        ["parágrafo do hero", "section p.sm\\:text-lg"],
        ["destaque azul do hero", "section p.border-l-2"],
        ["subtítulo de Projetos", "#projetos > p"],
        ["descrição de projeto", "#projetos p.text-secondary"],
        ["texto do Sobre", "#sobre > p"],
      ];

      // Largura do "0" na fonte aplicada, equivalente à unidade ch.
      const cv = document.createElement("canvas").getContext("2d")!;

      return alvos.map(([nome, sel]) => {
        const el = document.querySelector(sel);
        if (!el) return { nome, encontrado: false as const };
        const cs = getComputedStyle(el);
        cv.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        return {
          nome,
          encontrado: true as const,
          ch: Math.round(el.clientWidth / cv.measureText("0").width),
        };
      });
    });

    for (const l of linhas) {
      expect(l.encontrado, `seletor não encontrou nada: ${l.nome}`).toBe(true);
      if (!l.encontrado) continue;
      expect(
        l.ch,
        `${l.nome} tem ${l.ch} caracteres por linha`,
      ).toBeLessThanOrEqual(75);
    }
  });

  test("a navbar mantém a altura prevista nos dois tamanhos", async ({
    page,
  }) => {
    const medir = async (largura: number) => {
      await page.setViewportSize({ width: largura, height: 900 });
      await page.goto("/");
      return page.evaluate(() =>
        Math.round(
          document.querySelector("header")!.getBoundingClientRect().height,
        ),
      );
    };

    // 64px no desktop e 56px no mobile, com 2px de tolerância.
    expect(await medir(1280)).toBeGreaterThanOrEqual(62);
    expect(await medir(1280)).toBeLessThanOrEqual(66);
    expect(await medir(375)).toBeGreaterThanOrEqual(54);
    expect(await medir(375)).toBeLessThanOrEqual(58);
  });

  test("nenhum texto fica menor que 12px no mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 900 });
    await page.goto("/");

    const menores = await page.evaluate(() => {
      const achados: { px: number; texto: string }[] = [];
      for (const el of document.querySelectorAll("body *")) {
        const temTextoProprio = [...el.childNodes].some(
          (n) => n.nodeType === 3 && n.textContent?.trim(),
        );
        if (!temTextoProprio) continue;

        const px = parseFloat(getComputedStyle(el).fontSize);
        if (px < 12) {
          achados.push({
            px,
            texto: (el.textContent ?? "").trim().slice(0, 40),
          });
        }
      }
      return achados;
    });

    expect(
      menores,
      `textos abaixo de 12px: ${menores.map((m) => `"${m.texto}" (${m.px}px)`).join(", ")}`,
    ).toEqual([]);
  });

  test("o menu funciona a partir da página 404", async ({ page }) => {
    await page.goto("/pagina-inexistente");
    await page.getByRole("navigation").getByText("Contato").click();

    await expect(page).toHaveURL(/\/#contato$/);
    await expect(page.locator("#contato")).toBeInViewport();
  });
});
