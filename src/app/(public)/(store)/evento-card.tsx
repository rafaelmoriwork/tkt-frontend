import Image from "next/image";
import Link from "next/link";
import type { Evento } from "@/mocks/eventos";
import { format } from "@/configs/date-fns";
import { formatarPreco } from "@/helpers/currency-helper";

export function EventoCard({ evento }: { evento: Evento }) {
  const semana = format(evento.inicio, "EEEEEE");
  const dia = format(evento.inicio, "d");
  const mes = format(evento.inicio, "MMM");
  const hora = format(evento.inicio, "HH:mm");

  return (
    <Link
      href={`/comprar/${evento.id}`}
      className="group/card flex items-center gap-3.5 rounded-2xl border border-border bg-card/92 p-2.5 transition-[border-color,transform,box-shadow] duration-200 hover:border-[#a87bff] hover:shadow-[0_0_0_1px_#a87bff,0_14px_44px_-10px_rgba(141,91,245,.7)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex-col sm:items-stretch sm:gap-0 sm:overflow-hidden sm:rounded-[20px] sm:p-0 sm:hover:-translate-y-0.75"
    >
      <div className="relative size-22 shrink-0 overflow-hidden rounded-[10px] bg-[#2a1f4a] sm:aspect-16/10 sm:size-auto sm:w-full sm:rounded-none">
        <Image
          src={evento.imagem}
          alt=""
          fill
          sizes="(min-width: 640px) 400px, 96px"
          placeholder="blur"
          className="object-cover transition-transform duration-400 group-hover/card:scale-104"
        />
        <div
          aria-hidden
          className="absolute top-3 left-3 hidden h-15 w-14 flex-col items-center justify-center gap-0.5 rounded-[14px] border border-[#b794ff]/60 bg-[#141024]/80 shadow-[0_0_16px_rgba(141,91,245,.5)] backdrop-blur-sm sm:flex"
        >
          <span className="text-[22px] leading-none font-extrabold text-white">
            {dia}
          </span>
          <span className="text-[11px] font-bold tracking-[.08em] text-[#c4a8ff] uppercase">
            {mes}
          </span>
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-0.75 sm:gap-1.5 sm:px-5 sm:pt-4.5 sm:pb-5">
        <span className="text-xs font-semibold text-[#c4a8ff] sm:text-[13px]">
          <span className="sm:hidden">
            {semana}, {dia} {mes} ·{" "}
          </span>
          <span className="hidden sm:inline">{semana} · </span>
          {hora} · {evento.genero}
        </span>
        <h3 className="text-base font-bold tracking-[-.02em] sm:text-xl">
          {evento.nome}
        </h3>
        <span className="truncate text-xs text-muted-foreground sm:text-sm">
          {evento.local} · {evento.cidade}
        </span>
        <span className="text-xs text-muted-foreground sm:mt-2 sm:text-sm">
          a partir de{" "}
          <strong className="text-foreground sm:text-base">
            {formatarPreco(evento.precoCentavos)}
          </strong>
        </span>
      </div>
    </Link>
  );
}
