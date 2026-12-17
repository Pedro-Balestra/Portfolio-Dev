const links = [
  { href: "/#projetos", label: "Projetos" },
  { href: "/#stack", label: "Stack" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#contato", label: "Contato" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-3 py-1.5 sm:px-6 sm:py-2.5"
      >
        {/* Com o nome, os quatro links não cabem em 320px. */}
        <a
          href="#conteudo"
          className="hidden min-h-[44px] shrink-0 items-center text-sm font-medium text-foreground sm:inline-flex"
        >
          Pedro Balestra
        </a>

        <ul className="flex w-full items-center justify-between sm:w-auto sm:justify-end sm:gap-6">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="inline-flex min-h-[44px] items-center px-2 text-sm text-secondary transition-colors hover:text-foreground sm:px-0"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
