"use client";

import { createContext, use, useState, type ReactNode } from "react";
import { PanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type SidebarState = {
  collapsed: boolean;
  toggle: () => void;
};

const SidebarContext = createContext<SidebarState | null>(null);

export function useSidebar() {
  const ctx = use(SidebarContext);
  if (!ctx) {
    throw new Error("useSidebar precisa de <SidebarProvider>.");
  }
  return ctx;
}

/** A sidebar sempre nasce aberta; o estado não persiste entre recargas. */
export function SidebarProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  function toggle() {
    setCollapsed((atual) => !atual);
  }

  return (
    <SidebarContext value={{ collapsed, toggle }}>{children}</SidebarContext>
  );
}

/** Botão do header que recolhe/expande a sidebar (só no desktop). */
export function SidebarToggle() {
  const { collapsed, toggle } = useSidebar();

  return (
    <Button
      variant="ghost"
      size="icon-lg"
      className="hidden size-10 rounded-xl md:inline-flex"
      onClick={toggle}
      aria-label={collapsed ? "Expandir menu lateral" : "Recolher menu lateral"}
      aria-expanded={!collapsed}
    >
      <PanelLeft />
    </Button>
  );
}
