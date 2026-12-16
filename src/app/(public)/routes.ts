import "server-only";

import type { Route } from "next";
import type { PublicRouteItem } from "@/types/acl";

export const publicRoutes: PublicRouteItem[] = [
  {
    route: "/",
  },
  {
    route: "/cadastro",
  },
  {
    route: "/login",
  },
  {
    // Prefixo: cobre /comprar/[id].
    route: "/comprar" as Route,
  },
];
