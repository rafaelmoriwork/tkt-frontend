import "server-only";
import type { Acl } from "@/types/acl";
import { listarPermissoesMock } from "@/mocks/auth";
import { getTokenSessao } from "@/services/auth-service";

/** Permissões do dono do token. Para o proxy, que lê o token da requisição. */
export async function listarPermissoes(token: string): Promise<Acl> {
  return listarPermissoesMock(token);
}

/** Permissões do usuário logado, ou `null` se não houver sessão. */
export async function buscarAclDaSessao(): Promise<Acl | null> {
  const token = await getTokenSessao();
  if (!token) {
    return null;
  }

  return listarPermissoes(token);
}
