import "server-only";

import type { Route } from "next";
import { Ticket, type LucideIcon } from "lucide-react";

type PrivateRouteItem = {
  title: string;
  icon: LucideIcon;
  permission: string;
  route: Route;
};

type PrivateRouteMain = {
  titulo: string;
  RouteItems: PrivateRouteItem[];
};

export const privateRoutes: PrivateRouteMain[] = [
  {
    titulo: "Eventos",
    RouteItems: [
      {
        title: "Cadastrar evento",
        icon: Ticket,
        permission: "eventos.cadastrar",
        route: "/eventos/cadastrar",
      },
    ],
  },
];
