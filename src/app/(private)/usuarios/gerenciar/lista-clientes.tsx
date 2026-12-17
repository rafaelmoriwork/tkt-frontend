"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DataTable, type Coluna } from "@/components/data-table/data-table";
import type { Cliente } from "@/types/cliente";
import { Paginacao } from "@/components/paginacao/paginacao";
import { AlternarStatusButton } from "@/components/alternar-status-button/alternar-status-button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormField } from "@/components/form-field/form-field";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  filtrosClientesSchema,
  type FiltrosClientesFormData,
} from "@/schemas/cliente-schema";
import type { FiltrosClientes, PaginaClientes } from "@/types/cliente";
import { cn } from "cn";
import { FormSelect } from "@/components/form-select/form-select";

const opcoesStatus = [
  { value: "todos", label: "Todos" },
  { value: "ativos", label: "Ativos" },
  { value: "inativos", label: "Inativos" },
];

const colunas: Coluna<Cliente>[] = [
  {
    titulo: "Nome",
    className: "w-[28%]",
    cellClassName: "font-semibold",
    celula: (cliente) => cliente.nome,
  },
  {
    titulo: "E-mail",
    className: "w-[32%]",
    cellClassName: "text-foreground/80",
    celula: (cliente) => cliente.email,
  },
  {
    titulo: "Status",
    className: "w-[13%]",
    celula: (cliente) => (
      <span
        className={cn(
          "inline-block rounded-full px-2.5 py-1 text-xs font-semibold",
          cliente.ativo
            ? "bg-chart-1/10 text-chart-1"
            : "bg-muted text-muted-foreground",
        )}
      >
        {cliente.ativo ? "Ativo" : "Inativo"}
      </span>
    ),
  },
  {
    titulo: "Ações",
    className: "w-[27%] text-right",
    celula: (cliente) => (
      <div className="flex justify-end gap-2">
        <Link
          href={`/usuarios/gerenciar/${cliente.id}/editar`}
          aria-label={`Editar ${cliente.nome}`}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-11 rounded-full px-4",
          )}
        >
          Editar
        </Link>
        <AlternarStatusButton
          nome={cliente.nome}
          ativo={cliente.ativo}
          endpoint={`/clientes/${cliente.id}/status`}
          descricao="O cliente não vai conseguir entrar na conta. Os dados são mantidos e você pode reativar depois."
          mensagemAtivado="Cliente reativado."
          mensagemDesativado="Cliente desativado."
        />
      </div>
    ),
  },
];

function href({ nome, email, status, pagina }: FiltrosClientes) {
  const query = new URLSearchParams({
    nome,
    email,
    status,
    pagina: String(pagina),
  });
  return `/usuarios/gerenciar?${query}` as const;
}

export function ListaClientes({
  filtros,
  resultado,
}: {
  filtros: FiltrosClientes;
  resultado: PaginaClientes;
}) {
  const router = useRouter();
  const [buscando, startTransition] = useTransition();
  const form = useForm<FiltrosClientesFormData>({
    resolver: zodResolver(filtrosClientesSchema),
    values: {
      nome: filtros.nome,
      email: filtros.email,
      status: filtros.status,
    },
  });
  const { clientes, pagina, totalPaginas } = resultado;

  function buscar(values: FiltrosClientesFormData) {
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
        <div className="flex-[1_1_13rem]">
          <FormField
            control={form.control}
            name="email"
            label="E-mail"
            type="search"
            placeholder="Buscar por e-mail"
            maxLength={254}
          />
        </div>
        <div className="flex-[0_1_10rem]">
          <FormSelect
            control={form.control}
            name="status"
            label="Status"
            options={opcoesStatus}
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
            href="/usuarios/gerenciar"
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
        itens={clientes}
        colunas={colunas}
        mensagemVazia="Nenhum cliente encontrado."
        className="min-w-190"
      />

      <Paginacao
        pagina={pagina}
        totalPaginas={totalPaginas}
        href={(p) => href({ ...filtros, pagina: p })}
      />
    </>
  );
}
