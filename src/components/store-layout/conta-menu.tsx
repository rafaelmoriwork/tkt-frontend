"use client";

import { useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { Menu } from "@base-ui/react/menu";
import { ChevronDown, LayoutDashboard, LogOut } from "lucide-react";
import { bffClientRequest } from "@/configs/api-bff-client";
import type { Usuario } from "@/mocks/auth";

const item =
  "flex h-11 cursor-pointer items-center gap-2.5 rounded-[10px] px-3 text-sm font-semibold text-foreground outline-none select-none data-disabled:opacity-50 data-highlighted:bg-[#2c2d36] [&_svg]:size-4";

function iniciais(nome: string) {
  const partes = nome.trim().split(/\s+/);
  return ((partes[0]?.[0] ?? "") + (partes[1]?.[0] ?? "")).toUpperCase();
}

/** Menu da conta no header da loja: nome, e-mail, área administrativa e "Sair". */
export function ContaMenu({
  usuario,
  rotaAdmin,
}: {
  usuario: Usuario;
  rotaAdmin?: Route;
}) {
  const router = useRouter();
  const [saindo, setSaindo] = useState(false);
  const primeiroNome = usuario.nome.split(" ")[0];

  async function sair() {
    setSaindo(true);
    await bffClientRequest("/auth/sessao", { method: "DELETE" });
    // Continua na loja; o header volta para "Entrar".
    router.refresh();
    setSaindo(false);
  }

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={`Menu da conta de ${usuario.nome}`}
        className="inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full border border-white/25 bg-black/35 p-1 text-sm font-semibold text-white backdrop-blur-md transition-colors outline-none hover:bg-black/60 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary data-popup-open:bg-black/60 sm:pr-3.5"
      >
        <span
          aria-hidden
          className="flex size-9 items-center justify-center rounded-full bg-[#7444e8] text-[13px] font-bold"
        >
          {iniciais(usuario.nome)}
        </span>
        <span className="hidden max-w-32 truncate sm:inline">
          {primeiroNome}
        </span>
        <ChevronDown aria-hidden className="hidden size-3.5 sm:block" />
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner
          className="z-50 outline-none"
          sideOffset={10}
          align="end"
        >
          <Menu.Popup className="flex w-64 origin-(--transform-origin) flex-col gap-0.5 rounded-2xl border border-border bg-[#22232a] p-2 shadow-[0_24px_60px_-16px_rgba(0,0,0,.7),0_0_28px_rgba(141,91,245,.25)] transition-[scale,opacity] duration-100 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
            <div className="mb-1 flex flex-col gap-0.5 border-b border-border px-3 pt-2.5 pb-3">
              <span className="truncate text-[15px] font-bold">
                {usuario.nome}
              </span>
              <span className="truncate text-[13px] text-muted-foreground">
                {usuario.email}
              </span>
            </div>
            {rotaAdmin && (
              <Menu.LinkItem
                render={<Link href={rotaAdmin} />}
                className={item}
              >
                <LayoutDashboard aria-hidden />
                Área administrativa
              </Menu.LinkItem>
            )}
            <Menu.Item
              className={item}
              onClick={sair}
              disabled={saindo}
              closeOnClick={false}
            >
              <LogOut aria-hidden />
              {saindo ? "Saindo..." : "Sair"}
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
