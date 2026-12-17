import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

type Project = {
  badge: { label: string; tone: "success" | "neutral" };
  year: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  demos?: { label: string; href: string }[];
  image: string;
  alt: string;
};

const projects: Project[] = [
  {
    badge: { label: "Cliente real", tone: "success" },
    year: "2025",
    title: "Dra. Ana Júlia Moreira - Advocacia",
    description:
      "Site institucional para escritório de advocacia. SEO orgânico, agendamento via WhatsApp, carregamento <2s no mobile.",
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "SEO", "Vercel"],
    href: "https://www.draanajuliamoreira.com.br",
    image: "/projects/ana-julia.webp",
    alt: "Captura de tela do site da Dra. Ana Júlia Moreira - Advocacia",
  },
  {
    badge: { label: "Estúdio próprio", tone: "neutral" },
    year: "2025",
    title: "Balestra Web Studio",
    description:
      "Portfólio do estúdio freelance. App Router, next/image, metadados dinâmicos e múltiplos templates por nicho.",
    tags: ["Next.js 14", "TypeScript", "App Router", "Vercel"],
    href: "https://www.balestrawebstudio.com.br",
    image: "/projects/balestra-studio.webp",
    alt: "Captura de tela do site da Balestra Web Studio",
  },
  {
    badge: { label: "Demonstrativo", tone: "neutral" },
    year: "2025",
    title: "Templates por nicho",
    description:
      "Série de templates para clínica, contabilidade, academia e estética automotiva.",
    tags: ["Next.js", "Tailwind CSS", "Performance", "Responsivo"],
    demos: [
      { label: "Clínica", href: "https://odonto-advanced-demo.vercel.app" },
      {
        label: "Contabilidade",
        href: "https://contabilidade-advanced-demo.vercel.app",
      },
      { label: "Academia", href: "https://academia-advanced-demo.vercel.app" },
      {
        label: "Estética automotiva",
        href: "https://estetica-automotiva-advanced-demo.vercel.app",
      },
    ],
    image: "/projects/templates.webp",
    alt: "Captura de tela dos templates por nicho da Balestra Web Studio",
  },
];

const badgeTone = {
  success: "border-success-line bg-success-bg text-success-fg",
  neutral: "border-line-strong bg-elevated text-muted",
} as const;

export default function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="mx-auto max-w-3xl px-4 py-4 sm:px-6 sm:py-10"
    >
      <h2 id="projetos-titulo" className="text-xl font-semibold sm:text-2xl">
        O que já entreguei
      </h2>
      <p className="mt-2 text-secondary">
        Projetos reais e demonstrativos com foco em performance, SEO e
        conversão.
      </p>

      <ul className="mt-8 divide-y border-y">
        {projects.map((project) => (
          <li key={project.title} className="group relative">
            <div className="flex items-start gap-4 py-5">
              <Image
                src={project.image}
                alt={project.alt}
                width={80}
                height={56}
                className="mt-1 shrink-0 rounded-lg border object-cover"
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded border px-2 py-0.5 text-xs ${badgeTone[project.badge.tone]}`}
                  >
                    {project.badge.label}
                  </span>
                  <span className="text-xs text-muted">{project.year}</span>
                </div>

                <h3 className="mt-2 text-sm font-medium">
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {project.title}
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>

                <p className="mt-1 text-sm text-secondary">
                  {project.description}
                </p>

                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
                  {project.tags.map((tag) => (
                    <li key={tag} className="text-xs text-muted">
                      {tag}
                    </li>
                  ))}
                </ul>

                {project.demos && (
                  <ul className="mt-2 flex flex-wrap gap-x-5">
                    {project.demos.map(({ label, href }) => (
                      <li key={href}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1 text-sm text-secondary transition-colors hover:text-foreground"
                        >
                          {label}
                          <span className="sr-only"> (abre em nova aba)</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {project.href && (
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-foreground"
                />
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
