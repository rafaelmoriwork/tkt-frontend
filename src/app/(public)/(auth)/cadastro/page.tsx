import type { Metadata } from "next";
import Link from "next/link";
import { CadastroUsuarioPublicoForm } from "./cadastro-usuario-publico-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = { title: "Criar conta" };

export default function CadastroPage() {
  return (
    <>
      <Card className="gap-6 [--card-spacing:--spacing(8)]">
        <CardHeader>
          <CardTitle className="text-2xl font-bold tracking-tight">
            <h1>Criar conta</h1>
          </CardTitle>
          <CardDescription>
            Cadastre-se para comprar ingressos e acompanhar seus pedidos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CadastroUsuarioPublicoForm />
        </CardContent>
      </Card>

      <p className="text-center text-sm text-muted-foreground">
        Já tem conta?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:underline"
        >
          Entrar
        </Link>
      </p>
    </>
  );
}
