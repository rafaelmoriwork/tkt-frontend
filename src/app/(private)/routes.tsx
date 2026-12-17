import "server-only";

import type { PrivateRouteMain } from "@/types/acl";
import {
  Ticket,
  TicketPlus,
  Tickets,
  User,
  UserCog,
  UserPlus,
} from "lucide-react";

export const privateRoutes: PrivateRouteMain[] = [
  {
    title: "Ingressos",
    icon: <Ticket aria-hidden />,
    RouteItems: [
      {
        title: "Cadastrar ingresso",
        icon: <TicketPlus aria-hidden />,
        permission: "ingressos.cadastrar",
        route: "/ingressos/cadastrar",
      },
      {
        title: "Gerenciar ingressos",
        icon: <Tickets aria-hidden />,
        permission: "ingressos.gerenciar",
        route: "/ingressos/gerenciar",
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
