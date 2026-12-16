import "server-only";

/** Cookie httpOnly que guarda o JWT. */
export const COOKIE_SESSAO = "tkt_session";

export const OPCOES_COOKIE_SESSAO = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
} as const;
