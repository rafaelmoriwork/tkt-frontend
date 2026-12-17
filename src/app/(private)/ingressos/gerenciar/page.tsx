import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Avisos } from "@/components/avisos/avisos";
import { PageHeader } from "@/components/page-header/page-header";
import { buttonVariants } from "@/components/ui/button";
import { lerFiltros, listarIngressos } from "@/services/ingressos-service";
import { cn } from "cn";
import { ListaIngressos } from "./lista-ingressos";

export const metadata: Metadata = { title: "Gerenciar ingressos" };

export default async function GerenciarIngressosPage({
  searchParams,
}: PageProps<"/ingressos/gerenciar">) {
  const params = await searchParams;
  const filtros = lerFiltros(params);
  const resultado = await listarIngressos(filtros);
  if (!resultado) {
    redirect("/login");
  }

  return (
    <Avisos inicial={params.editado === "1" ? "Alterações salvas." : ""}>
      <PageHeader
        title="Gerenciar ingressos"
        description="Edite os dados ou tire um ingresso da store."
        action={
          <Link
            href="/ingressos/cadastrar"
            className={cn(
              buttonVariants(),
              "h-11 rounded-full px-5 font-semibold",
            )}
          >
            Cadastrar ingresso
          </Link>
        }
      />
      <ListaIngressos filtros={filtros} resultado={resultado} />
    </Avisos>
  );
}
