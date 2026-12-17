"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, buttonVariants } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { IngressoCampos } from "@/components/ingresso-campos/ingresso-campos";
import { appFetch } from "@/clients/app-client";
import {
  edicaoIngressoSchema,
  type EdicaoIngressoFormData,
} from "@/schemas/ingresso-schema";
import type { Ingresso } from "@/types/ingresso";
import { cn } from "cn";

export function EditarIngressoForm({ ingresso }: { ingresso: Ingresso }) {
  const router = useRouter();
  const form = useForm<EdicaoIngressoFormData>({
    resolver: zodResolver(edicaoIngressoSchema),
    defaultValues: {
      nome: ingresso.nome,
      genero: ingresso.genero,
      preco: (ingresso.precoCentavos / 100).toFixed(2).replace(".", ","),
      data: ingresso.inicio.slice(0, 10),
      hora: ingresso.inicio.slice(11, 16),
      local: ingresso.local,
      cidade: ingresso.cidade,
      descricao: ingresso.descricao,
      destaque: ingresso.destaque,
      imagem: "",
    },
  });
  const { isSubmitting, errors } = form.formState;

  async function onSubmit(values: EdicaoIngressoFormData) {
    const response = await appFetch(`/ingressos/${ingresso.id}`, {
      method: "PUT",
      body: values,
    });
    if (!response.ok) {
      form.setError("root", {
        message: "Não foi possível salvar. Tente novamente.",
      });
      return;
    }
    router.push("/ingressos/gerenciar?editado=1");
    router.refresh();
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-6"
    >
      <IngressoCampos
        control={form.control}
        imagemAtual={ingresso.imagem.src}
      />

      <FieldError errors={[errors.root]} />

      <div className="flex flex-wrap justify-end gap-2.5">
        <Link
          href="/ingressos/gerenciar"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-11 rounded-full px-5",
          )}
        >
          Cancelar
        </Link>
        <Button
          type="submit"
          className="h-11 rounded-full px-6 font-semibold"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Salvando..." : "Salvar alterações"}
        </Button>
      </div>
    </form>
  );
}
