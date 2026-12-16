import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .email("Informe um e-mail válido.")
    .max(254, "O e-mail pode ter no máximo 254 caracteres."),
  senha: z
    .string()
    .min(1, "Informe sua senha.")
    .max(72, "A senha pode ter no máximo 72 caracteres."),
});

export type LoginFormData = z.infer<typeof loginSchema>;
