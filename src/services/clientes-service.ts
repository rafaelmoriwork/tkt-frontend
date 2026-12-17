import "server-only";
import {
  alterarStatusClienteMock,
  buscarClienteMock,
  cadastrarClienteMock,
  editarClienteMock,
  listarClientesMock,
} from "@/mocks/clientes";
import {
  cadastroClienteSchema,
  edicaoClienteSchema,
  statusClienteSchema,
} from "@/schemas/cliente-schema";
import { buscarAclDaSessao } from "@/services/acl-service";
import type {
  FiltrosClientes,
  PaginaClientes,
  ResultadoCliente,
} from "@/types/cliente";

async function temPermissao(permissao: string) {
  return (await buscarAclDaSessao())?.permissions.includes(permissao) ?? false;
}

type Parametros = Record<string, string | string[] | undefined>;

function texto(valor: string | string[] | undefined) {
  return typeof valor === "string" ? valor.trim() : "";
}

/** Lê os filtros dos search params; valores ausentes ou inválidos viram o padrão. */
export function lerFiltros(params: Parametros): FiltrosClientes {
  const status = texto(params.status);
  return {
    nome: texto(params.nome),
    email: texto(params.email),
    status: status === "ativos" || status === "inativos" ? status : "todos",
    pagina: Math.trunc(Number(texto(params.pagina))) || 1,
  };
}

/** Página de clientes, ou `null` se o usuário não puder gerenciá-los. */
export async function listarClientes(
  filtros: FiltrosClientes,
): Promise<PaginaClientes | null> {
  if (!(await temPermissao("usuarios.gerenciar"))) {
    return null;
  }
  return listarClientesMock(filtros);
}

export async function buscarCliente(id: string): Promise<ResultadoCliente> {
  if (!(await temPermissao("usuarios.gerenciar"))) {
    return { ok: false, erro: "nao-autorizado" };
  }
  return buscarClienteMock(id);
}

export async function cadastrarCliente(
  payload: unknown,
): Promise<ResultadoCliente> {
  if (!(await temPermissao("usuarios.cadastrar"))) {
    return { ok: false, erro: "nao-autorizado" };
  }
  const dados = cadastroClienteSchema.safeParse(payload);
  if (!dados.success) {
    return { ok: false, erro: "dados-invalidos" };
  }
  const { nome, email, senha } = dados.data;
  return cadastrarClienteMock({ nome, email, senha });
}

export async function editarCliente(
  id: string,
  payload: unknown,
): Promise<ResultadoCliente> {
  if (!(await temPermissao("usuarios.gerenciar"))) {
    return { ok: false, erro: "nao-autorizado" };
  }
  const dados = edicaoClienteSchema.safeParse(payload);
  if (!dados.success) {
    return { ok: false, erro: "dados-invalidos" };
  }
  const { nome, email, senha } = dados.data;
  return editarClienteMock(id, { nome, email, senha });
}

export async function alterarStatusCliente(
  id: string,
  payload: unknown,
): Promise<ResultadoCliente> {
  if (!(await temPermissao("usuarios.gerenciar"))) {
    return { ok: false, erro: "nao-autorizado" };
  }
  const dados = statusClienteSchema.safeParse(payload);
  if (!dados.success) {
    return { ok: false, erro: "dados-invalidos" };
  }
  return alterarStatusClienteMock(id, dados.data.ativo);
}
