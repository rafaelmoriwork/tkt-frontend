import { login, logout } from "@/services/auth-service";

const ERROS = {
  "dados-invalidos": { message: "Dados inválidos.", status: 400 },
  "credenciais-invalidas": {
    message: "E-mail ou senha incorretos.",
    status: 401,
  },
};

/** Login: cria a sessão. */
export async function POST(request: Request) {
  const resultado = await login(await request.json().catch(() => null));
  if (!resultado.ok) {
    const { message, status } = ERROS[resultado.erro];
    return Response.json({ message }, { status });
  }

  return new Response(null, { status: 204 });
}

/** Logout: encerra a sessão. */
export async function DELETE() {
  await logout();
  return new Response(null, { status: 204 });
}
