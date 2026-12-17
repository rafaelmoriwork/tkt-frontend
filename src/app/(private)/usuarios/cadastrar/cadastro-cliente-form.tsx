"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { FormSection } from "@/components/form-section/form-section";
import { SuccessMessage } from "@/components/success-message/success-message";
import { FormField } from "@/components/form-field/form-field";
import { PasswordFieldInput } from "@/components/password-field-input/password-field-input";
import { appFetch } from "@/clients/app-client";
import {
  cadastroClienteSchema,
  type CadastroClienteFormData,
} from "@/schemas/cliente-schema";

export function CadastroClienteForm() {
  const [cadastrado, setCadastrado] = useState(false);
  const form = useForm<CadastroClienteFormData>({
    resolver: zodResolver(cadastroClienteSchema),
    defaultValues: { nome: "", email: "", senha: "", confirmarSenha: "" },
  });
  const { isSubmitting, errors } = form.formState;

  async function onSubmit(values: CadastroClienteFormData) {
    setCadastrado(false);
    const response = await appFetch("/clientes", {
      method: "POST",
      body: values,
    });
    if (response.status === 409) {
      form.setError(
        "email",
        { message: "Este e-mail já está cadastrado." },
        { shouldFocus: true },
      );
      return;
    }
    if (!response.ok) {
      form.setError("root", {
        message: "Não foi possível cadastrar o cliente. Tente novamente.",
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
        message={cadastrado ? "Cliente cadastrado com sucesso." : undefined}
      />

      <form
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-6"
      >
        <FormSection title="Dados do cliente">
          <FormField
            control={form.control}
            name="nome"
            label="Nome completo"
            autoComplete="off"
            placeholder="Nome do cliente"
            maxLength={100}
          />
          <FormField
            control={form.control}
            name="email"
            label="E-mail"
            type="email"
            autoComplete="off"
            placeholder="cliente@exemplo.com"
            maxLength={254}
          />
          <div className="grid items-start gap-5 sm:grid-cols-2 sm:gap-3.5">
            <PasswordFieldInput
              control={form.control}
              name="senha"
              label="Senha"
              autoComplete="new-password"
              placeholder="Crie uma senha"
            />
            <PasswordFieldInput
              control={form.control}
              name="confirmarSenha"
              label="Confirmar senha"
              autoComplete="new-password"
              placeholder="Repita a senha"
            />
          </div>
        </FormSection>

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
            {isSubmitting ? "Cadastrando..." : "Cadastrar cliente"}
          </Button>
        </div>
      </form>
    </>
  );
}
