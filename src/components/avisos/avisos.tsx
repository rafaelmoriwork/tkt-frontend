"use client";

import { SuccessMessage } from "@/components/success-message/success-message";
import { createContext, use, useState, type ReactNode } from "react";

const AvisoContext = createContext<((mensagem: string) => void) | null>(null);

export function useAvisar() {
  const avisar = use(AvisoContext);
  if (!avisar) {
    throw new Error("useAvisar precisa de <Avisos>.");
  }
  return avisar;
}

/** Container da tela, com a mensagem de sucesso das ações das linhas. */
export function Avisos({
  inicial = "",
  children,
}: {
  /** Mensagem vinda de outra tela, ex.: depois de salvar uma edição. */
  inicial?: string;
  children: ReactNode;
}) {
  const [aviso, setAviso] = useState(inicial);

  return (
    <AvisoContext value={setAviso}>
      <div className="mx-auto flex max-w-5xl flex-col gap-5">
        <SuccessMessage message={aviso} />
        {children}
      </div>
    </AvisoContext>
  );
}
