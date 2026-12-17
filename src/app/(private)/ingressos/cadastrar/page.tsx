import { PageHeader } from "@/components/page-header/page-header";
import type { Metadata } from "next";
import { CadastroIngressoForm } from "./cadastro-ingresso-form";

export const metadata: Metadata = { title: "Cadastrar ingresso" };

export default function CadastrarIngressoPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <PageHeader
        title="Cadastrar ingresso"
        description="Todos os campos são obrigatórios, menos o destaque."
      />
      <CadastroIngressoForm />
    </div>
  );
}
