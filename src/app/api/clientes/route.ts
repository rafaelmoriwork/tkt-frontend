import { cadastrarCliente } from "@/services/clientes-service";

const ERROS = {
  "nao-autorizado": { message: "Sem permissão.", status: 403 },
  "dados-invalidos": { message: "Dados inválidos.", status: 400 },
  "email-em-uso": { message: "E-mail já cadastrado.", status: 409 },
  "nao-encontrado": { message: "Cliente não encontrado.", status: 404 },
};

export async function POST(request: Request) {
  const resultado = await cadastrarCliente(
    await request.json().catch(() => null),
  );
  if (!resultado.ok) {
    const { message, status } = ERROS[resultado.erro];
    return Response.json({ message }, { status });
  }

  return Response.json(resultado.cliente, { status: 201 });
}
