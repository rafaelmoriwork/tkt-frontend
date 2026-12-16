import "server-only";
import type { ResultadoLogin } from "@/types/auth";
import { loginSchema } from "@/schemas/login-schema";
import type { Usuario } from "@/types/usuario";
import { buscarUsuarioDaSessaoMock, loginMock } from "@/mocks/auth";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { COOKIE_SESSAO, OPCOES_COOKIE_SESSAO } from "@/configs/session";

/** Token da sessão. Para Server Components, Route Handlers e services. */
export async function getTokenSessao() {
  return (await cookies()).get(COOKIE_SESSAO)?.value;
}

/** Só verifica se existe o cookie de sessão; não valida o token. */
export async function estaLogado() {
  return Boolean(await getTokenSessao());
}

/** Token da sessão lido da requisição. Para o proxy. */
export function getTokenSessaoDaRequisicao(request: NextRequest) {
  return request.cookies.get(COOKIE_SESSAO)?.value;
}

async function criarSessao(token: string, expiresIn: number) {
  (await cookies()).set(COOKIE_SESSAO, token, {
    ...OPCOES_COOKIE_SESSAO,
    maxAge: expiresIn,
  });
}

/** Valida as credenciais e, se conferirem, cria a sessão. */
export async function login(entrada: unknown): Promise<ResultadoLogin> {
  const dados = loginSchema.safeParse(entrada);
  if (!dados.success) {
    return { ok: false, erro: "dados-invalidos" };
  }

  const sessao = await loginMock(dados.data);
  if (!sessao) {
    return { ok: false, erro: "credenciais-invalidas" };
  }

  await criarSessao(sessao.token, sessao.expiresIn);
  return { ok: true };
}

/** Usuário logado, ou `null` se não houver sessão. */
export async function buscarUsuarioDaSessao(): Promise<Usuario | null> {
  const token = await getTokenSessao();
  return token ? buscarUsuarioDaSessaoMock(token) : null;
}

export async function logout() {
  (await cookies()).delete(COOKIE_SESSAO);
}
