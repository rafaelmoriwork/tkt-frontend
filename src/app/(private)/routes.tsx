import "server-only";

import type { PrivateRouteMain } from "@/types/acl";
import { CalendarDays, Ticket, User, UserPlus } from "lucide-react";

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
