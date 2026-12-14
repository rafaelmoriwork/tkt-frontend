/**
 * Arquivo único de mocks do TkT.
 * Todo dado/ação "de backend" vive aqui até existir a API real.
 * Os formulários não chamam estas funções direto: passam pelas rotas em
 * `src/app/api`.
 */

import type { LoginDto } from "@/app/api/auth/login/login-schema";
import type { UsuarioCadastroPublicoDto } from "@/app/api/auth/cadastro-usuario/cadastro-usuario-publico-schema";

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
