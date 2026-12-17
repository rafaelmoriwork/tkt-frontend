"use client";

import { useId } from "react";
import { Controller, type Control } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { FormCheckbox } from "@/components/form-checkbox/form-checkbox";
import { FormImageInput } from "@/components/form-image-input/form-image-input";
import { FormField } from "@/components/form-field/form-field";
import { FormSection } from "@/components/form-section/form-section";
import type { CadastroIngressoFormData } from "@/schemas/ingresso-schema";

type IngressoCamposProps = {
  control: Control<CadastroIngressoFormData>;
  /** URL da imagem já salva, exibida enquanto nenhuma nova for escolhida. */
  imagemAtual?: string;
};

/** Campos do ingresso, os mesmos no cadastro e na edição. */
export function IngressoCampos({ control, imagemAtual }: IngressoCamposProps) {
  const id = useId();

  return (
    <FormSection title="Dados do ingresso">
      <FormField
        control={control}
        name="nome"
        label="Nome do evento"
        autoComplete="off"
        placeholder="Ex.: Nirvana"
        maxLength={100}
      />
      <div className="grid items-start gap-5 sm:grid-cols-2 sm:gap-3.5">
        <FormField
          control={control}
          name="genero"
          label="Gênero"
          autoComplete="off"
          placeholder="Ex.: Grunge"
          maxLength={100}
        />
        <FormField
          control={control}
          name="preco"
          label="Preço (R$)"
          autoComplete="off"
          inputMode="decimal"
          placeholder="0,00"
        />
        <FormField control={control} name="data" label="Data" type="date" />
        <FormField control={control} name="hora" label="Horário" type="time" />
        <FormField
          control={control}
          name="local"
          label="Local"
          autoComplete="off"
          placeholder="Ex.: Opinião"
          maxLength={100}
        />
        <FormField
          control={control}
          name="cidade"
          label="Cidade"
          autoComplete="off"
          placeholder="Ex.: Porto Alegre, RS"
          maxLength={100}
        />
      </div>

      <Controller
        control={control}
        name="descricao"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={`${id}-descricao`}>Descrição</FieldLabel>
            <textarea
              {...field}
              id={`${id}-descricao`}
              rows={4}
              maxLength={1000}
              placeholder="Texto exibido em “Sobre o evento”"
              aria-invalid={fieldState.invalid}
              className="min-h-28 w-full resize-y rounded-lg border border-input bg-transparent px-2.5 py-2 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30"
            />
            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />

      <FormImageInput
        control={control}
        name="imagem"
        label="Imagem"
        description="JPG ou PNG, até 5 MB."
        imagemAtual={imagemAtual}
      />

      <FormCheckbox
        control={control}
        name="destaque"
        label="Destaque"
        description="Aparece no carrossel do topo da store."
      />
    </FormSection>
  );
}
