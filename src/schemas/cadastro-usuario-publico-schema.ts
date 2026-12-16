import { z } from "zod";

export const cadastroSchema = z
  .object({
    nome: z
      .string()
      .trim()
      .min(1, "Informe seu nome.")
      .max(100, "O nome pode ter no máximo 100 caracteres."),
    email: z
      .email("Informe um e-mail válido.")
      .max(254, "O e-mail pode ter no máximo 254 caracteres."),
    senha: z
      .string()
      .min(8, "A senha precisa ter no mínimo 8 caracteres.")
      .max(72, "A senha pode ter no máximo 72 caracteres."),
    confirmarSenha: z.string().min(1, "Confirme sua senha."),
  })
  .refine((dados) => dados.senha === dados.confirmarSenha, {
    message: "As senhas não conferem.",
    path: ["confirmarSenha"],
  });

export type UsuarioCadastroPublicoFormData = z.infer<typeof cadastroSchema>;
