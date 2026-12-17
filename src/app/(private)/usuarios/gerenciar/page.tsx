import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/page-header/page-header";
import { buttonVariants } from "@/components/ui/button";
import { lerFiltros, listarClientes } from "@/services/clientes-service";
import { cn } from "cn";
import { Avisos } from "@/components/avisos/avisos";
import { ListaClientes } from "./lista-clientes";

export const metadata: Metadata = { title: "Gerenciar clientes" };

export default async function GerenciarClientesPage({
  searchParams,
}: PageProps<"/usuarios/gerenciar">) {
  const params = await searchParams;
  const filtros = lerFiltros(params);
  const resultado = await listarClientes(filtros);
  if (!resultado) {
    redirect("/login");
  }

  return (
    <Avisos inicial={params.editado === "1" ? "Alterações salvas." : ""}>
      <PageHeader
        title="Gerenciar clientes"
        description="Edite os dados ou desative o acesso de um cliente."
        action={
          <Link
            href="/usuarios/cadastrar"
            className={cn(
              buttonVariants(),
              "h-11 rounded-full px-5 font-semibold",
            )}
          >
            Cadastrar cliente
          </Link>
        }
      />
      <ListaClientes filtros={filtros} resultado={resultado} />
    </Avisos>
  );
}
