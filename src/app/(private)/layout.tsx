import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_SESSAO } from "@/lib/session";

export default async function PrivateLayout({ children }: LayoutProps<"/">) {
  if (!(await cookies()).has(COOKIE_SESSAO)) {
    redirect("/login");
  }

  return <>{children}</>;
}
