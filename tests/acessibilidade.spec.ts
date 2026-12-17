import { expect, test } from "@playwright/test";

// Pares texto/fundo medidos no DOM renderizado, não no CSS de origem.
const CONTRASTE = [
  ["h1", "h1"],
  ["parágrafo secundário do hero", "section p.text-secondary"],
  ["destaque com borda azul", "section p.border-l-2"],
  ["links da navbar", "nav ul a"],
  ["badge neutra (Estúdio próprio)", "#projetos .bg-elevated"],
  ["badge verde (Cliente real)", "#projetos .bg-success-bg"],
  ["ano do projeto", "#projetos .text-muted"],
  ["tags do projeto", "#projetos ul li.text-muted"],
  ["pill azul da stack", "#stack .bg-info-bg"],
  ["pill neutra da stack", "#stack .bg-elevated"],
  ["rótulo do card Sobre", "#sobre dt"],
  ["detalhe do card Sobre", "#sobre dd + dd"],
  ["texto do footer", "footer p"],
] as const;

test.describe("Acessibilidade", () => {
  test("todo texto atinge o contraste mínimo da WCAG AA", async ({ page }) => {
    await page.goto("/");

    const medidas = await page.evaluate(
      (alvos) => {
        // Luminância relativa, conforme a definição da WCAG.
        const lum = (rgb: number[]) => {
          const [r, g, b] = rgb.map((v) => {
            const c = v / 255;
            return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const parse = (s: string) =>
          (s.match(/\d+/g) ?? []).slice(0, 3).map(Number);
        const transparente = (s: string) =>
          !s || s === "transparent" || /rgba\(.*,\s*0\)$/.test(s);

        // Sobe a árvore até achar um fundo opaco.
        const fundoReal = (el: Element) => {
          let n: Element | null = el;
          while (n) {
            const bg = getComputedStyle(n).backgroundColor;
            if (!transparente(bg)) return parse(bg);
            n = n.parentElement;
          }
          return [0, 0, 0];
        };

        const razao = (a: number[], b: number[]) => {
          const [alto, baixo] = [lum(a), lum(b)].sort((x, y) => y - x);
          return (alto + 0.05) / (baixo + 0.05);
        };
        const hex = (c: number[]) =>
          "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");

        return alvos.map(([nome, sel]) => {
          const el = document.querySelector(sel);
          if (!el) return { nome, encontrado: false as const };

          const cs = getComputedStyle(el);
          const fg = parse(cs.color);
          const bg = fundoReal(el);
          const px = parseFloat(cs.fontSize);
          const negrito = parseInt(cs.fontWeight, 10) >= 700;
          // Texto grande na WCAG: 24px, ou 18.66px em negrito.
          const grande = px >= 24 || (negrito && px >= 18.66);

          return {
            nome,
            encontrado: true as const,
            fg: hex(fg),
            bg: hex(bg),
            px,
            razao: razao(fg, bg),
            minimo: grande ? 3 : 4.5,
          };
        });
      },
      CONTRASTE as unknown as [string, string][],
    );

    for (const m of medidas) {
      expect(m.encontrado, `seletor não encontrou nada: ${m.nome}`).toBe(true);
      if (!m.encontrado) continue;

      expect(
        Number(m.razao.toFixed(2)),
        `${m.nome}: ${m.fg} sobre ${m.bg} em ${m.px}px`,
      ).toBeGreaterThanOrEqual(m.minimo);
    }
  });

  test("todo alvo interativo tem ao menos 44x44 no mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 900 });
    await page.goto("/");

    // O skip link só tem tamanho real quando recebe foco.
    await page.keyboard.press("Tab");

    const alvos = await page.evaluate(() => {
      // Nas linhas de projeto o ::after estica o link até o ancestral
      // posicionado, então a área de clique é a do ancestral.
      const areaReal = (el: Element) => {
        const depois = getComputedStyle(el, "::after");
        const esticado =
          depois.content !== "none" &&
          depois.position === "absolute" &&
          (["top", "right", "bottom", "left"] as const).every(
            (lado) => depois.getPropertyValue(lado) === "0px",
          );

        if (!esticado) return el.getBoundingClientRect();

        let pai = el.parentElement;
        while (pai && getComputedStyle(pai).position === "static") {
          pai = pai.parentElement;
        }
        return (pai ?? el).getBoundingClientRect();
      };

      return (
        [...document.querySelectorAll("a, button")]
          // O nome na navbar fica oculto no mobile.
          .filter((el) => (el as HTMLElement).checkVisibility())
          .map((el) => {
            const r = areaReal(el);
            return {
              texto: (el.textContent ?? "")
                .trim()
                .replace(/\s+/g, " ")
                .slice(0, 40),
              w: Math.round(r.width),
              h: Math.round(r.height),
            };
          })
      );
    });

    expect(alvos.length).toBeGreaterThan(10);

    for (const a of alvos) {
      expect(a.w, `largura do alvo "${a.texto}"`).toBeGreaterThanOrEqual(44);
      expect(a.h, `altura do alvo "${a.texto}"`).toBeGreaterThanOrEqual(44);
    }
  });

  test("o skip link aparece no primeiro Tab e é clicável", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");

    const foco = page.locator(":focus");
    await expect(foco).toHaveText(/Pular para o conteúdo/);
    await expect(foco).toBeVisible();
    await expect(foco).toHaveAttribute("href", "#conteudo");

    const caixa = await foco.boundingBox();
    expect(caixa?.height ?? 0).toBeGreaterThanOrEqual(44);
  });

  test("a linha inteira do projeto é clicável, não só o título", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 900 });
    await page.goto("/");

    const acertos = await page.evaluate(() => {
      const li = document.querySelector("#projetos ul li")!;
      // O site usa scroll suave; "instant" garante a posição final já aqui.
      li.scrollIntoView({ block: "center", behavior: "instant" });

      const r = li.getBoundingClientRect();
      const link = li.querySelector("a");

      const pontos: [string, number, number][] = [
        ["canto superior esquerdo (thumbnail)", r.left + 20, r.top + 10],
        ["centro da descrição", r.left + r.width / 2, r.top + r.height / 2],
        ["canto inferior direito (tags)", r.right - 20, r.bottom - 10],
      ];

      return pontos.map(([nome, x, y]) => ({
        nome,
        acerta: document.elementFromPoint(x, y)?.closest("a") === link,
      }));
    });

    for (const p of acertos) {
      expect(p.acerta, `clique em ${p.nome} deveria cair no link`).toBe(true);
    }
  });

  test("a ordem de tabulação segue a ordem visual", async ({ page }) => {
    await page.goto("/");

    const ordem = await page.evaluate(() =>
      [...document.querySelectorAll("a[href], button")]
        .slice(0, 6)
        .map((e) => (e.textContent ?? "").trim().replace(/\s+/g, " ")),
    );

    expect(ordem[0]).toContain("Pular para o conteúdo");

    expect(ordem.slice(1, 6)).toEqual([
      "Pedro Balestra",
      "Projetos",
      "Stack",
      "Sobre",
      "Contato",
    ]);
  });
});
