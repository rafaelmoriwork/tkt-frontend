"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Paginacao } from "@/components/paginacao/paginacao";
import { AlternarStatusButton } from "./alternar-status-button";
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

const th = "px-4 py-3.5 text-left text-xs font-semibold text-muted-foreground";
const td = "border-t border-border px-4 py-3";

const opcoesStatus = [
  { value: "todos", label: "Todos" },
  { value: "ativos", label: "Ativos" },
  { value: "inativos", label: "Inativos" },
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

      <div className="overflow-x-auto rounded-3xl border border-border bg-card">
        {clientes.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted-foreground">
            Nenhum cliente encontrado.
          </p>
        ) : (
          <table className="w-full min-w-190 border-separate border-spacing-0 text-sm">
            <thead>
              <tr>
                <th scope="col" className={cn(th, "w-[28%]")}>
                  Nome
                </th>
                <th scope="col" className={cn(th, "w-[32%]")}>
                  E-mail
                </th>
                <th scope="col" className={cn(th, "w-[13%]")}>
                  Status
                </th>
                <th scope="col" className={cn(th, "w-[27%] text-right")}>
                  Ações
                </th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td className={cn(td, "font-semibold")}>{cliente.nome}</td>
                  <td className={cn(td, "text-foreground/80")}>
                    {cliente.email}
                  </td>
                  <td className={td}>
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
                  </td>
                  <td className={td}>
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
                      <AlternarStatusButton cliente={cliente} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Paginacao
        pagina={pagina}
        totalPaginas={totalPaginas}
        href={(p) => href({ ...filtros, pagina: p })}
      />
    </>
  );
}
