import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  external?: boolean;
  children: React.ReactNode;
};

export default function OutlineLink({ href, external, children }: Props) {
  return (
    <a
      href={href}
      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border px-5 text-sm font-medium text-secondary transition-colors hover:border-line-strong hover:text-foreground sm:w-auto"
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
      {external && (
        <>
          <span className="sr-only"> (abre em nova aba)</span>
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </>
      )}
    </a>
  );
}
