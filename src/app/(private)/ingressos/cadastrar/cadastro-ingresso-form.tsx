"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { IngressoCampos } from "@/components/ingresso-campos/ingresso-campos";
import { SuccessMessage } from "@/components/success-message/success-message";
import { appFetch } from "@/clients/app-client";
import {
  cadastroIngressoSchema,
  type CadastroIngressoFormData,
} from "@/schemas/ingresso-schema";

export function CadastroIngressoForm() {
  const [cadastrado, setCadastrado] = useState(false);
  const form = useForm<CadastroIngressoFormData>({
    resolver: zodResolver(cadastroIngressoSchema),
    defaultValues: {
      nome: "",
      genero: "",
      preco: "",
      data: "",
      hora: "",
      local: "",
      cidade: "",
      descricao: "",
      destaque: false,
      imagem: "",
    },
  });
  const { isSubmitting, errors } = form.formState;

  async function onSubmit(values: CadastroIngressoFormData) {
    setCadastrado(false);
    const response = await appFetch("/ingressos", {
      method: "POST",
      body: values,
    });
    if (!response.ok) {
      form.setError("root", {
        message: "Não foi possível cadastrar o ingresso. Tente novamente.",
      });
      return;
    }
    form.reset();
    setCadastrado(true);
  }

  function cancelar() {
    form.reset();
    setCadastrado(false);
  }

  return (
    <>
      <SuccessMessage
        message={cadastrado ? "Ingresso cadastrado com sucesso." : undefined}
      />

      <form
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-6"
      >
        <IngressoCampos control={form.control} />

        <FieldError errors={[errors.root]} />

        <div className="flex flex-wrap justify-end gap-2.5">
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-full px-5"
            onClick={cancelar}
            disabled={isSubmitting}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            className="h-11 rounded-full px-6 font-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Cadastrando..." : "Cadastrar ingresso"}
          </Button>
        </div>
      </form>
    </>
  );
}
