import "server-only";

import type { ReactNode } from "react";
import type { Route } from "next";
import { CalendarDays, Ticket, User, UserPlus } from "lucide-react";

export type PrivateRouteItem = {
  title: string;
  icon: ReactNode;
  permission: string;
  route: Route;
};

export type PrivateRouteMain = {
  title: string;
  icon: ReactNode;
  RouteItems: PrivateRouteItem[];
};

export const privateRoutes: PrivateRouteMain[] = [
  {
    title: "Eventos",
    icon: <CalendarDays aria-hidden />,
    RouteItems: [
      {
        title: "Cadastrar evento",
        icon: <Ticket aria-hidden />,
        permission: "eventos.cadastrar",
        route: "/eventos/cadastrar",
      },
    ],
  },
  {
    title: "Usuarios",
    icon: <User aria-hidden />,
    RouteItems: [
      {
        title: "Cadastrar evento",
        icon: <UserPlus aria-hidden />,
        permission: "usuarios.cadastrar",
        route: "/usuarios/cadastrar",
      },
    ],
  },
];
