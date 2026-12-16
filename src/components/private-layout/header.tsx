import { Separator } from "@/components/ui/separator";
import { Breadcrumb } from "./breadcrumb";
import { LogoutButton } from "./logout-button";
import { MobileNav } from "./mobile-nav";
import { SidebarToggle } from "./sidebar-context";
import { getMenuGroups } from "./sidebar";
import { buscarUsuarioDaSessao } from "@/services/auth-service";

export async function Header() {
  const groups = await getMenuGroups();
  const email = (await buscarUsuarioDaSessao())?.email;

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-2 sm:pr-3">
      <MobileNav groups={groups} />
      <SidebarToggle />
      <Separator
        orientation="vertical"
        className="mr-2 data-vertical:h-4 data-vertical:self-center"
      />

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
