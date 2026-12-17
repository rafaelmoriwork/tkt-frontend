"use client";

import { useId } from "react";
import {
  Controller,
  type Control,
  type FieldPathByValue,
  type FieldValues,
} from "react-hook-form";
import { Field, FieldError } from "@/components/ui/field";

type FormCheckboxProps<
  TFieldValues extends FieldValues,
  TName extends FieldPathByValue<TFieldValues, boolean>,
> = {
  control: Control<TFieldValues>;
  name: TName;
  label: string;
  description?: string;
};

export function FormCheckbox<
  TFieldValues extends FieldValues,
  TName extends FieldPathByValue<TFieldValues, boolean>,
>({
  control,
  name,
  label,
  description,
}: FormCheckboxProps<TFieldValues, TName>) {
  const id = useId();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium">
            <input
              type="checkbox"
              name={field.name}
              ref={field.ref}
              checked={!!field.value}
              disabled={field.disabled}
              onBlur={field.onBlur}
              onChange={(e) => field.onChange(e.target.checked)}
              aria-labelledby={`${id}-label`}
              aria-describedby={description ? `${id}-descricao` : undefined}
              aria-invalid={fieldState.invalid}
              className="size-5 accent-primary"
            />
            <span className="flex flex-col gap-0.5">
              <span id={`${id}-label`}>{label}</span>
              {description && (
                <span
                  id={`${id}-descricao`}
                  className="font-normal text-muted-foreground"
                >
                  {description}
                </span>
              )}
            </span>
          </label>
          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
}
