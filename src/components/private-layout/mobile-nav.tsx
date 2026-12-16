"use client";

import { useState } from "react";
import Link from "next/link";
import { Drawer } from "@base-ui/react/drawer";
import { PanelLeft, X } from "lucide-react";
import { Logo } from "@/components/logo/logo";
import { Button } from "@/components/ui/button";
import type { PrivateRouteMain } from "@/app/(private)/routes";
import { SidebarNav } from "./sidebar-nav";

/** Abaixo de md a sidebar some e o menu abre numa gaveta pela esquerda. */
export function MobileNav({ groups }: { groups: PrivateRouteMain[] }) {
  const [aberto, setAberto] = useState(false);
  function fechar() {
    setAberto(false);
  }

  return (
    <Drawer.Root open={aberto} onOpenChange={setAberto} swipeDirection="left">
      <Drawer.Trigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            className="size-10 rounded-xl md:hidden"
            aria-label="Abrir menu"
          />
        }
      >
        <PanelLeft />
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-40 bg-black/60 transition-opacity duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Drawer.Viewport className="fixed inset-0 z-50">
          <Drawer.Popup className="flex h-full w-72 max-w-[85vw] translate-x-(--drawer-swipe-movement-x) flex-col gap-2 border-r border-sidebar-border bg-sidebar p-2 text-sidebar-foreground shadow-xl transition-transform duration-200 ease-out outline-none data-ending-style:-translate-x-full data-starting-style:-translate-x-full motion-reduce:transition-none">
            <div className="relative flex h-14 shrink-0 items-center justify-center">
              <Drawer.Title className="sr-only">Menu</Drawer.Title>
              <Link
                href="/"
                aria-label="TkT — início"
                onClick={fechar}
                className="rounded-md"
              >
                <Logo className="h-9" />
              </Link>
              <Drawer.Close
                render={
                  <Button
                    variant="ghost"
                    size="icon-lg"
                    className="absolute right-0 size-10 rounded-xl"
                    aria-label="Fechar menu"
                  />
                }
              >
                <X />
              </Drawer.Close>
            </div>
            <div className="flex-1 overflow-y-auto">
              <SidebarNav groups={groups} onNavigate={fechar} />
            </div>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
