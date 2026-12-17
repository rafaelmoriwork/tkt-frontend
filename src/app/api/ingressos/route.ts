import { cadastrarIngresso } from "@/services/ingressos-service";

const ERROS = {
  "nao-autorizado": { message: "Sem permissão.", status: 403 },
  "dados-invalidos": { message: "Dados inválidos.", status: 400 },
  "nao-encontrado": { message: "Ingresso não encontrado.", status: 404 },
};

export async function POST(request: Request) {
  const resultado = await cadastrarIngresso(
    await request.json().catch(() => null),
  );
  if (!resultado.ok) {
    const { message, status } = ERROS[resultado.erro];
    return Response.json({ message }, { status });
  }

  return Response.json(resultado.ingresso, { status: 201 });
}
