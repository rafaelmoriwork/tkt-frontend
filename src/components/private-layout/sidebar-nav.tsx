"use client";

import { useState } from "react";
import type { PrivateRouteMain } from "@/app/(private)/routes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Collapsible } from "@base-ui/react/collapsible";
import { ChevronRight } from "lucide-react";
import { cn } from "@/configs/utils";

export function rotaAtiva(pathname: string, rota: string) {
  return pathname === rota || pathname.startsWith(`${rota}/`);
}

/**
 * Menu aninhado de (private): cada grupo de routes.ts vira um título
 * recolhível com seus itens. `collapsed` deixa só os ícones (sidebar
 * recolhida no desktop); a gaveta mobile usa sempre o menu completo.
 */
export function SidebarNav({
  groups,
  collapsed = false,
  onNavigate,
}: {
  groups: PrivateRouteMain[];
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const [fechados, setFechados] = useState<Record<string, boolean>>({});

  if (groups.length === 0) {
    return collapsed ? null : (
      <p className="px-2 py-2 text-sm text-muted-foreground">
        Nenhum menu disponível para o seu perfil.
      </p>
    );
  }

  return (
    <nav aria-label="Menu principal" className="flex flex-col gap-1.5">
      {groups.map((grupo, i) => (
        <Collapsible.Root
          key={grupo.title}
          // Recolhida, a sidebar mostra os itens de todos os grupos.
          open={collapsed || !fechados[grupo.title]}
          onOpenChange={(aberto) =>
            setFechados((atual) => ({ ...atual, [grupo.title]: !aberto }))
          }
          className={cn(
            "border-t border-transparent transition-[border-color,padding,margin]",
            "duration-200 ease-out motion-reduce:transition-none",
            collapsed && i > 0 && "mt-1 border-sidebar-border pt-2",
          )}
        >
          {/* O título some recolhendo a altura, sem pular. */}
          <div
            inert={collapsed}
            className={cn(
              "grid transition-[grid-template-rows,opacity]",
              "duration-200 ease-out motion-reduce:transition-none",
              collapsed
                ? "grid-rows-[0fr] opacity-0"
                : "grid-rows-[1fr] opacity-100",
            )}
          >
            <div className="overflow-hidden">
              <Collapsible.Trigger className="group/trigger flex h-8 w-full items-center gap-2 rounded-lg px-2 text-xs font-medium tracking-normal whitespace-nowrap text-muted-foreground transition-colors outline-none hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:ring-3 focus-visible:ring-sidebar-ring/50 [&_svg]:size-3.5 [&_svg]:shrink-0">
                {grupo.icon}
                <span className="flex-1 text-left">{grupo.title}</span>
                <ChevronRight
                  aria-hidden
                  className={cn(
                    "transition-transform group-data-panel-open/trigger:rotate-90",
                    "duration-200 ease-out motion-reduce:transition-none",
                  )}
                />
              </Collapsible.Trigger>
            </div>
          </div>

          <Collapsible.Panel
            className={cn(
              "h-(--collapsible-panel-height) overflow-hidden transition-[height] data-ending-style:h-0 data-starting-style:h-0",
              "duration-200 ease-out motion-reduce:transition-none",
            )}
          >
            <ul
              aria-label={collapsed ? grupo.title : undefined}
              className={cn(
                "flex flex-col gap-1 border-l transition-[margin,padding,border-color]",
                "duration-200 ease-out motion-reduce:transition-none",
                collapsed
                  ? "ml-0 border-transparent pl-0"
                  : "mt-0.5 mb-2 ml-3.5 border-sidebar-border pl-2",
              )}
            >
              {grupo.RouteItems.map((item) => {
                const atual = rotaAtiva(pathname, item.route);
                return (
                  <li key={item.route}>
                    <Link
                      href={item.route}
                      onClick={onNavigate}
                      aria-current={atual ? "page" : undefined}
                      aria-label={collapsed ? item.title : undefined}
                      title={collapsed ? item.title : undefined}
                      className={cn(
                        "mx-auto flex h-10 items-center gap-3 overflow-hidden px-3 text-sm font-medium whitespace-nowrap text-sidebar-foreground/80 outline-none hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:ring-3 focus-visible:ring-sidebar-ring/50 [&_svg]:size-4 [&_svg]:shrink-0",
                        "transition-[width,border-radius,background-color,color]",
                        "duration-200 ease-out motion-reduce:transition-none",
                        collapsed ? "w-10 rounded-xl" : "w-full rounded-full",
                        atual &&
                          "bg-sidebar-accent font-semibold text-sidebar-accent-foreground hover:text-sidebar-accent-foreground",
                      )}
                    >
                      {item.icon}
                      <span
                        className={cn(
                          "truncate transition-opacity",
                          "duration-200 ease-out motion-reduce:transition-none",
                          collapsed && "opacity-0",
                        )}
                      >
                        {item.title}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Collapsible.Panel>
        </Collapsible.Root>
      ))}
    </nav>
  );
}
