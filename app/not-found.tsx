import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Página não encontrada - Pedro Balestra",
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 sm:px-6 sm:py-32">
      <p className="text-sm text-muted">Erro 404</p>

      <h1 className="mt-4 text-3xl font-semibold leading-[1.15] sm:text-4xl">
        Página não encontrada.
      </h1>

      <p className="mt-5 text-secondary sm:text-lg">
        O endereço que você acessou não existe ou foi movido.
      </p>

      <Link
        href="/"
        className="mt-10 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border px-5 text-sm font-medium text-secondary transition-colors hover:border-line-strong hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Voltar ao início
      </Link>
    </section>
  );
}
