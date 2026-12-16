import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { Logo } from "@/components/logo/logo";
import { getMenuGroups } from "@/components/private-layout/sidebar";
import { buscarUsuarioDaSessao } from "@/mocks/auth";
import { getTokenSessao } from "@/helpers/session-helper";
import { ContaMenu } from "./conta-menu";

/**
 * Header da loja, por cima da foto do topo de cada página.
 * Visitante: "Entrar" e "Criar conta". Logado: menu da conta com "Sair" e,
 * se tiver alguma permissão, o atalho para a área administrativa.
 */
export async function Header() {
  const token = await getTokenSessao();
  const usuario = token ? await buscarUsuarioDaSessao(token) : null;
  // Primeira página privada que o usuário pode abrir (a área privada não tem página inicial).
  const rotaAdmin = usuario
    ? (await getMenuGroups())[0]?.RouteItems[0]?.route
    : undefined;

  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 px-[clamp(1rem,6vw,6rem)] py-4 sm:py-6">
      <Link
        href="/"
        aria-label="TkT — início"
        className="rounded-md focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Logo className="h-10" />
      </Link>

      <div className="flex items-center gap-2 sm:gap-2.5">
        {usuario ? (
          <>
            {rotaAdmin && (
              <Link
                href={rotaAdmin}
                className="hidden h-11 items-center gap-2 rounded-full border border-[#b794ff]/60 bg-[#141024]/55 px-5 text-sm font-semibold text-white shadow-[0_0_18px_rgba(141,91,245,.35)] backdrop-blur-md transition-colors hover:bg-primary/45 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary md:inline-flex"
              >
                <LayoutDashboard aria-hidden className="size-4" />
                Área administrativa
              </Link>
            )}
            <ContaMenu usuario={usuario} rotaAdmin={rotaAdmin} />
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-black/35 px-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/60 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5"
            >
              Entrar
            </Link>
            <Link
              href="/cadastro"
              className="inline-flex h-11 items-center rounded-full bg-[#7444e8] px-3.5 text-sm font-bold whitespace-nowrap text-white shadow-[0_0_20px_rgba(141,91,245,.5)] transition-colors hover:bg-[#6436d6] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5"
            >
              Criar conta
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
