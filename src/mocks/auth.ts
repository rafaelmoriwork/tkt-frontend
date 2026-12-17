/**
 * Mock de autenticação: login, sessão e permissões.
 *
 * Só os services em `src/services` chamam estas funções.
 */

import type { Acl } from "@/types/acl";
import type { Sessao } from "@/types/auth";
import type { Usuario } from "@/types/usuario";
import type { LoginFormData } from "@/schemas/login-schema";
import { clienteDesativadoMock } from "@/mocks/clientes";

function delay(ms = 4000) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function base64url(valor: object) {
  return Buffer.from(JSON.stringify(valor)).toString("base64url");
}

/** Mock: aceita qualquer credencial, menos a de cliente desativado, e devolve um JWT sem assinatura válida. */
export async function loginMock(dto: LoginFormData): Promise<Sessao | null> {
  await delay();

  if (clienteDesativadoMock(dto.email)) {
    return null;
  }

  const expiresIn = 60 * 60;
  const header = base64url({ alg: "HS256", typ: "JWT" });
  const payload = base64url({
    sub: dto.email,
    exp: Math.floor(Date.now() / 1000) + expiresIn,
  });

  return { token: `${header}.${payload}.assinatura-mock`, expiresIn };
}

/** Mock: permissões do usuário dono do token. Sem delay: o proxy espera por isto. */
export async function listarPermissoesMock(token: string): Promise<Acl> {
  return {
    permissions: [
      "ingressos.cadastrar",
      "ingressos.gerenciar",
      "usuarios.cadastrar",
      "usuarios.gerenciar",
    ],
  };
}

/**
 * Mock: usuário dono do token. O e-mail vem do `sub` do JWT; o nome é a parte
 * antes do @. Sem delay: o header da loja espera por isto.
 */
export async function buscarUsuarioDaSessaoMock(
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
