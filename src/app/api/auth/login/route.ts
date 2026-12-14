import { loginSchema } from "./login-schema";
import { login } from "@/lib/mocks";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const dados = loginSchema.safeParse(body);
  if (!dados.success) {
    return Response.json({ message: "Dados inválidos." }, { status: 400 });
  }

  const ok = await login(dados.data);
  if (!ok) {
    return Response.json(
      { message: "E-mail ou senha incorretos." },
      { status: 401 },
    );
  }

  return new Response(null, { status: 204 });
}
