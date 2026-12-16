import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { COOKIE_SESSAO, OPCOES_COOKIE_SESSAO } from "@/configs/session";

/** Token da sessão. Para Server Components e Route Handlers. */
export async function getTokenSessao() {
  return (await cookies()).get(COOKIE_SESSAO)?.value;
}

/** Token da sessão lido da requisição. Para o proxy. */
export function getTokenSessaoDaRequisicao(request: NextRequest) {
  return request.cookies.get(COOKIE_SESSAO)?.value;
}

export async function criarSessao(token: string, expiresIn: number) {
  (await cookies()).set(COOKIE_SESSAO, token, {
    ...OPCOES_COOKIE_SESSAO,
    maxAge: expiresIn,
  });
}

export async function encerrarSessao() {
  (await cookies()).delete(COOKIE_SESSAO);
}
