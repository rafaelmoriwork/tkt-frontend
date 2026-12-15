/**
 * Arquivo único de mocks do TkT.
 * Todo dado/ação "de backend" vive aqui até existir a API real.
 * Os formulários não chamam estas funções direto: passam pelas rotas em
 * `src/app/api`.
 */

import type { Acl } from "@/app/api/acl/route";
import type { LoginDto } from "@/app/api/auth/sessao/login-schema";
import type { UsuarioCadastroPublicoDto } from "@/app/api/auth/cadastro-usuario/cadastro-usuario-publico-schema";

export type Usuario = {
  id: string;
  nome: string;
  email: string;
};

const delay = (ms = 4000) => new Promise((resolve) => setTimeout(resolve, ms));

export type Sessao = {
  token: string;
  /** Validade do token, em segundos. */
  expiresIn: number;
};

const base64url = (valor: object) =>
  Buffer.from(JSON.stringify(valor)).toString("base64url");

/** Mock: aceita qualquer credencial e devolve um JWT sem assinatura válida. */
export async function login(dto: LoginDto): Promise<Sessao | null> {
  await delay();

  const expiresIn = 60 * 60;
  const header = base64url({ alg: "HS256", typ: "JWT" });
  const payload = base64url({
    sub: dto.email,
    exp: Math.floor(Date.now() / 1000) + expiresIn,
  });

  return { token: `${header}.${payload}.assinatura-mock`, expiresIn };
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

/** Mock: permissões do usuário dono do token. Sem delay: o proxy espera por isto. */
export async function listarPermissoes(token: string): Promise<Acl> {
  return { permissions: ["eventos.cadastrar", "usuarios.cadastrar"] };
}
