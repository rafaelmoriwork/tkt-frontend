import { alterarStatusCliente } from "@/services/clientes-service";

const ERROS = {
  "nao-autorizado": { message: "Sem permissão.", status: 403 },
  "dados-invalidos": { message: "Dados inválidos.", status: 400 },
  "email-em-uso": { message: "E-mail já cadastrado.", status: 409 },
  "nao-encontrado": { message: "Cliente não encontrado.", status: 404 },
};

export async function PUT(
  request: Request,
  { params }: RouteContext<"/api/clientes/[id]/status">,
) {
  const { id } = await params;
  const resultado = await alterarStatusCliente(
    id,
    await request.json().catch(() => null),
  );
  if (!resultado.ok) {
    const { message, status } = ERROS[resultado.erro];
    return Response.json({ message }, { status });
  }

  return Response.json(resultado.cliente);
}
