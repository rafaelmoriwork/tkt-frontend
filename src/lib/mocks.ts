/**
 * Arquivo único de mocks do TkT.
 * Todo dado/ação "de backend" vive aqui até existir a API real.
 * Não tem `import "server-only"` porque os formulários (Client Components)
 * também chamam estas funções.
 */

import type { LoginDto } from "@/app/(public)/(auth)/login/login-schema";
import type { UsuarioCadastroPublicoDto } from "@/app/(public)/(auth)/cadastro/cadastro-schema";

export type Usuario = {
  id: string;
  nome: string;
  email: string;
};

const delay = (ms = 4000) => new Promise((resolve) => setTimeout(resolve, ms));

/** Mock: aceita qualquer credencial por enquanto. */
export async function login(dto: LoginDto): Promise<boolean> {
  void dto;
  await delay();
  return true;
}

/** Mock: cadastro inicial. Todo cadastro novo é "cliente". */
export async function cadastrarUsuario(
  dto: Omit<UsuarioCadastroPublicoDto, "confirmarSenha">,
): Promise<Usuario> {
  await delay();
  return {
    id: crypto.randomUUID(),
    nome: dto.nome,
    email: dto.email,
  };
}
