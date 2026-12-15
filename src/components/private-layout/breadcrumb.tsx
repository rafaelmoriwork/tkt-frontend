"use client";

import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import type { PrivateRouteMain } from "@/app/(private)/routes";
import { rotaAtiva } from "./sidebar-nav";

/** Grupo › página atual, tirado do mesmo menu da sidebar. */
export function Breadcrumb({ groups }: { groups: PrivateRouteMain[] }) {
  const pathname = usePathname();

  for (const grupo of groups) {
    const item = grupo.RouteItems.find((i) => rotaAtiva(pathname, i.route));
    if (item) {
      return (
        <nav
          aria-label="Você está em"
          className="flex min-w-0 items-center gap-2 text-sm"
        >
          <span className="hidden text-muted-foreground sm:inline">
            {grupo.title}
          </span>
          <ChevronRight
            aria-hidden
            className="hidden size-3.5 shrink-0 text-muted-foreground/70 sm:block"
          />
          <span className="truncate font-semibold">{item.title}</span>
        </nav>
      );
    }
  }

  return null;
}
