import { cache } from "react";
import { cookies } from "next/headers";
import { privateRoutes, type PrivateRouteMain } from "@/app/(private)/routes";
import { listarPermissoes } from "@/lib/mocks";
import { COOKIE_SESSAO } from "@/lib/session";
import { SidebarDesktop } from "./sidebar-desktop";

/**
 * Menu do usuário logado: só entram os itens que ele pode acessar; grupos vazios somem.
 * `cache` deduplica a busca de permissões entre Sidebar e Header na mesma requisição.
 */
export const getMenuGroups = cache(async (): Promise<PrivateRouteMain[]> => {
  const token = (await cookies()).get(COOKIE_SESSAO)?.value;
  if (!token) return [];

  const { permissions } = await listarPermissoes(token);
  return privateRoutes
    .map((grupo) => ({
      ...grupo,
      RouteItems: grupo.RouteItems.filter((item) =>
        permissions.includes(item.permission),
      ),
    }))
    .filter((grupo) => grupo.RouteItems.length > 0);
});

/** Sidebar: busca o menu do usuário no servidor e entrega à versão interativa. */
export async function Sidebar() {
  return <SidebarDesktop groups={await getMenuGroups()} />;
}
