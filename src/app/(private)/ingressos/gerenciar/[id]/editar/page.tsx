import { PageHeader } from "@/components/page-header/page-header";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { buscarIngresso } from "@/services/ingressos-service";
import { EditarIngressoForm } from "./editar-ingresso-form";

export const metadata: Metadata = { title: "Editar ingresso" };

export default async function EditarIngressoPage({
  params,
}: PageProps<"/ingressos/gerenciar/[id]/editar">) {
  const resultado = await buscarIngresso((await params).id);
  if (!resultado.ok) {
    if (resultado.erro === "nao-autorizado") {
      redirect("/login");
    }
    notFound();
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <PageHeader
        title="Editar ingresso"
        description={`Altere os dados de ${resultado.ingresso.nome}.`}
      />
      <EditarIngressoForm ingresso={resultado.ingresso} />
    </div>
  );
}
