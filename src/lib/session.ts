import "server-only";

import { cookies } from "next/headers";

/** Cookie httpOnly que guarda o JWT. */
export const COOKIE_SESSAO = "tkt_session";

export async function criarSessao(token: string, expiresIn: number) {
  (await cookies()).set(COOKIE_SESSAO, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: expiresIn,
  });
}

export async function encerrarSessao() {
  (await cookies()).delete(COOKIE_SESSAO);
}
