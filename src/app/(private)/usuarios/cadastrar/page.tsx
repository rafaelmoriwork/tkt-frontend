import { PageHeader } from "@/components/page-header/page-header";
import type { Metadata } from "next";
import { CadastroClienteForm } from "./cadastro-cliente-form";

export const metadata: Metadata = { title: "Cadastrar cliente" };

export default function CadastrarClientePage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <PageHeader
        title="Cadastrar cliente"
        description="Todos os campos são obrigatórios."
      />
      <CadastroClienteForm />
    </div>
  );
}
