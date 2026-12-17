# Pedro Balestra - Portfólio

Meu portfólio de desenvolvedor full stack com foco em frontend: uma página única, em tema escuro, com
projetos, stack e contato.

[Ver o site](https://pedro-balestra.vercel.app) ·
[LinkedIn](https://linkedin.com/in/pedro-balestra) ·
[GitHub](https://github.com/Pedro-Balestra)

![Prévia do portfólio](public/og.png)

## Tecnologias

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 3, Lucide e Playwright.
Hospedado na Vercel.

## Rodando localmente

Requer Node 20.9 ou superior.

```bash
npm install
npm run dev
```

O site abre em `http://localhost:3000`.

| Comando              | O que faz                         |
| -------------------- | --------------------------------- |
| `npm run build`      | Build de produção                 |
| `npm run lint`       | ESLint                            |
| `npm run typecheck`  | Checagem de tipos                 |
| `npm test`           | Testes com Playwright             |
| `npm run test:ui`    | Testes em modo interativo         |
| `npm run gen:og`     | Gera a imagem de compartilhamento |
| `npm run gen:icon`   | Gera os ícones do site            |
| `npm run gen:thumbs` | Gera as miniaturas dos projetos   |

Na primeira vez, instale o navegador dos testes com `npx playwright install chromium`.
O `npm test` já faz o build e sobe o site. Para `gen:og` e `gen:icon`, o site precisa
estar no ar com `npm run qa:build && npm run qa:start`.

## Decisões

- **Só componentes de servidor.** Nenhum componente usa `"use client"`. A página baixa
  cerca de 147 kB de JavaScript (gzip), do próprio Next.js e do React.
- **Cores em um lugar só.** A paleta são variáveis CSS em `app/globals.css`, usadas
  pelo Tailwind. Os detalhes estão em [`theme.config.md`](theme.config.md).
- **Projeto clicável por inteiro.** O link envolve só o título, e um pseudo-elemento
  estende a área de clique. Assim, o leitor de tela não lê a linha toda como link.
- **Navbar sem o nome no celular.** Com ele, os quatro links não caberiam em 320px com
  área de toque de 44px.

## Testes

A suíte roda no Chromium contra o build de produção e verifica:

- contraste WCAG AA, áreas de toque de 44px e navegação por teclado
- ausência de rolagem horizontal entre 320 e 1280px
- metadados, hierarquia de títulos, textos alternativos e cabeçalhos de segurança

A CI roda os testes, o lint, os tipos e o build a cada push na `main` e em pull requests.

## Deploy

A Vercel publica a cada push na `main`. Para usar outro domínio, defina
`NEXT_PUBLIC_SITE_URL` com `https://` e sem barra no fim.

As mudanças de cada versão estão no [CHANGELOG](CHANGELOG.md).

## Licença

Código sob a [licença MIT](LICENSE). Textos, imagens e identidade visual são de uso
pessoal.
