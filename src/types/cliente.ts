export type Cliente = {
  id: string;
  nome: string;
  email: string;
  ativo: boolean;
};

export type StatusCliente = "todos" | "ativos" | "inativos";

export type FiltrosClientes = {
  nome: string;
  email: string;
  status: StatusCliente;
  pagina: number;
};

export type PaginaClientes = {
  clientes: Cliente[];
  pagina: number;
  totalPaginas: number;
};

export type ResultadoCliente =
  | { ok: true; cliente: Cliente }
  | {
      ok: false;
      erro:
        | "nao-autorizado"
        | "dados-invalidos"
        | "email-em-uso"
        | "nao-encontrado";
    };
