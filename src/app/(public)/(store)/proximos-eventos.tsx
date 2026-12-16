import { Paginacao } from "@/components/paginacao/paginacao";
import type { Evento } from "@/mocks/eventos";
import { EventoCard } from "./evento-card";
import { FundoNeon } from "./fundo-neon";

export const POR_PAGINA = 8;

/** Eventos sem destaque, paginados pela URL (?pagina=2). */
export function ProximosEventos({
  eventos,
  pagina,
}: {
  eventos: Evento[];
  pagina: number;
}) {
  const totalPaginas = Math.max(1, Math.ceil(eventos.length / POR_PAGINA));
  const atual = Math.min(Math.max(1, pagina), totalPaginas);
  const inicio = (atual - 1) * POR_PAGINA;
  const fim = Math.min(inicio + POR_PAGINA, eventos.length);

  return (
    <div className="relative isolate">
      <FundoNeon />
      <section
        id="proximos"
        aria-labelledby="proximos-titulo"
        className="flex scroll-mt-4 flex-col gap-4 px-3 pt-8 sm:gap-7 sm:px-[clamp(1rem,2vw,2rem)] sm:pt-18"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2
            id="proximos-titulo"
            className="text-[22px] font-extrabold tracking-[-.025em] [text-shadow:0_0_28px_rgba(168,123,255,.65)] sm:text-4xl"
          >
            Próximos eventos
          </h2>
          {eventos.length > 0 && (
            <span className="text-xs text-muted-foreground sm:text-sm">
              Mostrando {inicio + 1}–{fim} de {eventos.length}
            </span>
          )}
        </div>

        {eventos.length === 0 ? (
          <p className="text-muted-foreground">Nenhum evento por aqui ainda.</p>
        ) : (
          <div
            key={atual}
            className="flex flex-col gap-3 animate-in fade-in-90 slide-in-from-right-12 duration-1500 ease-out motion-reduce:animate-none sm:grid sm:grid-cols-[repeat(auto-fill,minmax(min(290px,100%),1fr))] sm:gap-6"
          >
            {eventos.slice(inicio, fim).map((evento) => (
              <EventoCard key={evento.id} evento={evento} />
            ))}
          </div>
        )}

        <Paginacao
          pagina={atual}
          totalPaginas={totalPaginas}
          href={(p) => `/?pagina=${p}#proximos`}
        />
      </section>
    </div>
  );
}
