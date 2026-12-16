"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FieldError, FieldGroup } from "@/components/ui/field";
import { FormField } from "@/components/form-field/form-field";
import { PasswordFieldInput } from "@/components/password-field-input/password-field-input";
import { bffClientRequest } from "@/configs/api-bff-client";
import {
  cadastroSchema,
  type UsuarioCadastroPublicoDto,
} from "@/app/api/auth/cadastro-usuario/cadastro-usuario-publico-schema";

export function CadastroUsuarioPublicoForm() {
  const router = useRouter();
  const form = useForm<UsuarioCadastroPublicoDto>({
    resolver: zodResolver(cadastroSchema),
    defaultValues: {
      nome: "",
      email: "",
      senha: "",
      confirmarSenha: "",
    },
  });

  async function onSubmit(values: UsuarioCadastroPublicoDto) {
    const response = await bffClientRequest("/auth/cadastro-usuario", {
      method: "POST",
      body: values,
    });
    if (!response.ok) {
      form.setError("root", {
        message: "Não foi possível criar a conta. Tente novamente.",
      });
      return;
    }
    router.push("/login?cadastro=1");
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <FormField
          control={form.control}
          name="nome"
          label="Nome completo"
          autoComplete="name"
          placeholder="Seu nome"
          maxLength={100}
        />
        <FormField
          control={form.control}
          name="email"
          label="E-mail"
          type="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          maxLength={254}
        />
        <PasswordFieldInput
          control={form.control}
          name="senha"
          label="Senha"
          description="Mínimo de 8 caracteres."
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

        <FieldError errors={[form.formState.errors.root]} />

        <Button
          type="submit"
          className="h-11 w-full text-[15px] font-semibold"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "Criando conta..." : "Criar conta"}
        </Button>
      </FieldGroup>
    </form>
  );
}
