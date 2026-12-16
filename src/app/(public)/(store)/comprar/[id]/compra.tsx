"use client";

import type { ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Minus, Plus } from "lucide-react";
import { FieldError } from "@/components/ui/field";
import { formatarPreco } from "@/helpers/currency-helper";
import { cn } from "cn";
import {
  compraSchema,
  MAXIMO,
  type CompraFormData,
} from "@/schemas/compra-schema";

export function Compra({
  precoCentavos,
  children,
}: {
  precoCentavos: number;
  children: ReactNode;
}) {
  const form = useForm<CompraFormData>({
    resolver: zodResolver(compraSchema),
    defaultValues: { quantidade: 0 },
  });
  const quantidade = useWatch({ control: form.control, name: "quantidade" });
  function mudar(delta: number) {
    form.setValue("quantidade", form.getValues("quantidade") + delta, {
      shouldDirty: true,
      shouldValidate: form.formState.isSubmitted,
    });
  }
  const vazio = quantidade === 0;
  const total = formatarPreco(precoCentavos * quantidade);

  function onSubmit() {
    // Ainda sem ação: o checkout vem depois.
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="mx-auto flex w-full max-w-[1180px] flex-wrap items-start gap-8 px-[clamp(1.25rem,5vw,2.5rem)] pt-8"
    >
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-10">
        <section
          aria-labelledby="garanta-titulo"
          className="flex flex-col gap-4"
        >
          <h2
            id="garanta-titulo"
            className="text-[22px] font-bold tracking-[-.02em]"
          >
            Garanta seu lugar
          </h2>
          <div
            className={cn(
              "flex items-center justify-between gap-5 rounded-[20px] border bg-card px-6 py-5 transition-colors",
              vazio ? "border-border" : "border-primary",
            )}
          >
            <div className="flex min-w-0 flex-col gap-1">
              <span className="text-[17px] font-bold">Ingresso</span>
              <span className="text-sm text-muted-foreground">
                Entrada individual · até {MAXIMO} por pedido.
              </span>
              <span className="mt-1.5 font-semibold text-[#c4a8ff]">
                {formatarPreco(precoCentavos)}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-1 rounded-full border border-border bg-background p-1">
              <button
                type="button"
                className="flex size-11 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-border focus-visible:outline-3 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
                onClick={() => mudar(-1)}
                disabled={vazio}
                aria-label="Remover um ingresso"
              >
                <Minus aria-hidden className="size-4.5" />
              </button>
              <span
                aria-live="polite"
                className="min-w-7 text-center text-[17px] font-bold tabular-nums"
              >
                {quantidade}
              </span>
              <button
                type="button"
                className="flex size-11 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-border focus-visible:outline-3 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
                onClick={() => mudar(1)}
                disabled={quantidade >= MAXIMO}
                aria-label="Adicionar um ingresso"
              >
                <Plus aria-hidden className="size-4.5" />
              </button>
            </div>
          </div>
        </section>

        {children}
      </div>

      <aside
        aria-labelledby="resumo-titulo"
        className="sticky top-6 flex flex-[1_1_340px] flex-col gap-5 rounded-[22px] border border-border bg-card p-6"
      >
        <h2 id="resumo-titulo" className="text-lg font-bold">
          Resumo do pedido
        </h2>
        {vazio ? (
          <p className="text-sm text-muted-foreground">
            Escolha a quantidade de ingressos para continuar.
          </p>
        ) : (
          <div className="flex justify-between gap-3 text-sm">
            <span className="text-[#c9c9cf]">{quantidade} × Ingresso</span>
            <span className="font-semibold tabular-nums">{total}</span>
          </div>
        )}
        <div className="h-px bg-border" />
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[15px] text-[#c9c9cf]">Total</span>
          <span className="text-[26px] font-extrabold tracking-[-.02em] tabular-nums">
            {total}
          </span>
        </div>
        <FieldError errors={[form.formState.errors.quantidade]} />
        <button
          type="submit"
          disabled={vazio || form.formState.isSubmitting}
          className="h-13 cursor-pointer rounded-full bg-[#7444e8] text-base font-bold text-white transition-colors hover:bg-[#6436d6] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-[#7444e8]"
        >
          Finalizar compra
        </button>
      </aside>
    </form>
  );
}
