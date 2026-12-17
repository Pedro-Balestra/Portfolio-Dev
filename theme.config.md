# Tema

primary_color: "#3B82F6"
background_mode: "dark"
background_color: "#0a0a0a"
font_display: "Inter"
font_body: "Inter"
border_radius_style: "sharp"

Os valores em uso ficam em [`app/globals.css`](app/globals.css). O destaque é azul
para diferenciar o portfólio pessoal da Balestra Web Studio, que usa verde.

## Paleta

| Token       | Hex       | Uso                             |
| ----------- | --------- | ------------------------------- |
| background  | `#0a0a0a` | Fundo da página                 |
| surface     | `#0f0f0f` | Cards                           |
| elevated    | `#111111` | Pills e badges neutras          |
| foreground  | `#ededed` | Texto principal                 |
| secondary   | `#888888` | Texto secundário                |
| muted       | `#7d7d7d` | Metadados, tags e rótulos       |
| line        | `#1a1a1a` | Bordas e divisores              |
| line-strong | `#1f1f1f` | Borda de pills e badges neutras |
| accent      | `#3b82f6` | Foco e citação                  |

| Conjunto             | Texto     | Fundo     | Borda     |
| -------------------- | --------- | --------- | --------- |
| Badge "Cliente real" | `#4ade80` | `#0a1f10` | `#14532d` |
| Pills de frontend    | `#93c5fd` | `#0c1a2e` | `#1e3a5f` |

## Contraste

O mínimo da WCAG AA para texto normal é 4,5:1. O `muted` aparece sobre três fundos
e precisa passar em todos, por isso é `#7d7d7d` e não `#7a7a7a`:

| Fundo     | `#7a7a7a` | `#7d7d7d` |
| --------- | --------- | --------- |
| `#0a0a0a` | 4,61:1    | 4,81:1    |
| `#0f0f0f` | 4,47:1    | 4,66:1    |
| `#111111` | 4,40:1    | 4,59:1    |

## Diretrizes

- Tema escuro fixo
- Sem gradientes, sombras ou ilustrações
- Ícones do Lucide
- Cantos de 6 a 8px, exceto nas pills
