import { Mail } from "lucide-react";
import { email, socialLinks } from "@/app/site";
import OutlineLink from "./OutlineLink";

export default function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <h2 id="contato-titulo" className="text-xl font-semibold sm:text-2xl">
        Vamos conversar
      </h2>
      <p className="mt-2 text-secondary">
        Me manda uma mensagem - respondo rápido.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <OutlineLink href={`mailto:${email}`}>
          <Mail aria-hidden="true" className="h-4 w-4" />
          {email}
        </OutlineLink>

        {socialLinks.map(({ href, label }) => (
          <OutlineLink key={href} href={href} external>
            {label}
          </OutlineLink>
        ))}
      </div>
    </section>
  );
}
