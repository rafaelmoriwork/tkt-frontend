"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Button } from "@/components/ui/button";
import { appFetch } from "@/clients/app-client";
import { useAvisar } from "@/components/avisos/avisos";

type AlternarStatusButtonProps = {
  /** Usado no título da confirmação e nos labels acessíveis. */
  nome: string;
  ativo: boolean;
  /** Rota do BFF que recebe `PUT { ativo }`, ex.: `/clientes/1/status`. */
  endpoint: `/${string}`;
  /** Explica, no modal de confirmação, o efeito de desativar. */
  descricao: string;
  mensagemAtivado: string;
  mensagemDesativado: string;
};

/** Desativar pede confirmação; reativar é direto. */
export function AlternarStatusButton({
  nome,
  ativo,
  endpoint,
  descricao,
  mensagemAtivado,
  mensagemDesativado,
}: AlternarStatusButtonProps) {
  const router = useRouter();
  const avisar = useAvisar();
  const [aberto, setAberto] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  async function alterar(novoStatus: boolean) {
    setEnviando(true);
    setErro("");
    avisar("");
    const response = await appFetch(endpoint, {
      method: "PUT",
      body: { ativo: novoStatus },
    });
    setEnviando(false);
    if (!response.ok) {
      setErro("Não foi possível alterar o status. Tente novamente.");
      return;
    }
    setAberto(false);
    avisar(novoStatus ? mensagemAtivado : mensagemDesativado);
    router.refresh();
  }

  if (!ativo) {
    return (
      <div className="flex flex-col items-end gap-1">
        <Button
          variant="outline"
          className="h-11 min-w-27 rounded-full px-4"
          aria-label={`Reativar ${nome}`}
          disabled={enviando}
          onClick={() => alterar(true)}
        >
          {enviando ? "Reativando..." : "Reativar"}
        </Button>
        {erro && (
          <span role="alert" className="text-xs text-destructive">
            {erro}
          </span>
        )}
      </div>
    );
  }

  return (
    <AlertDialog.Root
      open={aberto}
      onOpenChange={(proximo) => {
        setAberto(proximo);
        setErro("");
      }}
    >
      <AlertDialog.Trigger
        render={
          <Button
            variant="outline"
            className="h-11 min-w-27 rounded-full border-destructive/40 px-4 text-destructive hover:text-destructive dark:border-destructive/40 dark:bg-transparent dark:hover:bg-destructive/10"
            aria-label={`Desativar ${nome}`}
          />
        }
      >
        Desativar
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-40 bg-black/65" />
        <AlertDialog.Popup className="fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-3xl border border-border bg-card p-6 outline-none">
          <AlertDialog.Title className="text-lg font-semibold">
            Desativar {nome}?
          </AlertDialog.Title>
          <AlertDialog.Description className="text-sm text-foreground/80">
            {descricao}
          </AlertDialog.Description>
          {erro && (
            <p role="alert" className="text-sm text-destructive">
              {erro}
            </p>
          )}
          <div className="flex justify-end gap-2.5">
            <AlertDialog.Close
              render={
                <Button variant="outline" className="h-11 rounded-full px-4" />
              }
            >
              Cancelar
            </AlertDialog.Close>
            <Button
              className="h-11 rounded-full bg-[#b93a36] px-5 font-semibold text-white hover:bg-[#b93a36]/85"
              disabled={enviando}
              onClick={() => alterar(false)}
            >
              {enviando ? "Desativando..." : "Desativar"}
            </Button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
