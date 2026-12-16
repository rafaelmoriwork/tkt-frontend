"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bffClientRequest } from "@/configs/api-bff-client";

export function LogoutButton() {
  const router = useRouter();
  const [saindo, setSaindo] = useState(false);

  async function sair() {
    setSaindo(true);
    await bffClientRequest("/auth/sessao", { method: "DELETE" });
    router.replace("/login");
    router.refresh();
  }

  return (
    <Button
      variant="ghost"
      className="h-10 gap-2 rounded-full px-3.5"
      onClick={sair}
      disabled={saindo}
      aria-label="Sair"
    >
      <LogOut aria-hidden />
      <span className="hidden sm:inline">{saindo ? "Saindo..." : "Sair"}</span>
    </Button>
  );
}
