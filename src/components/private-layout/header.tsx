import { cookies } from "next/headers";
import { Separator } from "@/components/ui/separator";
import { Breadcrumb } from "./breadcrumb";
import { LogoutButton } from "./logout-button";
import { MobileNav } from "./mobile-nav";
import { SidebarToggle } from "./sidebar-context";
import { getMenuGroups } from "./sidebar";
import { COOKIE_SESSAO } from "@/lib/session";

/** E-mail do usuário (claim `sub`) lido do payload do JWT, sem validar assinatura. */
function emailDoToken(token: string) {
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1] ?? "", "base64url").toString(),
    );
    return typeof payload.sub === "string" ? payload.sub : undefined;
  } catch {
    return undefined;
  }
}

export async function Header() {
  const groups = await getMenuGroups();
  const token = (await cookies()).get(COOKIE_SESSAO)?.value;
  const email = token ? emailDoToken(token) : undefined;

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-2 sm:pr-3">
      <MobileNav groups={groups} />
      <SidebarToggle />
      <Separator orientation="vertical" className="mr-2 data-vertical:h-4 data-vertical:self-center" />

      <Breadcrumb groups={groups} />

      <div className="ml-auto flex min-w-0 items-center gap-3">
        {email && (
          <span
            className="hidden max-w-56 truncate text-sm text-muted-foreground sm:block"
            title={email}
          >
            {email}
          </span>
        )}
        <LogoutButton />
      </div>
    </header>
  );
}
