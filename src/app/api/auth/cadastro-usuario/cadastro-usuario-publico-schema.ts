import { z } from "zod";

export const cadastroSchema = z
  .object({
    nome: z.string().trim().min(1, "Informe seu nome."),
    email: z.email("Informe um e-mail válido."),
    senha: z.string().min(8, "A senha precisa ter no mínimo 8 caracteres."),
    confirmarSenha: z.string().min(1, "Confirme sua senha."),
  })
  .refine((dados) => dados.senha === dados.confirmarSenha, {
    message: "As senhas não conferem.",
    path: ["confirmarSenha"],
  });

export type UsuarioCadastroPublicoDto = z.infer<typeof cadastroSchema>;
