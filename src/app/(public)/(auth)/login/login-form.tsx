"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FieldError, FieldGroup } from "@/components/ui/field";
import { FormField } from "@/components/form-field/form-field";
import { PasswordFieldInput } from "@/components/password-field-input/password-field-input";
import { bffClientRequest } from "@/configs/api-bff-client";
import { loginSchema, type LoginDto } from "@/app/api/auth/sessao/login-schema";

export function LoginForm() {
  const router = useRouter();
  const form = useForm<LoginDto>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", senha: "" },
  });

  async function onSubmit(values: LoginDto) {
    const response = await bffClientRequest("/auth/sessao", {
      method: "POST",
      body: values,
    });
    if (!response.ok) {
      form.setError("root", {
        message:
          response.status === 401
            ? "E-mail ou senha incorretos."
            : "Não foi possível entrar. Tente novamente.",
      });
      return;
    }
    router.push("/");
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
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
          autoComplete="current-password"
          placeholder="Sua senha"
        />

        <FieldError errors={[form.formState.errors.root]} />

        <Button
          type="submit"
          className="h-11 w-full text-[15px] font-semibold"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "Entrando..." : "Entrar"}
        </Button>
      </FieldGroup>
    </form>
  );
}
