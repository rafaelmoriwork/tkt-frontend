import { listarPermissoes } from "@/mocks/auth";
import { getTokenSessao } from "@/helpers/session-helper";

/** Resposta de GET /api/acl. */
export type Acl = {
  permissions: string[];
};

/** Permissões do usuário logado. */
export async function GET() {
  const token = await getTokenSessao();
  if (!token) {
    return Response.json({ message: "Não autenticado." }, { status: 401 });
  }

  return Response.json(await listarPermissoes(token));
}
