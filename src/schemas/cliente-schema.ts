import { z } from "zod";

const nome = z
  .string()
  .trim()
  .min(1, "Informe o nome do cliente.")
  .max(100, "O nome pode ter no máximo 100 caracteres.");

const email = z
  .email("Informe um e-mail válido.")
  .max(254, "O e-mail pode ter no máximo 254 caracteres.");

const senha = z
  .string()
  .min(8, "A senha precisa ter no mínimo 8 caracteres.")
  .max(72, "A senha pode ter no máximo 72 caracteres.");

export const cadastroClienteSchema = z
  .object({
    nome,
    email,
    senha,
    confirmarSenha: z.string().min(1, "Confirme a senha."),
  })
  .refine((dados) => dados.senha === dados.confirmarSenha, {
    message: "As senhas não conferem.",
    path: ["confirmarSenha"],
  });

/** Na edição, senha em branco mantém a atual. */
export const edicaoClienteSchema = z
  .object({
    nome,
    email,
    senha: z.union([z.literal(""), senha]),
    confirmarSenha: z.string(),
  })
  .refine((dados) => dados.senha === dados.confirmarSenha, {
    message: "As senhas não conferem.",
    path: ["confirmarSenha"],
  });

export const statusClienteSchema = z.object({ ativo: z.boolean() });

/** Filtros da listagem: busca parcial, então campos vazios e e-mail incompleto valem. */
export const filtrosClientesSchema = z.object({
  nome: z.string().trim().max(100, "O nome pode ter no máximo 100 caracteres."),
  email: z
    .string()
    .trim()
    .max(254, "O e-mail pode ter no máximo 254 caracteres."),
  status: z.enum(["todos", "ativos", "inativos"]),
});

export type CadastroClienteFormData = z.infer<typeof cadastroClienteSchema>;
export type EdicaoClienteFormData = z.infer<typeof edicaoClienteSchema>;
export type StatusClienteFormData = z.infer<typeof statusClienteSchema>;
export type FiltrosClientesFormData = z.infer<typeof filtrosClientesSchema>;
