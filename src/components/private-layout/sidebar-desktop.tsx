"use client";

import Link from "next/link";
import { Logo } from "@/components/logo/logo";
import { cn } from "@/configs/utils";
import { useSidebar } from "./sidebar-context";
import type { PrivateRouteMain } from "@/app/(private)/routes";
import { SidebarNav } from "./sidebar-nav";

/** Sidebar do desktop: aberta (w-64) ou recolhida só com ícones (w-16). */
export function SidebarDesktop({ groups }: { groups: PrivateRouteMain[] }) {
  const { collapsed } = useSidebar();

  return (
    <aside
      data-collapsed={collapsed}
      className={cn(
        "sticky top-0 hidden h-dvh shrink-0 flex-col gap-2 overflow-x-hidden overflow-y-auto p-2 text-sidebar-foreground transition-[width] duration-200 ease-out motion-reduce:transition-none md:flex",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex h-14 shrink-0 items-center justify-center">
        <Link
          href="/"
          aria-label="TkT — início"
          className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-sidebar-ring/50"
        >
          <Logo
            className={cn(
              "transition-[height,padding] duration-200 ease-out motion-reduce:transition-none",
              collapsed ? "h-6 px-1.5" : "h-9",
            )}
          />
        </Link>
      </div>

      <SidebarNav groups={groups} collapsed={collapsed} />
    </aside>
  );
}
