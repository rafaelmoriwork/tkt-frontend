"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, buttonVariants } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { FormSection } from "@/components/form-section/form-section";
import { FormField } from "@/components/form-field/form-field";
import { PasswordFieldInput } from "@/components/password-field-input/password-field-input";
import { appFetch } from "@/clients/app-client";
import {
  edicaoClienteSchema,
  type EdicaoClienteFormData,
} from "@/schemas/cliente-schema";
import type { Cliente } from "@/types/cliente";
import { cn } from "cn";

export function EditarClienteForm({ cliente }: { cliente: Cliente }) {
  const router = useRouter();
  const form = useForm<EdicaoClienteFormData>({
    resolver: zodResolver(edicaoClienteSchema),
    defaultValues: {
      nome: cliente.nome,
      email: cliente.email,
      senha: "",
      confirmarSenha: "",
    },
  });
  const { isSubmitting, errors } = form.formState;

  async function onSubmit(values: EdicaoClienteFormData) {
    const response = await appFetch(`/clientes/${cliente.id}`, {
      method: "PUT",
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
        message: "Não foi possível salvar. Tente novamente.",
      });
      return;
    }
    router.push("/usuarios/gerenciar?editado=1");
    router.refresh();
  }

  return (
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
          maxLength={100}
        />
        <FormField
          control={form.control}
          name="email"
          label="E-mail"
          type="email"
          autoComplete="off"
          maxLength={254}
        />
        <div className="grid items-start gap-5 sm:grid-cols-2 sm:gap-3.5">
          <PasswordFieldInput
            control={form.control}
            name="senha"
            label="Nova senha"
            description="Deixe em branco para manter a senha atual."
            autoComplete="new-password"
            placeholder="Mínimo de 8 caracteres"
          />
          <PasswordFieldInput
            control={form.control}
            name="confirmarSenha"
            label="Confirmar nova senha"
            autoComplete="new-password"
            placeholder="Repita a nova senha"
          />
        </div>
      </FormSection>

      <FieldError errors={[errors.root]} />

      <div className="flex flex-wrap justify-end gap-2.5">
        <Link
          href="/usuarios/gerenciar"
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
