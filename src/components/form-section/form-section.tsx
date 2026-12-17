import { useId, type ReactNode } from "react";

type FormSectionProps = {
  title: string;
  children: ReactNode;
};

export function FormSection({ title, children }: FormSectionProps) {
  const id = useId();

  return (
    <section
      aria-labelledby={id}
      className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6"
    >
      <h2 id={id} className="font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}
