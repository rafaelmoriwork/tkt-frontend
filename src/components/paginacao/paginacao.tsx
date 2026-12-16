import type { ComponentProps } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/configs/utils";

type PaginacaoProps = {
  pagina: number;
  totalPaginas: number;
  /** Monta o link de cada página, ex.: (p) => `/?pagina=${p}` */
  href: (pagina: number) => ComponentProps<typeof Link>["href"];
};

export function Paginacao({ pagina, totalPaginas, href }: PaginacaoProps) {
  if (totalPaginas < 2) {
    return null;
  }
  const anterior = pagina > 1 ? pagina - 1 : null;
  const proxima = pagina < totalPaginas ? pagina + 1 : null;
  const extremo = "w-11 sm:w-auto sm:px-4";
  const desabilitado = "pointer-events-none opacity-35";

  return (
    <nav
      aria-label="Paginação"
      className="mt-1 flex items-center justify-between gap-2 sm:mt-2 sm:justify-center"
    >
      {anterior ? (
        <Link
          href={href(anterior)}
          aria-label="Página anterior"
          className={cn(
            "inline-flex size-11 items-center justify-center gap-1.5 rounded-full border border-border bg-card text-sm font-semibold text-foreground transition-colors hover:bg-border focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary",
            extremo,
          )}
        >
          <ChevronLeft aria-hidden className="size-4" />
          <span className="hidden sm:inline">Anterior</span>
        </Link>
      ) : (
        <span
          aria-hidden
          className={cn(
            "inline-flex size-11 items-center justify-center gap-1.5 rounded-full border border-border bg-card text-sm font-semibold text-foreground transition-colors hover:bg-border focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary",
            extremo,
            desabilitado,
          )}
        >
          <ChevronLeft className="size-4" />
          <span className="hidden sm:inline">Anterior</span>
        </span>
      )}
      <div className="flex gap-1.5 sm:gap-2">
        {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((p) => (
          <Link
            key={p}
            href={href(p)}
            aria-label={`Página ${p}`}
            aria-current={p === pagina ? "page" : undefined}
            className={cn(
              "inline-flex size-11 items-center justify-center gap-1.5 rounded-full border border-border bg-card text-sm font-semibold text-foreground transition-colors hover:bg-border focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary",
              "font-bold text-white",
              p === pagina &&
                "border-[#7444e8] bg-[#7444e8] hover:bg-[#7444e8]",
            )}
          >
            {p}
          </Link>
        ))}
      </div>
      {proxima ? (
        <Link
          href={href(proxima)}
          aria-label="Próxima página"
          className={cn(
            "inline-flex size-11 items-center justify-center gap-1.5 rounded-full border border-border bg-card text-sm font-semibold text-foreground transition-colors hover:bg-border focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary",
            extremo,
          )}
        >
          <span className="hidden sm:inline">Próxima</span>
          <ChevronRight aria-hidden className="size-4" />
        </Link>
      ) : (
        <span
          aria-hidden
          className={cn(
            "inline-flex size-11 items-center justify-center gap-1.5 rounded-full border border-border bg-card text-sm font-semibold text-foreground transition-colors hover:bg-border focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary",
            extremo,
            desabilitado,
          )}
        >
          <span className="hidden sm:inline">Próxima</span>
          <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  );
}
