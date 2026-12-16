/**
 * Mock de autenticação: login, cadastro e permissões.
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

function delay(ms = 4000) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export type Sessao = {
  token: string;
  /** Validade do token, em segundos. */
  expiresIn: number;
};

function base64url(valor: object) {
  return Buffer.from(JSON.stringify(valor)).toString("base64url");
}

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

/**
 * Mock: usuário dono do token. O e-mail vem do `sub` do JWT; o nome é a parte
 * antes do @. Sem delay: o header da loja espera por isto.
 */
export async function buscarUsuarioDaSessao(
  token: string,
): Promise<Usuario | null> {
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1] ?? "", "base64url").toString(),
    );
    if (typeof payload.sub !== "string") {
      return null;
    }
    const email: string = payload.sub;
    const nome = email
      .split("@")[0]
      .replace(/[._-]+/g, " ")
      .trim();
    return {
      id: email,
      nome: nome.charAt(0).toUpperCase() + nome.slice(1),
      email,
    };
  } catch {
    return null;
  }
}
