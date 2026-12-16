import "server-only";

import type { Route } from "next";

type PublicRouteItem = {
  route: Route;
};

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
