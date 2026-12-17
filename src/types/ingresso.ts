import type { Evento } from "@/types/evento";

/** Na área administrativa, o ingresso é o evento vendido na store. */
export type Ingresso = Evento;

/** Dados já validados e convertidos, prontos para gravar. */
export type DadosIngresso = Omit<Evento, "id" | "ativo" | "imagem"> & {
  /** Data URL da imagem nova; vazio mantém a atual. */
  imagem: string;
};

export type FiltrosIngressos = {
  nome: string;
  pagina: number;
};

export type PaginaIngressos = {
  ingressos: Ingresso[];
  pagina: number;
  totalPaginas: number;
};

export type ArquivoImagem = {
  tipo: string;
  bytes: Uint8Array<ArrayBuffer>;
};

export type ResultadoIngresso =
  | { ok: true; ingresso: Ingresso }
  | {
      ok: false;
      erro: "nao-autorizado" | "dados-invalidos" | "nao-encontrado";
    };
