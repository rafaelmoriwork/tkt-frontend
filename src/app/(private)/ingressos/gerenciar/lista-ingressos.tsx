"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DataTable, type Coluna } from "@/components/data-table/data-table";
import { Paginacao } from "@/components/paginacao/paginacao";
import { AlternarStatusButton } from "@/components/alternar-status-button/alternar-status-button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormField } from "@/components/form-field/form-field";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  filtrosIngressosSchema,
  type FiltrosIngressosFormData,
} from "@/schemas/ingresso-schema";
import type { FiltrosIngressos, PaginaIngressos } from "@/types/ingresso";
import { format } from "@/configs/date-fns";
import { formatarPreco } from "@/helpers/currency-helper";
import { cn } from "cn";

const colunas: Coluna<PaginaIngressos["ingressos"][number]>[] = [
  {
    titulo: "Evento",
    className: "w-[21%]",
    cellClassName: "font-semibold",
    celula: (ingresso) => ingresso.nome,
  },
  {
    titulo: "Data",
    className: "w-[13%]",
    cellClassName: "text-foreground/80",
    celula: (ingresso) => format(ingresso.inicio, "dd/MM/yyyy"),
  },
  {
    titulo: "Local",
    className: "w-[19%]",
    cellClassName: "text-foreground/80",
    celula: (ingresso) => ingresso.local,
  },
  {
    titulo: "Preço",
    className: "w-[12%]",
    cellClassName: "text-foreground/80",
    celula: (ingresso) => formatarPreco(ingresso.precoCentavos),
  },
  {
    titulo: "Status",
    className: "w-[10%]",
    celula: (ingresso) => (
      <span
        className={cn(
          "inline-block rounded-full px-2.5 py-1 text-xs font-semibold",
          ingresso.ativo
            ? "bg-chart-1/10 text-chart-1"
            : "bg-muted text-muted-foreground",
        )}
      >
        {ingresso.ativo ? "Ativo" : "Inativo"}
      </span>
    ),
  },
  {
    titulo: "Ações",
    className: "w-[25%] text-right",
    celula: (ingresso) => (
      <div className="flex justify-end gap-2">
        <Link
          href={`/ingressos/gerenciar/${ingresso.id}/editar`}
          aria-label={`Editar ${ingresso.nome}`}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-11 rounded-full px-4",
          )}
        >
          Editar
        </Link>
        <AlternarStatusButton
          nome={ingresso.nome}
          ativo={ingresso.ativo}
          endpoint={`/ingressos/${ingresso.id}/status`}
          descricao="O ingresso deixa de aparecer na store. Os dados são mantidos e você pode reativar depois."
          mensagemAtivado="Ingresso reativado."
          mensagemDesativado="Ingresso desativado."
        />
      </div>
    ),
  },
];

function href({ nome, pagina }: FiltrosIngressos) {
  const query = new URLSearchParams({ nome, pagina: String(pagina) });
  return `/ingressos/gerenciar?${query}` as const;
}

export function ListaIngressos({
  filtros,
  resultado,
}: {
  filtros: FiltrosIngressos;
  resultado: PaginaIngressos;
}) {
  const router = useRouter();
  const [buscando, startTransition] = useTransition();
  const form = useForm<FiltrosIngressosFormData>({
    resolver: zodResolver(filtrosIngressosSchema),
    values: { nome: filtros.nome },
  });
  const { ingressos, pagina, totalPaginas } = resultado;

  function buscar(values: FiltrosIngressosFormData) {
    startTransition(() => {
      router.push(href({ ...values, pagina: 1 }));
    });
  }

  return (
    <>
      <form
        noValidate
        aria-label="Filtros"
        onSubmit={form.handleSubmit(buscar)}
        className="flex flex-wrap items-end gap-3"
      >
        <div className="flex-[1_1_12rem]">
          <FormField
            control={form.control}
            name="nome"
            label="Nome"
            type="search"
            placeholder="Buscar por nome"
            maxLength={100}
          />
        </div>
        <div className="flex gap-2">
          <Button
            type="submit"
            className="h-11 rounded-full px-5 font-semibold"
            disabled={buscando}
          >
            {buscando ? "Buscando..." : "Buscar"}
          </Button>
          <Link
            href="/ingressos/gerenciar"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 rounded-full px-4",
            )}
          >
            Limpar
          </Link>
        </div>
      </form>

      <DataTable
        itens={ingressos}
        colunas={colunas}
        mensagemVazia="Nenhum ingresso encontrado."
        className="min-w-235"
      />

      <Paginacao
        pagina={pagina}
        totalPaginas={totalPaginas}
        href={(p) => href({ ...filtros, pagina: p })}
      />
    </>
  );
}
