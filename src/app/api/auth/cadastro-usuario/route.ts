import { cadastrar } from "@/services/usuarios-service";

export async function POST(request: Request) {
  const resultado = await cadastrar(await request.json().catch(() => null));
  if (!resultado.ok) {
    return Response.json({ message: "Dados inválidos." }, { status: 400 });
  }

  return Response.json(resultado.usuario, { status: 201 });
}
