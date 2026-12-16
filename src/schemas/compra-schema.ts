import { z } from "zod";

export const MAXIMO = 10;

export const compraSchema = z.object({
  quantidade: z
    .int("Informe uma quantidade válida.")
    .min(1, "Escolha pelo menos um ingresso.")
    .max(MAXIMO, `O máximo é de ${MAXIMO} ingressos por pedido.`),
});

export type CompraFormData = z.infer<typeof compraSchema>;
