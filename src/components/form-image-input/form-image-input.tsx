"use client";

import { useId, useRef } from "react";
import {
  Controller,
  type Control,
  type FieldPathByValue,
  type FieldValues,
} from "react-hook-form";
import { ImageIcon } from "lucide-react";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

type FormImageInputProps<
  TFieldValues extends FieldValues,
  TName extends FieldPathByValue<TFieldValues, string>,
> = {
  control: Control<TFieldValues>;
  /** Campo string que recebe o arquivo escolhido como data URL. */
  name: TName;
  label: string;
  description?: string;
  accept?: string;
  /** URL da imagem já salva, exibida enquanto nenhuma nova for escolhida. */
  imagemAtual?: string;
};

function lerComoDataUrl(arquivo: File) {
  return new Promise<string>((resolve, reject) => {
    const leitor = new FileReader();
    leitor.onload = () => resolve(String(leitor.result));
    leitor.onerror = () => reject(leitor.error);
    leitor.readAsDataURL(arquivo);
  });
}

export function FormImageInput<
  TFieldValues extends FieldValues,
  TName extends FieldPathByValue<TFieldValues, string>,
>({
  control,
  name,
  label,
  description,
  accept = "image/jpeg,image/png",
  imagemAtual,
}: FormImageInputProps<TFieldValues, TName>) {
  const id = useId();
  const inputArquivo = useRef<HTMLInputElement>(null);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const previa = field.value || imagemAtual;

        return (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <input
              ref={inputArquivo}
              type="file"
              accept={accept}
              className="sr-only"
              tabIndex={-1}
              aria-hidden
              onChange={async (e) => {
                const arquivo = e.target.files?.[0];
                // Limpa o input para o mesmo arquivo poder ser escolhido de novo.
                e.target.value = "";
                if (arquivo) {
                  field.onChange(await lerComoDataUrl(arquivo));
                }
              }}
            />
            <button
              id={id}
              type="button"
              ref={field.ref}
              onBlur={field.onBlur}
              onClick={() => inputArquivo.current?.click()}
              className="flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-input bg-input/30 p-4 outline-none transition-colors hover:bg-input/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {previa ? (
                // eslint-disable-next-line @next/next/no-img-element -- prévia local (data URL)
                <img
                  src={previa}
                  alt=""
                  className="max-h-40 rounded-xl object-cover"
                />
              ) : (
                <ImageIcon aria-hidden className="size-6" />
              )}
              <span className="text-sm font-semibold">
                {previa ? "Trocar imagem" : "Escolher imagem"}
              </span>
            </button>
            {description && !fieldState.error && (
              <FieldDescription>{description}</FieldDescription>
            )}
            <FieldError errors={[fieldState.error]} />
          </Field>
        );
      }}
    />
  );
}
