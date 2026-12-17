import "server-only";
import {
  alterarStatusIngressoMock,
  buscarImagemIngressoMock,
  buscarIngressoMock,
  cadastrarIngressoMock,
  editarIngressoMock,
  listarIngressosMock,
} from "@/mocks/eventos";
import {
  cadastroIngressoSchema,
  edicaoIngressoSchema,
  statusIngressoSchema,
  type EdicaoIngressoFormData,
} from "@/schemas/ingresso-schema";
import { buscarAclDaSessao } from "@/services/acl-service";
import type {
  ArquivoImagem,
  DadosIngresso,
  FiltrosIngressos,
  PaginaIngressos,
  ResultadoIngresso,
} from "@/types/ingresso";

async function temPermissao(permissao: string) {
  return (await buscarAclDaSessao())?.permissions.includes(permissao) ?? false;
}

type Parametros = Record<string, string | string[] | undefined>;

function texto(valor: string | string[] | undefined) {
  return typeof valor === "string" ? valor.trim() : "";
}

/** Lê os filtros dos search params; valores ausentes ou inválidos viram o padrão. */
export function lerFiltros(params: Parametros): FiltrosIngressos {
  return {
    nome: texto(params.nome),
    pagina: Math.trunc(Number(texto(params.pagina))) || 1,
  };
}

/** "1.234,5" → 123450 */
function paraCentavos(preco: string) {
  const [reais, centavos = ""] = preco.replace(/\./g, "").split(",");
  return Number(reais) * 100 + Number(centavos.padEnd(2, "0"));
}

function paraDados({
  preco,
  data,
  hora,
  ...resto
}: EdicaoIngressoFormData): DadosIngresso {
  return {
    ...resto,
    inicio: `${data}T${hora}:00`,
    precoCentavos: paraCentavos(preco),
  };
}

/** Página de ingressos, ou `null` se o usuário não puder gerenciá-los. */
export async function listarIngressos(
  filtros: FiltrosIngressos,
): Promise<PaginaIngressos | null> {
  if (!(await temPermissao("ingressos.gerenciar"))) {
    return null;
  }
  return listarIngressosMock(filtros);
}

export async function buscarIngresso(id: string): Promise<ResultadoIngresso> {
  if (!(await temPermissao("ingressos.gerenciar"))) {
    return { ok: false, erro: "nao-autorizado" };
  }
  return buscarIngressoMock(id);
}

export async function cadastrarIngresso(
  payload: unknown,
): Promise<ResultadoIngresso> {
  if (!(await temPermissao("ingressos.cadastrar"))) {
    return { ok: false, erro: "nao-autorizado" };
  }
  const dados = cadastroIngressoSchema.safeParse(payload);
  if (!dados.success) {
    return { ok: false, erro: "dados-invalidos" };
  }
  return cadastrarIngressoMock(paraDados(dados.data));
}

export async function editarIngresso(
  id: string,
  payload: unknown,
): Promise<ResultadoIngresso> {
  if (!(await temPermissao("ingressos.gerenciar"))) {
    return { ok: false, erro: "nao-autorizado" };
  }
  const dados = edicaoIngressoSchema.safeParse(payload);
  if (!dados.success) {
    return { ok: false, erro: "dados-invalidos" };
  }
  return editarIngressoMock(id, paraDados(dados.data));
}

export async function alterarStatusIngresso(
  id: string,
  payload: unknown,
): Promise<ResultadoIngresso> {
  if (!(await temPermissao("ingressos.gerenciar"))) {
    return { ok: false, erro: "nao-autorizado" };
  }
  const dados = statusIngressoSchema.safeParse(payload);
  if (!dados.success) {
    return { ok: false, erro: "dados-invalidos" };
  }
  return alterarStatusIngressoMock(id, dados.data.ativo);
}

/** Imagem enviada no cadastro ou na edição. Pública: a store a exibe. */
export async function buscarImagemIngresso(
  id: string,
): Promise<ArquivoImagem | null> {
  return buscarImagemIngressoMock(id);
}
