import "server-only";

import type { PrivateRouteMain } from "@/types/acl";
import { CalendarDays, Ticket, User, UserCog, UserPlus } from "lucide-react";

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
    title: "Clientes",
    icon: <User aria-hidden />,
    RouteItems: [
      {
        title: "Cadastrar cliente",
        icon: <UserPlus aria-hidden />,
        permission: "usuarios.cadastrar",
        route: "/usuarios/cadastrar",
      },
      {
        title: "Gerenciar clientes",
        icon: <UserCog aria-hidden />,
        permission: "usuarios.gerenciar",
        route: "/usuarios/gerenciar",
      },
    ],
  },
];
