import { Footer } from "@/components/store-layout/footer";
import { Header } from "@/components/store-layout/header";

/** Loja: header por cima da foto do topo de cada página e footer no fim. */
export default function StoreLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
