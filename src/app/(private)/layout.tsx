import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Header } from "@/components/private-layout/header";
import { Sidebar } from "@/components/private-layout/sidebar";
import { SidebarProvider } from "@/components/private-layout/sidebar-context";
import { COOKIE_SESSAO } from "@/lib/session";

export default async function PrivateLayout({ children }: LayoutProps<"/">) {
  const token = (await cookies()).get(COOKIE_SESSAO)?.value;
  if (!token) {
    redirect("/login");
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-dvh bg-sidebar">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col bg-background md:my-2 md:mr-2 md:overflow-hidden md:rounded-2xl md:border md:border-sidebar-accent md:shadow-sm">
          <Header />
          <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
