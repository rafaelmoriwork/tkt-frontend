import { z } from "zod";

function texto(mensagem: string, maximo = 100) {
  return z
    .string()
    .trim()
    .min(1, mensagem)
    .max(maximo, `Use no máximo ${maximo} caracteres.`);
}

const TAMANHO_MAXIMO_IMAGEM_MB = 5;

const DATA_URL_IMAGEM = /^data:image\/(jpeg|png);base64,/;

/**
 * A imagem viaja no JSON como data URL; base64 ocupa 4/3 do arquivo.
 * Sem `z.union` na versão opcional, para as mensagens de erro chegarem à tela.
 */
const imagemOpcional = z
  .string()
  .refine(
    (valor) => valor === "" || DATA_URL_IMAGEM.test(valor),
    "Use uma imagem JPG ou PNG.",
  )
  .max(
    Math.ceil((TAMANHO_MAXIMO_IMAGEM_MB * 1024 * 1024 * 4) / 3) + 32,
    `A imagem pode ter no máximo ${TAMANHO_MAXIMO_IMAGEM_MB} MB.`,
  );

const campos = {
  nome: texto("Informe o nome do evento."),
  genero: texto("Informe o gênero."),
  preco: z
    .string()
    .trim()
    .min(1, "Informe o preço.")
    .regex(
      /^(\d{1,6}|\d{1,3}(\.\d{3})+)(,\d{1,2})?$/,
      "Informe um preço válido, ex.: 120,00.",
    )
    .refine((valor) => /[1-9]/.test(valor), "O preço deve ser maior que zero."),
  data: z.iso.date("Informe a data."),
  hora: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Informe o horário."),
  local: texto("Informe o local."),
  cidade: texto("Informe a cidade."),
  descricao: texto("Informe a descrição.", 1000),
  destaque: z.boolean(),
};

export const cadastroIngressoSchema = z.object({
  ...campos,
  imagem: imagemOpcional.min(1, "Escolha uma imagem."),
});

/** Na edição, imagem em branco mantém a atual. */
export const edicaoIngressoSchema = z.object({
  ...campos,
  imagem: imagemOpcional,
});

export const statusIngressoSchema = z.object({ ativo: z.boolean() });

export const filtrosIngressosSchema = z.object({
  nome: z.string().trim().max(100, "O nome pode ter no máximo 100 caracteres."),
});

export type CadastroIngressoFormData = z.infer<typeof cadastroIngressoSchema>;
export type EdicaoIngressoFormData = z.infer<typeof edicaoIngressoSchema>;
export type StatusIngressoFormData = z.infer<typeof statusIngressoSchema>;
export type FiltrosIngressosFormData = z.infer<typeof filtrosIngressosSchema>;
