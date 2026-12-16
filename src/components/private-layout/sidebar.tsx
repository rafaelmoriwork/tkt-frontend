import { cache } from "react";
import { privateRoutes } from "@/app/(private)/routes";
import type { PrivateRouteMain } from "@/types/acl";
import { buscarAclDaSessao } from "@/services/acl-service";
import { SidebarDesktop } from "./sidebar-desktop";

/**
 * Menu do usuário logado: só entram os itens que ele pode acessar; grupos vazios somem.
 * `cache` deduplica a busca de permissões entre Sidebar e Header na mesma requisição.
 */
export const getMenuGroups = cache(async (): Promise<PrivateRouteMain[]> => {
  const acl = await buscarAclDaSessao();
  if (!acl) {
    return [];
  }
  return privateRoutes
    .map((grupo) => ({
      ...grupo,
      RouteItems: grupo.RouteItems.filter((item) =>
        acl.permissions.includes(item.permission),
      ),
    }))
    .filter((grupo) => grupo.RouteItems.length > 0);
});

/** Sidebar: busca o menu do usuário no servidor e entrega à versão interativa. */
export async function Sidebar() {
  return <SidebarDesktop groups={await getMenuGroups()} />;
}
