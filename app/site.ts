// Em outro domínio, defina NEXT_PUBLIC_SITE_URL (com https:// e sem barra no fim).
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://pedro-balestra.vercel.app";

export const siteTitle = "Pedro Balestra - Desenvolvedor Full Stack e Frontend";

export const siteDescription =
  "Desenvolvedor Full Stack com foco em frontend. React, Next.js, Angular, Java e Spring Boot, com sites entregues do briefing ao ar.";

export const email = "pedro.balestra@outlook.com";

export const socialLinks = [
  { href: "https://github.com/Pedro-Balestra", label: "GitHub" },
  { href: "https://linkedin.com/in/pedro-balestra", label: "LinkedIn" },
];
