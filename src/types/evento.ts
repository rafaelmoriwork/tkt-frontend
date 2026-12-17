import type { StaticImageData } from "next/image";

export type Evento = {
  id: string;
  nome: string;
  genero: string;
  /** Data e hora de início, ISO 8601 sem fuso, no horário cadastrado no evento. */
  inicio: string;
  /** Casa de show ou estádio. */
  local: string;
  /** Cidade e UF, ex.: "São Paulo, SP". */
  cidade: string;
  /** Preço do ingresso único, em centavos. */
  precoCentavos: number;
  /** Destaques vão para o carrossel da home; o resto, para "Próximos eventos". */
  destaque: boolean;
  imagem: StaticImageData;
  descricao: string;
  /** Desativados não aparecem na store. */
  ativo: boolean;
};

export type Slide = {
  id: string;
  nome: string;
  genero: string;
  data: string;
  local: string;
  preco: string;
  imagem: StaticImageData;
};
