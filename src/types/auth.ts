export type Sessao = {
  token: string;
  /** Validade do token, em segundos. */
  expiresIn: number;
};

export type ResultadoLogin =
  | { ok: true }
  | { ok: false; erro: "dados-invalidos" | "credenciais-invalidas" };
