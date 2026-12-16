import { cadastroSchema } from "./cadastro-usuario-publico-schema";
import { cadastrarUsuario } from "@/mocks/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const dados = cadastroSchema.safeParse(body);
  if (!dados.success) {
    return Response.json({ message: "Dados inválidos." }, { status: 400 });
  }

  const { nome, email, senha } = dados.data;
  const usuario = await cadastrarUsuario({ nome, email, senha });

  return Response.json(usuario, { status: 201 });
}
