import type { ReactNode } from "react";
import { cn } from "cn";

export type Coluna<T> = {
  titulo: string;
  /** Classes do `<th>`, ex.: largura e alinhamento. */
  className?: string;
  /** Classes de cada `<td>` da coluna. */
  cellClassName?: string;
  celula: (item: T) => ReactNode;
};

type DataTableProps<T extends { id: string | number }> = {
  itens: T[];
  colunas: Coluna<T>[];
  mensagemVazia: string;
  /** Classes do `<table>`, ex.: a largura mínima antes de rolar. */
  className?: string;
};

export function DataTable<T extends { id: string | number }>({
  itens,
  colunas,
  mensagemVazia,
  className,
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-border bg-card">
      {itens.length === 0 ? (
        <p className="p-8 text-center text-sm text-muted-foreground">
          {mensagemVazia}
        </p>
      ) : (
        <table
          className={cn(
            "w-full border-separate border-spacing-0 text-sm",
            className,
          )}
        >
          <thead>
            <tr>
              {colunas.map((coluna) => (
                <th
                  key={coluna.titulo}
                  scope="col"
                  className={cn(
                    "px-4 py-3.5 text-left text-xs font-semibold text-muted-foreground",
                    coluna.className,
                  )}
                >
                  {coluna.titulo}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {itens.map((item) => (
              <tr key={item.id}>
                {colunas.map((coluna) => (
                  <td
                    key={coluna.titulo}
                    className={cn(
                      "border-t border-border px-4 py-3",
                      coluna.cellClassName,
                    )}
                  >
                    {coluna.celula(item)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
