import { alterarStatusIngresso } from "@/services/ingressos-service";

const ERROS = {
  "nao-autorizado": { message: "Sem permissão.", status: 403 },
  "dados-invalidos": { message: "Dados inválidos.", status: 400 },
  "nao-encontrado": { message: "Ingresso não encontrado.", status: 404 },
};

export async function PUT(
  request: Request,
  { params }: RouteContext<"/api/ingressos/[id]/status">,
) {
  const { id } = await params;
  const resultado = await alterarStatusIngresso(
    id,
    await request.json().catch(() => null),
  );
  if (!resultado.ok) {
    const { message, status } = ERROS[resultado.erro];
    return Response.json({ message }, { status });
  }

  return Response.json(resultado.ingresso);
}
