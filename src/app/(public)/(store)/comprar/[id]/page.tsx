import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import { buscarEvento } from "@/services/eventos-service";
import { format } from "@/configs/date-fns";
import { Compra } from "./compra";

export async function generateMetadata({
  params,
}: PageProps<"/comprar/[id]">): Promise<Metadata> {
  const evento = await buscarEvento((await params).id);
  return {
    title: evento ? `Ingressos · ${evento.nome}` : "Evento não encontrado",
  };
}

export default async function ComprarPage({
  params,
}: PageProps<"/comprar/[id]">) {
  const evento = await buscarEvento((await params).id);
  if (!evento) {
    notFound();
  }

  return (
    <>
      <section className="relative flex min-h-110 flex-col justify-end overflow-hidden bg-[#2a1f4a] pt-28">
        <Image
          src={evento.imagem}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          preload
          className="object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--background)_0%,rgba(27,28,34,.6)_45%,rgba(0,0,0,.45)_100%)]"
        />
        <div className="relative mx-auto flex w-full max-w-[1180px] flex-col gap-3.5 px-[clamp(1.25rem,5vw,2.5rem)] pb-7">
          <Link
            href="/"
            className="mb-2 inline-flex h-11 w-fit items-center gap-2 rounded-full border border-white/25 bg-black/35 px-4.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/60 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ArrowLeft aria-hidden className="size-4" />
            Voltar
          </Link>
          <span className="w-fit rounded-full bg-[#7444e8] px-3 py-1.25 text-xs font-bold tracking-[.08em] text-white uppercase">
            {evento.genero}
          </span>
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[.95] font-extrabold tracking-[-.035em] text-white">
            {evento.nome}
          </h1>
          <div className="flex flex-wrap gap-x-7 gap-y-2 text-white/85">
            <span className="inline-flex items-center gap-2">
              <CalendarDays aria-hidden className="size-4" />
              {format(evento.inicio, "EEEEEE, d MMM '·' HH:mm")}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin aria-hidden className="size-4" />
              {evento.local} · {evento.cidade}
            </span>
          </div>
        </div>
      </section>

      <Compra precoCentavos={evento.precoCentavos}>
        <section aria-labelledby="sobre-titulo" className="flex flex-col gap-3">
          <h2
            id="sobre-titulo"
            className="text-[22px] font-bold tracking-[-.02em]"
          >
            Sobre o evento
          </h2>
          <p className="max-w-[640px] leading-relaxed text-pretty text-[#c9c9cf]">
            {evento.descricao}
          </p>
        </section>
      </Compra>
    </>
  );
}
