import { socialLinks } from "@/app/site";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm sm:flex-row sm:px-6">
        <p className="text-secondary">© 2026 Pedro Balestra</p>

        <ul className="flex items-center gap-6">
          {socialLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-secondary transition-colors hover:text-foreground"
              >
                {label}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
