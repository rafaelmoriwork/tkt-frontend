import Link from "next/link";
import { Logo } from "@/components/logo/logo";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="flex min-h-dvh items-center justify-center px-5 py-12">
      <div className="flex w-full max-w-[440px] flex-col gap-6">
        <Link href="/" className="mx-auto rounded-md" aria-label="TkT — início">
          <Logo />
        </Link>
        {children}
      </div>
    </main>
  );
}
