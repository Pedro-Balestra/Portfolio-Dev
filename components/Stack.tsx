type Group = {
  label: string;
  tone: "accent" | "neutral";
  items: string[];
};

const groups: Group[] = [
  {
    label: "Frontend - foco principal",
    tone: "accent",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Angular",
      "Tailwind CSS",
      "JavaScript",
    ],
  },
  {
    label: "Backend & mobile",
    tone: "neutral",
    items: ["Java", "Spring Boot", "Flutter/Dart", "Python"],
  },
  {
    label: "DevOps & testes",
    tone: "neutral",
    items: ["Docker", "Kubernetes", "Helm", "Testes automatizados"],
  },
  {
    label: "Ferramentas",
    tone: "neutral",
    items: ["Git / GitHub", "Vercel", "Figma", "SEO técnico"],
  },
];

const pillTone = {
  accent: "border-info-line bg-info-bg text-info-fg",
  neutral: "border-line-strong bg-elevated text-muted",
} as const;

export default function Stack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-titulo"
      className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-14"
    >
      <h2 id="stack-titulo" className="text-xl font-semibold sm:text-2xl">
        Tecnologias que uso
      </h2>

      <div className="mt-8 space-y-8">
        {groups.map((group) => (
          <div key={group.label}>
            <h3 className="text-sm font-medium text-secondary">
              {group.label}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className={`rounded-full border px-3 py-1.5 text-sm ${pillTone[group.tone]}`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
