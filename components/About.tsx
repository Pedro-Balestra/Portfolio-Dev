const info = [
  {
    label: "Atuação",
    value: "Especialista em Sistemas I",
    detail: "Finatel · desde jul. 2025",
  },
  {
    label: "Formação",
    value: "Eng. de Computação",
    detail: "Inatel · Formado",
  },
  {
    label: "Pós-graduação",
    value: "Fullstack",
    detail: "PUC Minas · Em andamento",
  },
  {
    label: "Estúdio próprio",
    value: "Balestra Web Studio",
    detail: "Freelance · Ativo",
  },
  {
    label: "Localização",
    value: "Santa Rita do Sapucaí",
    detail: "Minas Gerais",
  },
  {
    label: "Idiomas",
    value: "Português e inglês",
    detail: "Inglês intermediário",
  },
];

export default function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10"
    >
      <h2 id="sobre-titulo" className="text-xl font-semibold sm:text-2xl">
        Quem sou eu
      </h2>

      <p className="mt-4 text-secondary">
        Sou Especialista em Sistemas I na Finatel (Fundação Instituto Nacional
        de Telecomunicações), onde comecei como estagiário em 2022. Atuo como
        full stack, com desenvolvimento, testes e DevOps, e antes trabalhei com
        Java e Angular como Analista de Sistemas.
      </p>

      <p className="mt-4 text-secondary">
        Sou formado em Engenharia de Computação pelo Inatel e curso
        pós-graduação em Desenvolvimento Full Stack na PUC Minas. O frontend é o
        que mais gosto de fazer: no meu estúdio, a Balestra Web Studio, crio
        sites com React e Next.js para negócios locais.
      </p>

      <dl className="mt-8 grid gap-3 sm:grid-cols-2">
        {info.map(({ label, value, detail }) => (
          <div key={label} className="rounded-lg border bg-surface p-4">
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="mt-1 text-sm font-medium">{value}</dd>
            <dd className="mt-0.5 text-xs text-muted">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
