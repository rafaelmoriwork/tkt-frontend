import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./login-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = { title: "Entrar" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { cadastro } = await searchParams;
  const contaCriada = cadastro === "1";

  return (
    <>
      {contaCriada && (
        <p
          role="status"
          className="rounded-lg border border-primary/40 bg-primary/10 px-4 py-3 text-center text-sm"
        >
          Conta criada! Agora é só entrar.
        </p>
      )}

      <Card className="gap-6 [--card-spacing:--spacing(8)]">
        <CardHeader>
          <CardTitle className="text-2xl font-bold tracking-tight">
            <h1>Entrar</h1>
          </CardTitle>
          <CardDescription>
            Acesse sua conta para comprar e acompanhar seus ingressos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>

      <p className="text-center text-sm text-muted-foreground">
        Ainda não tem conta?{" "}
        <Link
          href="/cadastro"
          className="font-semibold text-primary hover:underline"
        >
          Criar conta
        </Link>
      </p>
    </>
  );
}
