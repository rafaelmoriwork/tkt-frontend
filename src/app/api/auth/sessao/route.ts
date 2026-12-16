import { loginSchema } from "./login-schema";
import { login } from "@/mocks/auth";
import { criarSessao, encerrarSessao } from "@/helpers/session-helper";

/** Login: cria a sessão. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const dados = loginSchema.safeParse(body);
  if (!dados.success) {
    return Response.json({ message: "Dados inválidos." }, { status: 400 });
  }

  const sessao = await login(dados.data);
  if (!sessao) {
    return Response.json(
      { message: "E-mail ou senha incorretos." },
      { status: 401 },
    );
  }

  await criarSessao(sessao.token, sessao.expiresIn);

  return new Response(null, { status: 204 });
}

/** Logout: encerra a sessão. */
export async function DELETE() {
  await encerrarSessao();
  return new Response(null, { status: 204 });
}
