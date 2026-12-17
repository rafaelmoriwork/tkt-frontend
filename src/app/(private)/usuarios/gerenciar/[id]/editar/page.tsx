import { PageHeader } from "@/components/page-header/page-header";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { buscarCliente } from "@/services/clientes-service";
import { EditarClienteForm } from "./editar-cliente-form";

export const metadata: Metadata = { title: "Editar cliente" };

export default async function EditarClientePage({
  params,
}: PageProps<"/usuarios/gerenciar/[id]/editar">) {
  const resultado = await buscarCliente((await params).id);
  if (!resultado.ok) {
    if (resultado.erro === "nao-autorizado") {
      redirect("/login");
    }
    notFound();
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <PageHeader
        title="Editar cliente"
        description={`Altere os dados de ${resultado.cliente.nome}.`}
      />
      <EditarClienteForm cliente={resultado.cliente} />
    </div>
  );
}
