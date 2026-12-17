import { Mail } from "lucide-react";
import { email, socialLinks } from "@/app/site";
import OutlineLink from "./OutlineLink";

export default function Hero() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-lg font-medium">Pedro Balestra</p>

      <p className="mt-2 text-sm text-secondary">
        Santa Rita do Sapucaí, Minas Gerais
      </p>

      <h1 className="mt-6 text-balance text-3xl font-semibold leading-[1.15] sm:text-4xl">
        Desenvolvedor Full Stack com foco em frontend.
      </h1>

      <p className="mt-5 text-secondary sm:text-lg">
        Crio interfaces rápidas e acessíveis com React e Next.js, e trabalho com
        desenvolvimento, testes e DevOps no dia a dia.
      </p>

      <p className="mt-8 border-l-2 border-accent pl-4 text-secondary">
        Experiência real entregando do briefing ao ar - entendo o lado do
        cliente, não só o código.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a
          href={`mailto:${email}`}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 sm:w-auto"
        >
          <Mail aria-hidden="true" className="h-4 w-4" />
          Entre em contato
        </a>

        {socialLinks.map(({ href, label }) => (
          <OutlineLink key={href} href={href} external>
            {label}
          </OutlineLink>
        ))}
      </div>
    </section>
  );
}
