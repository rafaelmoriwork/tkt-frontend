import { cookies } from "next/headers";
import { listarPermissoes } from "@/lib/mocks";
import { COOKIE_SESSAO } from "@/lib/session";

/** Resposta de GET /api/acl. */
export type Acl = {
  permissions: string[];
};

/** Permissões do usuário logado. */
export async function GET() {
  const token = (await cookies()).get(COOKIE_SESSAO)?.value;
  if (!token) {
    return Response.json({ message: "Não autenticado." }, { status: 401 });
  }

  return Response.json(await listarPermissoes(token));
}
