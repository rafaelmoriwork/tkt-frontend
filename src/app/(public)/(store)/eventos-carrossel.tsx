"use client";

import { useEffect, useState, type WheelEvent } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  MapPin,
  Star,
} from "lucide-react";
import { cn } from "@/configs/utils";

export type Slide = {
  id: string;
  nome: string;
  genero: string;
  data: string;
  local: string;
  preco: string;
  imagem: StaticImageData;
};

function irParaProximos() {
  document
    .getElementById("proximos")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Carrossel de destaques em tela cheia. Não tem rolagem própria: troca pelas
 * setas, pelos pontos e sozinho a cada 4s. O primeiro giro da roda para baixo
 * leva a página até "Próximos eventos".
 */
export function EventosCarrossel({ slides }: { slides: Slide[] }) {
  const [ativo, setAtivo] = useState(0);
  const [pausado, setPausado] = useState(false);
  const total = slides.length;

  useEffect(() => {
    if (pausado || total < 2) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => setAtivo((a) => (a + 1) % total), 4000);
    return () => clearInterval(timer);
  }, [pausado, total]);

  function aoRolar(evento: WheelEvent) {
    if (evento.deltaY <= 0) {
      return;
    }
    const alvo = document.getElementById("proximos");
    if (alvo && window.scrollY < alvo.offsetTop - 4) {
      irParaProximos();
    }
  }

  if (total === 0) {
    return null;
  }

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Eventos em destaque"
      onWheel={aoRolar}
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setPausado(false);
        }
      }}
      className="relative h-dvh min-h-140 overflow-hidden bg-[#2a1f4a]"
    >
      <div
        className="h-full transition-transform duration-800 ease-[cubic-bezier(.65,0,.35,1)] motion-reduce:transition-none"
        style={{ transform: `translateY(${-ativo * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${total}: ${slide.nome}`}
            inert={i !== ativo}
            className="relative h-full overflow-hidden"
          >
            <Image
              src={slide.imagem}
              alt=""
              fill
              sizes="100vw"
              placeholder="blur"
              preload={i === 0}
              className="object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--background)_0%,rgba(0,0,0,.55)_45%,rgba(0,0,0,.05)_75%),linear-gradient(to_bottom,rgba(0,0,0,.6),rgba(0,0,0,0)_160px)]"
            />
            <Link
              href={`/comprar/${slide.id}`}
              aria-label={`Comprar ingressos para ${slide.nome}`}
              className="group/slide absolute inset-0 flex flex-col justify-end gap-3 pt-24 pr-[clamp(3.5rem,8vw,8rem)] pb-24 pl-[clamp(1.25rem,6vw,6rem)] focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-primary sm:gap-4.5 sm:pb-26"
            >
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.25 text-xs font-bold tracking-[.08em] text-[#4a24b8] uppercase">
                  <Star aria-hidden className="size-3 fill-current" />
                  Destaque
                </span>
                <span className="rounded-full border border-white/25 bg-black/45 px-3 py-1.25 text-xs font-bold tracking-[.08em] text-white uppercase">
                  {slide.genero}
                </span>
              </div>
              <h2 className="max-w-[960px] text-[clamp(2.5rem,7.5vw,6.5rem)] leading-[.92] font-extrabold tracking-[-.035em] text-balance text-white">
                {slide.nome}
              </h2>
              <div className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-white/90 sm:text-base">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays aria-hidden className="size-4" />
                  {slide.data}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin aria-hidden className="size-4" />
                  {slide.local}
                </span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="inline-flex h-13 items-center gap-2.5 rounded-full bg-white px-7 text-base font-bold text-[#111] transition-colors group-hover/slide:bg-[#7444e8] group-hover/slide:text-white">
                  Comprar ingressos
                  <ArrowRight aria-hidden className="size-4.5" />
                </span>
                <span className="text-sm text-white/80">
                  a partir de{" "}
                  <strong className="text-[17px] text-white">
                    {slide.preco}
                  </strong>
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <nav
        aria-label="Navegar entre eventos em destaque"
        className="absolute top-1/2 right-[clamp(0.375rem,2.5vw,2rem)] flex -translate-y-1/2 flex-col items-center gap-3.5"
      >
        <button
          type="button"
          onClick={() => setAtivo((ativo - 1 + total) % total)}
          aria-label="Destaque anterior"
          className="hidden size-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/55 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex"
        >
          <ChevronUp aria-hidden className="size-4.5" />
        </button>
        <div className="flex flex-col items-center gap-1">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setAtivo(i)}
              aria-label={`Ir para ${slide.nome}`}
              aria-current={i === ativo ? "true" : undefined}
              className={cn(
                "flex w-8 cursor-pointer items-center justify-center rounded-full focus-visible:outline-3 focus-visible:outline-primary sm:w-6",
                i === ativo ? "h-10" : "h-5",
              )}
            >
              <span
                className={cn(
                  "block w-1.5 rounded-full transition-[height,background-color] duration-300",
                  i === ativo ? "h-8 bg-white" : "h-1.5 bg-white/45",
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setAtivo((ativo + 1) % total)}
          aria-label="Próximo destaque"
          className="hidden size-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/55 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex"
        >
          <ChevronDown aria-hidden className="size-4.5" />
        </button>
      </nav>

      <button
        type="button"
        onClick={irParaProximos}
        className="absolute bottom-5 left-1/2 inline-flex h-11 -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full border border-[#b794ff]/55 bg-[#141024]/55 px-5 text-sm font-semibold whitespace-nowrap text-white shadow-[0_0_18px_rgba(141,91,245,.35)] backdrop-blur-md transition-colors hover:bg-primary/45 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary sm:bottom-7"
      >
        Próximos eventos
        <ChevronDown
          aria-hidden
          className="size-4.5 animate-bounce motion-reduce:animate-none"
        />
      </button>

      <p
        aria-hidden
        className="absolute right-[clamp(1rem,3vw,2.5rem)] bottom-9 hidden font-mono text-[13px] text-white/75 sm:block"
      ></p>
    </section>
  );
}
